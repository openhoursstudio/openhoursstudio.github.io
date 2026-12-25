import{a as x,d as N,g,h as M,i as P,j as S,k as y}from"./shared-ZMV54YL2.js";import{a as C,b as v}from"./shared-C6GLQ7LS.js";import{a as n}from"./shared-HS67ISD3.js";import{c as b}from"./shared-UMM5QLAE.js";var h=b(C());var p={counter:"e",label:"i",value:"t",column:"a",sizer:"n",glyph:"l",labelText:"o",labelSwap:"r",symbol:"s",srOnly:"c"};var a=b(v()),R=[0,1,2,3,4,5,6,7,8,9],D={hidden:{opacity:0,y:"0.3em",filter:`blur(${n.blur.soft}px)`},shown:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:n.duration.standard,ease:[...n.ease.enter]}},gone:{opacity:0,y:"-0.3em",filter:`blur(${n.blur.subtle}px)`,transition:{duration:n.duration.fast,ease:[...n.ease.standard]}}},F={hidden:{opacity:0,y:0,filter:"blur(0px)"},shown:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:n.duration.instant}},gone:{opacity:0,y:0,filter:"blur(0px)",transition:{duration:n.duration.instant}}},O={...n.spring.smooth,visualDuration:n.duration.considered};function W(i,o,t){let r=new Intl.NumberFormat(t,{minimumFractionDigits:o,maximumFractionDigits:o,numberingSystem:"latn"}).formatToParts(i),d=r.reduce((e,m)=>e+(m.type==="integer"?m.value.length:0),0),s=0,l=0;return r.flatMap((e,m)=>e.type==="integer"?[...e.value].map(f=>({key:`i${--d}`,digit:Number(f),order:l++})):e.type==="fraction"?[...e.value].map(f=>({key:`f${s++}`,digit:Number(f),order:l++})):[{key:e.type==="group"?`g${d}`:e.type==="decimal"?"d":`${e.type}${m}`,text:e.value}])}function E({position:i,digit:o}){let t=g(i,e=>((o-e)%10+15)%10-5),r=g(t,e=>`${e}em`),d=g(t,e=>Math.max(0,1-Math.abs(e))),s=g(t,e=>Math.abs(e)>=1?"hidden":"visible"),l=g(t,e=>Math.abs(e)<.02||Math.abs(e)>=1?"none":`blur(${(Math.abs(e)*n.blur.subtle).toFixed(2)}px)`);return(0,a.jsx)(y.span,{className:p.glyph,style:{y:r,opacity:d,filter:l,visibility:s},children:o})}var $={initial:{width:0,opacity:0},animate:{width:"auto",opacity:1},exit:{width:0,opacity:0}};function L({digit:i,direction:o,armed:t,delay:r,reduceMotion:d}){let s=N(t?0:i),l=(0,h.useRef)({digit:t?0:i,target:t?0:i,revealed:!t});return(0,h.useEffect)(()=>{let e=l.current;if(t||e.digit===i){t||(e.revealed=!0);return}e.target+=o<0&&e.revealed?-((e.digit-i+10)%10):(i-e.digit+10)%10,e.digit=i,d?s.jump(e.target):P(s,e.target,e.revealed?n.spring.smooth:{...O,delay:r}),e.revealed=!0},[t,r,i,o,s,d]),(0,a.jsxs)(y.span,{className:p.column,...$,transition:d?{duration:0}:n.spring.morph,children:[(0,a.jsx)("span",{className:p.sizer,children:"0"}),R.map(e=>(0,a.jsx)(E,{position:s,digit:e},e))]})}function q({value:i,label:o,prefix:t="",suffix:r="",decimals:d=0,animateOnView:s=!1,locale:l="en-US"}){let e=(0,h.useRef)(null),m=S(e,{once:!0,amount:.6}),f=!!M(),[w,z]=(0,h.useState)(i),[T,V]=(0,h.useState)(1);i!==w&&(z(i),V(i>w?1:-1));let k=W(i,d,l),_=`${t}${k.map(u=>"text"in u?u.text:u.digit).join("")}${r}`,A=s&&!m;return(0,a.jsxs)("span",{ref:e,className:p.counter,children:[o&&(0,a.jsx)("span",{className:p.label,children:(0,a.jsx)("span",{className:p.labelSwap,children:(0,a.jsx)(x,{mode:"popLayout",initial:!1,children:(0,a.jsx)(y.span,{className:p.labelText,variants:f?F:D,initial:"hidden",animate:"shown",exit:"gone",children:o},o)})})}),(0,a.jsx)("span",{className:p.srOnly,"aria-live":"polite",children:_}),(0,a.jsxs)("span",{className:p.value,"aria-hidden":"true",children:[t&&(0,a.jsx)("span",{className:p.symbol,children:t}),(0,a.jsx)(x,{initial:!1,children:k.map(u=>"digit"in u?(0,a.jsx)(L,{digit:u.digit,direction:T,armed:A,delay:Math.min(u.order*n.stagger.item,.25),reduceMotion:f},u.key):(0,a.jsx)(y.span,{className:p.symbol,...$,transition:f?{duration:0}:n.spring.morph,children:u.text},u.key))}),r&&(0,a.jsx)("span",{className:p.symbol,children:r})]})]})}var c=b(v());function K({orientation:i="horizontal",decorative:o=!0,label:t,className:r,...d}){let s=i==="vertical",l=!s&&t!=null&&t!==!1&&t!=="",e=l&&(typeof t=="string"||typeof t=="number")?String(t):void 0,m=o?l?{}:{role:"none"}:{role:"separator","aria-orientation":s?"vertical":void 0,"aria-label":e};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("style",{href:"ui-separator",precedence:"default",children:U}),(0,c.jsx)("div",{className:["ui-sep",r].filter(Boolean).join(" "),"data-orientation":s?"vertical":"horizontal","data-label":l?"":void 0,...m,...d,children:l&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("span",{className:"ui-sep__line","aria-hidden":"true"}),(0,c.jsx)("span",{className:"ui-sep__label",children:t}),(0,c.jsx)("span",{className:"ui-sep__line","aria-hidden":"true"})]})})]})}var U=`
/* Colors as variables \u2013 override them on .ui-sep (see Theming in the docs) */
.ui-sep {
  --ui-sep-line: var(--aui-border, #ececec);
  --ui-sep-text: var(--aui-muted, #8f8f8f);
  --ui-sep-weight: 1px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sep[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sep-weight) solid var(--ui-sep-line);
}

/* Upright between tools: 18px high, centred in its row \u2013 set height to change it */
.ui-sep[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 18px;
  border-inline-start: var(--ui-sep-weight) solid var(--ui-sep-line);
}

/* With a label: line \xB7 word \xB7 line, the word in the middle */
.ui-sep[data-label] {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-sep-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sep__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sep-weight) solid var(--ui-sep-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sep__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sep { --ui-sep-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sep {
  --ui-sep-line: var(--aui-border, #2a2a2e);
  --ui-sep-text: var(--aui-muted, #8b8b92);
}
`;export{q as a,K as b};
