import{d as N,e as L}from"./shared-Y6YDRSNI.js";import{a as H}from"./shared-C3IYSLBJ.js";import{d as m,e as _,f as C,h as M,k}from"./shared-ZMV54YL2.js";import{b as A}from"./shared-3OPQS63N.js";import"./shared-IYJCGE7K.js";import"./shared-6CDQB77H.js";import{a as y,b as h}from"./shared-C6GLQ7LS.js";import"./shared-EECBECA3.js";import{c as a}from"./shared-UMM5QLAE.js";var F=a(A()),f=a(y());var b=a(y()),o=a(h());function S({as:i="div",interactive:t,selected:s,className:r,children:p,...l}){let v=["div","section","article","li"].includes(i)?i:"div",d=b.Children.toArray(p),c=u=>(0,b.isValidElement)(u)&&u.type===G,n=d.filter(u=>!c(u)),g=d.filter(c);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("style",{href:"ui-card",precedence:"default",children:U}),(0,o.jsxs)(v,{className:["ui-crd",r].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":s?"":void 0,...l,children:[n.length>0&&(0,o.jsx)("div",{className:"ui-crd__card",children:n}),g]})]})}function z({className:i,...t}){return(0,o.jsx)("div",{className:["ui-crd__body",i].filter(Boolean).join(" "),...t})}function G({className:i,...t}){return(0,o.jsx)("div",{className:["ui-crd__foot",i].filter(Boolean).join(" "),...t})}var U=`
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
`;var B=a(y());var w=a(h());function W({children:i,max:t=12,glare:s=!0,className:r}){let p=(0,B.useRef)(null),l=M(),v=L(),d=!l&&v&&t>0,c=m(0),n=m(0),g=m(50),u=m(50),V=C(c,N),K=C(n,N),$=T=>{let R=p.current;if(!R||!d)return;let x=R.getBoundingClientRect(),P=(T.clientX-x.left)/x.width,E=(T.clientY-x.top)/x.height;n.set((P-.5)*t),c.set((.5-E)*t),g.set(P*100),u.set(E*100)},j=()=>{c.set(0),n.set(0)},D=_`perspective(1000px) rotateX(${V}deg) rotateY(${K}deg)`,O=_`radial-gradient(circle at ${g}% ${u}%, var(--foreground), transparent 50%)`;return(0,w.jsxs)(k.div,{ref:p,onMouseMove:$,onMouseLeave:j,style:{transform:D,transformStyle:"preserve-3d"},className:H("relative overflow-hidden rounded-2xl will-change-transform",r),children:[i,s&&d?(0,w.jsx)(k.div,{"aria-hidden":!0,style:{background:O},className:"pointer-events-none absolute inset-0 opacity-15"}):null]})}var e=a(h()),X=[{slug:"hotaru",image:"ramen",title:["\u9EBA\u5C4B\u307B\u305F\u308B","Menya Hotaru"],category:["\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97","Late-night ramen"]},{slug:"kaede-kettle",image:"coffee",title:["Kaede & Kettle","Kaede & Kettle"],category:["\u30CF\u30F3\u30C9\u30C9\u30EA\u30C3\u30D7\u73C8\u7432\u5E97","Hand-drip caf\xE9"]}];function Y({project:i,lang:t,motion:s}){let[r,p]=(0,f.useState)(!1),{slug:l,image:v,title:d,category:c}=i,n="work/"+l+"/index.html";return(0,e.jsx)(S,{as:"article",className:"case",children:(0,e.jsxs)(z,{children:[(0,e.jsx)(W,{max:s?7:0,className:"tilt",glare:s,children:(0,e.jsxs)("div",{className:"cover","data-preview":r,children:[(0,e.jsxs)("a",{href:n,tabIndex:-1,"aria-label":d[t],children:[(0,e.jsx)("img",{className:"cover-shot",loading:"lazy",decoding:"async",src:"assets/bh/"+v+".webp",width:"1536",height:"1024",alt:""}),(0,e.jsxs)("div",{className:"mockups","aria-hidden":"true",children:[(0,e.jsx)("img",{className:"wide-shot",src:"assets/shots/"+l+"-desk.webp",width:"1200",height:"750",alt:""}),(0,e.jsx)("img",{className:"thin-shot",src:"assets/shots/"+l+"-phone.webp",width:"520",height:"1125",alt:""})]})]}),(0,e.jsxs)("button",{type:"button",className:"switch-art","aria-label":(r?t?"Show photo":"\u5199\u771F\u306B\u623B\u308B":t?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B")+" \xB7 "+d[t],"aria-pressed":r,onClick:()=>p(!r),children:[(0,e.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:r?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),(0,e.jsx)("circle",{cx:"9",cy:"9",r:"1.6"}),(0,e.jsx)("path",{d:"m3 17 6-4 3 2 4-5 5 6"})]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("path",{d:"M12 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2M5 20h7M9 17v3"}),(0,e.jsx)("rect",{x:"15",y:"10",width:"7",height:"11",rx:"1"})]})}),r?t?"Show photo":"\u5199\u771F\u306B\u623B\u308B":t?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B"]})]})}),(0,e.jsx)("div",{className:"caption",children:(0,e.jsxs)("div",{children:[(0,e.jsxs)("small",{children:[c[t],"\u3000/\u3000",t?"Concept":"\u30B3\u30F3\u30BB\u30D7\u30C8"]}),(0,e.jsx)("h3",{children:(0,e.jsxs)("a",{href:n,children:[d[t],(0,e.jsx)("svg",{width:"26",height:"26","aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:(0,e.jsx)("path",{d:"M4 20 20 4M4 4h16v16"})})]})})]})})]})})}function q(){let i=()=>({lang:document.documentElement.lang==="ja"?0:1,motion:document.body.classList.contains("play")}),[t,s]=(0,f.useState)(i);return(0,f.useEffect)(()=>{let r=()=>s(i());return document.addEventListener("langchange",r),document.addEventListener("motion",r),()=>{document.removeEventListener("langchange",r),document.removeEventListener("motion",r)}},[]),X.map(r=>(0,e.jsx)(Y,{project:r,...t},r.slug))}var I=document.getElementById("cases");I&&(0,F.createRoot)(I).render((0,e.jsx)(q,{}));
