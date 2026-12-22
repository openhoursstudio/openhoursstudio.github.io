// The people waving on the way to and from the bar are the same two
// regulars. Reuse the KNP indices, landmarks and wardrobe atlas. No second
// fetch, skinning rig, draw call or additional texture unit.
export function crossing(body, pair, first, full) {
  const guide=new Uint8Array(body.xyz.length);
  if(!pair)return {...body,guide};
  const {rig,position,normal,tint,guide:comb}=pair.attributes;
  const start=body.xyz.length/3, lookup=new Uint16Array(rig.count);
  let end=start;
  for(let i=0;i<rig.count;i++)
    if([10,12,13].includes(rig.getY(i)))lookup[i]=end++;
  if(end>=65535||end===start)return {...body,guide};
  const xyz=new Float32Array(3*end), normals=new Int8Array(3*end);
  const skin=new Uint8Array(4*end), guides=new Uint8Array(3*end);
  xyz.set(body.xyz); normals.set(body.normals); skin.set(body.skin);
  for(let i=0;i<lookup.length;i++){
    const j=lookup[i];
    if(!j)continue;
    // Undo the seated actor's mirror, 7% vertical scale and seat offset.
    const second=rig.getX(i)>=16;
    const s=second?-1:1;
    const qx=position.getZ(i)-(second?.95:.915);
    const qy=(position.getY(i)-.764)/(second?.93:1)-.744;
    const qz=s*(position.getX(i)-(second?2.255:1.353))-.099;
    xyz[3*j]=qx;
    xyz[3*j+1]=qy+1.554;
    xyz[3*j+2]=-qz-.124;
    normals[3*j]=normal.array[3*i+2];
    normals[3*j+1]=normal.array[3*i+1];
    normals[3*j+2]=-s*normal.array[3*i];
    guides.set(comb.array.subarray(i*3,i*3+3),3*j);
    skin[4*j]=rig.getY(i)+20;
    skin.set(tint.array.subarray(i*4,i*4+3),4*j+1);
  }
  const list=Array.from(body.indices),ranges=[];
  const id=pair.index.array;
  for(const day of [false,true]){
    const set=[];
    for(const [at,count,near] of [[0,full,false],[first,body.close||0,true]]){
      const offset=list.length;
      for(let i=at;i<at+count;i+=3){
        const a=body.indices[i], zone=skin[4*a];
        if(zone>=12 || (zone===7&&skin[4*a+1]!==218))continue;
        list.push(a,body.indices[i+1],body.indices[i+2]);
      }
      const meta=pair.userData;
      const from=near&&meta.near?meta.end:0;
      const length=from?meta.near:meta.short;
      let added=0;
      for(let i=from;i<from+length;i+=3){
        const a=id[i], common=lookup[a];
        if(!common || (rig.getX(a)>=16)===day)continue;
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
