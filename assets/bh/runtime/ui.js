import{d as Le,g as C,h as Re,i as ke,k as N,l as _,m as Pe}from"./shared-5EUVPWGJ.js";import"./shared-PVUTP6RS.js";import"./shared-6CDQB77H.js";import"./shared-4JCM5FQC.js";import{b as je}from"./shared-3OPQS63N.js";import{a as Me,b as M}from"./shared-C6GLQ7LS.js";import{c as b}from"./shared-UMM5QLAE.js";var B=b(je());var Ce=b(Me());var R=b(M()),Je={type:"spring",duration:.5,bounce:0};function Ke(e,i=Je,a=0){let o=Le(e),f=Re();return(0,Ce.useEffect)(()=>{if(o.get()===e&&!o.isAnimating())return;let u=ke(o,e,f?{duration:0}:{...i,delay:a});return()=>u.stop()},[o,e,f,i,a]),o}var Xe=e=>Math.min(1,Math.max(0,e)),K=(e,i,a)=>e+(i-e)*a,Qe=e=>e*e*(3-2*e),H=(e,i,a)=>Qe(Xe((e-i)/(a-i)));var Se=e=>Math.round(e*1e3)/1e3,Te=e=>`${Se(e[0])} ${Se(e[1])}`,Ie=(e,i)=>`M${Te(e)}L${Te(i)}`;function Ze({size:e=24,strokeWidth:i=1.5,className:a,children:o,...f}){return(0,R.jsx)("svg",{"data-slot":"morphing-icon",viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:i,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:Pe("shrink-0",a),...f,children:o})}function Ae(e,i,a){let o=H(e,0,.6),f=H(e,.3,1),u=K(i,12,o),l=a*Math.PI*f/4,t=K(8,8.485,f),h=t*Math.cos(l),p=t*Math.sin(l);return Ie([12-h,u-p],[12+h,u+p])}function Fe({open:e=!1,...i}){let a=Ke(e?1:0),o=C(a,t=>Ae(t,5,1)),f=C(a,t=>Ae(t,19,-1)),u=C(a,t=>{let h=K(8,0,H(t,0,.4));return Ie([12-h,12],[12+h,12])}),l=C(a,t=>1-H(t,.05,.3));return(0,R.jsxs)(Ze,{...i,children:[(0,R.jsx)(N.path,{d:o}),(0,R.jsx)(N.path,{d:u,opacity:l}),(0,R.jsx)(N.path,{d:f})]})}var $=b(M()),et=e=>e,U=et({base:"inline-flex size-3 shrink-0 items-center justify-center rounded-full",halo:{green:"bg-status-dot-green-halo",yellow:"bg-status-dot-yellow-halo",indigo:"bg-status-dot-indigo-halo"},dot:{green:"bg-green-500",yellow:"bg-yellow-500",indigo:"bg-indigo-500"}});function ze({color:e="green",halo:i=!0,className:a,ref:o,...f}){return i?(0,$.jsx)("span",{ref:o,"aria-hidden":!0,className:_(U.base,U.halo[e],a),...f,children:(0,$.jsx)("span",{className:_("size-1.5 rounded-full",U.dot[e])})}):(0,$.jsx)("span",{ref:o,"aria-hidden":!0,className:_("inline-block size-1.5 shrink-0 rounded-full",U.dot[e],a),...f})}var k=b(Me());/*!// HorizonX Drops: this engine is copied unchanged from the HorizonX editor
// (horizonx-frontend src/lib/tools/emberEclipse.engine.js at 00b7cec).
// Licensed under the HorizonX Drops License in this repository's LICENSE file.
// Do not edit here: change it in horizonx-frontend and run scripts/sync-from-horizonx.mjs.
// --- end of HorizonX Drops banner ---
*/var X={viewportWidth:1040,viewportHeight:620,size:.3,background:"#07080a",disc:"#010102",flames:1,embers:1,ripples:1,speed:1,animate:!0,interactive:!0},I=.42,tt="attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }",nt=`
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
}`,ot=["uRes","uArc","uUnit","uRadius","uTime","uFlow","uClock","uMouse","uMouseOn","uMouseVel","uPR","uScrollVel","uBg","uDisc","uFlames","uEmbers","uRipples"];function it(e){let i=parseInt(String(e).slice(1,7),16)||0;return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}var S=(e,i,a,o)=>e+(i-e)*(1-Math.exp(-a*o)),Oe=e=>it(e).map(i=>i/(1-.1*i));function De(e,i){let a=!1,o={...X,...i},f=e.querySelector(".eec-stage"),u=e.querySelector(".eec-status");e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),u&&(u.textContent="");let l=document.createElement("canvas");Object.assign(l.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),l.setAttribute("role","img"),l.setAttribute("aria-label","A burning eclipse: a dark disc ringed by fire."),f?.append(l);let t=null;try{t=f?l.getContext("webgl",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"high-performance"}):null}catch{t=null}let h=!1,p=null,V=()=>{h=!1,l.style.display="none",e.removeAttribute("data-ready"),e.setAttribute("data-fallback",""),u&&(u.textContent="The eclipse needs WebGL. Enable hardware acceleration and reload to see it.")},ee=()=>{let n=(x,Ge)=>{let J=t.createShader(x);return t.shaderSource(J,Ge),t.compileShader(J),J},r=n(t.VERTEX_SHADER,tt),m=n(t.FRAGMENT_SHADER,nt),d=t.createProgram();if(t.attachShader(d,r),t.attachShader(d,m),t.bindAttribLocation(d,0,"a"),t.linkProgram(d),!t.getProgramParameter(d,t.LINK_STATUS)){console.warn(t.getShaderInfoLog(m)||t.getProgramInfoLog(d)),V();return}t.useProgram(d),p=Object.fromEntries(ot.map(x=>[x,t.getUniformLocation(d,x)])),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),h=!0,l.style.display="block",e.removeAttribute("data-fallback"),u&&(u.textContent="")};t?ee():V();let z=matchMedia("(prefers-reduced-motion: reduce)"),T={passive:!0},W=Math.min(window.devicePixelRatio||1,1.5),te=.5,v=Math.min(1,W),c={avg:16.7,n:0,slow:0,fast:0,ceiling:W,ceilingUntil:0,probe:null,capUntil:0,capWait:3e4},qe=(n,r)=>{if(++c.n<30)return!1;if(c.avg+=(Math.min(n,100)-c.avg)*.08,c.probe){if(c.n-c.probe.n<45)return!1;let{scale:m,avg:d}=c.probe;if(c.probe=null,c.avg>d*.88)return v=m,c.capUntil=r+c.capWait,c.capWait=Math.min(c.capWait*2,3e5),!0}if(c.avg>25&&r>c.capUntil)return c.fast=0,++c.slow>20&&v>te?(c.probe={scale:v,avg:c.avg,n:c.n},c.ceiling=v,c.ceilingUntil=r+2e4,v=Math.max(te,v*.85),c.slow=0,!0):!1;if(c.slow=Math.max(0,c.slow-1),c.avg<18.5){let m=Math.min(W,v*1.1);if(++c.fast>90&&m>v+.01&&(r>c.ceilingUntil||m<c.ceiling))return v=m,c.fast=0,!0}else c.fast=0;return!1},w={w:1,h:1,cx:0,topYCss:0,unitCss:500,arcY:0},A=()=>{let n=Math.max(1,e.clientWidth),r=Math.max(1,e.clientHeight);l.width=Math.max(1,Math.round(n*v)),l.height=Math.max(1,Math.round(r*v));let m=Math.min(n,r)*o.size,d=r/2-m;Object.assign(w,{w:n,h:r,cx:n/2,topYCss:d,unitCss:m/I,arcY:(r-d)*v})},Y={bg:[0,0,0],disc:[0,0,0]},ne=()=>{Y={bg:Oe(o.background),disc:Oe(o.disc)}},y=0,O=0,oe=!0,ie=8,se=8,L=0,ae=0,s={tx:0,ty:0,x:0,y:0,on:0,onT:0,vx:0,vy:0,lastMove:-1e9,ex:1e9,ey:1e9,et:-1e9,ri:0},re=new Float32Array(12).fill(-100),ce=-1e9,G=0,P={v:0},j=()=>h&&oe&&!document.hidden&&!z.matches,le=()=>(o.pointerless||o.autoDemo)&&o.interactive&&e.dataset.hxPointer!=="real"&&!z.matches,ue=(n,r,m)=>{s.tx=n,s.ty=r,s.onT=1,s.lastMove=performance.now(),s.on<.05&&(s.x=n,s.y=r);let d=Math.hypot(n-s.ex,r-s.ey);(m||d>.07&&L-s.et>.14)&&(re.set([n,r,L],s.ri++%4*3),s.ex=n,s.ey=r,s.et=L,ce=L)},fe=()=>{s.onT=0},Ve=n=>{let r=e.getBoundingClientRect(),m=(n.clientX-r.left)*w.w/(r.width||1),d=(n.clientY-r.top)*w.h/(r.height||1);return[(m-w.cx)/w.unitCss,(w.topYCss-d)/w.unitCss]},me=(n,r)=>{if(n.isTrusted&&(e.dataset.hxPointer="real"),!o.interactive||!j())return;let[m,d]=Ve(n);ue(m,d,r),g()},de=n=>me(n,!1),pe=n=>me(n,!0),D=()=>{fe(),g()},he=n=>{!o.interactive||!j()||(G+=Math.abs(n.deltaY)*(n.deltaMode===1?16:n.deltaMode===2?window.innerHeight:1),g())},We=n=>{if(le()){ae+=n;let x=ae*.55;ue(I*1.15*Math.sin(x),-I+I*1.15*Math.cos(x*.9+.6),!1)}performance.now()-s.lastMove>2600&&(s.onT=0);let r=s.x,m=s.y;s.x=S(s.x,s.tx,n,7),s.y=S(s.y,s.ty,n,7),s.on=S(s.on,s.onT,n,s.onT>s.on?5:1.6),n>0&&(s.vx=S(s.vx,(s.x-r)/n,n,6),s.vy=S(s.vy,(s.y-m)/n,n,6));let d=n>0?Math.min(G/n/(window.innerHeight||800),1.5):0;if(G=0,P.v=S(P.v,d,n,d>P.v?8:2.2),o.animate){let x=n*o.speed;ie+=x,se+=x*(1+P.v*1.6+Math.min(Math.hypot(s.vx,s.vy),2)*.35*s.on)}L+=n},ve=()=>!h||t.isContextLost()?!1:(t.viewport(0,0,l.width,l.height),t.uniform2f(p.uRes,l.width,l.height),t.uniform2f(p.uArc,l.width/2,w.arcY),t.uniform1f(p.uUnit,w.unitCss*v),t.uniform1f(p.uRadius,I),t.uniform1f(p.uTime,ie),t.uniform1f(p.uFlow,se),t.uniform1f(p.uClock,L),t.uniform2f(p.uMouse,s.x,s.y),t.uniform1f(p.uMouseOn,s.on),t.uniform2f(p.uMouseVel,s.vx,s.vy),t.uniform3fv(p.uPR,re),t.uniform1f(p.uScrollVel,P.v),t.uniform3fv(p.uBg,Y.bg),t.uniform3fv(p.uDisc,Y.disc),t.uniform1f(p.uFlames,o.flames),t.uniform1f(p.uEmbers,o.embers),t.uniform1f(p.uRipples,o.ripples),t.drawArrays(t.TRIANGLES,0,3),e.setAttribute("data-ready",""),!0),Ye=()=>o.animate||o.interactive&&(le()||s.onT>0||s.on>.002||P.v>.002||L-ce<1.5);function ge(n){if(y=0,a||!h)return;let r=O?n-O:1e3/60,m=j();We(m?Math.min(r/1e3,.05):0),m&&qe(r,n)&&A(),ve(),m&&Ye()?(O=n,y=requestAnimationFrame(ge)):O=0}let g=()=>{!a&&h&&!y&&(y=requestAnimationFrame(ge))},be=n=>{n.preventDefault(),y&&cancelAnimationFrame(y),y=0,V()},ye=()=>{a||(ee(),h&&(A(),g()))};l.addEventListener("webglcontextlost",be),l.addEventListener("webglcontextrestored",ye),e.addEventListener("pointermove",de,T),e.addEventListener("pointerdown",pe,T),e.addEventListener("pointercancel",D,T),e.addEventListener("pointerleave",D,T),e.addEventListener("wheel",he,T),z.addEventListener?.("change",g),document.addEventListener("visibilitychange",g);let xe=typeof ResizeObserver=="function"?new ResizeObserver(()=>{A(),ve(),g()}):null;xe?.observe(e);let we=typeof IntersectionObserver=="function"?new IntersectionObserver(n=>{oe=n.some(r=>r.isIntersecting),g()}):null;we?.observe(e),ne(),A(),g();let Ee=()=>{a||(a=!0,y&&cancelAnimationFrame(y),y=0,l.removeEventListener("webglcontextlost",be),l.removeEventListener("webglcontextrestored",ye),e.removeEventListener("pointermove",de),e.removeEventListener("pointerdown",pe),e.removeEventListener("pointercancel",D),e.removeEventListener("pointerleave",D),e.removeEventListener("wheel",he),z.removeEventListener?.("change",g),document.removeEventListener("visibilitychange",g),xe?.disconnect(),we?.disconnect(),t?.getExtension("WEBGL_lose_context")?.loseContext(),l.remove(),e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),u&&(u.textContent=""))};return Ee.update=n=>{if(a)return;let r=o.size;o={...o,...n},o.interactive||fe(),ne(),o.size!==r&&A(),g()},Ee}var E=b(M()),F=(e,i,a,o)=>typeof e=="number"&&Number.isFinite(e)?Math.min(a,Math.max(i,e)):o;function st(e){let i=X;return{size:F(e.size,.16,.36,i.size),flames:F(e.flames,.4,1.6,i.flames),embers:F(e.embers,0,2,i.embers),ripples:F(e.ripples,0,2,i.ripples),background:e.background??i.background,disc:e.disc??i.disc,speed:F(e.speed,.2,2,i.speed),animate:!e.paused,interactive:e.interactive??!0}}var at=`
.eec-viewport{position:relative;box-sizing:border-box;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:size;touch-action:manipulation}
.eec-stage{position:absolute;inset:0}
.eec-viewport[data-fallback] .eec-stage::before{content:"";position:absolute;left:50%;top:50%;width:60cqmin;height:60cqmin;transform:translate(-50%,-50%);border-radius:50%;background:var(--eec-disc,#010102);box-shadow:0 0 0 2px #ffd2a0,0 0 18px 6px #ff5a1f,0 0 90px 24px rgba(255,90,31,.35)}
.eec-status{position:absolute;inset:0;display:grid;place-items:center;padding:24px;color:#b4b4bc;font:14px/1.5 system-ui,sans-serif;text-align:center;pointer-events:none}
.eec-status:empty{display:none}
`;function Ne({className:e,style:i,...a}){let o=(0,k.useRef)(null),f=(0,k.useRef)(null),u=st(a),l=(0,k.useRef)(u),t=JSON.stringify(u);return(0,k.useEffect)(()=>{l.current=u,f.current?.update(u)},[t]),(0,k.useEffect)(()=>{let h=De(o.current,l.current);return f.current=h,()=>{h(),f.current=null}},[]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("style",{href:"hx-drops-ember-eclipse",precedence:"default",children:at}),(0,E.jsxs)("div",{ref:o,className:e?`eec-viewport ${e}`:"eec-viewport",style:{background:u.background,"--eec-disc":u.disc,...i},children:[(0,E.jsx)("div",{className:"eec-stage"}),(0,E.jsx)("span",{className:"eec-status",role:"status"})]})]})}var q=b(M()),He=document.querySelector(".burger"),rt=(0,B.createRoot)(He);function Ue(){rt.render((0,q.jsx)(Fe,{size:28,open:He.getAttribute("aria-expanded")==="true"}))}Ue();document.addEventListener("navstate",Ue);var ct=document.querySelector(".time .dot");ct.replaceWith(Object.assign(document.createElement("span"),{id:"status"}));(0,B.createRoot)(document.getElementById("status")).render((0,q.jsx)(ze,{className:"dot"}));var $e=document.getElementById("eclipse"),lt=(0,B.createRoot)($e),Be=!1;function Z(){lt.render(Be&&document.body.classList.contains("play")&&!document.hidden?(0,q.jsx)(Ne,{background:"#030c11",disc:"#030c11",size:.29,speed:.5,flames:.55,interactive:!1}):null)}new IntersectionObserver(([e])=>{Be=e.isIntersecting,Z()},{rootMargin:"100px"}).observe($e);document.addEventListener("motion",Z);document.addEventListener("visibilitychange",Z);var _e=document.getElementById("cases");if(_e){let e=new IntersectionObserver(([i])=>{i.isIntersecting&&(e.disconnect(),import("./shared-I3M7MSMQ.js").catch(()=>{}))},{rootMargin:"1400px 0px"});e.observe(_e)}var Q=document.querySelector(".passage");if(Q){let a=function(){scrollY<=0||scrollY>innerHeight||(i=!0,o())},o=function(){i&&!e&&document.body.classList.contains("play")&&innerHeight>660&&(e=!0,f.disconnect(),window.removeEventListener("scroll",a),document.removeEventListener("motion",o),window.removeEventListener("resize",o),import("./shared-NYMJGWCP.js").then(({enterAlley:u})=>u(Q)).catch(()=>{}))};import("./shared-TRU2PSLT.js").catch(()=>{});let e=!1,i=!1,f=new IntersectionObserver(u=>{i=u.some(l=>l.isIntersecting)||document.querySelector(".walk").matches(":target"),o()},{rootMargin:"320px 0px"});f.observe(Q),f.observe(document.querySelector(".walk")),window.addEventListener("scroll",a,{passive:!0}),document.addEventListener("motion",o),window.addEventListener("resize",o)}
