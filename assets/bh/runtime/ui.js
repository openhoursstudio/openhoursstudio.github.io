import{a as Re}from"./shared-6F4U3Y4Q.js";import{a as Le}from"./shared-C3IYSLBJ.js";import{d as we,g as T,h as Ee,i as Me,k as q}from"./shared-ZMV54YL2.js";import{b as We}from"./shared-3OPQS63N.js";import"./shared-IYJCGE7K.js";import"./shared-6CDQB77H.js";import{a as xe,b as P}from"./shared-C6GLQ7LS.js";import"./shared-EECBECA3.js";import{c as w}from"./shared-UMM5QLAE.js";var $=w(We());var Se=w(xe());var L=w(P()),Ye={type:"spring",duration:.5,bounce:0};function Ge(e,r=Ye,c=0){let o=we(e),p=Ee();return(0,Se.useEffect)(()=>{if(o.get()===e&&!o.isAnimating())return;let u=Me(o,e,p?{duration:0}:{...r,delay:c});return()=>u.stop()},[o,e,p,r,c]),o}var je=e=>Math.min(1,Math.max(0,e)),j=(e,r,c)=>e+(r-e)*c,Je=e=>e*e*(3-2*e),N=(e,r,c)=>Je(je((e-r)/(c-r)));var ke=e=>Math.round(e*1e3)/1e3,Pe=e=>`${ke(e[0])} ${ke(e[1])}`,Ce=(e,r)=>`M${Pe(e)}L${Pe(r)}`;function Ke({size:e=24,strokeWidth:r=1.5,className:c,children:o,...p}){return(0,L.jsx)("svg",{"data-slot":"morphing-icon",viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:Le("shrink-0",c),...p,children:o})}function Ae(e,r,c){let o=N(e,0,.6),p=N(e,.3,1),u=j(r,12,o),a=c*Math.PI*p/4,t=j(8,8.485,p),h=t*Math.cos(a),d=t*Math.sin(a);return Ce([12-h,u-d],[12+h,u+d])}function Te({open:e=!1,...r}){let c=Ge(e?1:0),o=T(c,t=>Ae(t,5,1)),p=T(c,t=>Ae(t,19,-1)),u=T(c,t=>{let h=j(8,0,N(t,0,.4));return Ce([12-h,12],[12+h,12])}),a=T(c,t=>1-N(t,.05,.3));return(0,L.jsxs)(Ke,{...r,children:[(0,L.jsx)(q.path,{d:o}),(0,L.jsx)(q.path,{d:u,opacity:a}),(0,L.jsx)(q.path,{d:p})]})}var R=w(xe());/*!// HorizonX Drops: this engine is copied unchanged from the HorizonX editor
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
}`,Ze=["uRes","uArc","uUnit","uRadius","uTime","uFlow","uClock","uMouse","uMouseOn","uMouseVel","uPR","uScrollVel","uBg","uDisc","uFlames","uEmbers","uRipples"];function et(e){let r=parseInt(String(e).slice(1,7),16)||0;return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}var A=(e,r,c,o)=>e+(r-e)*(1-Math.exp(-c*o)),Ie=e=>et(e).map(r=>r/(1-.1*r));function Fe(e,r){let c=!1,o={...J,...r},p=e.querySelector(".eec-stage"),u=e.querySelector(".eec-status");e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),u&&(u.textContent="");let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),a.setAttribute("role","img"),a.setAttribute("aria-label","A burning eclipse: a dark disc ringed by fire."),p?.append(a);let t=null;try{t=p?a.getContext("webgl",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"high-performance"}):null}catch{t=null}let h=!1,d=null,D=()=>{h=!1,a.style.display="none",e.removeAttribute("data-ready"),e.setAttribute("data-fallback",""),u&&(u.textContent="The eclipse needs WebGL. Enable hardware acceleration and reload to see it.")},X=()=>{let n=(y,Ve)=>{let G=t.createShader(y);return t.shaderSource(G,Ve),t.compileShader(G),G},s=n(t.VERTEX_SHADER,Xe),m=n(t.FRAGMENT_SHADER,Qe),f=t.createProgram();if(t.attachShader(f,s),t.attachShader(f,m),t.bindAttribLocation(f,0,"a"),t.linkProgram(f),!t.getProgramParameter(f,t.LINK_STATUS)){console.warn(t.getShaderInfoLog(m)||t.getProgramInfoLog(f)),D();return}t.useProgram(f),d=Object.fromEntries(Ze.map(y=>[y,t.getUniformLocation(f,y)])),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),h=!0,a.style.display="block",e.removeAttribute("data-fallback"),u&&(u.textContent="")};t?X():D();let z=matchMedia("(prefers-reduced-motion: reduce)"),S={passive:!0},H=Math.min(window.devicePixelRatio||1,1.5),Q=.5,v=Math.min(1,H),l={avg:16.7,n:0,slow:0,fast:0,ceiling:H,ceilingUntil:0,probe:null,capUntil:0,capWait:3e4},$e=(n,s)=>{if(++l.n<30)return!1;if(l.avg+=(Math.min(n,100)-l.avg)*.08,l.probe){if(l.n-l.probe.n<45)return!1;let{scale:m,avg:f}=l.probe;if(l.probe=null,l.avg>f*.88)return v=m,l.capUntil=s+l.capWait,l.capWait=Math.min(l.capWait*2,3e5),!0}if(l.avg>25&&s>l.capUntil)return l.fast=0,++l.slow>20&&v>Q?(l.probe={scale:v,avg:l.avg,n:l.n},l.ceiling=v,l.ceilingUntil=s+2e4,v=Math.max(Q,v*.85),l.slow=0,!0):!1;if(l.slow=Math.max(0,l.slow-1),l.avg<18.5){let m=Math.min(H,v*1.1);if(++l.fast>90&&m>v+.01&&(s>l.ceilingUntil||m<l.ceiling))return v=m,l.fast=0,!0}else l.fast=0;return!1},x={w:1,h:1,cx:0,topYCss:0,unitCss:500,arcY:0},C=()=>{let n=Math.max(1,e.clientWidth),s=Math.max(1,e.clientHeight);a.width=Math.max(1,Math.round(n*v)),a.height=Math.max(1,Math.round(s*v));let m=Math.min(n,s)*o.size,f=s/2-m;Object.assign(x,{w:n,h:s,cx:n/2,topYCss:f,unitCss:m/I,arcY:(s-f)*v})},V={bg:[0,0,0],disc:[0,0,0]},Z=()=>{V={bg:Ie(o.background),disc:Ie(o.disc)}},b=0,O=0,ee=!0,te=8,ne=8,M=0,oe=0,i={tx:0,ty:0,x:0,y:0,on:0,onT:0,vx:0,vy:0,lastMove:-1e9,ex:1e9,ey:1e9,et:-1e9,ri:0},ie=new Float32Array(12).fill(-100),re=-1e9,W=0,k={v:0},Y=()=>h&&ee&&!document.hidden&&!z.matches,se=()=>(o.pointerless||o.autoDemo)&&o.interactive&&e.dataset.hxPointer!=="real"&&!z.matches,ae=(n,s,m)=>{i.tx=n,i.ty=s,i.onT=1,i.lastMove=performance.now(),i.on<.05&&(i.x=n,i.y=s);let f=Math.hypot(n-i.ex,s-i.ey);(m||f>.07&&M-i.et>.14)&&(ie.set([n,s,M],i.ri++%4*3),i.ex=n,i.ey=s,i.et=M,re=M)},ce=()=>{i.onT=0},Be=n=>{let s=e.getBoundingClientRect(),m=(n.clientX-s.left)*x.w/(s.width||1),f=(n.clientY-s.top)*x.h/(s.height||1);return[(m-x.cx)/x.unitCss,(x.topYCss-f)/x.unitCss]},le=(n,s)=>{if(n.isTrusted&&(e.dataset.hxPointer="real"),!o.interactive||!Y())return;let[m,f]=Be(n);ae(m,f,s),g()},ue=n=>le(n,!1),me=n=>le(n,!0),_=()=>{ce(),g()},fe=n=>{!o.interactive||!Y()||(W+=Math.abs(n.deltaY)*(n.deltaMode===1?16:n.deltaMode===2?window.innerHeight:1),g())},De=n=>{if(se()){oe+=n;let y=oe*.55;ae(I*1.15*Math.sin(y),-I+I*1.15*Math.cos(y*.9+.6),!1)}performance.now()-i.lastMove>2600&&(i.onT=0);let s=i.x,m=i.y;i.x=A(i.x,i.tx,n,7),i.y=A(i.y,i.ty,n,7),i.on=A(i.on,i.onT,n,i.onT>i.on?5:1.6),n>0&&(i.vx=A(i.vx,(i.x-s)/n,n,6),i.vy=A(i.vy,(i.y-m)/n,n,6));let f=n>0?Math.min(W/n/(window.innerHeight||800),1.5):0;if(W=0,k.v=A(k.v,f,n,f>k.v?8:2.2),o.animate){let y=n*o.speed;te+=y,ne+=y*(1+k.v*1.6+Math.min(Math.hypot(i.vx,i.vy),2)*.35*i.on)}M+=n},de=()=>!h||t.isContextLost()?!1:(t.viewport(0,0,a.width,a.height),t.uniform2f(d.uRes,a.width,a.height),t.uniform2f(d.uArc,a.width/2,x.arcY),t.uniform1f(d.uUnit,x.unitCss*v),t.uniform1f(d.uRadius,I),t.uniform1f(d.uTime,te),t.uniform1f(d.uFlow,ne),t.uniform1f(d.uClock,M),t.uniform2f(d.uMouse,i.x,i.y),t.uniform1f(d.uMouseOn,i.on),t.uniform2f(d.uMouseVel,i.vx,i.vy),t.uniform3fv(d.uPR,ie),t.uniform1f(d.uScrollVel,k.v),t.uniform3fv(d.uBg,V.bg),t.uniform3fv(d.uDisc,V.disc),t.uniform1f(d.uFlames,o.flames),t.uniform1f(d.uEmbers,o.embers),t.uniform1f(d.uRipples,o.ripples),t.drawArrays(t.TRIANGLES,0,3),e.setAttribute("data-ready",""),!0),He=()=>o.animate||o.interactive&&(se()||i.onT>0||i.on>.002||k.v>.002||M-re<1.5);function pe(n){if(b=0,c||!h)return;let s=O?n-O:1e3/60,m=Y();De(m?Math.min(s/1e3,.05):0),m&&$e(s,n)&&C(),de(),m&&He()?(O=n,b=requestAnimationFrame(pe)):O=0}let g=()=>{!c&&h&&!b&&(b=requestAnimationFrame(pe))},he=n=>{n.preventDefault(),b&&cancelAnimationFrame(b),b=0,D()},ve=()=>{c||(X(),h&&(C(),g()))};a.addEventListener("webglcontextlost",he),a.addEventListener("webglcontextrestored",ve),e.addEventListener("pointermove",ue,S),e.addEventListener("pointerdown",me,S),e.addEventListener("pointercancel",_,S),e.addEventListener("pointerleave",_,S),e.addEventListener("wheel",fe,S),z.addEventListener?.("change",g),document.addEventListener("visibilitychange",g);let ge=typeof ResizeObserver=="function"?new ResizeObserver(()=>{C(),de(),g()}):null;ge?.observe(e);let be=typeof IntersectionObserver=="function"?new IntersectionObserver(n=>{ee=n.some(s=>s.isIntersecting),g()}):null;be?.observe(e),Z(),C(),g();let ye=()=>{c||(c=!0,b&&cancelAnimationFrame(b),b=0,a.removeEventListener("webglcontextlost",he),a.removeEventListener("webglcontextrestored",ve),e.removeEventListener("pointermove",ue),e.removeEventListener("pointerdown",me),e.removeEventListener("pointercancel",_),e.removeEventListener("pointerleave",_),e.removeEventListener("wheel",fe),z.removeEventListener?.("change",g),document.removeEventListener("visibilitychange",g),ge?.disconnect(),be?.disconnect(),t?.getExtension("WEBGL_lose_context")?.loseContext(),a.remove(),e.removeAttribute("data-ready"),e.removeAttribute("data-fallback"),u&&(u.textContent=""))};return ye.update=n=>{if(c)return;let s=o.size;o={...o,...n},o.interactive||ce(),Z(),o.size!==s&&C(),g()},ye}var E=w(P()),F=(e,r,c,o)=>typeof e=="number"&&Number.isFinite(e)?Math.min(c,Math.max(r,e)):o;function tt(e){let r=J;return{size:F(e.size,.16,.36,r.size),flames:F(e.flames,.4,1.6,r.flames),embers:F(e.embers,0,2,r.embers),ripples:F(e.ripples,0,2,r.ripples),background:e.background??r.background,disc:e.disc??r.disc,speed:F(e.speed,.2,2,r.speed),animate:!e.paused,interactive:e.interactive??!0}}var nt=`
.eec-viewport{position:relative;box-sizing:border-box;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:size;touch-action:manipulation}
.eec-stage{position:absolute;inset:0}
.eec-viewport[data-fallback] .eec-stage::before{content:"";position:absolute;left:50%;top:50%;width:60cqmin;height:60cqmin;transform:translate(-50%,-50%);border-radius:50%;background:var(--eec-disc,#010102);box-shadow:0 0 0 2px #ffd2a0,0 0 18px 6px #ff5a1f,0 0 90px 24px rgba(255,90,31,.35)}
.eec-status{position:absolute;inset:0;display:grid;place-items:center;padding:24px;color:#b4b4bc;font:14px/1.5 system-ui,sans-serif;text-align:center;pointer-events:none}
.eec-status:empty{display:none}
`;function ze({className:e,style:r,...c}){let o=(0,R.useRef)(null),p=(0,R.useRef)(null),u=tt(c),a=(0,R.useRef)(u),t=JSON.stringify(u);return(0,R.useEffect)(()=>{a.current=u,p.current?.update(u)},[t]),(0,R.useEffect)(()=>{let h=Fe(o.current,a.current);return p.current=h,()=>{h(),p.current=null}},[]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("style",{href:"hx-drops-ember-eclipse",precedence:"default",children:nt}),(0,E.jsxs)("div",{ref:o,className:e?`eec-viewport ${e}`:"eec-viewport",style:{background:u.background,"--eec-disc":u.disc,...r},children:[(0,E.jsx)("div",{className:"eec-stage"}),(0,E.jsx)("span",{className:"eec-status",role:"status"})]})]})}var B=w(P()),_e=document.querySelector(".burger"),ot=(0,$.createRoot)(_e);function qe(){ot.render((0,B.jsx)(Te,{size:28,open:_e.getAttribute("aria-expanded")==="true"}))}qe();document.addEventListener("navstate",qe);var it=document.querySelector(".time .dot");it.replaceWith(Object.assign(document.createElement("span"),{id:"status"}));(0,$.createRoot)(document.getElementById("status")).render((0,B.jsx)(Re,{className:"dot"}));var Ne=document.getElementById("eclipse"),rt=(0,$.createRoot)(Ne),Ue=!1;function K(){rt.render(Ue&&document.body.classList.contains("play")&&!document.hidden?(0,B.jsx)(ze,{background:"#030c11",disc:"#030c11",size:.29,speed:.5,flames:.55,interactive:!!document.querySelector(".walk")}):null)}new IntersectionObserver(([e])=>{Ue=e.isIntersecting,K()},{rootMargin:"510px"}).observe(Ne);document.addEventListener("motion",K);document.addEventListener("visibilitychange",K);var Oe=document.getElementById("cases");if(Oe){let e=new IntersectionObserver(([r])=>{r.isIntersecting&&(e.disconnect(),import("./shared-SDQGG2QW.js").catch(()=>{}))},{rootMargin:"1400px 0px"});e.observe(document.querySelector(".asagiri")||Oe)}var U=document.querySelector(".passage");if(U){let c=function(){scrollY<=0||scrollY>innerHeight||(r=!0,o())},o=function(){r&&!e&&document.body.classList.contains("play")&&innerHeight>660&&(e=!0,p.disconnect(),window.removeEventListener("scroll",c),document.removeEventListener("motion",o),window.removeEventListener("resize",o),import("./shared-RJGSXA2J.js").then(({enterAlley:u})=>u(U)).catch(()=>{}))};import("./shared-CUNEYGR7.js"),import("./shared-OXBWZPCN.js"),import("./shared-DUHJHXJC.js").catch(()=>{});let e=!1,r=!1,p=new IntersectionObserver(u=>{r=u.some(a=>a.isIntersecting)||document.querySelector(".walk").matches(":target"),o()},{rootMargin:"320px 0px"});if(performance.getEntriesByName("bh:arrival","mark").length){let u=()=>document.dispatchEvent(new Event("bh:foyer"));if(innerHeight>660&&window.DecompressionStream){import("./shared-RJGSXA2J.js").then(({primeStreet:t})=>e?void 0:t(U)).then(u,u);let a=()=>{e||document.hidden||location.hash||scrollY>innerHeight||matchMedia("(prefers-reduced-motion: reduce)").matches||(r=!0,o())};if(document.documentElement.dataset.dusk){let t=()=>{document.removeEventListener("bh:prepared",t),document.removeEventListener("bh:reveal",t),document.removeEventListener("bh:opened",t),requestAnimationFrame(a)};document.addEventListener("bh:prepared",t),document.addEventListener("bh:reveal",t),document.addEventListener("bh:opened",t)}else requestAnimationFrame(a)}else u()}p.observe(U),p.observe(document.querySelector(".walk")),window.addEventListener("scroll",c,{passive:!0}),document.addEventListener("motion",o),window.addEventListener("resize",o)}
