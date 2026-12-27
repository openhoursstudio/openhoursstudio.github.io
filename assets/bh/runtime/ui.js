import{a as Le}from"./shared-6F4U3Y4Q.js";import{a as ke}from"./shared-C3IYSLBJ.js";import{d as xe,g as C,h as Ee,i as Me,k as N}from"./shared-ZMV54YL2.js";import{b as We}from"./shared-3OPQS63N.js";import"./shared-IYJCGE7K.js";import"./shared-6CDQB77H.js";import{a as we,b as P}from"./shared-C6GLQ7LS.js";import"./shared-EECBECA3.js";import{c as x}from"./shared-UMM5QLAE.js";var D=x(We());var Ae=x(we());var k=x(P()),Ye={type:"spring",duration:.5,bounce:0};function Ge(e,i=Ye,s=0){let o=xe(e),m=Ee();return(0,Ae.useEffect)(()=>{if(o.get()===e&&!o.isAnimating())return;let c=Me(o,e,m?{duration:0}:{...i,delay:s});return()=>c.stop()},[o,e,m,i,s]),o}var je=e=>Math.min(1,Math.max(0,e)),j=(e,i,s)=>e+(i-e)*s,Je=e=>e*e*(3-2*e),_=(e,i,s)=>Je(je((e-i)/(s-i)));var Re=e=>Math.round(e*1e3)/1e3,Pe=e=>`${Re(e[0])} ${Re(e[1])}`,Te=(e,i)=>`M${Pe(e)}L${Pe(i)}`;function Ke({size:e=24,strokeWidth:i=1.5,className:s,children:o,...m}){return(0,k.jsx)("svg",{"data-slot":"morphing-icon",viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:i,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:ke("shrink-0",s),...m,children:o})}function Se(e,i,s){let o=_(e,0,.6),m=_(e,.3,1),c=j(i,12,o),a=s*Math.PI*m/4,t=j(8,8.485,m),h=t*Math.cos(a),p=t*Math.sin(a);return Te([12-h,c-p],[12+h,c+p])}function Ce({open:e=!1,...i}){let s=Ge(e?1:0),o=C(s,t=>Se(t,5,1)),m=C(s,t=>Se(t,19,-1)),c=C(s,t=>{let h=j(8,0,_(t,0,.4));return Te([12-h,12],[12+h,12])}),a=C(s,t=>1-_(t,.05,.3));return(0,k.jsxs)(Ke,{...i,children:[(0,k.jsx)(N.path,{d:o}),(0,k.jsx)(N.path,{d:c,opacity:a}),(0,k.jsx)(N.path,{d:m})]})}var L=x(we());/*!// HorizonX Drops: this engine is copied unchanged from the HorizonX editor
// (horizonx-frontend src/lib/tools/emberEclipse.engine.js at 00b7cec).
// Licensed under the HorizonX Drops License in this repository's LICENSE file.
// Do not edit here: change it in horizonx-frontend and run scripts/sync-from-horizonx.mjs.
// --- end of HorizonX Drops banner ---
*/var J={viewportWidth:1040,viewportHeight:620,size:.3,background:"#07080a",disc:"#010102",flames:1,embers:1,ripples:1,speed:1,animate:!0,interactive:!0},I=.42,Xe="attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }",Qe=`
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
}`,Ze=["uRes","uArc","uUnit","uRadius","uTime","uFlow","uClock","uMouse","uMouseOn","uMouseVel","uPR","uScrollVel","uBg","uDisc","uFlames","uEmbers","uRipples"];function et(e){let i=parseInt(String(e).slice(1,7),16)||0;return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}var S=(e,i,s,o)=>e+(i-e)*(1-Math.exp(-s*o)),Ie=e=>et(e).map(i=>i/(1-.1*i));function Fe(e,i){let s=!1,o={...J,...i},m=e.querySelector(".eec-stage"),c=e.querySelector(".eec-status");e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),c&&(c.textContent="");let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),a.setAttribute("role","img"),a.setAttribute("aria-label","A burning eclipse: a dark disc ringed by fire."),m?.append(a);let t=null;try{t=m?a.getContext("webgl",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"high-performance"}):null}catch{t=null}let h=!1,p=null,U=()=>{h=!1,a.style.display="none",e.removeAttribute("data-ready"),e.setAttribute("data-fallback",""),c&&(c.textContent="The eclipse needs WebGL. Enable hardware acceleration and reload to see it.")},X=()=>{let n=(y,Ve)=>{let G=t.createShader(y);return t.shaderSource(G,Ve),t.compileShader(G),G},l=n(t.VERTEX_SHADER,Xe),f=n(t.FRAGMENT_SHADER,Qe),d=t.createProgram();if(t.attachShader(d,l),t.attachShader(d,f),t.bindAttribLocation(d,0,"a"),t.linkProgram(d),!t.getProgramParameter(d,t.LINK_STATUS)){console.warn(t.getShaderInfoLog(f)||t.getProgramInfoLog(d)),U();return}t.useProgram(d),p=Object.fromEntries(Ze.map(y=>[y,t.getUniformLocation(d,y)])),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),h=!0,a.style.display="block",e.removeAttribute("data-fallback"),c&&(c.textContent="")};t?X():U();let z=matchMedia("(prefers-reduced-motion: reduce)"),A={passive:!0},$=Math.min(window.devicePixelRatio||1,1.5),Q=.5,v=Math.min(1,$),u={avg:16.7,n:0,slow:0,fast:0,ceiling:$,ceilingUntil:0,probe:null,capUntil:0,capWait:3e4},De=(n,l)=>{if(++u.n<30)return!1;if(u.avg+=(Math.min(n,100)-u.avg)*.08,u.probe){if(u.n-u.probe.n<45)return!1;let{scale:f,avg:d}=u.probe;if(u.probe=null,u.avg>d*.88)return v=f,u.capUntil=l+u.capWait,u.capWait=Math.min(u.capWait*2,3e5),!0}if(u.avg>25&&l>u.capUntil)return u.fast=0,++u.slow>20&&v>Q?(u.probe={scale:v,avg:u.avg,n:u.n},u.ceiling=v,u.ceilingUntil=l+2e4,v=Math.max(Q,v*.85),u.slow=0,!0):!1;if(u.slow=Math.max(0,u.slow-1),u.avg<18.5){let f=Math.min($,v*1.1);if(++u.fast>90&&f>v+.01&&(l>u.ceilingUntil||f<u.ceiling))return v=f,u.fast=0,!0}else u.fast=0;return!1},w={w:1,h:1,cx:0,topYCss:0,unitCss:500,arcY:0},T=()=>{let n=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);a.width=Math.max(1,Math.round(n*v)),a.height=Math.max(1,Math.round(l*v));let f=Math.min(n,l)*o.size,d=l/2-f;Object.assign(w,{w:n,h:l,cx:n/2,topYCss:d,unitCss:f/I,arcY:(l-d)*v})},V={bg:[0,0,0],disc:[0,0,0]},Z=()=>{V={bg:Ie(o.background),disc:Ie(o.disc)}},b=0,O=0,ee=!0,te=8,ne=8,M=0,oe=0,r={tx:0,ty:0,x:0,y:0,on:0,onT:0,vx:0,vy:0,lastMove:-1e9,ex:1e9,ey:1e9,et:-1e9,ri:0},ie=new Float32Array(12).fill(-100),re=-1e9,W=0,R={v:0},Y=()=>h&&ee&&!document.hidden&&!z.matches,se=()=>(o.pointerless||o.autoDemo)&&o.interactive&&e.dataset.hxPointer!=="real"&&!z.matches,ae=(n,l,f)=>{r.tx=n,r.ty=l,r.onT=1,r.lastMove=performance.now(),r.on<.05&&(r.x=n,r.y=l);let d=Math.hypot(n-r.ex,l-r.ey);(f||d>.07&&M-r.et>.14)&&(ie.set([n,l,M],r.ri++%4*3),r.ex=n,r.ey=l,r.et=M,re=M)},ce=()=>{r.onT=0},He=n=>{let l=e.getBoundingClientRect(),f=(n.clientX-l.left)*w.w/(l.width||1),d=(n.clientY-l.top)*w.h/(l.height||1);return[(f-w.cx)/w.unitCss,(w.topYCss-d)/w.unitCss]},le=(n,l)=>{if(n.isTrusted&&(e.dataset.hxPointer="real"),!o.interactive||!Y())return;let[f,d]=He(n);ae(f,d,l),g()},ue=n=>le(n,!1),me=n=>le(n,!0),q=()=>{ce(),g()},fe=n=>{!o.interactive||!Y()||(W+=Math.abs(n.deltaY)*(n.deltaMode===1?16:n.deltaMode===2?window.innerHeight:1),g())},Ue=n=>{if(se()){oe+=n;let y=oe*.55;ae(I*1.15*Math.sin(y),-I+I*1.15*Math.cos(y*.9+.6),!1)}performance.now()-r.lastMove>2600&&(r.onT=0);let l=r.x,f=r.y;r.x=S(r.x,r.tx,n,7),r.y=S(r.y,r.ty,n,7),r.on=S(r.on,r.onT,n,r.onT>r.on?5:1.6),n>0&&(r.vx=S(r.vx,(r.x-l)/n,n,6),r.vy=S(r.vy,(r.y-f)/n,n,6));let d=n>0?Math.min(W/n/(window.innerHeight||800),1.5):0;if(W=0,R.v=S(R.v,d,n,d>R.v?8:2.2),o.animate){let y=n*o.speed;te+=y,ne+=y*(1+R.v*1.6+Math.min(Math.hypot(r.vx,r.vy),2)*.35*r.on)}M+=n},de=()=>!h||t.isContextLost()?!1:(t.viewport(0,0,a.width,a.height),t.uniform2f(p.uRes,a.width,a.height),t.uniform2f(p.uArc,a.width/2,w.arcY),t.uniform1f(p.uUnit,w.unitCss*v),t.uniform1f(p.uRadius,I),t.uniform1f(p.uTime,te),t.uniform1f(p.uFlow,ne),t.uniform1f(p.uClock,M),t.uniform2f(p.uMouse,r.x,r.y),t.uniform1f(p.uMouseOn,r.on),t.uniform2f(p.uMouseVel,r.vx,r.vy),t.uniform3fv(p.uPR,ie),t.uniform1f(p.uScrollVel,R.v),t.uniform3fv(p.uBg,V.bg),t.uniform3fv(p.uDisc,V.disc),t.uniform1f(p.uFlames,o.flames),t.uniform1f(p.uEmbers,o.embers),t.uniform1f(p.uRipples,o.ripples),t.drawArrays(t.TRIANGLES,0,3),e.setAttribute("data-ready",""),!0),$e=()=>o.animate||o.interactive&&(se()||r.onT>0||r.on>.002||R.v>.002||M-re<1.5);function pe(n){if(b=0,s||!h)return;let l=O?n-O:1e3/60,f=Y();Ue(f?Math.min(l/1e3,.05):0),f&&De(l,n)&&T(),de(),f&&$e()?(O=n,b=requestAnimationFrame(pe)):O=0}let g=()=>{!s&&h&&!b&&(b=requestAnimationFrame(pe))},he=n=>{n.preventDefault(),b&&cancelAnimationFrame(b),b=0,U()},ve=()=>{s||(X(),h&&(T(),g()))};a.addEventListener("webglcontextlost",he),a.addEventListener("webglcontextrestored",ve),e.addEventListener("pointermove",ue,A),e.addEventListener("pointerdown",me,A),e.addEventListener("pointercancel",q,A),e.addEventListener("pointerleave",q,A),e.addEventListener("wheel",fe,A),z.addEventListener?.("change",g),document.addEventListener("visibilitychange",g);let ge=typeof ResizeObserver=="function"?new ResizeObserver(()=>{T(),de(),g()}):null;ge?.observe(e);let be=typeof IntersectionObserver=="function"?new IntersectionObserver(n=>{ee=n.some(l=>l.isIntersecting),g()}):null;be?.observe(e),Z(),T(),g();let ye=()=>{s||(s=!0,b&&cancelAnimationFrame(b),b=0,a.removeEventListener("webglcontextlost",he),a.removeEventListener("webglcontextrestored",ve),e.removeEventListener("pointermove",ue),e.removeEventListener("pointerdown",me),e.removeEventListener("pointercancel",q),e.removeEventListener("pointerleave",q),e.removeEventListener("wheel",fe),z.removeEventListener?.("change",g),document.removeEventListener("visibilitychange",g),ge?.disconnect(),be?.disconnect(),t?.getExtension("WEBGL_lose_context")?.loseContext(),a.remove(),e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),c&&(c.textContent=""))};return ye.update=n=>{if(s)return;let l=o.size;o={...o,...n},o.interactive||ce(),Z(),o.size!==l&&T(),g()},ye}var E=x(P()),F=(e,i,s,o)=>typeof e=="number"&&Number.isFinite(e)?Math.min(s,Math.max(i,e)):o;function tt(e){let i=J;return{size:F(e.size,.16,.36,i.size),flames:F(e.flames,.4,1.6,i.flames),embers:F(e.embers,0,2,i.embers),ripples:F(e.ripples,0,2,i.ripples),background:e.background??i.background,disc:e.disc??i.disc,speed:F(e.speed,.2,2,i.speed),animate:!e.paused,interactive:e.interactive??!0}}var nt=`
.eec-viewport{position:relative;box-sizing:border-box;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:size;touch-action:manipulation}
.eec-stage{position:absolute;inset:0}
.eec-viewport[data-fallback] .eec-stage::before{content:"";position:absolute;left:50%;top:50%;width:60cqmin;height:60cqmin;transform:translate(-50%,-50%);border-radius:50%;background:var(--eec-disc,#010102);box-shadow:0 0 0 2px #ffd2a0,0 0 18px 6px #ff5a1f,0 0 90px 24px rgba(255,90,31,.35)}
.eec-status{position:absolute;inset:0;display:grid;place-items:center;padding:24px;color:#b4b4bc;font:14px/1.5 system-ui,sans-serif;text-align:center;pointer-events:none}
.eec-status:empty{display:none}
`;function ze({className:e,style:i,...s}){let o=(0,L.useRef)(null),m=(0,L.useRef)(null),c=tt(s),a=(0,L.useRef)(c),t=JSON.stringify(c);return(0,L.useEffect)(()=>{a.current=c,m.current?.update(c)},[t]),(0,L.useEffect)(()=>{let h=Fe(o.current,a.current);return m.current=h,()=>{h(),m.current=null}},[]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("style",{href:"hx-drops-ember-eclipse",precedence:"default",children:nt}),(0,E.jsxs)("div",{ref:o,className:e?`eec-viewport ${e}`:"eec-viewport",style:{background:c.background,"--eec-disc":c.disc,...i},children:[(0,E.jsx)("div",{className:"eec-stage"}),(0,E.jsx)("span",{className:"eec-status",role:"status"})]})]})}var H=x(P()),qe=document.querySelector(".burger"),ot=(0,D.createRoot)(qe);function Ne(){ot.render((0,H.jsx)(Ce,{size:28,open:qe.getAttribute("aria-expanded")==="true"}))}Ne();document.addEventListener("navstate",Ne);var it=document.querySelector(".time .dot");it.replaceWith(Object.assign(document.createElement("span"),{id:"status"}));(0,D.createRoot)(document.getElementById("status")).render((0,H.jsx)(Le,{className:"dot"}));var _e=document.getElementById("eclipse"),rt=(0,D.createRoot)(_e),Be=!1;function K(){rt.render(Be&&document.body.classList.contains("play")&&!document.hidden?(0,H.jsx)(ze,{background:"#030c11",disc:"#030c11",size:.29,speed:.5,flames:.55,interactive:!!document.querySelector(".walk")}):null)}new IntersectionObserver(([e])=>{Be=e.isIntersecting,K()},{rootMargin:"510px"}).observe(_e);document.addEventListener("motion",K);document.addEventListener("visibilitychange",K);var Oe=document.getElementById("cases");if(Oe){let e=performance.getEntriesByType("navigation")[0],i=document.querySelector(".walk"),s=document.querySelector("#work");if(s&&i&&location.hash==="#work"&&e?.type==="navigate"){let m=new AbortController,c=new ResizeObserver(()=>{!m.signal.aborted&&location.hash==="#work"&&Math.abs(s.getBoundingClientRect().top)>2&&s.scrollIntoView({block:"start",behavior:"instant"})}),a=()=>{m.abort(),c.disconnect()};for(let h of["wheel","touchstart","pointerdown","keydown","hashchange","pagehide"])window.addEventListener(h,a,{signal:m.signal,passive:!0});c.observe(i);let t=document.querySelector(".flight");t&&c.observe(t),setTimeout(a,4400)}let o=new IntersectionObserver(([m])=>{m.isIntersecting&&(o.disconnect(),import("./shared-ROK5URLC.js").catch(()=>{}))},{rootMargin:"1400px 0px"});o.observe(document.querySelector(".asagiri")||Oe)}var B=document.querySelector(".passage");if(B){let s=function(){scrollY<=0||scrollY>innerHeight||(i=!0,o())},o=function(){i&&!e&&document.body.classList.contains("play")&&innerHeight>660&&(e=!0,m.disconnect(),window.removeEventListener("scroll",s),document.removeEventListener("motion",o),window.removeEventListener("resize",o),import("./shared-DBIB7IIG.js").then(({enterAlley:c})=>c(B)).catch(()=>{}))};import("./shared-FJMNIA7N.js"),import("./shared-6KX4QWJZ.js"),import("./shared-4GTQG7E5.js").catch(()=>{});let e=!1,i=!1,m=new IntersectionObserver(c=>{i=c.some(a=>a.isIntersecting)||document.querySelector(".walk").matches(":target"),o()},{rootMargin:"320px 0px"});if(performance.getEntriesByName("bh:arrival","mark").length){let c=()=>{document.dispatchEvent(new Event("bh:foyer")),innerHeight>660&&window.DecompressionStream&&!document.hidden&&!location.hash&&scrollY<=innerHeight&&!navigator.connection?.saveData&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(i=!0,o())};if(innerHeight>660&&window.DecompressionStream){import("./shared-DBIB7IIG.js").then(({primeStreet:t})=>e?void 0:t(B)).then(c,c);let a=()=>{e||document.hidden||location.hash||scrollY>innerHeight||matchMedia("(prefers-reduced-motion: reduce)").matches||(i=!0,o())};if(document.documentElement.dataset.dusk){let t=()=>{document.removeEventListener("bh:prepared",t),document.removeEventListener("bh:reveal",t),document.removeEventListener("bh:opened",t),requestAnimationFrame(a)};document.addEventListener("bh:prepared",t),document.addEventListener("bh:reveal",t),document.addEventListener("bh:opened",t)}else requestAnimationFrame(a)}else c()}m.observe(B),m.observe(document.querySelector(".walk")),window.addEventListener("scroll",s,{passive:!0}),document.addEventListener("motion",o),window.addEventListener("resize",o)}
