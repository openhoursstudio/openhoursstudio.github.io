import { recording } from "./shizuku";

// Some mobile paths sustain short transfers but stall indefinitely mid-file.
// Only recover after a real stall. No probes on a healthy native media path.
const block = 60 * 1024;
const available = () => !document.hidden && !navigator.connection?.saveData &&
  navigator.onLine !== false && document.body.classList.contains("play");

export async function collectParts(url, signal) {
  let total, tag, next=0;
  const parts=[];
  async function lane(){
    do {
      const first=next;
      next+=block;
      const response=await fetch(url, { signal, headers:{Range:"bytes="+first+"-"+(next-1)} });
      const range=/^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get("Content-Range"));
      if(response.status!==206 || !range) {
        response.body?.cancel().catch(()=>{});
        throw Error("Byte ranges unavailable");
      }
      const [,start,end,size]=range.map(Number);
      const etag=response.headers.get("ETag");
      if(!first){ total=size;tag=etag }
      if(!size || size>3*1024*1024 || total!==size || start!==first ||
          end!==Math.min(total,first+block)-1 || etag!==tag)
        throw Error("Inconsistent media range");
      const data=await response.arrayBuffer();
      if(data.byteLength!==end-first+1) throw Error("Incomplete media");
      parts[first/block]=data;
      if(!first) return;
    } while(next<total);
  }
  await lane();
  const lanes=Math.min(4,Math.ceil(total/block)-1);
  await Promise.all(Array.from({length:lanes},lane));
  return parts;
}

function rescue(url, job, type) {
  const expiry=setTimeout(()=>job.abort(),9700);
  return collectParts(url,job.signal).then(pieces=>new Blob(pieces,{type}))
    .finally(()=>{clearTimeout(expiry);job.abort()});
}

export function recoverVideo(video) {
  let timer, job, recovered=false;
  function cancel(){
    clearTimeout(timer);
    job?.abort();
    job=null;
  }
  for(const name of ["playing","pause","ended","error"]) video.addEventListener(name,cancel);
  video.addEventListener("waiting",()=>{
    if(recovered || job || !available()) return;
    clearTimeout(timer);
    const t=video.currentTime;
    timer=setTimeout(async()=>{
      if(!available() || video.paused || video.ended || video.currentTime>t+.03 ||
          video.readyState>=3 || video.error || recovered || !video.src.startsWith(location.origin+"/assets/bh/")) return;
      const task=job=new AbortController();
      try {
        const blob=await rescue(video.src,task,"video/mp4");
        if(job!==task || !available() || video.paused || video.ended || video.currentTime>t+.03) return;
        // A single short shot, retained for replay until document unload.
        recovered=true;
        const position=video.currentTime;
        video.src=URL.createObjectURL(blob);
        if(position) video.currentTime=position;
        video.play().catch(()=>{}); // The player still owns its poster and retry control.
      } catch {
        // Another play request or normal decoding may have cancelled this.
      } finally { if(job===task)job=null }
    },2600);
  });
}

// Preserve the normal single-request buffer path. A stuck download must
// never create a second sound graph, or play a late door/curtain accent.
export async function morningRecording(ctx,name,priority) {
  if(typeof location==="undefined" || location.protocol!=="https:" || !available())
    return recording(ctx,name,priority);
  const task=new AbortController(), url="assets/bh/"+name+".mp3";
  const expiry=setTimeout(()=>task.abort(),2400);
  let bytes;
  try {
    const response=await fetch(url,{priority,signal:task.signal});
    if(!response.ok) return null;
    bytes=await response.arrayBuffer();
  } catch {
    if(!task.signal.aborted || !available())return null;
    try {
      bytes=await (await rescue(url,new AbortController(),"audio/mpeg")).arrayBuffer();
    } catch {return null}
  } finally {clearTimeout(expiry)}
  return ctx.decodeAudioData(bytes).catch(()=>null);
}
