import{b as Ye,f as Ee,i as C,j as Re,k as Pe,m as N,n as _,o as ke}from"./shared-OESSK3BS.js";import"./shared-2FOP7RLD.js";import{a as Me,b as E}from"./shared-QJ5PEHWI.js";import{c as b}from"./shared-WMISAHOO.js";var B=b(Ye());var Se=b(Me());var P=b(E()),je={type:"spring",duration:.5,bounce:0};function Je(e,i=je,r=0){let s=Ee(e),p=Re();return(0,Se.useEffect)(()=>{if(s.get()===e&&!s.isAnimating())return;let f=Pe(s,e,p?{duration:0}:{...i,delay:r});return()=>f.stop()},[s,e,p,i,r]),s}var Ke=e=>Math.min(1,Math.max(0,e)),K=(e,i,r)=>e+(i-e)*r,Xe=e=>e*e*(3-2*e),U=(e,i,r)=>Xe(Ke((e-i)/(r-i)));var Le=e=>Math.round(e*1e3)/1e3,Te=e=>`${Le(e[0])} ${Le(e[1])}`,Ce=(e,i)=>`M${Te(e)}L${Te(i)}`;function Qe({size:e=24,strokeWidth:i=1.5,className:r,children:s,...p}){return(0,P.jsx)("svg",{"data-slot":"morphing-icon",viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:i,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:ke("shrink-0",r),...p,children:s})}function Ae(e,i,r){let s=U(e,0,.6),p=U(e,.3,1),f=K(i,12,s),l=r*Math.PI*p/4,t=K(8,8.485,p),h=t*Math.cos(l),d=t*Math.sin(l);return Ce([12-h,f-d],[12+h,f+d])}function Ie({open:e=!1,...i}){let r=Je(e?1:0),s=C(r,t=>Ae(t,5,1)),p=C(r,t=>Ae(t,19,-1)),f=C(r,t=>{let h=K(8,0,U(t,0,.4));return Ce([12-h,12],[12+h,12])}),l=C(r,t=>1-U(t,.05,.3));return(0,P.jsxs)(Qe,{...i,children:[(0,P.jsx)(N.path,{d:s}),(0,P.jsx)(N.path,{d:f,opacity:l}),(0,P.jsx)(N.path,{d:p})]})}var H=b(E()),Ze=e=>e,$=Ze({base:"inline-flex size-3 shrink-0 items-center justify-center rounded-full",halo:{green:"bg-status-dot-green-halo",yellow:"bg-status-dot-yellow-halo",indigo:"bg-status-dot-indigo-halo"},dot:{green:"bg-green-500",yellow:"bg-yellow-500",indigo:"bg-indigo-500"}});function Fe({color:e="green",halo:i=!0,className:r,ref:s,...p}){return i?(0,H.jsx)("span",{ref:s,"aria-hidden":!0,className:_($.base,$.halo[e],r),...p,children:(0,H.jsx)("span",{className:_("size-1.5 rounded-full",$.dot[e])})}):(0,H.jsx)("span",{ref:s,"aria-hidden":!0,className:_("inline-block size-1.5 shrink-0 rounded-full",$.dot[e],r),...p})}var k=b(Me());/*!// HorizonX Drops: this engine is copied unchanged from the HorizonX editor
// (horizonx-frontend src/lib/tools/emberEclipse.engine.js at 00b7cec).
// Licensed under the HorizonX Drops License in this repository's LICENSE file.
// Do not edit here: change it in horizonx-frontend and run scripts/sync-from-horizonx.mjs.
// --- end of HorizonX Drops banner ---
*/var X={viewportWidth:1040,viewportHeight:620,size:.3,background:"#07080a",disc:"#010102",flames:1,embers:1,ripples:1,speed:1,animate:!0,interactive:!0},I=.42,et="attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }",tt=`
precision highp float;
uniform vec2  uRes;
uniform vec2  uArc;      // top of the rim, canvas px (y from bottom); the centre is uRadius below
uniform float uUnit;     // canvas px per unit
uniform float uRadius;   // disc radius in units
uniform float uTime;
uniform float uFlow;     // flame/ember time; runs faster while the wheel spins or the pointer moves
uniform float uClock;    // wall clock for pointer ripples, so they fade even while paused
uniform vec2  uMouse;    // pointer in units, same space as p
uniform float uMouseOn;  // 0..1 pointer influence (fades when idle)
uniform vec2  uMouseVel; // smoothed pointer velocity, units/s
uniform vec3  uPR[4];    // pointer ripples: xy position, z start (uClock)
uniform float uScrollVel;// 0..1.5 smoothed wheel speed
uniform vec3  uBg;       // background, before the tone map
uniform vec3  uDisc;     // the disc, before the tone map
uniform float uFlames;   // flame height multiplier
uniform float uEmbers;   // ember density, 0..2
uniform float uRipples;  // ripple strength, 0..2

const float PI = 3.14159265;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
vec3 fireRamp(float x){
  x = clamp(x, 0.0, 1.0);
  vec3 c = mix(vec3(0.0), vec3(0.38, 0.025, 0.0), smoothstep(0.0, 0.22, x));
  c = mix(c, vec3(0.95, 0.2, 0.02), smoothstep(0.18, 0.5, x));
  c = mix(c, vec3(1.0, 0.52, 0.12), smoothstep(0.48, 0.78, x));
  c = mix(c, vec3(1.0, 0.9, 0.72), smoothstep(0.82, 1.0, x));
  return c;
}

// Torn, rippling rim at arc position s = angle * radius
float rimJag(float s, float t){
  return (fbm(vec2(s * 7.0, t * 0.35)) - 0.5) * 0.026
       + (noise(vec2(s * 40.0, t * 1.5)) - 0.5) * 0.006;
}
// Flame tongues at arc position s: x = noise, yz = domain warp
vec3 flameField(float s, float h, float lean, float fl){
  vec2 fp = vec2(s * 3.6 - lean * max(h, 0.0) * 3.6 * 2.4, h * 2.6 - fl * 0.9);
  vec2 warp = vec2(fbm(fp * 1.25 + vec2(0.0, fl * 0.18)), fbm(fp * 1.25 + vec2(3.7, -fl * 0.14)));
  float n = fbm(fp * 2.2 + warp * 1.8 - vec2(0.0, fl * 0.6));
  return vec3(n, warp);
}
float lavaField(float s, float h, vec2 warp, float t){
  return fbm(vec2(s * 4.0, h * 5.0 + t * 0.22) + warp);
}

void main(){
  vec2 p0 = (gl_FragCoord.xy - uArc) / uUnit;  // top of the rim = origin
  vec2 p = p0;
  float t = uTime;
  float fl = uFlow;
  vec2 centre = vec2(0.0, -uRadius);

  // Pointer influence (broad field and a tight core)
  vec2 dm = p0 - uMouse;
  float md2 = dot(dm, dm);
  float near = exp(-md2 * 9.0) * uMouseOn;
  float core = exp(-md2 * 70.0) * uMouseOn;

  /* 1. Ripple impulses dropped on the rim at seeded angles */
  vec2 disp = vec2(0.0);
  float rippleLight = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float period = 4.6 + fi * 0.9;
    float ph = t / period + fi * 0.31;
    float cyc = floor(ph);
    float age = fract(ph);
    float a = hash(vec2(cyc, fi + 1.7)) * 2.0 * PI;
    float rr = uRadius + (hash(vec2(fi + 4.1, cyc)) - 0.35) * 0.3;
    vec2 c = centre + rr * vec2(sin(a), cos(a));
    vec2 dv = p - c;
    float d = length(dv);
    float band = d - age * 0.75;
    float w = sin(band * 52.0) * exp(-band * band * 140.0) * (1.0 - age) * (1.0 - age) * uRipples;
    disp += dv / (d + 1e-3) * w * 0.011;
    rippleLight += abs(w) * (1.0 - age);
  }
  // Ripples dropped by the pointer as it moves
  for (int i = 0; i < 4; i++) {
    vec3 r = uPR[i];
    float age = (uClock - r.z) / 1.5;
    if (age > 0.0 && age < 1.0) {
      vec2 dv = p0 - r.xy;
      float d = length(dv);
      float band = d - age * 0.55;
      float w = sin(band * 46.0) * exp(-band * band * 150.0) * (1.0 - age) * (1.0 - age) * uRipples;
      disp += dv / (d + 1e-3) * w * 0.017;
      rippleLight += abs(w) * (1.0 - age) * 1.6;
    }
  }

  float flameH = 0.17 * uFlames * (1.0 + 0.9 * near + 0.5 * min(uScrollVel, 1.0));

  /* 2. Rising heat haze, only near the fire (beyond it, it would only nudge the faint glow) */
  vec2 q = p + disp;
  bool fire = length(q - centre) - uRadius - 0.05 * exp(-md2 * 6.0) * uMouseOn < flameH * 1.18 + 0.05;
  if (fire) {
    vec2 hz = vec2(fbm(p * 3.2 + vec2(0.0, -t * 0.7)),
                   fbm(p * 3.2 + vec2(5.2, -t * 0.7 + 1.3))) - 0.5;
    q += hz * 0.012 * (1.0 + uScrollVel * 1.4 + near * 1.6);
  }

  /* 3. The burning rim */
  vec2 rel = q - centre;
  float dist = length(rel);
  float ang = atan(rel.x, rel.y);              // 0 at the top, \xB1PI at the bottom
  float h = dist - uRadius;                    // > 0 outside the disc
  h -= 0.05 * exp(-md2 * 6.0) * uMouseOn;      // rim is pulled toward the pointer

  // The angle jumps from +PI to -PI at the bottom; blend both sides of that seam
  // and restore the noise contrast the average would flatten.
  float s = ang * uRadius;
  float s2 = s - sign(ang) * 2.0 * PI * uRadius;
  float seam = 0.5 * smoothstep(PI - 0.45, PI, abs(ang));
  float keep = inversesqrt((1.0 - seam) * (1.0 - seam) + seam * seam);

  if (fire) {
    float jag = rimJag(s, t);
    if (seam > 0.0) jag = mix(jag, rimJag(s2, t), seam) * keep;
    h += jag;
  }

  // Flames lean toward the pointer and with its motion, along the rim; higher parts bend more.
  // The flame noise only shows between the disc's edge (h = -0.03, the disc covers everything
  // below) and 1.18 flame heights out, where no tongue can reach.
  vec2 tng = vec2(cos(ang), -sin(ang));
  float lean = clamp(dot(uMouse - p0, tng) * 2.2 * near + dot(uMouseVel, tng) * 0.45 * exp(-md2 * 3.0) * uMouseOn, -1.4, 1.4);
  vec3 ff = vec3(0.0);
  if (h > -0.03 && h < flameH * 1.18) {
    ff = flameField(s, h, lean, fl);
    if (seam > 0.0) {
      vec3 ff2 = flameField(s2, h, lean, fl);
      ff = vec3(0.5 + (mix(ff.x, ff2.x, seam) - 0.5) * keep, mix(ff.yz, ff2.yz, seam));
    }
  }
  float n = ff.x;
  vec2 warp = ff.yz;

  float heat = 0.0;
  if (h > 0.0) {
    // Thresholded noise gives separate tongues instead of a uniform haze
    float tongue = n * 1.15 - h / flameH * 0.85 - 0.12;
    heat = smoothstep(0.0, 0.75, tongue) * 1.05;
    heat += exp(-h * 38.0) * 0.3;                 // hot base hugging the rim
  } else {
    float lava = 0.0;
    if (h > -0.03) {
      lava = lavaField(s, h, warp, t);
      if (seam > 0.0) lava = mix(lava, lavaField(s2, h, warp, t), seam);
    }
    heat = exp(h * 48.0) * 0.8 + exp(h * 7.0) * lava * 0.18;
  }
  heat += exp(-abs(h) * 260.0) * 0.6;              // white-hot rim line
  heat += exp(-md2 * 26.0) * exp(-abs(h) * 9.0) * 0.45 * uMouseOn;   // rim flares under the pointer
  heat *= 0.9;

  vec3 col = uBg;
  col += fireRamp(heat);

  // Soft atmospheric bloom around the eclipse
  if (h > 0.0) col += vec3(1.0, 0.3, 0.05) * 0.16 * exp(-h * 4.5);
  // Warm torchlight around the pointer
  col += vec3(1.0, 0.36, 0.07) * (core * 0.05 + near * 0.025);
  // The disc: one flat colour right up to a thin molten lip on the inside of the torn rim, so the
  // edge burns exactly like the sun's while nothing of the inside shows.
  float moon = smoothstep(-0.006, -0.03, h);
  col = mix(col, uDisc, moon);

  /* 4. Embers drifting up from the rim */
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    float sc = 13.0 + fk * 10.0;
    // embers are pushed away from the pointer and rise faster while the wheel spins
    vec2 pe = p - dm / (sqrt(md2) + 0.05) * near * 0.04;
    vec2 sp = pe * sc + vec2(fk * 3.1, -fl * (1.2 + fk * 0.7));
    vec2 id = floor(sp);
    vec2 gv = fract(sp) - 0.5;
    float rnd = hash(id + fk * 13.0);
    vec2 off = (vec2(hash(id + 1.3), hash(id + 7.1)) - 0.5) * 0.6
             + vec2(sin(t * 1.7 + rnd * 6.28) * 0.18, 0.0);
    float sp2 = smoothstep(0.07 - fk * 0.02, 0.0, length(gv - off)) * step(1.0 - 0.13 * uEmbers, rnd);
    sp2 *= 0.55 + 0.45 * sin(t * 7.0 + rnd * 40.0);
    float mask = smoothstep(0.5 * uFlames, 0.02, h) * step(0.0, h);
    col += vec3(1.0, 0.55, 0.18) * sp2 * mask * 1.3;
  }

  // Ripple rings catch the firelight near the rim (not on the disc)
  col += vec3(1.0, 0.45, 0.12) * rippleLight * 0.12 * exp(-abs(h) * 6.0) * (1.0 - moon);

  col += (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) * 0.016 * (1.0 - moon * 0.75);   // film grain, faint on the disc
  col = max(col, 0.0);
  col = col / (1.0 + col * 0.1);
  gl_FragColor = vec4(col, 1.0);
}`,nt=["uRes","uArc","uUnit","uRadius","uTime","uFlow","uClock","uMouse","uMouseOn","uMouseVel","uPR","uScrollVel","uBg","uDisc","uFlames","uEmbers","uRipples"];function ot(e){let i=parseInt(String(e).slice(1,7),16)||0;return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}var T=(e,i,r,s)=>e+(i-e)*(1-Math.exp(-r*s)),ze=e=>ot(e).map(i=>i/(1-.1*i));function Oe(e,i){let r=!1,s={...X,...i},p=e.querySelector(".eec-stage"),f=e.querySelector(".eec-status");e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),f&&(f.textContent="");let l=document.createElement("canvas");Object.assign(l.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),l.setAttribute("role","img"),l.setAttribute("aria-label","A burning eclipse: a dark disc ringed by fire."),p?.append(l);let t=null;try{t=p?l.getContext("webgl",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"high-performance"}):null}catch{t=null}let h=!1,d=null,W=()=>{h=!1,l.style.display="none",e.removeAttribute("data-ready"),e.setAttribute("data-fallback",""),f&&(f.textContent="The eclipse needs WebGL. Enable hardware acceleration and reload to see it.")},Z=()=>{let n=(y,Ge)=>{let J=t.createShader(y);return t.shaderSource(J,Ge),t.compileShader(J),J},a=n(t.VERTEX_SHADER,et),u=n(t.FRAGMENT_SHADER,tt),m=t.createProgram();if(t.attachShader(m,a),t.attachShader(m,u),t.bindAttribLocation(m,0,"a"),t.linkProgram(m),!t.getProgramParameter(m,t.LINK_STATUS)){console.warn(t.getShaderInfoLog(u)||t.getProgramInfoLog(m)),W();return}t.useProgram(m),d=Object.fromEntries(nt.map(y=>[y,t.getUniformLocation(m,y)])),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),h=!0,l.style.display="block",e.removeAttribute("data-fallback"),f&&(f.textContent="")};t?Z():W();let z=matchMedia("(prefers-reduced-motion: reduce)"),A={passive:!0},q=Math.min(window.devicePixelRatio||1,1.5),ee=.5,v=Math.min(1,q),c={avg:16.7,n:0,slow:0,fast:0,ceiling:q,ceilingUntil:0,probe:null,capUntil:0,capWait:3e4},Be=(n,a)=>{if(++c.n<30)return!1;if(c.avg+=(Math.min(n,100)-c.avg)*.08,c.probe){if(c.n-c.probe.n<45)return!1;let{scale:u,avg:m}=c.probe;if(c.probe=null,c.avg>m*.88)return v=u,c.capUntil=a+c.capWait,c.capWait=Math.min(c.capWait*2,3e5),!0}if(c.avg>25&&a>c.capUntil)return c.fast=0,++c.slow>20&&v>ee?(c.probe={scale:v,avg:c.avg,n:c.n},c.ceiling=v,c.ceilingUntil=a+2e4,v=Math.max(ee,v*.85),c.slow=0,!0):!1;if(c.slow=Math.max(0,c.slow-1),c.avg<18.5){let u=Math.min(q,v*1.1);if(++c.fast>90&&u>v+.01&&(a>c.ceilingUntil||u<c.ceiling))return v=u,c.fast=0,!0}else c.fast=0;return!1},w={w:1,h:1,cx:0,topYCss:0,unitCss:500,arcY:0},S=()=>{let n=Math.max(1,e.clientWidth),a=Math.max(1,e.clientHeight);l.width=Math.max(1,Math.round(n*v)),l.height=Math.max(1,Math.round(a*v));let u=Math.min(n,a)*s.size,m=a/2-u;Object.assign(w,{w:n,h:a,cx:n/2,topYCss:m,unitCss:u/I,arcY:(a-m)*v})},G={bg:[0,0,0],disc:[0,0,0]},te=()=>{G={bg:ze(s.background),disc:ze(s.disc)}},x=0,O=0,ne=!0,oe=8,ie=8,R=0,se=0,o={tx:0,ty:0,x:0,y:0,on:0,onT:0,vx:0,vy:0,lastMove:-1e9,ex:1e9,ey:1e9,et:-1e9,ri:0},ae=new Float32Array(12).fill(-100),re=-1e9,Y=0,L={v:0},j=()=>h&&ne&&!document.hidden&&!z.matches,ce=()=>(s.pointerless||s.autoDemo)&&s.interactive&&e.dataset.hxPointer!=="real"&&!z.matches,le=(n,a,u)=>{o.tx=n,o.ty=a,o.onT=1,o.lastMove=performance.now(),o.on<.05&&(o.x=n,o.y=a);let m=Math.hypot(n-o.ex,a-o.ey);(u||m>.07&&R-o.et>.14)&&(ae.set([n,a,R],o.ri++%4*3),o.ex=n,o.ey=a,o.et=R,re=R)},ue=()=>{o.onT=0},Ve=n=>{let a=e.getBoundingClientRect(),u=(n.clientX-a.left)*w.w/(a.width||1),m=(n.clientY-a.top)*w.h/(a.height||1);return[(u-w.cx)/w.unitCss,(w.topYCss-m)/w.unitCss]},fe=(n,a)=>{if(n.isTrusted&&(e.dataset.hxPointer="real"),!s.interactive||!j())return;let[u,m]=Ve(n);le(u,m,a),g()},me=n=>fe(n,!1),de=n=>fe(n,!0),D=()=>{ue(),g()},pe=n=>{!s.interactive||!j()||(Y+=Math.abs(n.deltaY)*(n.deltaMode===1?16:n.deltaMode===2?window.innerHeight:1),g())},We=n=>{if(ce()){se+=n;let y=se*.55;le(I*1.15*Math.sin(y),-I+I*1.15*Math.cos(y*.9+.6),!1)}performance.now()-o.lastMove>2600&&(o.onT=0);let a=o.x,u=o.y;o.x=T(o.x,o.tx,n,7),o.y=T(o.y,o.ty,n,7),o.on=T(o.on,o.onT,n,o.onT>o.on?5:1.6),n>0&&(o.vx=T(o.vx,(o.x-a)/n,n,6),o.vy=T(o.vy,(o.y-u)/n,n,6));let m=n>0?Math.min(Y/n/(window.innerHeight||800),1.5):0;if(Y=0,L.v=T(L.v,m,n,m>L.v?8:2.2),s.animate){let y=n*s.speed;oe+=y,ie+=y*(1+L.v*1.6+Math.min(Math.hypot(o.vx,o.vy),2)*.35*o.on)}R+=n},he=()=>!h||t.isContextLost()?!1:(t.viewport(0,0,l.width,l.height),t.uniform2f(d.uRes,l.width,l.height),t.uniform2f(d.uArc,l.width/2,w.arcY),t.uniform1f(d.uUnit,w.unitCss*v),t.uniform1f(d.uRadius,I),t.uniform1f(d.uTime,oe),t.uniform1f(d.uFlow,ie),t.uniform1f(d.uClock,R),t.uniform2f(d.uMouse,o.x,o.y),t.uniform1f(d.uMouseOn,o.on),t.uniform2f(d.uMouseVel,o.vx,o.vy),t.uniform3fv(d.uPR,ae),t.uniform1f(d.uScrollVel,L.v),t.uniform3fv(d.uBg,G.bg),t.uniform3fv(d.uDisc,G.disc),t.uniform1f(d.uFlames,s.flames),t.uniform1f(d.uEmbers,s.embers),t.uniform1f(d.uRipples,s.ripples),t.drawArrays(t.TRIANGLES,0,3),e.setAttribute("data-ready",""),!0),qe=()=>s.animate||s.interactive&&(ce()||o.onT>0||o.on>.002||L.v>.002||R-re<1.5);function ve(n){if(x=0,r||!h)return;let a=O?n-O:1e3/60,u=j();We(u?Math.min(a/1e3,.05):0),u&&Be(a,n)&&S(),he(),u&&qe()?(O=n,x=requestAnimationFrame(ve)):O=0}let g=()=>{!r&&h&&!x&&(x=requestAnimationFrame(ve))},ge=n=>{n.preventDefault(),x&&cancelAnimationFrame(x),x=0,W()},be=()=>{r||(Z(),h&&(S(),g()))};l.addEventListener("webglcontextlost",ge),l.addEventListener("webglcontextrestored",be),e.addEventListener("pointermove",me,A),e.addEventListener("pointerdown",de,A),e.addEventListener("pointercancel",D,A),e.addEventListener("pointerleave",D,A),e.addEventListener("wheel",pe,A),z.addEventListener?.("change",g),document.addEventListener("visibilitychange",g);let xe=typeof ResizeObserver=="function"?new ResizeObserver(()=>{S(),he(),g()}):null;xe?.observe(e);let ye=typeof IntersectionObserver=="function"?new IntersectionObserver(n=>{ne=n.some(a=>a.isIntersecting),g()}):null;ye?.observe(e),te(),S(),g();let we=()=>{r||(r=!0,x&&cancelAnimationFrame(x),x=0,l.removeEventListener("webglcontextlost",ge),l.removeEventListener("webglcontextrestored",be),e.removeEventListener("pointermove",me),e.removeEventListener("pointerdown",de),e.removeEventListener("pointercancel",D),e.removeEventListener("pointerleave",D),e.removeEventListener("wheel",pe),z.removeEventListener?.("change",g),document.removeEventListener("visibilitychange",g),xe?.disconnect(),ye?.disconnect(),t?.getExtension("WEBGL_lose_context")?.loseContext(),l.remove(),e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),f&&(f.textContent=""))};return we.update=n=>{if(r)return;let a=s.size;s={...s,...n},s.interactive||ue(),te(),s.size!==a&&S(),g()},we}var M=b(E()),F=(e,i,r,s)=>typeof e=="number"&&Number.isFinite(e)?Math.min(r,Math.max(i,e)):s;function it(e){let i=X;return{size:F(e.size,.16,.36,i.size),flames:F(e.flames,.4,1.6,i.flames),embers:F(e.embers,0,2,i.embers),ripples:F(e.ripples,0,2,i.ripples),background:e.background??i.background,disc:e.disc??i.disc,speed:F(e.speed,.2,2,i.speed),animate:!e.paused,interactive:e.interactive??!0}}var st=`
.eec-viewport{position:relative;box-sizing:border-box;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:size;touch-action:manipulation}
.eec-stage{position:absolute;inset:0}
.eec-viewport[data-fallback] .eec-stage::before{content:"";position:absolute;left:50%;top:50%;width:60cqmin;height:60cqmin;transform:translate(-50%,-50%);border-radius:50%;background:var(--eec-disc,#010102);box-shadow:0 0 0 2px #ffd2a0,0 0 18px 6px #ff5a1f,0 0 90px 24px rgba(255,90,31,.35)}
.eec-status{position:absolute;inset:0;display:grid;place-items:center;padding:24px;color:#b4b4bc;font:14px/1.5 system-ui,sans-serif;text-align:center;pointer-events:none}
.eec-status:empty{display:none}
`;function De({className:e,style:i,...r}){let s=(0,k.useRef)(null),p=(0,k.useRef)(null),f=it(r),l=(0,k.useRef)(f),t=JSON.stringify(f);return(0,k.useEffect)(()=>{l.current=f,p.current?.update(f)},[t]),(0,k.useEffect)(()=>{let h=Oe(s.current,l.current);return p.current=h,()=>{h(),p.current=null}},[]),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("style",{href:"hx-drops-ember-eclipse",precedence:"default",children:st}),(0,M.jsxs)("div",{ref:s,className:e?`eec-viewport ${e}`:"eec-viewport",style:{background:f.background,"--eec-disc":f.disc,...i},children:[(0,M.jsx)("div",{className:"eec-stage"}),(0,M.jsx)("span",{className:"eec-status",role:"status"})]})]})}var V=b(E()),_e=document.querySelector(".burger"),at=(0,B.createRoot)(_e);function Ue(){at.render((0,V.jsx)(Ie,{size:28,open:_e.getAttribute("aria-expanded")==="true"}))}Ue();document.addEventListener("navstate",Ue);var rt=document.querySelector(".time .dot");rt.replaceWith(Object.assign(document.createElement("span"),{id:"status"}));(0,B.createRoot)(document.getElementById("status")).render((0,V.jsx)(Fe,{className:"dot"}));var $e=document.getElementById("eclipse"),ct=(0,B.createRoot)($e),He=!1;function Q(){ct.render(He&&document.body.classList.contains("play")&&!document.hidden?(0,V.jsx)(De,{background:"#030c11",disc:"#030c11",size:.29,speed:.5,flames:.55,interactive:!1}):null)}new IntersectionObserver(([e])=>{He=e.isIntersecting,Q()},{rootMargin:"100px"}).observe($e);document.addEventListener("motion",Q);document.addEventListener("visibilitychange",Q);var Ne=document.getElementById("cases");if(Ne){let e=new IntersectionObserver(([i])=>{i.isIntersecting&&(e.disconnect(),import("./shared-EFZT543X.js").catch(()=>{}))},{rootMargin:"1400px 0px"});e.observe(Ne)}
