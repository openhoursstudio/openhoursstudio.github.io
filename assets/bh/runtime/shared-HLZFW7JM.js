import{d as V,e as j}from"./shared-Y6YDRSNI.js";import{a as $}from"./shared-C3IYSLBJ.js";import{d as E,e as A,f as F,h as K,k as O}from"./shared-ZMV54YL2.js";import{b as te}from"./shared-3OPQS63N.js";import"./shared-IYJCGE7K.js";import"./shared-6CDQB77H.js";import{a as W,b as C}from"./shared-C6GLQ7LS.js";import"./shared-EECBECA3.js";import{c as h}from"./shared-UMM5QLAE.js";function D(i){let a=i.querySelector(".asagiri-stage"),o=[...i.querySelectorAll(".asagiri-shot")],t=o.map(r=>r.querySelector(".asagiri-copy")),f=o.map(r=>r.querySelector(".asagiri-image")),c=i.querySelector(".asagiri-index"),g=[...c.querySelectorAll("button")],l=i.querySelector("svg g"),p=i.querySelector(".asagiri-clock span"),u=c.querySelector("i"),d=document.createElement("div");d.className="asagiri-dawn",o[1].before(d),d.append(o[1]);let n=document.createElement("div");n.className="asagiri-rim",n.ariaHidden="true",d.after(n);let k=-1,T=-1,P=-1,N=0,H=!1,v=r=>{let s=Math.min(1,Math.max(0,r));return s*s*(3-2*s)},M=r=>String(r).padStart(2,"0");function w(r){if(r===T)return;T=r;let s=+(r>=.5);s!==k&&(o.forEach((ee,I)=>{ee.inert=I!==s,g[I].setAttribute("aria-pressed",String(I===s))}),k=s);let R=v((r-.11)/.78),y=Math.round(420*R);y!==P&&(P=y,p.textContent=M(Math.floor(y/60))+":"+M(y%60)),l.style.transform="rotate("+210*R+"deg)",u.style.transform="scaleX("+Math.max(.025,R)+")";let b=v((r-.24)/.52);d.style.transform="translate3d(0,"+100*(1-b)+"%,0)",n.style.transform=d.style.transform,n.style.opacity=Math.min(1,b*7,(1-b)*7),o[1].style.transform="translate3d(0,"+-115*(1-b)+"%,0)",d.style.visibility=b===0?"hidden":"visible";let q=v((r-.21)/.17),L=v((r-.5)/.18);t[0].inert!==q>.6&&(t[0].inert=q>.6),t[1].inert!==L<.4&&(t[1].inert=L<.4),t[0].style.opacity=1-q,t[1].style.opacity=L,t[0].style.transform="translate3d(0,"+-22*q+"px,0)",t[1].style.transform="translate3d(0,"+22*(1-L)+"px,0)",f[0].style.transform="scale("+(1.115-.115*v(r/.65))+")",f[1].style.transform="scale("+(1.12-.12*v((r-.36)/.64))+")"}function x(){N=0;let r=i.offsetHeight-a.offsetHeight;if(r<1)return w(Math.max(0,k));let s=i.getBoundingClientRect().top;w(Math.min(1,Math.max(0,-s/r)))}function _(){!N&&H&&(N=requestAnimationFrame(x))}new IntersectionObserver(([r])=>{H=r.isIntersecting,_()}).observe(i),new ResizeObserver(_).observe(i),window.addEventListener("scroll",_,{passive:!0}),g.forEach((r,s)=>r.addEventListener("click",R=>{let y=i.offsetHeight-a.offsetHeight;if(y<1)return w(s);let b=scrollY+i.getBoundingClientRect().top+y*s;window.scrollTo({top:b,behavior:R.detail===0?"instant":"smooth"})})),c.hidden=o[1].hidden=!1,x()}var Z=h(te()),S=h(W());var B=h(W()),m=h(C());function X({as:i="div",interactive:a,selected:o,className:t,children:f,...c}){let g=["div","section","article","li"].includes(i)?i:"div",l=B.Children.toArray(f),p=n=>(0,B.isValidElement)(n)&&n.type===re,u=l.filter(n=>!p(n)),d=l.filter(p);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("style",{href:"ui-card",precedence:"default",children:ie}),(0,m.jsxs)(g,{className:["ui-crd",t].filter(Boolean).join(" "),"data-interactive":a?"":void 0,"data-selected":o?"":void 0,...c,children:[u.length>0&&(0,m.jsx)("div",{className:"ui-crd__card",children:u}),d]})]})}function Y({className:i,...a}){return(0,m.jsx)("div",{className:["ui-crd__body",i].filter(Boolean).join(" "),...a})}function re({className:i,...a}){return(0,m.jsx)("div",{className:["ui-crd__foot",i].filter(Boolean).join(" "),...a})}var ie=`
/* Colors as variables \u2013 override them on .ui-crd (see Theming in the docs) */
.ui-crd {
  --ui-crd-tray: var(--aui-subtle, #f0f0f0);
  --ui-crd-tray-selected: #e6e6e6;
  --ui-crd-surface: var(--aui-surface, #ffffff);
  --ui-crd-strong: var(--aui-ink, #171717);
  --ui-crd-ink: var(--aui-ink, #404040);
  --ui-crd-muted: var(--aui-muted, #6b6b6b);
  --ui-crd-faint: #8f8f8f;
  --ui-crd-line: var(--aui-border, #ececec);
  --ui-crd-line-strong: var(--aui-border-strong, #d9d9d9);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px -1px rgba(0, 0, 0, 0.08);
  --ui-crd-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crd-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  --ui-crd-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 4px;
  border-radius: var(--ui-crd-radius);
  background: var(--ui-crd-tray);
  color: var(--ui-crd-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: background-color 160ms ease;
}
.ui-crd *, .ui-crd *::before, .ui-crd *::after { box-sizing: border-box; }

/* The white card on the tray */
.ui-crd__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: var(--ui-crd-pad);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-crd-surface);
  box-shadow: var(--ui-crd-shadow);
  transition: box-shadow 160ms ease;
}

/* ----- Header: icon \xB7 title and quiet line \xB7 action ----- */
.ui-crd__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crd__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crd-muted); }
.ui-crd__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crd__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crd__title { margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; letter-spacing: -0.01em; color: var(--ui-crd-strong); overflow-wrap: anywhere; }
.ui-crd__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crd-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it \u2013 a 32px button reaches 6px above and below */
.ui-crd__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content ----- */
.ui-crd__body { min-width: 0; overflow-wrap: anywhere; }

/* ----- Footer on the tray: text lines up with the card's text, a 32px button sits 6px from the tray's edges ----- */
.ui-crd__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 40px;
  padding-block: 4px 0;
  padding-inline: var(--ui-crd-pad) 2px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-crd-faint);
}
/* A footer alone, without a card above it */
.ui-crd__foot:first-child { padding-block: 0; }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crd[data-interactive] { cursor: pointer; }
.ui-crd[data-interactive]:hover .ui-crd__card { box-shadow: var(--ui-crd-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crd[data-interactive] .ui-crd__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crd[data-interactive] .ui-crd__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crd-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crd[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crd__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole tray, not the title text */
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible { outline: none; }
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crd-focus);
  outline-offset: 2px;
}

/* ----- Selected: a darker tray and a firmer edge, no colored ring ----- */
.ui-crd[data-selected] { background: var(--ui-crd-tray-selected); }
.ui-crd[data-selected] .ui-crd__card { box-shadow: 0 0 0 1px var(--ui-crd-line-strong), 0 1px 2px rgba(0, 0, 0, 0.04); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crd[data-interactive]:hover:not([data-selected]) .ui-crd__card { box-shadow: var(--ui-crd-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crd, .ui-crd__card { transition: none; }
}
/* Windows high contrast: shadows are dropped \u2013 a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crd__card { border: 1px solid CanvasText; }
  .ui-crd[data-selected] { outline: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crd {
  --ui-crd-tray: var(--aui-subtle, #111113);
  --ui-crd-tray-selected: #26262a;
  --ui-crd-surface: var(--aui-surface, #19191b);
  --ui-crd-strong: var(--aui-ink, #ededed);
  --ui-crd-ink: var(--aui-ink, #c8c8cc);
  --ui-crd-muted: var(--aui-muted, #a1a1a6);
  --ui-crd-faint: #8b8b92;
  --ui-crd-line: var(--aui-border, #2a2a2e);
  --ui-crd-line-strong: var(--aui-border-strong, #3a3a40);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crd-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var G=h(W());var z=h(C());function U({children:i,max:a=12,glare:o=!0,className:t}){let f=(0,G.useRef)(null),c=K(),g=j(),l=!c&&g&&a>0,p=E(0),u=E(0),d=E(50),n=E(50),k=F(p,V),T=F(u,V),P=M=>{let w=f.current;if(!w||!l)return;let x=w.getBoundingClientRect(),_=(M.clientX-x.left)/x.width,r=(M.clientY-x.top)/x.height;u.set((_-.5)*a),p.set((.5-r)*a),d.set(_*100),n.set(r*100)},N=()=>{p.set(0),u.set(0)},H=A`perspective(1000px) rotateX(${k}deg) rotateY(${T}deg)`,v=A`radial-gradient(circle at ${d}% ${n}%, var(--foreground), transparent 50%)`;return(0,z.jsxs)(O.div,{ref:f,onMouseMove:P,onMouseLeave:N,style:{transform:H,transformStyle:"preserve-3d"},className:$("relative overflow-hidden rounded-2xl will-change-transform",t),children:[i,o&&l?(0,z.jsx)(O.div,{"aria-hidden":!0,style:{background:v},className:"pointer-events-none absolute inset-0 opacity-15"}):null]})}var e=h(C()),ae=[{slug:"hotaru",image:"ramen",title:["\u9EBA\u5C4B\u307B\u305F\u308B","Menya Hotaru"],category:["\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97","Late-night ramen"]},{slug:"kaede-kettle",image:"coffee",title:["Kaede & Kettle","Kaede & Kettle"],category:["\u30CF\u30F3\u30C9\u30C9\u30EA\u30C3\u30D7\u73C8\u7432\u5E97","Hand-drip caf\xE9"]}];function oe({project:i,lang:a,motion:o}){let[t,f]=(0,S.useState)(!1),{slug:c,image:g,title:l,category:p}=i,u="work/"+c+"/index.html";return(0,e.jsx)(X,{as:"article",className:"case",children:(0,e.jsxs)(Y,{children:[(0,e.jsx)(U,{max:o?7:0,className:"tilt",glare:o,children:(0,e.jsxs)("div",{className:"cover","data-preview":t,children:[(0,e.jsxs)("a",{href:u,tabIndex:-1,"aria-label":l[a],children:[(0,e.jsx)("img",{className:"cover-shot",loading:"lazy",decoding:"async",src:"assets/bh/"+g+".webp",width:"1536",height:"1024",alt:""}),(0,e.jsxs)("div",{className:"mockups","aria-hidden":"true",children:[(0,e.jsx)("img",{className:"wide-shot",src:"assets/shots/"+c+"-desk.webp",width:"1200",height:"750",alt:""}),(0,e.jsx)("img",{className:"thin-shot",src:"assets/shots/"+c+"-phone.webp",width:"520",height:"1125",alt:""})]})]}),(0,e.jsxs)("button",{type:"button",className:"switch-art","aria-label":(t?a?"Show photo":"\u5199\u771F\u306B\u623B\u308B":a?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B")+" \xB7 "+l[a],"aria-pressed":t,onClick:()=>f(!t),children:[(0,e.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:t?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),(0,e.jsx)("circle",{cx:"9",cy:"9",r:"1.6"}),(0,e.jsx)("path",{d:"m3 17 6-4 3 2 4-5 5 6"})]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("path",{d:"M12 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2M5 20h7M9 17v3"}),(0,e.jsx)("rect",{x:"15",y:"10",width:"7",height:"11",rx:"1"})]})}),t?a?"Show photo":"\u5199\u771F\u306B\u623B\u308B":a?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B"]})]})}),(0,e.jsx)("div",{className:"caption",children:(0,e.jsxs)("div",{children:[(0,e.jsxs)("small",{children:[p[a],"\u3000/\u3000",a?"Concept":"\u30B3\u30F3\u30BB\u30D7\u30C8"]}),(0,e.jsx)("h3",{children:(0,e.jsxs)("a",{href:u,children:[l[a],(0,e.jsx)("svg",{width:"26",height:"26","aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:(0,e.jsx)("path",{d:"M4 20 20 4M4 4h16v16"})})]})})]})})]})})}function ne(){let i=()=>({lang:document.documentElement.lang==="ja"?0:1,motion:document.body.classList.contains("play")}),[a,o]=(0,S.useState)(i);return(0,S.useEffect)(()=>{let t=()=>o(i());return document.addEventListener("langchange",t),document.addEventListener("motion",t),()=>{document.removeEventListener("langchange",t),document.removeEventListener("motion",t)}},[]),ae.map(t=>(0,e.jsx)(oe,{project:t,...a},t.slug))}var J=document.getElementById("cases");J&&(0,Z.createRoot)(J).render((0,e.jsx)(ne,{}));var Q=document.querySelector(".asagiri");Q&&D(Q);
