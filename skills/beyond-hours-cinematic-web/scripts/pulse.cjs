// Usage: node pulse.cjs baseline [origin/] [repetitions]. Writes pulse-<name>-N.json.

const fs=require('node:fs'),path=require('node:path');
const [label='check',origin='http://127.0.0.1:18901/',repeat='1']=process.argv.slice(2);
if(!/^[a-zA-Z0-9_-]+$/.test(label))throw Error('Label');
const shots=['lane','propaganda','hotaru','kaede','hanabiyori','onkei','asa'];
const round=v=>Math.round(v*10)/10;
const q=(xs,f)=>xs.length?round(xs.slice().sort((x,y)=>x-y)[Math.ceil(xs.length*f)-1]):null;
const sum=arr=>arr.reduce((s,n)=>s+n,0);
function summarize(d){
 const {rows}=d;
 console.log('from',d.entry||'flight','started at',round(d.start),'ms');
 console.log('viewport',d.width,d.height,'samples',rows.length,'long tasks',d.tasks.length,'errors',d.issues);
 const stats=(name,r)=>{
  const dt=r.map(v=>v[1]);
  return [name,r.length,q(dt,.5),q(dt,.95),q(dt,.99),q(dt,1),dt.filter(t=>t>50.2).length,round(sum(r.map(v=>v[6]))/Math.max(1,r.length)),q(r.map(v=>v[6]),.95)];
 };
 console.log('stage n median p95 p99 max >50ms avgCalls p95Calls');
 for(const [name,r] of [['all',rows],['in motion',rows.filter(v=>v[8])],['opaque',rows.filter(v=>v[4]&2)],['opaque+moving',rows.filter(v=>(v[4]&2)&&v[8])],['opaque+idle',rows.filter(v=>(v[4]&2)&&!v[8])],['live',rows.filter(v=>!v[4])]])console.log(...stats(name,r));
 console.log('all intervals >150ms [travel/walk dt_ms|calls]:',rows.filter(v=>v[1]>150).map(v=>[+v[5].toFixed(3),+v[2].toFixed(3),round(v[1]),v[6]].join('/')).join(' '));
 console.log('take  insert_ms  projected_ms  hiddenGL_ms  startP95  finishP95  slowestHandoff_ms  projectedRAF');
 for(const name of shots){
  const s=rows.filter(v=>v[3]===name);
  const a=s.find(v=>v[4]&1),b=s.find(v=>v[4]&4),c=s.find(v=>v[4]&2);
  if(!a){console.log(name,'no insert'); continue}
  const out=rows.find(v=>v[0]>a[0]&&(!(v[4]&1)||v[3]!==name));
  const window=t=>rows.filter(v=>Math.max(v[0]-v[1],t-130)<Math.min(v[0],t+450)).map(v=>v[1]);
  const enter=window(a[0]),exit=window(out?.[0]);
  console.log(name,round(a[0]-s[0][0]),b?round(b[0]-a[0]):'-',c?round(c[0]-a[0]):'-',q(enter,.95),q(exit,.95),q(enter.concat(exit),1),s.filter(v=>v[4]&4).length);
 }
}
(async()=>{
 if(label==="read"){
  // Use "node pulse.cjs read <file.json>" to summarize stored intervals.
  summarize(JSON.parse(fs.readFileSync(origin,"utf8")));return;
 }
 if(!/^(?:[1-9]|10)$/.test(repeat))throw Error('Use 1–10 measurements');
 const outDir=path.resolve(process.env.BH_PULSE_DIR || require('node:os').tmpdir());
 fs.mkdirSync(outDir,{recursive:true});
 const {chromium}=require(path.resolve('assets/bh/source/node_modules/playwright-core'));
 const b=await chromium.launch({channel:'chrome',args:['--mute-audio']});
 try{
 for(let i=1;i<=+repeat;i++){
  const p=await b.newPage({viewport:{width:393,height:829},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
  p.setDefaultTimeout(75000);
  const issues=[];
  p.on('console',m=>{if(/GL_INVALID|shader error|THREE.WebGLProgram/i.test(m.text()))issues.push(m.text().slice(0,600))});
  p.on('pageerror',e=>issues.push(e.message));
  p.on('response',r=>{if(r.status()>=400)issues.push([r.status(),r.url()])});
  await p.addInitScript(()=>{
   let proto=WebGL2RenderingContext.prototype;
   const state=window.pulse={calls:0,triangles:0,tasks:[]};
   const watched=new WeakMap();
   for(const [name,k,m] of [['drawArrays',2],['drawElements',1],['drawArraysInstanced',2,3],['drawElementsInstanced',1,4]]){
    const orig=proto[name];
    proto[name]=function(){
     let main=watched.get(this);
     if(main===undefined){main=!!this.canvas.classList?.contains('paper-lights');watched.set(this,main)}
     if(main){state.calls++;state.triangles+=arguments[k]*(m?arguments[m]:1)/3}
     return orig.apply(this,arguments);
    }
   }
   if(PerformanceObserver.supportedEntryTypes.includes('longtask'))new PerformanceObserver(list=>{for(const t of list.getEntries())state.tasks.push([t.startTime,t.duration])}).observe({type:'longtask'});
  });
  await p.goto(new URL('?lang=ja',origin).href,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>document.querySelector('.komichi')&&!document.querySelector('#andon[open]')&&document.querySelector('.flight.night-run'));
  await p.waitForTimeout(500);
  const d=await p.evaluate(async entry=>{
    const select=q=>document.querySelector(q);
    const flight=select('.flight').offsetTop,walk=select('.walk').offsetTop,height=select('.vista').offsetHeight;
    const pass=select('.passage'),frame=select('.komichi'),take=select('.komichi-take');
    const y=x=>x<0?flight+(.583-5.65*x)*height:walk+x*height;
    // Scroll at approximately 1.5 viewports per second with short reading pauses.
    const plan=[[-.001,0],[-.092,820],[-.25,200],[-.77,780],[.65,780],[2.76,720],[4.96,650],[7.01,720],[9.34,650],[11.52,720],[13.66,650],[15.84,720],[18.05,650],[20.41,720],[21.98,520]];
    const raf=()=>new Promise(requestAnimationFrame);
    const rows=[],s=window.pulse;
    let last=await raf(),start=last,prev=entry==='hero'?0:flight;
    scrollTo({top:prev,behavior:'instant'});
    s.calls=s.triangles=0;
    for(const [x,wait] of plan){
     const y1=y(x),span=Math.abs(y1-prev)*670/height,a=last;
     while(last-a<span+wait){
      const frac=Math.min(1,(last-a)/span);
      if(frac<1)scrollTo({top:prev+(y1-prev)*frac,behavior:'instant'});
      else if(last-a-span<150)scrollTo({top:y1,behavior:'instant'});
      const now=await raf();
      const flags=(pass.hasAttribute('data-insert')?1:0)+(pass.hasAttribute('data-komichi')?2:0)+(take?.hasAttribute('data-projected')?4:0);
      rows.push([now-start,now-last,+pass.dataset.walk,frame.dataset.shot||'',flags,+pass.dataset.travel,s.calls,Math.round(s.triangles),frac<1]);
      last=now;s.calls=s.triangles=0;
     }
     prev=y1;
    }
    const tasks=s.tasks.filter(v=>v[0]>=start).map(v=>[v[0]-start,v[1]]);
    const media=performance.getEntriesByType('resource').filter(v=>v.name.includes('/komichi/')).map(v=>[v.name.split('/').pop(),v.startTime-start,v.duration,v.transferSize]);
    return {entry,start,rows,tasks,media,walk,flight,height,width:innerWidth};
  },process.env.BH_PULSE_START==='hero'?'hero':'flight');
  for(const name of shots)
    if(!d.rows.some(v=>v[3]===name && (v[4]&2)))issues.push('Missed full cover: '+name);
  d.issues=issues;
  d.columns=['time','dt','walk','shot','insert=1,covered=2,projected=4','travel','calls','triangles','moving'];
  fs.writeFileSync(path.join(outDir,'pulse-'+label+'-'+i+'.json'),JSON.stringify(d));summarize(d);
  console.log('Trace',path.join(outDir,'pulse-'+label+'-'+i+'.json'));
  if(issues.length || !d.rows.length || !d.rows.some(v=>v[4]&2))process.exitCode=1;
  await p.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
