import{d as K,e as D}from"./shared-Y6YDRSNI.js";import{a as G}from"./shared-C3IYSLBJ.js";import{d as S,e as O,f as j,h as Y,k as F}from"./shared-ZMV54YL2.js";import{b as oe}from"./shared-3OPQS63N.js";import"./shared-IYJCGE7K.js";import"./shared-6CDQB77H.js";import{a as I,b as M}from"./shared-C6GLQ7LS.js";import"./shared-EECBECA3.js";import{c as m}from"./shared-UMM5QLAE.js";function X(a){let t=a.querySelector(".asagiri-stage"),n=[...a.querySelectorAll(".asagiri-shot")],r=n.map(o=>o.querySelector(".asagiri-copy")),f=n.map(o=>o.querySelector(".asagiri-image")),h=a.querySelector(".asagiri-index"),i=[...h.querySelectorAll("button")],d=a.querySelector("svg g"),s=a.querySelector(".asagiri-clock span"),u=h.querySelector("i"),v=document.createElement("div");v.className="asagiri-dawn",n[1].before(v),v.append(n[1]);let c=document.createElement("div");c.className="asagiri-rim",c.ariaHidden="true";let V=ne(c),L=c.querySelector(".asagiri-sun"),B=c.querySelector(".asagiri-route");v.after(c);let k=-1,R=-1,T=-1,b=0,_=!1,l=o=>{let p=Math.min(1,Math.max(0,o));return p*p*(3-2*p)},C=o=>String(o).padStart(2,"0");function w(o){if(o===R)return;R=o;let p=+(o>=.5);p!==k&&(n.forEach((ie,A)=>{ie.inert=A!==p,i[A].setAttribute("aria-pressed",String(A===p))}),k=p);let N=l((o-.11)/.78),y=Math.round(420*N);y!==T&&(T=y,s.textContent=C(Math.floor(y/60))+":"+C(y%60)),d.style.transform="rotate("+210*N+"deg)",u.style.transform="scaleX("+Math.max(.025,N)+")";let H=l((o-.32)/.36);v.style.transform="translate3d(0,"+100*(1-H)+"%,0)";let x=l((o-.3)/.4);c.hidden=x===0||x===1,c.style.opacity=l(Math.min(1,x*5,(1-x)*5)),c.style.transform="translate3d(0, "+(58-15*x)+"%, 0)",B.style.opacity=l((.115-Math.abs(o-.5))/.06),L.style.transform="translateY("+(72-x*74)+"%)",V.style.transform="translate("+(x*1290-290)+"px, 209px)",n[1].style.transform="translate3d(0,"+-115*(1-H)+"%,0)",v.style.visibility=H===0?"hidden":"visible";let $=l((o-.21)/.17),q=l((o-.615)/.105);r[0].inert!==$>.6&&(r[0].inert=$>.6),r[1].inert!==q<.4&&(r[1].inert=q<.4),r[0].style.opacity=1-$,r[1].style.opacity=q,r[0].style.transform="translate3d(0,"+-22*$+"px,0)",r[1].style.transform="translate3d(0,"+22*(1-q)+"px,0)",f[0].style.transform="scale("+(1.115-.115*l(o/.65))+")",f[1].style.transform="scale("+(1.12-.12*l((o-.36)/.64))+")"}function Z(){b=0;let o=a.offsetHeight-t.offsetHeight;if(o<1)return w(Math.max(0,k));let p=a.getBoundingClientRect().top;w(Math.min(1,Math.max(0,-p/o)))}function W(){!b&&_&&(b=requestAnimationFrame(Z))}new IntersectionObserver(([o])=>{_=o.isIntersecting,W()}).observe(a),new ResizeObserver(W).observe(a),window.addEventListener("scroll",W,{passive:!0}),i.forEach((o,p)=>o.addEventListener("click",N=>{let y=a.offsetHeight-t.offsetHeight;if(y<1)return w(p);let H=scrollY+a.getBoundingClientRect().top+y*p;window.scrollTo({top:H,behavior:N.detail===0?"instant":"smooth"})})),h.hidden=n[1].hidden=!1,Z()}function ne(a){let t=document.createElement("div");t.className="asagiri-town",a.append(t);let n=(i,d)=>Array.from({length:i},(s,u)=>d(u)).join(""),r=n(46,i=>{let d=i*22,s=206-i*19%29;return`M${d} 236V${s}h2l9 -5 9 5h2V236z`}),f=n(5,i=>{let d=706-i*2,s=110+i*16;return`M${d} ${s}Q715 ${s+3} 730 ${s-11}Q745 ${s+3} ${1460-d} ${s}l-5 5h-8v13h-${22+i*4}v-13h-8z`}),h=n(5,i=>`<g transform="translate(${i*55} 0)">
    <path d="M0 0v-12q0-2 2-2h49q2 0 2 2V0z M12-14v-2h20v2"/>
    <path d="M3 -9H51" stroke="#ffdfa1" stroke-dasharray="3 2 5 1 5 1 5 2" stroke-width="5"/>
    <path d="M1 -4H52" stroke="#a83c31" stroke-width="2"/></g>`);return t.innerHTML=`<div class="asagiri-sun"></div><svg viewBox="0 0 1000 380" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="asaWater" x2="0" y2="1">
        <stop stop-color="#081622"/><stop offset="1" stop-color="#061421" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path fill="#fff0b0" opacity=".36" d="M393 66h92l-32 1zm117 18h146l-70 2zm-49 18h116l-74 1zM331 97h110l-42 2z"/>
    <path d="M319 84q5-1 8 3q2-6 7-6M338 66q8-2 12 4q4-8 11-7M361 77q4-2 7 2q2-4 6-4" stroke="#803737" fill="none" stroke-width="1.2"/>
    <path fill="#943f43" opacity=".53" d="M0 220V126l38 8 33-14 19 5 42-19 30 18 42-7 55 18 39 5 28 11 42-12 21 3 22 9 44-6 44 14 67-8 43-16 29 4 25-8 24-19 60 17 42-9 12 4 34-18 17 3 17-11 60 14 68-29H1000V220Z"/>
    <path fill="#582937" opacity=".8" d="M0 220V147l82-2 28-14 30 3 46 21 46-5 26 12 39-2 26 10 54-5 50 6 46-7 36 12 52-11 33 4 19-9 49 2 24-11 22 1 39-8 20-10 45 4 38-17 33 4 22 8 78-27 42-1 48 10H1000V220Z"/>
    <g fill="#28202b">
      <path d="M0 228V157h63v-11h16v6h12v10h25v-24h25v35h16v-57h4v-4h10v4h5v44h10v-29h29v32h15v14h73v-8h14v-10h8v36h15v-25h20v-30h12v32h13v13h42v22h170v-15h29v-8h30v-9h29v8h21v3h30v-9h34v6h50v-22h53v-17h11v-7h25v29h65v-31h51V228Z"/>
      <path d="M270 65v17m-4-1h8v11h-8zm-18 12h44l-5 5v10h-8v20h4v15h-4l14 46h-8l-9-33h-12l-9 33h-8l14-46h-4v-15h4v-20h-8v-10ZM730 66v108" stroke="#28202b" stroke-width="2"/>
      <path d="${f}"/>
      <path d="M257 101h27M262 134h18M310 174h8M113 177h44M65 158h11M165 131h7M695 183h16M760 182h8M930 162h47" stroke="#ef9b57" stroke-width="3" stroke-dasharray="4 2"/>
      <path d="M728 83h4M728 88h4M727 93h6" stroke="#28202b" stroke-width="2"/>
    </g>
    <path d="${r}" fill="#101825"/>
    <path d="M0 227H1000V380H0z" fill="url(#asaWater)"/>
    <path d="M0 220H1000M-8 230H1000M-13 239H1000" stroke="#ffc087" opacity=".21" stroke-dasharray="2 7 11 15 4 1 2 14 2 3 7 6 2 9 5 3" stroke-width="1.5"/>
    <path d="${n(27,i=>`M${500+Math.sin(7.5*i)*21-(100-3*i)*.5} ${247+3*i}h${96-3*i}l-${11+i} 1z`)}" fill="#ffb982" opacity=".28"/>
    <path fill="#ffd5a1" opacity=".36" d="M434 237h126l-71 2zm18 8h85l-30 2zm44 8h44l-33 2zm-18 7h44l-35 2z"/>
    <g fill="#05101a">
      <path d="M0 209h1000v7H0Z${n(12,i=>`M${i*90-2} 216h25l-8 9v32h-9v-32z`)}"/>
      <g class="asagiri-train">${h}<path d="M274 0v-14q9 0 12 14Z"/><path d="M284-4h6" stroke="#fff5c3" stroke-width="3"/></g>
    </g>
  </svg>
  <div class="asagiri-route">
    <span lang="ja">\u5927\u962A<small>OSAKA</small></span><i></i>
    <span lang="ja">\u4EAC\u90FD<small>KYOTO</small></span>
  </div>`,t.querySelector(".asagiri-train")}var ae=m(oe()),z=m(I());var E=m(I()),g=m(M());function Q({as:a="div",interactive:t,selected:n,className:r,children:f,...h}){let i=["div","section","article","li"].includes(a)?a:"div",d=E.Children.toArray(f),s=c=>(0,E.isValidElement)(c)&&c.type===se,u=d.filter(c=>!s(c)),v=d.filter(s);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)("style",{href:"ui-card",precedence:"default",children:de}),(0,g.jsxs)(i,{className:["ui-crd",r].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":n?"":void 0,...h,children:[u.length>0&&(0,g.jsx)("div",{className:"ui-crd__card",children:u}),v]})]})}function U({className:a,...t}){return(0,g.jsx)("div",{className:["ui-crd__body",a].filter(Boolean).join(" "),...t})}function se({className:a,...t}){return(0,g.jsx)("div",{className:["ui-crd__foot",a].filter(Boolean).join(" "),...t})}var de=`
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
`;var J=m(I());var P=m(M());function ee({children:a,max:t=12,glare:n=!0,className:r}){let f=(0,J.useRef)(null),h=Y(),i=D(),d=!h&&i&&t>0,s=S(0),u=S(0),v=S(50),c=S(50),V=j(s,K),L=j(u,K),B=b=>{let _=f.current;if(!_||!d)return;let l=_.getBoundingClientRect(),C=(b.clientX-l.left)/l.width,w=(b.clientY-l.top)/l.height;u.set((C-.5)*t),s.set((.5-w)*t),v.set(C*100),c.set(w*100)},k=()=>{s.set(0),u.set(0)},R=O`perspective(1000px) rotateX(${V}deg) rotateY(${L}deg)`,T=O`radial-gradient(circle at ${v}% ${c}%, var(--foreground), transparent 50%)`;return(0,P.jsxs)(F.div,{ref:f,onMouseMove:B,onMouseLeave:k,style:{transform:R,transformStyle:"preserve-3d"},className:G("relative overflow-hidden rounded-2xl will-change-transform",r),children:[a,n&&d?(0,P.jsx)(F.div,{"aria-hidden":!0,style:{background:T},className:"pointer-events-none absolute inset-0 opacity-15"}):null]})}var e=m(M()),ce=[{slug:"hotaru",image:"ramen",title:["\u9EBA\u5C4B\u307B\u305F\u308B","Menya Hotaru"],category:["\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97","Late-night ramen"]},{slug:"kaede-kettle",image:"coffee",title:["Kaede & Kettle","Kaede & Kettle"],category:["\u30CF\u30F3\u30C9\u30C9\u30EA\u30C3\u30D7\u73C8\u7432\u5E97","Hand-drip caf\xE9"]}];function le({project:a,lang:t,motion:n}){let[r,f]=(0,z.useState)(!1),{slug:h,image:i,title:d,category:s}=a,u="work/"+h+"/index.html";return(0,e.jsx)(Q,{as:"article",className:"case",children:(0,e.jsxs)(U,{children:[(0,e.jsx)(ee,{max:n?7:0,className:"tilt",glare:n,children:(0,e.jsxs)("div",{className:"cover","data-preview":r,children:[(0,e.jsxs)("a",{href:u,tabIndex:-1,"aria-label":d[t],children:[(0,e.jsx)("img",{className:"cover-shot",loading:"lazy",decoding:"async",src:"assets/bh/"+i+".webp",width:"1536",height:"1024",alt:""}),(0,e.jsxs)("div",{className:"mockups","aria-hidden":"true",children:[(0,e.jsx)("img",{className:"wide-shot",src:"assets/shots/"+h+"-desk.webp",width:"1200",height:"750",alt:""}),(0,e.jsx)("img",{className:"thin-shot",src:"assets/shots/"+h+"-phone.webp",width:"520",height:"1125",alt:""})]})]}),(0,e.jsxs)("button",{type:"button",className:"switch-art","aria-label":(r?t?"Show photo":"\u5199\u771F\u306B\u623B\u308B":t?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B")+" \xB7 "+d[t],"aria-pressed":r,onClick:()=>f(!r),children:[(0,e.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:r?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),(0,e.jsx)("circle",{cx:"9",cy:"9",r:"1.6"}),(0,e.jsx)("path",{d:"m3 17 6-4 3 2 4-5 5 6"})]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("path",{d:"M12 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2M5 20h7M9 17v3"}),(0,e.jsx)("rect",{x:"15",y:"10",width:"7",height:"11",rx:"1"})]})}),r?t?"Show photo":"\u5199\u771F\u306B\u623B\u308B":t?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B"]})]})}),(0,e.jsx)("div",{className:"caption",children:(0,e.jsxs)("div",{children:[(0,e.jsxs)("small",{children:[s[t],"\u3000/\u3000",t?"Concept":"\u30B3\u30F3\u30BB\u30D7\u30C8"]}),(0,e.jsx)("h3",{children:(0,e.jsxs)("a",{href:u,children:[d[t],(0,e.jsx)("svg",{width:"26",height:"26","aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:(0,e.jsx)("path",{d:"M4 20 20 4M4 4h16v16"})})]})})]})})]})})}function he(){let a=()=>({lang:document.documentElement.lang==="ja"?0:1,motion:document.body.classList.contains("play")}),[t,n]=(0,z.useState)(a);return(0,z.useEffect)(()=>{let r=()=>n(a());return document.addEventListener("langchange",r),document.addEventListener("motion",r),()=>{document.removeEventListener("langchange",r),document.removeEventListener("motion",r)}},[]),ce.map(r=>(0,e.jsx)(le,{project:r,...t},r.slug))}var te=document.getElementById("cases");te&&(0,ae.createRoot)(te).render((0,e.jsx)(he,{}));var re=document.querySelector(".asagiri");re&&X(re);
