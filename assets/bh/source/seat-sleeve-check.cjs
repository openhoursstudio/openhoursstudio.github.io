// Probe the production vertex shader during lift, hold and rewind. Use
// diameters across each authored ring to detect local collapse that a
// single tracked elbow point would miss. Undo the second chair's scale.
const assert = require("node:assert/strict");

module.exports = async (page, feedback, mesh, frames) => {
  const {position,rig,tint,normal,bindMix}=mesh.attributes;
  const points=[], rings=[];
  for (const start of [3498,8751]) {
    for (const [offset,count,sides,bone] of [[0,15,12,4],[348,7,10,5],[488,9,11,5]]){
      for(let r=0;r<count;r++){
        const k=points.length, scale=start===3498?1:.93;
        for(let j=0;j<sides;j++){
          const i=start+offset+r*sides+j;
          assert.equal(rig.getX(i)%16,bone);
          points.push([position,rig,tint,normal,bindMix].flatMap(a=>
            Array.from({length:a.itemSize},(_,index)=>a.getComponent(i,index))));
        }
        rings.push({k,sides,scale,offset});
      }
    }
  }
  const poses=await feedback(page,"kanpai",points,frames);
  const stats=new Map();
  for (const {k,sides,scale,offset} of rings) {
    if(!stats.has(offset))stats.set(offset,[1,1]);
    const span=stats.get(offset);
    for(let i=0;i<Math.ceil(sides/2);i++){
      const dist=p=>{
        const a=p[k+i], b=p[k+(i+Math.floor(sides/2))%sides];
        return Math.hypot(a[0]-b[0], (a[1]-b[1])/scale, a[2]-b[2]);
      };
      const ref=dist(points);
      assert(ref>.027);
      for(const pose of poses){
        const ratio=dist(pose)/ref;
        span[0]=Math.min(span[0],ratio);
        span[1]=Math.max(span[1],ratio);
      }
    }
  }
  console.log("Seated sleeves",frames.length,"poses",rings.length,"rings",stats);
  for(const [section,[min,max]] of stats){
    const limit=section===0?.18:.06;
    assert(min>1-limit&&max<1+limit,"unexpected diameter at "+section);
  }
};
