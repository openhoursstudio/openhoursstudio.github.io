import{d as Q,e as ie}from"./shared-Y6YDRSNI.js";import{a as re}from"./shared-C3IYSLBJ.js";import{d as $,e as F,f as D,h as ae,k as G}from"./shared-ZMV54YL2.js";import{b as ve}from"./shared-3OPQS63N.js";import"./shared-IYJCGE7K.js";import"./shared-6CDQB77H.js";import{a as j,b as w}from"./shared-C6GLQ7LS.js";import"./shared-EECBECA3.js";import{c as g}from"./shared-UMM5QLAE.js";function oe(t){let i=t.querySelector(".asagiri-stage"),s=[...t.querySelectorAll(".asagiri-shot")],e=s.map(o=>o.querySelector(".asagiri-copy")),y=s.map(o=>o.querySelector(".asagiri-image")),p=t.querySelector(".asagiri-index"),a=[...p.querySelectorAll("button")],c=t.querySelector("svg g"),d=t.querySelector(".asagiri-clock span"),m=p.querySelector("i"),v=m.parentElement,l=document.createElement("input");v.removeAttribute("aria-hidden"),l.type="range",l.min="0",l.max="1000",l.setAttribute("aria-label","\u8ECA\u7A93\u306E\u6642\u523B / Journey time"),v.append(l);let M=document.createElement("div");M.className="asagiri-dawn",s[1].before(M),M.append(s[1]);let h=document.createElement("div");h.className="asagiri-rim",h.ariaHidden="true";let Z=ge(h),L=h.querySelector(".asagiri-sun"),N=h.querySelector(".asagiri-route"),O=N.querySelector("b"),C=h.querySelector(".asagiri-glass"),q=[...h.querySelectorAll(".asa-grip")],_=h.querySelector(".asagiri-bank"),z=h.querySelector(".asagiri-birds"),T=h.querySelector(".asagiri-wires"),me=h.querySelector(".asagiri-glints");M.after(h);let V=-1,J=-1,U=-1,B=0,X=!1,x=o=>{let f=Math.min(1,Math.max(0,o));return f*f*(3-2*f)},ee=o=>String(o).padStart(2,"0");function K(o){if(o===J)return;J=o;let f=+(o>=.5);f!==V&&(s.forEach((fe,Y)=>{fe.inert=Y!==f,a[Y].setAttribute("aria-pressed",String(Y===f))}),V=f);let E=x((o-.11)/.78),k=Math.round(420*E);k!==U&&(U=k,d.textContent=ee(Math.floor(k/60))+":"+ee(k%60),l.setAttribute("aria-valuetext",d.textContent+" JST"),O.textContent=d.textContent),l.value=String(Math.round(o*1e3)),c.style.transform="rotate("+210*E+"deg)",m.style.transform="scaleX("+o+")";let S=x((o-.32)/.36);M.style.transform="translate3d(0,"+100*(1-S)+"%,0)";let u=x((o-.255)/.49);h.hidden=u===0||u===1,h.style.opacity=x(Math.min(1,u*5,(1-u)*5)),d.parentElement.style.opacity=1-x((.4-Math.abs(.5-u))/.18),h.style.transform="translate3d(0, "+(54-7*u)+"%, 0)",N.style.opacity=x((.115-Math.abs(o-.5))/.06),L.style.transform="translateY("+(72-u*74)+"%)",h.hidden||(Z.style.transform="translate("+(u*1290-290)+"px, 209px)",z.style.transform="translate("+(110*u-55)+"px,"+(36-52*u)+"px)",_.style.transform="translate("+(144-288*u)+"px,0)",T.style.transform="translate("+(318-636*u)+"px,0)",me.style.transform="translate("+(15*u-7.5)+"px,0)",q[0].style.transform="rotate("+Math.sin(8.7*u+.8)*5.7+"deg)",q[1].style.transform="rotate("+Math.sin(8.1*u+.2)*5.1+"deg)",C.style.opacity=x((.42-Math.abs(.5-u))/.2),C.style.transform="scale("+(1+Math.abs(.5-u)*.17)+")"),s[1].style.transform="translate3d(0,"+-115*(1-S)+"%,0)",M.style.visibility=S===0?"hidden":"visible";let R=x((o-.21)/.17),P=x((o-.615)/.105);e[0].inert!==R>.6&&(e[0].inert=R>.6),e[1].inert!==P<.4&&(e[1].inert=P<.4),e[0].style.opacity=1-R,e[1].style.opacity=P,e[0].style.transform="translate3d(0,"+-22*R+"px,0)",e[1].style.transform="translate3d(0,"+22*(1-P)+"px,0)",y[0].style.transform="scale("+(1.115-.115*x(o/.65))+")",y[1].style.transform="scale("+(1.12-.12*x((o-.36)/.64))+")"}function te(){B=0;let o=t.offsetHeight-i.offsetHeight;if(l.hidden=o<1,o<1)return K(Math.max(0,V));let f=t.getBoundingClientRect().top;K(Math.min(1,Math.max(0,-f/o)))}function I(){!B&&X&&(B=requestAnimationFrame(te))}new IntersectionObserver(([o])=>{X=o.isIntersecting,I()}).observe(t),new ResizeObserver(I).observe(t),window.addEventListener("scroll",I,{passive:!0}),l.addEventListener("input",()=>{let o=t.offsetHeight-i.offsetHeight;o<=0||window.scrollTo({top:scrollY+t.getBoundingClientRect().top+o*l.valueAsNumber/1e3,behavior:"instant"})}),a.forEach((o,f)=>o.addEventListener("click",E=>{let k=t.offsetHeight-i.offsetHeight;if(k<1)return K(f);let S=scrollY+t.getBoundingClientRect().top+k*f;window.scrollTo({top:S,behavior:E.detail===0?"instant":"smooth"})})),p.hidden=s[1].hidden=!1,te()}function ge(t){let i=document.createElement("div");i.className="asagiri-town",t.append(i);let s=(a,c)=>Array.from({length:a},(d,m)=>c(m)).join(""),e=s(46,a=>{let c=a*22,d=206-a*19%29;return`M${c} 236V${d}h2l9 -5 9 5h2V236z`}),y=s(5,a=>{let c=706-a*2,d=110+a*16;return`M${c} ${d}Q715 ${d+3} 730 ${d-11}Q745 ${d+3} ${1460-c} ${d}l-5 5h-8v13h-${22+a*4}v-13h-8z`}),p=s(5,a=>`<g transform="translate(${a*55} 0)">
    <path d="M0 0v-12q0-2 2-2h49q2 0 2 2V0z M12-14v-2h20v2"/>
    <path d="M3 -9H51" stroke="#ffdfa1" stroke-dasharray="3 2 5 1 5 1 5 2" stroke-width="5"/>
    <path d="M1 -4H52" stroke="#a83c31" stroke-width="2"/></g>`);return i.innerHTML=`<div class="asagiri-sun"></div><svg viewBox="0 0 1000 380" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="asaWater" x2="0" y2="1">
        <stop stop-color="#081622"/><stop offset="1" stop-color="#061421" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path fill="#fff0b0" opacity=".36" d="M393 66h92l-32 1zm117 18h146l-70 2zm-49 18h116l-74 1zM331 97h110l-42 2z"/>
    <path class="asagiri-birds" d="M319 84q5-1 8 3q2-6 7-6M338 66q8-2 12 4q4-8 11-7M361 77q4-2 7 2q2-4 6-4" stroke="#431d2b" fill="none" stroke-width="1.2"/>
    <path fill="#943f43" opacity=".53" d="M0 220V126l38 8 33-14 19 5 42-19 30 18 42-7 55 18 39 5 28 11 42-12 21 3 22 9 44-6 44 14 67-8 43-16 29 4 25-8 24-19 60 17 42-9 12 4 34-18 17 3 17-11 60 14 68-29H1000V220Z"/>
    <path fill="#582937" opacity=".8" d="M0 220V147l82-2 28-14 30 3 46 21 46-5 26 12 39-2 26 10 54-5 50 6 46-7 36 12 52-11 33 4 19-9 49 2 24-11 22 1 39-8 20-10 45 4 38-17 33 4 22 8 78-27 42-1 48 10H1000V220Z"/>
    <g fill="#28202b">
      ${s(53,a=>`<path d="M${a*19} 194v-${6+a*23%24}h${7+a*19%14}v35Z"/>`)}
      <path d="M176 145V123l6-9 10 5v27m-6-27v-13M818 171v-24h14v22m-9-24v-10m-3 3h7" stroke="#28202b" />
      <path d="M0 228V157h63v-11h16v6h12v10h25v-24h25v35h16v-57h4v-4h10v4h5v44h10v-29h29v32h15v14h73v-8h14v-10h8v36h15v-25h20v-30h12v32h13v13h42v22h170v-15h29v-8h30v-9h29v8h21v3h30v-9h34v6h50v-22h53v-17h11v-7h25v29h65v-31h51V228Z"/>
      <path d="M270 65v17m-4-1h8v11h-8zm-18 12h44l-5 5v10h-8v20h4v15h-4l14 46h-8l-9-33h-12l-9 33h-8l14-46h-4v-15h4v-20h-8v-10ZM730 66v108" stroke="#28202b" stroke-width="2"/>
      <path d="${y}"/>
      <path d="M257 101h27M262 134h18M310 174h8M113 177h44M65 158h11M165 131h7M695 183h16M760 182h8M930 162h47" stroke="#ef9b57" stroke-width="3" stroke-dasharray="4 2"/>
      <path d="M728 83h4M728 88h4M727 93h6" stroke="#28202b" stroke-width="2"/>
    </g>
    <path d="${e}" fill="#101825"/>
    <path d="${s(46,a=>`M${5+a*22} ${210-a*19%29}h${4+a*21%16}`)}" stroke="#ffd99c" stroke-dasharray="2 2 3 2 3 8" stroke-width="2" opacity=".6"/>
    <path d="${s(13,a=>`M${a*84} 211v-36h6v36h-6m0-31h-4v-3h14v3h-5m0-3q40 6 78 0m-78 3h78`)}" stroke="#081524" fill="#081524" stroke-width=".7"/>
    <path d="M0 227H1000V380H0z" fill="url(#asaWater)"/>
    <path d="M0 220H1000M-8 230H1000M-13 239H1000" stroke="#ffc087" opacity=".21" stroke-dasharray="2 7 11 15 4 1 2 14 2 3 7 6 2 9 5 3" stroke-width="1.5"/>
    <path d="${s(27,a=>`M${500+Math.sin(7.5*a)*21-(100-3*a)*.5} ${247+3*a}h${96-3*a}l-${11+a} 1z`)}" fill="#ffb982" opacity=".28"/>
    <path class="asagiri-glints" fill="#ffd5a1" opacity=".58" d="M434 237h126l-71 2zm18 8h85l-30 2zm44 8h44l-33 2zm-18 7h44l-35 2z"/>
    <g fill="#05101a">
      <path d="M0 209h1000v7H0Z${s(12,a=>`M${a*90-2} 216h25l-8 9v32h-9v-32z`)}"/>
      <g class="asagiri-train">${p}<path d="M274 0v-14q9 0 12 14Z"/><path d="M284-4h6" stroke="#fff5c3" stroke-width="3"/></g>
    </g>
    ${ye(s)}
  </svg>
  <div class="asagiri-glass">
    <div class="asa-coach" aria-hidden="true">
      <div class="asa-bar"><i class="asa-grip"></i><i class="asa-grip"></i></div>
      <div class="asa-seat"></div>
    </div>
  </div>
  <div class="asagiri-route">
    <span lang="ja">\u5927\u962A<small>OSAKA</small></span><i><b></b></i>
    <span lang="ja">\u4EAC\u90FD<small>KYOTO</small></span>
  </div>`,i.querySelector(".asagiri-train")}function ye(t){let i=t(9,e=>`M${e*8} 0q1 -8 ${e*7%13-6} -${e*19%11+9}l4 -4 1 4Z`),s=e=>`<g transform="translate(${e},0)">
    <path d="M0 302V50h6l2 252Zm-17-220h40v4h-40zm5 14h30v3h-30zM-4 123h16v26H-4Z"/>
    <path d="M-12 75v8m5-8v8m20-8v8m4-8v8" stroke="currentColor" stroke-width="4"/>
    <path d="M-15 85l18 15 18-15M2 118l-11-3v-14M-12 82q174 49 360 0m-354 0q196 27 360 0M-8 98q178 35 360 0" fill="none" stroke="currentColor" stroke-width="1.4"/>
  </g>`;return`<g color="#07101b" fill="currentColor">
    <g class="asagiri-wires" opacity=".9">${t(6,e=>s(-400+360*e))}</g>
    <g class="asagiri-bank">
      <path d="M-146 292H1146v5H-146ZM-146 277H1146v2H-146ZM-146 268H1146v3H-146Z${t(24,e=>`M${e*56-146} 267h3v25h-3z`)}"/>
      ${t(14,e=>`<path transform="translate(${e*94-146} 295)scale(1 ${.7+e*7%11*.09})" d="${i}"/>`)}
      <path d="M-146 296H1146v96H-146Z" fill="url(#asaWater)"/>
      <path d="M171 268v-67h3v67m-7-68h11v25h-11Z"/>
      <circle cx="172.5" cy="206" r="3" fill="#ff5436"/>
    </g>
  </g>`}var n=g(w());function se({night:t,mark:i}){return(0,n.jsxs)("svg",{"aria-hidden":"true",focusable:"false",className:"eki-seal",viewBox:"0 0 128 128",fill:"none",stroke:"currentColor",children:[(0,n.jsx)("defs",{children:(0,n.jsx)("path",{id:i,d:"M13 64a51 51 0 1 1 102 0"})}),(0,n.jsx)("circle",{cx:"64",cy:"64",r:"61",strokeWidth:"2.8"}),(0,n.jsx)("circle",{cx:"64",cy:"64",r:"57.5",strokeDasharray:".6 1 .8 0 9 .6"}),(0,n.jsx)("circle",{cx:"64",cy:"64",r:"47",strokeWidth:"1.5"}),(0,n.jsxs)("g",{fill:"currentColor",stroke:"none",fontFamily:"Code, monospace",textAnchor:"middle",children:[(0,n.jsx)("text",{fontSize:"8.5",letterSpacing:"2",children:(0,n.jsx)("textPath",{href:"#"+i,startOffset:"50%",children:"BEYOND HOURS"})}),(0,n.jsx)("text",{x:"64",y:"98",fontSize:"9.5",letterSpacing:"2.5",children:t?"OSAKA":"KYOTO"}),(0,n.jsx)("text",{x:"64",y:"43",lang:"ja",fontSize:"17",fontWeight:"bold",letterSpacing:"3",children:t?"\u5927\u962A":"\u4EAC\u90FD"})]}),(0,n.jsx)("path",{d:"M7 64h7m99 0h8M56 115h16M55 118h18",strokeWidth:"2"}),(0,n.jsx)("path",{d:"M18 61h14m-13-5h19M24 50h20m42 0h13M90 55h13m-9 5h14M21 80h20m-14 5h18m41-5h20m-23 5h19",strokeWidth:"1.5"}),(0,n.jsx)("g",{strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",children:t?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("path",{d:"M37 67h54q-5 14-18 17H55Q42 81 37 67Zm19 18v2h16v-2m-30-14h44m-35-9q-5-3 0-7t0-7m8 13q-4-3 0-6t0-7"}),(0,n.jsx)("path",{d:"M66 64q0-12 6-13l18-6M70 64q0-10 5-10l16-5m-17 15q1-8 7-8"}),(0,n.jsx)("path",{d:"M42 66q8-10 19 0m18 0 5-6 3 6m-43 8h40l-10 8H54z",fill:"currentColor"})]}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("path",{d:"M41 62h40q0 17-11 20H53Q43 80 41 62Zm41 2q20-6 8 6-4 4-10 4M36 83q18 8 55 0ZM49 68h25M52 72h20M58 76h9"}),(0,n.jsx)("path",{d:"M53 58q-4-2 0-5t0-6m8 11q-5-2 0-6t0-5m8 11q-4-2 0-6"}),(0,n.jsx)("path",{d:"m84 47-2 5-5-1 3 4-3 2 6 1 4-2 2-4-4 1Z",fill:"currentColor"})]})}),[-1,1].map(s=>(0,n.jsxs)("g",{transform:s<0?"translate(128 0) scale(-1 1)":"",children:[(0,n.jsx)("path",{d:"M10 73q4 33 37 42",strokeWidth:"1.5"}),(0,n.jsx)("path",{d:"m9 73 4 9 2-7m-3 10 5 5 1-7m-1 11 5 3-1-6m2 11 7 1-2-5m2 10h7l-4-5m6 11 6-1-5-4",strokeWidth:"1.6"})]},s))]})}var pe=g(ve()),H=g(j());var A=g(j()),b=g(w());function ne({as:t="div",interactive:i,selected:s,className:e,children:y,...p}){let a=["div","section","article","li"].includes(t)?t:"div",c=A.Children.toArray(y),d=l=>(0,A.isValidElement)(l)&&l.type===xe,m=c.filter(l=>!d(l)),v=c.filter(d);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("style",{href:"ui-card",precedence:"default",children:be}),(0,b.jsxs)(a,{className:["ui-crd",e].filter(Boolean).join(" "),"data-interactive":i?"":void 0,"data-selected":s?"":void 0,...p,children:[m.length>0&&(0,b.jsx)("div",{className:"ui-crd__card",children:m}),v]})]})}function de({className:t,...i}){return(0,b.jsx)("div",{className:["ui-crd__body",t].filter(Boolean).join(" "),...i})}function xe({className:t,...i}){return(0,b.jsx)("div",{className:["ui-crd__foot",t].filter(Boolean).join(" "),...i})}var be=`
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
`;var ce=g(j());var W=g(w());function le({children:t,max:i=12,glare:s=!0,className:e}){let y=(0,ce.useRef)(null),p=ae(),a=ie(),c=!p&&a&&i>0,d=$(0),m=$(0),v=$(50),l=$(50),M=D(d,Q),h=D(m,Q),Z=C=>{let q=y.current;if(!q||!c)return;let _=q.getBoundingClientRect(),z=(C.clientX-_.left)/_.width,T=(C.clientY-_.top)/_.height;m.set((z-.5)*i),d.set((.5-T)*i),v.set(z*100),l.set(T*100)},L=()=>{d.set(0),m.set(0)},N=F`perspective(1000px) rotateX(${M}deg) rotateY(${h}deg)`,O=F`radial-gradient(circle at ${v}% ${l}%, var(--foreground), transparent 50%)`;return(0,W.jsxs)(G.div,{ref:y,onMouseMove:Z,onMouseLeave:L,style:{transform:N,transformStyle:"preserve-3d"},className:re("relative overflow-hidden rounded-2xl will-change-transform",e),children:[t,s&&c?(0,W.jsx)(G.div,{"aria-hidden":!0,style:{background:O},className:"pointer-events-none absolute inset-0 opacity-15"}):null]})}var r=g(w()),Me=[{slug:"hotaru",image:"ramen",title:["\u9EBA\u5C4B\u307B\u305F\u308B","Menya Hotaru"],category:["\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97","Late-night ramen"]},{slug:"kaede-kettle",image:"coffee",title:["Kaede & Kettle","Kaede & Kettle"],category:["\u30CF\u30F3\u30C9\u30C9\u30EA\u30C3\u30D7\u73C8\u7432\u5E97","Hand-drip caf\xE9"]}];function we({project:t,lang:i,motion:s}){let[e,y]=(0,H.useState)(!1),{slug:p,image:a,title:c,category:d}=t,m="work/"+p+"/index.html",v=p==="hotaru";return(0,r.jsx)(ne,{as:"article",className:"case",children:(0,r.jsxs)(de,{children:[(0,r.jsxs)("div",{className:"eki-strip","aria-hidden":"true",children:[(0,r.jsxs)("span",{children:[v?"01":"02","\u3000/\u3000",v?"OSAKA":"KYOTO"]}),(0,r.jsx)("i",{}),(0,r.jsxs)("span",{children:[v?"00:00":"07:00"," JST"]})]}),(0,r.jsx)(le,{max:s?7:0,className:"tilt",glare:s,children:(0,r.jsxs)("div",{className:"cover","data-preview":e,children:[(0,r.jsxs)("a",{href:m,tabIndex:-1,"aria-label":c[i],children:[(0,r.jsx)("img",{className:"cover-shot",loading:"lazy",decoding:"async",src:"assets/bh/"+a+".webp",width:"1536",height:"1024",alt:""}),(0,r.jsxs)("div",{className:"mockups","aria-hidden":"true",children:[(0,r.jsx)("img",{className:"wide-shot",src:"assets/shots/"+p+"-desk.webp",width:"1200",height:"750",alt:""}),(0,r.jsx)("img",{className:"thin-shot",src:"assets/shots/"+p+"-phone.webp",width:"520",height:"1125",alt:""})]})]}),(0,r.jsxs)("button",{type:"button",className:"switch-art","aria-label":(e?i?"Show photo":"\u5199\u771F\u306B\u623B\u308B":i?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B")+" \xB7 "+c[i],"aria-pressed":e,onClick:()=>y(!e),children:[(0,r.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:e?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),(0,r.jsx)("circle",{cx:"9",cy:"9",r:"1.6"}),(0,r.jsx)("path",{d:"m3 17 6-4 3 2 4-5 5 6"})]}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("path",{d:"M12 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2M5 20h7M9 17v3"}),(0,r.jsx)("rect",{x:"15",y:"10",width:"7",height:"11",rx:"1"})]})}),e?i?"Show photo":"\u5199\u771F\u306B\u623B\u308B":i?"Preview site":"\u30B5\u30A4\u30C8\u3092\u898B\u308B"]})]})}),(0,r.jsxs)("div",{className:"caption",children:[(0,r.jsx)(se,{night:v,mark:"eki-"+p}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("small",{children:[d[i],"\u3000/\u3000",i?"Concept":"\u30B3\u30F3\u30BB\u30D7\u30C8"]}),(0,r.jsx)("h3",{children:(0,r.jsxs)("a",{href:m,children:[c[i],(0,r.jsx)("svg",{width:"26",height:"26","aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:(0,r.jsx)("path",{d:"M4 20 20 4M4 4h16v16"})})]})})]})]})]})})}function ke(){let t=()=>({lang:document.documentElement.lang==="ja"?0:1,motion:document.body.classList.contains("play")}),[i,s]=(0,H.useState)(t);return(0,H.useEffect)(()=>{let e=()=>s(t());return document.addEventListener("langchange",e),document.addEventListener("motion",e),()=>{document.removeEventListener("langchange",e),document.removeEventListener("motion",e)}},[]),Me.map(e=>(0,r.jsx)(we,{project:e,...i},e.slug))}var he=document.getElementById("cases");he&&(0,pe.createRoot)(he).render((0,r.jsx)(ke,{}));var ue=document.querySelector(".asagiri");ue&&oe(ue);
