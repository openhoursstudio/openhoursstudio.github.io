// Share the compressed bar and cafe assets with both crossings. Keep the
// fallback index range intact in case an optional plate doesn't arrive.
export function cafePlate(bytes){
  if(!bytes||bytes.byteLength<24)return null;
  const d=new DataView(bytes), split=8+d.getUint32(4,true);
  if(d.getUint32(0)!==0x4b495431||split<16||split>bytes.byteLength-8)return null;
  return bytes.slice(split);
}
export function crossing(body, pair, first, full, cafe) {
  const guide=new Uint8Array(body.xyz.length);
  if(!pair||!cafe)return {...body,guide};
  const start=body.xyz.length/3, cast=[pair,cafe];
  let end=start;
  const maps=cast.map(({attributes:{rig}},day)=>{
    const lookup=new Uint16Array(rig.count);
    for(let i=0;i<rig.count;i++){
      // Nao is seated across from Kei. Kaede is upright in the cafe.
      if(!day&&rig.getX(i)<16)continue;
      const part=rig.getY(i);
      if(part===10||part===12||part===13)lookup[i]=end++;
    }
    return lookup;
  });
  if(end>=65535||end===start)return {...body,guide};
  const xyz=new Float32Array(3*end), normals=new Int8Array(3*end);
  const skin=new Uint8Array(4*end), guides=new Uint8Array(3*end);
  xyz.set(body.xyz); normals.set(body.normals); skin.set(body.skin);
  const list=Array.from(body.indices),ranges=[];
  for(const [day,actor] of cast.entries()){
    const {rig,position,normal,tint,guide:comb}=actor.attributes;
    const lookup=maps[day],id=actor.index.array;
    for(let i=0;i<lookup.length;i++){
      const j=lookup[i];
      if(!j)continue;
      // Preserve each scan's own texture, lids, jaw and guide vectors.
      // Undo the seated transform only for Nao, then face the camera.
      const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
      xyz[3*j]=day?x:z-.95;
      xyz[3*j+1]=day?y+.046:(y-.764)/.93+.81;
      xyz[3*j+2]=day?-z-.025:x-2.28;
      const n=normal.array;
      normals[3*j]=n[3*i+(day?0:2)];
      normals[3*j+1]=n[3*i+1];
      normals[3*j+2]=day?-n[3*i+2]:n[3*i];
      guides.set(comb.array.subarray(i*3,i*3+3),3*j);
      skin[4*j]=rig.getY(i)+20;
      skin.set(tint.array.subarray(i*4,i*4+3),4*j+1);
    }
    const set=[];
    for(const [at,count,near] of [[0,full,false],[first,body.close||0,true]]){
      const offset=list.length;
      for(let i=at;i<at+count;i+=3){
        const a=body.indices[i], zone=skin[4*a];
        if(zone>=12 || (zone===7&&skin[4*a+1]!==218))continue;
        list.push(a,body.indices[i+1],body.indices[i+2]);
      }
      const meta=actor.userData;
      const from=near&&meta.near?meta.end:0;
      const length=from?meta.near:meta.short;
      let added=0;
      for(let i=from;i<from+length;i+=3){
        const common=lookup[id[i]];
        if(!common)continue;
        const b=lookup[id[i+1]],c=lookup[id[i+2]];
        if(!b||!c)return {...body,guide};
        list.push(common,b,c); added++;
      }
      if(!added)return {...body,guide};
      set.push({offset,count:list.length-offset});
    }
    ranges.push(set);
  }
  return {xyz,normals,skin,guide:guides,ranges,indices:new Uint16Array(list),close:body.close};
}
