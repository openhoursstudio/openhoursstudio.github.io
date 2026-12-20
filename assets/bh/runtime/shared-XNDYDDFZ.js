import{a as At,b as Ct,c as qe,d as Rt}from"./shared-E3S4WTYL.js";import{a as St,c as zt,d as te,e as We,f as Re,g as Pt,h as Dt}from"./shared-RQPTDG4G.js";import{C as _e,D as J,G as wt,I as F,J as et,K as Ce,M as tt,N as Tt,O as Mt,P as kt,a as De,b as je,c as be,d as vt,e as pe,f as Z,g as ke,h as Ae,i as ee,l as Qe,m as mt,n as ht,o as Ge,p as U,q as ut,r as se,s as xt,t as gt,u as X,v as bt,z as yt}from"./shared-UHXUUOUN.js";import{fa as Me,h as st,hc as Ue,i as Te,ic as ue,kc as L,l as me,la as Fe,mc as ne,na as Ne,o as lt,pc as pt,rc as Se,sa as dt,v as ct,yb as he,z as ft}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";var Oe=new L,Ve=new Float32Array(8);function ot(t,e,o){let i=0;for(;i<t.length-2&&e>t[i+1][0];)i++;let a=t[i],n=t[i+1],f=t[i-1]||a,c=t[i+2]||n,p=n[0]-a[0],h=Math.min(1,Math.max(0,(e-a[0])/p));for(let y=1;y<=8;y++){let M=(n[y]-f[y])*p/(n[0]-f[0]),A=(c[y]-a[y])*p/(c[0]-a[0]);Ve[y-1]=a[y]+(n[y]-a[y])*h*h*(3-2*h)+h*(1-h)*(M*(1-h)-A*h)}o.position.fromArray(Ve);let v=Math.sin(Math.PI*Math.min(1,Math.max(0,(e-t[0][0])/(t[t.length-1][0]-t[0][0])))),m=t[0][0]===0,g=e*(m&&t[t.length-1][0]===1?17.95:31.6),T=(m?.019:.005)*v*Math.sin(g);return o.position.x+=T,o.position.y+=v*((m?.01:.002)*Math.cos(2*g)+.002*Math.sin(23*e)),Oe.fromArray(Ve,3),Oe.x+=T*.36,o.lookAt(Oe),o.rotateZ(Ve[7]+(m?.0038:.0015)*v*Math.sin(g-.4)),o.fov=Ve[6],o.updateProjectionMatrix(),o.position.distanceTo(Oe)}var Vt=t=>[[0,.45,4.76,10.64,-.4,1.04,3.8,56,-.11],[.115,.16,2.38,7.88,-.34,1.64,1.39,53,-.043],[.188,.02,1.49,5.84,-1.32,1.37,2.14,52,.024],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47,.04],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42,.017],[.389,-.49,1.13,3.11,-1.52,1.05,1.23,54,-.036],[.468,.09,.43,2.48,-.07,.15,-.43,54,-.058],[.538,.28,.39,1.92,.16,.48,-2.14,49,-.034],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47,.015],[.735,t?1.19:.035,t?.86:1.75,t?1.45:-.64,t?1.32:.035,t?.86:1.75,-5,43,0],[.815,t?1.34:.14,t?.82:1.84,t?1.31:-.93,t?1.32:.14,t?.82:1.84,-5,42,0],[.875,t?1.21:.39,t?1.03:1.78,t?.87:-1.64,t?1.56:1.12,1.55,-4.9,42,-.017],[.901,.57,1.56,-2.99,2.69,1.72,-3.85,56,.006],[.925,1.08,1.53,-3.6,3.45,1.57,-3.75,58,.003],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60,0]],Lt=t=>[[.956,1.56,1.71,3.46,3.44,1.64,.09,t?63:58,.003],[1.093,1.35,1.605,2.85,3.36,1.71,.06,t?61:54,-.013],[1.177,.98,1.514,2.57,t?3.16:2.87,1.65,.09,t?58:51,-.008],[1.244,.42,1.46,2.46,t?2.54:2.12,1.59,-.035,t?56:51,.004],[1.341,-.653,1.519,2.38,.69,1.4,-.31,t?55:52,.014],[1.408,-.952,1.533,2.2,.08,1.33,-.294,t?54:51,.008],[1.477,-.611,1.464,1.61,.22,1.236,.09,t?52:47,-.004],[1.536,-.14,1.363,.979,.266,1.151,.178,t?48:41,-.012],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38,-.008],[1.61,.182,1.277,t?1.043:.79,t?.439:.471,1.147,.197,t?56:38,.001],[1.636,.306,1.247,t?.917:.786,t?.593:.625,1.165,.165,t?52:38,.005],[1.661,.423,1.232,.784,t?.666:.735,1.179,.147,t?48:38,.006],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37,0],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42,-.006],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49,0],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51,0]],ro=[[Vt(!1),Lt(!1)],[Vt(!0),Lt(!0)]];function He(t,e,o){return ot(ro[+o][+(e>=.956)],e,t)}function Bt(t,e,o){let i=new L,a=new L,n=new Mt,f=new L(-2.39,.148,2.72),c=new L(.958016,0,.286715),p=new Qe().setFromNormalAndCoplanarPoint(c,f.clone().addScaledVector(c,.483)),h=new Qe(new L(0,0,1),-1.691),v=new Ae(new L(.32,.969,.33),.117),m=new Ae(new L(0,.049,0),.084),g=(T,y=0)=>document.dispatchEvent(new CustomEvent("shop-"+T,{detail:y}));document.addEventListener("click",T=>{if(T.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!o.closest(".night-run"))return;let y=t.getBoundingClientRect(),M=(T.clientX-y.left)/y.width,A=(T.clientY-y.top)/y.height;if(M<0||M>1||A<0||A>1)return;n.setFromCamera({x:M*2-1,y:1-2*A},e);let u=n.ray,r=+o.dataset.travel,s=+o.dataset.walk;if(r>.222&&r<.36&&u.intersectPlane(p,i)){a.copy(i).sub(f);let l=Math.round((.286715*a.x-.958016*a.z)/.109)+4,d=Math.floor((a.y-.958)/.291);l>=0&&l<9&&d>=0&&d<3&&g("drink",1+(d*3+Math.floor(l/2))%4)}else if(s>3.83&&s<4.2&&u.intersectPlane(h,i)){let l=Math.round((i.x+1.213)/.306),d=Math.round((1.558-i.y)/.113);d>=0&&d<5&&l>=0&&l<2&&g("dish",d*2+l)}else s>4.44&&s<5.55&&u.intersectsSphere(v)?g("queue"):s>8.85&&s<9.96&&u.intersectsSphere(m)?g("stamp"):s>2.96&&s<3.36&&M>.1&&M<.9?g("door",1):s>7.38&&s<7.76&&M>.1&&M<.9?g("door",2):s>11.78&&s<12.15?g("door",3):s>16.12&&s<16.51?g("door",4):s>13.12&&s<14.26&&u.intersectsSphere(new Ae(new L(0,.37,0),.24))?g("petal"):s>17.55&&s<18.62&&u.intersectsSphere(new Ae(new L(0,.092,0),.16))&&g("play")})}function no(t){let e=document.createElement("canvas");e.height=e.width=512;let o=e.getContext("2d");o.translate(256,256);for(let[i,a]of[[225,5],[208,2]])o.beginPath(),o.arc(0,0,i,0,Math.PI*2),o.strokeStyle="#fff3d4",o.lineWidth=a,o.stroke();return t?(o.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff3d4",o.fillText(t,0,9),new X(e)):(o.scale(4.63,4.63),o.translate(-32,-29),o.fillStyle="#fff3d4",o.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),o.beginPath(),o.arc(32,41,5,0,Math.PI*2),o.fillStyle="#ff352e",o.fill(),new X(e))}function Ye(t,e,o,i=[1,1,1]){let a=new pe,n={mark:{value:no(o)},tint:{value:new L(...i)},grain:{value:e},ratio:{value:1},t:{value:0}},f=new F({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:`
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold, facing, innerEdge;
    void main(){
      float side=gl_InstanceID==0?-1.:1.;
      float slide=smoothstep(.846,.951,t);
      float open=smoothstep(.966,1.154,t);
      float lift=1.-uv.y;
      float u=uv.x;
      // The top edge is restrained, while the two free hems bend into the room.
      float arc=sin(1.48*lift);
      float wind=sin(4.2*lift+t*14.+side)*arc;
      // A gust runs across both halves, with delayed return at the free edge.
      float gust=sin(28.*(t-.91)-2.3*lift+.37*side)*smoothstep(.85,.96,t);
      float curl=sin(51.*(t-.95)-4.*lift+2.7*u+side);
      wind+=lift*(.94*gust+.26*curl);
      float phase=u*19.+lift*.86+side*.16+wind*.44+open*arc*2.;
      float wave=sin(phase)+.36*sin(phase*1.97+1.55);
      float depth=1.+.013*wave+.024*wind*open+.19*open*arc-.18*open;
      float seam=side*(open*(1.67+.36*arc+wind*.126)-.003);
      float x=side*u*1.45+seam+2.72*(1.-slide)+.054*wind*open;
      float y=(uv.y-.5)*2.65+(.008+.042*open)*wave*lift+.061*wind*open+.15*(1.-slide);
      gl_Position=vec4(x,y,0.,depth);
      cloth=vec2(side*u*1.45*ratio,(uv.y-.5)*2.65);
      fold=wave;facing=cos(phase)+.71*cos(phase*1.97+1.55);
      innerEdge=u*ratio;
    }
  `,fragmentShader:`
    uniform sampler2D mark,grain;
    uniform vec3 tint;
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold,facing,innerEdge;
    void main(){
      vec2 uv=cloth/min(1.,ratio*1.24);
      vec4 crest=texture2D(mark,uv*.86+.5);
      float dye=texture2D(grain,cloth*.66).r;
      float thread=texture2D(grain,cloth*vec2(4.,.48)).r;
      float fleck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float light=.79-.167*fold+.166*facing;
      float weave=sin(cloth.x*976.)*sin(cloth.y*843.)*.037;
      light+=weave*(1.-smoothstep(.0012,.004,max(fwidth(cloth.x),fwidth(cloth.y))));
      vec3 base=mix(vec3(.029,.086,.124),vec3(.11,.24,.31),dye);
      base*=tint;
      float stitch=(1.-smoothstep(.0008,.0028,abs(innerEdge-.016)));
      vec3 c=mix(base,crest.rgb,crest.a*.91)*(light+.31*(thread-.25))+.055*stitch;
      c*=max(.25,.98-.31*dot(uv*.61,uv*.61));
      c+=vec3(.7,.117,.045)*exp(-innerEdge*14.)*(.22+smoothstep(.935,1.12,t));
      c+=vec3(.31,.065,.028)*pow(max(0.,-.7*facing),3.)*max(0.,.39-cloth.y*.28);
      c+=vec3(.16,.42,.49)*pow(max(0.,.64*facing),4.)*.26;
      gl_FragColor=vec4(c+(fleck-.5)*.043,1.);
    }
  `}),c=new J(1,1,58,18);f.side=Te;let p=new se(c,f,2);return p.frustumCulled=!1,a.add(p),{warm(h){return t.compileAsync(a,h)},paint(h,v,m=!1){v<=.846||(n.t.value=v,n.ratio.value=h.aspect,t.autoClear=m,t.render(a,h),t.autoClear=!0)}}}async function so(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let o=[],i=[],a=[];for(let f=0;f<e.byteLength;f+=11){for(let c=0;c<3;c++)o.push(e.getInt16(f+2*c,!0)/1e4),i.push(e.getInt8(f+6+c)/126);a.push(e.getInt8(f+9),e.getInt8(f+10))}for(let f of[0,1,2,2,1,3])o.push(f%2?.87:-.87,f>1?2.23:.19,-.034),i.push(0,0,1),a.push(4,0);let n=new ee;for(let[f,c,p]of[["position",o,3],["normal",i,3],["rail",a,2]])n.setAttribute(f,new ke(c,p));return n}async function Et(t,e){let o=await so(),i=new pe,a=new ue,n,f={room:{value:null},noise:{value:e},pixels:{value:a},slide:{value:0},blend:{value:0},tone:{value:new be},stain:{value:new be},sun:{value:0}},c=new F({uniforms:f,side:Te,transparent:!0,forceSinglePass:!0,vertexShader:`
    attribute vec2 rail;
    uniform float slide;
    varying float finish;
    varying vec3 p,N,eye;
    void main(){
      p=position;
      finish=rail.x;
      vec3 pos=p;
      pos.x+=rail.y*.793*slide;
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      N=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying float finish;
    varying vec3 p,N,eye;
    uniform sampler2D room,noise;
    uniform vec2 pixels;
    uniform vec3 tone,stain;
    uniform float slide,blend,sun;
    void main(){
      vec2 uv=gl_FragCoord.xy/pixels;
      float lead=pow(1.-slide,1.3);
      // The room moves outwards as the eye approaches the jamb.
      vec2 pane=(uv-.5)*(1.+.11*lead)+.5;
      vec3 light=texture2D(room,pane).rgb;
      float edge=smoothstep(.72,.86,abs(p.x));
      vec3 n=normalize(N),v=normalize(eye);
      float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
      vec3 r=reflect(-v,n);
      vec3 c;
      if(finish>3.5){
        c=light*(1.-lead*(edge*.36+.19));
        c+=tone*lead*.057;
      }else if(finish>2.5){
        float rib=sin(447.*p.x);
        vec2 st=pane+vec2(.0038*rib,.001)*(.5+lead);
        vec3 behind=texture2D(room,st).rgb;
        float mist=texture2D(noise,p.xy*.88).r;
        vec2 drop=fract(p.xy*vec2(54.,46.))-.5;
        float bead=step(.51,texture2D(noise,floor(p.xy*vec2(54.,46.))*.019).r)*(1.-smoothstep(.085,.118,length(drop)));
        vec3 sky=mix(vec3(.055,.175,.21),vec3(.39,.27,.15),sun);
        float shaft=exp(-19.*abs(r.x+.46+.14*r.y));
        c=mix(behind*.77,sky,.31+.19*mist)+.024*rib+.36*rim+shaft*vec3(.14,.28,.26)+.16*bead;
      }else{
        float fibre=texture2D(noise,p.xy*vec2(3.6,.062)).r;
        float varnish=texture2D(noise,p.xy*vec2(31.,.4)+fibre*.12).r;
        float a=sin(542.*p.x+12.*fibre);
        vec3 key=normalize(vec3(.57,.74,.57));
        float spec=pow(max(0.,dot(r,key)),22.);
        float lip=abs(n.x)+abs(n.y);
        vec3 wood=mix(vec3(.134,.061,.036),vec3(.46,.238,.115),.5*fibre+.44*varnish+.06*a);
        wood=mix(wood,stain*(.43+.58*fibre+.28*varnish),.78);
        c=wood*(.56+.61*max(0.,dot(n,key)))+.06*rim;
        if(finish>1.5)c*=.29;
        else if(finish>.5)c=vec3(.77,.496,.192)*(.37+.39*varnish+.35*lip)+.19*rim;
        c+=vec3(.87,.64,.34)*(spec+.117*lip);
        c+=tone*(.035+.08*smoothstep(1.3,2.1,p.y));
      }
      gl_FragColor=vec4(c,blend);
    }`}),p=new U(o,c);return i.add(p),{capture(){t.getDrawingBufferSize(a),(!n||n.image.width!==a.x||n.image.height!==a.y)&&(n?.dispose(),n=new gt(a.x,a.y),n.magFilter=n.minFilter=Fe,f.room.value=n),t.copyFramebufferToTexture(n)},paint(h,[v,m,g,T],y,M){p.rotation.y=-v*Math.PI/2,p.position.set(2.435*v,0,m),f.tone.value.set(g),f.stain.value.set(T).convertLinearToSRGB(),f.slide.value=te(y,.16,.9),f.blend.value=te(y,0,.2);let A=t.domElement,u=f.slide.value;A.dataset.slider=u.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:u,z:m}})),f.sun.value=M,t.autoClear=!1,t.clearDepth(),t.render(i,h),t.autoClear=!0}}}var ze=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function lo([t,e],o){let i=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.38,1.51,e+.025,t*3.8,1.55,e,60,.002],[.264,t*.38,1.57,e+.12,t*2.92,1.81,e-.12,59,.006*t]];if(!o)return[...i,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[a,n]=o;return[...i,[.41,.12*t,1.57,e-.84,.23*t,1.72,e-4.4,54,.009*t],[.56,-.1*t,1.53,n+1.23,a*1.86,1.8,n-.96,54,-.003*t],[.686,-a*.13,1.57,n+.4,2.56*a,1.92,n,57,-.009*t],[.775,.46*a,1.55,n+.14,2.71*a,1.74,n,59,-.006*t],[.91,1.64*a,1.5,n+.015,3.8*a,1.53,n,60,0],[1,2.28*a,1.49,n,4*a,1.49,n,60,0]]}var co=ze.map((t,e)=>lo(t,ze[e+1]));function It(t,e,o,i,a){let n=qe(),f=Ye(t,n),c={},p={2:0,4:0,6:0,8:0,10:0},h=0,v=-1,m,g=o.clone();Et(t,n).then(x=>{m=x,i.dataset.rail="ready",a()}).catch(()=>{i.dataset.rail="cloth"});let T=()=>new Promise(x=>window.requestIdleCallback?requestIdleCallback(x,{timeout:350}):setTimeout(x,30)),y={2:()=>import("./shared-THGNHSX7.js"),4:()=>import("./shared-EIE3VXLD.js"),6:()=>import("./shared-QBOWCG4B.js"),8:()=>import("./shared-AW5B3TOA.js"),10:()=>import("./shared-EQ2CDCAI.js")},M=!1,A=!1;async function u(x){for(let b of x){let S=zt[b];try{let D=await y[b]();await T();let w=await D[S](T),k=o.clone();w.pose(k,.45,i.clientWidth<=720),await t.compileAsync(w.scene,k),c[b]=w,i.dataset[S]="ready",a()}catch(D){console.warn("Using shop still",S,D)}}}function r(x){M||(M=!0,u([2,4])),x>4&&!A&&(A=!0,u([6,8,10]))}function s(x,b,S,D){if(D.aspect=o.aspect,x===0){let w=b<0?.956:2.13-.19*te(b,0,.62)+.19*te(b,.62,1);return e.paint(D,w,He(D,w,S),0,!!m)}return c[x]?(c[x].pose(D,x===2?Dt(b):b,S,p[x]),t.render(c[x].scene,D),!0):!1}function l(x,b,S){let D=(x-.879)/.077,w=!!m&&i.dataset.bar==="ready";w&&D>0&&D<1&&(s(0,-1,b,g),m.capture());let k=e.paint(o,x,S,0,w);return w&&D>0&&D<1&&m.paint(o,ze[0],D,0),k}function d(x,b,S,D){let w=Re(x),k=Pt(x,w);if(D&&v===w&&(p[w]+=Math.max(0,Math.min(.15,(S-h)/1e3))),h=S,v=D?w:-1,!(w%2)){let I=s(w,k,b,o);return I||t.clear(),!m&&w<10&&k>.91&&f.paint(o,.846+.112*te(k,.91,1)),!m&&w>0&&k<.12&&f.paint(o,.958+.205*te(k,0,.12)),I}let q=(w-1)/2,N=k-.054*Math.sin(Math.PI*2*k),z=ot(co[q],N,o);b&&(o.fov+=7,o.updateProjectionMatrix());let B=N<.31,E=B?1-N/.31:(N-.675)/.325,O=B?q:q+1,C=te(x,6,24.9),R=E>0&&ze[O]&&m&&s(O*2,B?1:0,b,g);return R&&m.capture(),e.paint(o,We(x),z,C,!0),R&&m.paint(o,ze[O],E,C),!m&&ze[O]&&E>.58&&f.paint(o,B?1.163-.205*te(E,.58,1):.846+.112*te(E,.58,1)),!0}return{prepare:r,paint:d,firstDoor:l}}async function Le(t){if(!window.DecompressionStream)return null;try{let e=await fetch("assets/bh/"+t+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!e.ok)throw Error(e.status);return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(e){return console.warn("Base materials only",t,e),null}}function Ft(t){let i=t?.byteLength===307200,a=new Uint8Array([128,128,112,139]);if(i){let f=new Uint16Array(t,0,102400),c=new Uint8Array(t,102400*2);a=new Uint8Array(4*102400);for(let p=0;p<102400;p++)a[4*p]=(f[p]&15)*17,a[4*p+1]=(f[p]>>4&15)*17,a[4*p+2]=(f[p]>>8&15)*17,a[4*p+3]=c[p]*8}let n=new ut(a,i?320:1,i?320:1);return n.wrapS=n.wrapT=Me,n.generateMipmaps=!0,n.minFilter=Ne,n.magFilter=Fe,n.needsUpdate=!0,n}function Nt(t,e,o,i){if(!e||e.byteLength<8)return!1;let a=new DataView(e),n=a.getUint32(0,!0),f=a.getUint32(4,!0);if(e.byteLength!==8+n*13+f*6||n>65535)return!1;let c=new ee,p=new Float32Array(n*3),h=new Int8Array(n*3),v=new Uint8Array(n*4);for(let r=0,s=8;r<n;r++,s+=13){for(let l=0;l<3;l++)p[r*3+l]=a.getInt16(s+2*l,!0)/(l===2?960:l===1?5e3:8e3),h[r*3+l]=a.getInt8(s+6+l);for(let l=0;l<4;l++)v[r*4+l]=a.getUint8(s+9+l)}let m=new Uint16Array(f*3);for(let r=0;r<m.length;r++)m[r]=a.getUint16(8+n*13+2*r,!0);c.setIndex(new Z(m,1)),c.setAttribute("position",new Z(p,3)),c.setAttribute("normal",new Z(h,3,!0)),c.setAttribute("finish",new Z(v,4,!0));let g=new F({side:Te,uniforms:o,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:i+`
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
    vec3 n=normalize(N),v=normalize(cameraPosition-p);
    if(dot(n,v)<0.)n=-n;
    vec3 r=reflect(-v,n);
    float side=sign(p.x);
    vec3 key=normalize(vec3(-.25*side,1.,.34));
    float warmth=clamp(1.-.33*abs(abs(p.x)-2.36),.12,1.);
    vec3 lamp=vec3(.39,.69,.79)+vec3(1.,.31,.064)*warmth;
    float shade=visibility(p+.01*n);
    vec3 fill=vec3(.073,.22,.33)+vec3(.24,.23,.18)*dawn;
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    float paper=smoothstep(.18,.37,pigment.r-pigment.b);
    vec3 c=pigment.rgb*pigment.rgb*(fill*.52+lamp*(.16+.63*max(0.,dot(n,key)))*(.38+.5*shade));
    c+=vec3(.039,.174,.256)*edge*(1.-paper);
    float metal=pigment.a*pigment.a;
    float strip=exp(-19.*abs(r.y-.3))+.42*exp(-47.*abs(r.z-.61));
    c+=metal*.52*(vec3(.35,.67,1.)*pow(max(0.,dot(r,key)),14.)+vec3(1.,.38,.096)*strip);
    c+=edge*mix(vec3(.029,.086,.129),vec3(.29,.48,.56),metal)*(.26+.52*shade);
    c*=.21+.79*smoothstep(.036,.27,p.y);
    // Catch the first sunlight over the ridge without bleaching the rail.
    if(p.z< -29.){
       float hot=exp(-abs(p.x-.3)*2.1);
       c*=.14+.27*max(0.,n.y)+.08*edge;
       c+=vec3(.56,.143,.029)*dawn*hot*(.06+.56*edge);
       float field=smoothstep(30.87,31.72,-p.z);
       c=mix(c,vec3(.164,.084,.057),field*.47*dawn);
    }
    gl_FragColor=vec4(mist(c,p),1.);
    #include <colorspace_fragment>
 }`}),T=new U(c,g);T.layers.enable(2),t.add(T);let y=Array.from({length:44},(r,s)=>{let l=0;for(;l<m.length&&p[3*m[l]+2]>9-s;)l+=3;return l});T.onBeforeRender=(r,s,l)=>{let d=l.isOrthographicCamera?0:y[Math.max(0,Math.min(43,Math.floor(4-l.position.z)))],x=l.isOrthographicCamera?m.length:y[Math.min(43,Math.ceil(27-l.position.z))];c.setDrawRange(d,x-d)};let M=new ee;for(let r in c.attributes)M.setAttribute(r,c.attributes[r]);let A=[];for(let r=0;r<m.length;r+=3){let s=m[r]*3;if(p[s+1]<.026)continue;let l=0;for(let d=0;d<3;d++){let x=p[m[r+1]*3+d]-p[s+d],b=p[m[r+2]*3+d]-p[s+d];l+=x*x+b*b}l>.013&&p[s+2]>-13&&A.push(m[r],m[r+1],m[r+2])}M.setIndex(A);let u=new U(M,g);return u.layers.set(1),t.add(u),!0}var Ke=`
uniform vec3 car;
vec3 windowLight(vec3 world){
  float dz=(world.z-car.x)*car.z;
  float dv=world.y-1.09;
  float head=exp(-3.*dz*dz-6.7*dv*dv);
  head+=.5*exp(-5.*(dz+.66)*(dz+.66)-9.*dv*dv);
  float tail=exp(-1.91*(dz+3.65)*(dz+3.65)-8.*(dv-.13)*(dv-.13));
  float broad=exp(-.51*dz*dz-1.65*dv*dv);
  return car.y*(vec3(.69,.9,1.)*(head+.52*broad)+vec3(1.34,.095,.019)*tail);
}
vec3 shaft(vec3 p){
  float reach=3.62-p.x;
  // Project the moving source through the lattice, then soften the shadow
  // with distance from the screen. Narrow slats alternate with wide posts.
  float z=mix(p.z,car.x,reach/(reach+2.7));
  float post=abs(mod(z+1.85,.93)-.465);
  float bars=abs(mod(z+1.85,.2325)-.11625);
  float grid=smoothstep(.03,.13,post)*(.38+.62*smoothstep(.012,.077,bars));
  float ray=(p.z-car.x)*car.z-.63*reach;
  return car.y*exp(-ray*ray*.88)*grid*vec3(.34,.69,1.)/(1.+.62*reach);
}
`;function Ut(t){let e=new se(new J(1,1,11,7),new F({uniforms:{time:t.time,noise:t.noise,printMap:t.printMap,car:t.car},transparent:!0,depthWrite:!1,blending:lt,blendSrc:ct,blendDst:ft,vertexShader:`
      uniform float time;
      varying vec2 st;
      varying vec3 world;
      varying float seed,shade;
      flat varying int kind;
      void main(){
        st=uv;
        int i=gl_InstanceID;
        kind=i<7?0:(i<10?1:2);
        seed=float(i)*1.714;
        world=instanceMatrix[3].xyz;
        shade=1.;
        float clock=(time-1.)*23.;
        if(kind==0){
          // Keep the headers fixed. A travelling gust reaches each panel
          // a little later and only the lower corners are free to twist.
          float drop=1.-uv.y;
          float freeEdge=drop*drop;
          float wave=clock*2.7-float(i)*.78-2.85*drop;
          float wind=(.5+.5*sin(wave))*(.84+.16*sin(clock*1.6));
          float arch=uv.x*12.566+.69*sin(2.4*drop+seed)+wind*1.46*drop;
          float billow=freeEdge*(.056+.185*wind+.047*sin(arch+wave));
          world.z+=position.x*.907+.033*freeEdge*sin(wave);
          world.x-=billow+.034*sin(arch);
          world.y-=drop*.816-billow*.34+.023*drop*cos(arch);
          shade=.71+.22*cos(arch)+.151*sin(arch)+.22*wind*drop;
        }else if(kind==1){
          float h=uv.y;
          float drift=clock*1.4+seed;
          float bend=.052*h*sin(5.3*h-drift)+.027*h*cos(9.*h-drift*1.25);
          world.y+=h*.356;
          world.x+=bend+.046*h*h;
          world.z+=.022*sin(h*5.+drift)*h;
          world+=vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*(.235+.22*h);
        }else{
          world+=vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*1.11;
          world.y+=position.y;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform float time;
      uniform sampler2D noise,printMap;
      varying vec2 st;
      varying vec3 world;
      varying float seed,shade;
      flat varying int kind;
      ${Ke}
      void main(){
        if(kind==0){
          vec2 uv=st-.5;
          float fibres=texture2D(noise,st*vec2(4.,.7)).r;
          vec3 dye=vec3(.033,.092,.146)*(.78+fibres*.61);
          float seam=1.-smoothstep(.006,.013,abs(st.y-.062));
          float band=1.-smoothstep(.002,.006,abs(st.y-.085));
          // Warm ivory ink on indigo cotton, cut with a fine red binding.
          vec2 printUV=uv*vec2(1.81,1.63)+.5;
          float ink=texture2D(printMap,(vec2(2.,0.)+clamp(printUV,.006,.994))*.25).a;
          // Seigaiha wave rows between the larger printed seals.
          vec2 coords=st*vec2(5.,9.);
          coords.x+=.5*mod(floor(coords.y),2.);
          vec2 tile=fract(coords)-vec2(.5,.0);
          float r=length(tile*vec2(1.,.43));
          float arcs=1.-smoothstep(.013,.034,abs(mod(r,.114)-.057));
          float fade=1.-smoothstep(.033,.13,fwidth(r));
          dye+=vec3(.039,.079,.094)*arcs*fade*(1.-smoothstep(.4,.51,r));
          ink*=mod(floor(seed/1.714+.5),2.)<.5?.96:.0;
          vec3 c=mix(dye,vec3(.93,.758,.504),ink*.84);
          c+=vec3(.85,.21,.067)*seam+.5*band;
          c+=vec3(.37,.072,.013)*pow(st.x,5.);
          c+=vec3(.045,.15,.28)*pow(1.-st.x,3.);
          c*=shade*(.31+.69*smoothstep(.0,.56,1.-st.y));
          gl_FragColor=vec4(c+windowLight(world)*.32,1.);
        }else if(kind==1){
          float h=st.y;
          vec2 field=st*vec2(.51,.89)+vec2(seed,-time*7.1);
          float swirl=texture2D(noise,field).r;
          float wisps=texture2D(noise,field*1.67+vec2(.15*swirl,time*2.7)).r;
          float u=st.x-.5+(swirl-.5)*(.18+.28*h);
          float veil=exp(-u*u*22.)*smoothstep(.0,.085,h)*(1.-smoothstep(.18,.94,h));
          float fold=cos(38.*u+swirl*5.6+wisps*2.4);
          float opacity=veil*(.15+.85*swirl)*(.14+.86*wisps)*(.29+.71*fold*fold);
          gl_FragColor=vec4(vec3(.98,.84,.72)*opacity*.68,0.);
        }else{
          float fall=1.-st.y;
          float offset=(st.x-.5)/(.12+.37*fall);
          float beam=exp(-offset*offset*2.7)*smoothstep(.0,.11,fall)*(1.-smoothstep(.17,1.,fall));
          float mist=texture2D(noise,vec2(.27,.44)*st+vec2(seed+time*.43,-time*.86)).r;
          gl_FragColor=vec4(vec3(1.,.51,.19)*beam*(.051+.143*mist),0.);
        }
      }`}),15);for(let o=0;o<7;o++)e.setMatrixAt(o,new ne().makeTranslation(3.355,2.911,-1.85+.93*o));[.255,-1.37,1.454].forEach((o,i)=>e.setMatrixAt(7+i,new ne().makeTranslation(o,1.082,.21)));for(let o=0;o<5;o++)e.setMatrixAt(o+10,new ne().makeTranslation((o-2)*1.32,1.28+.095*(o%2),-.43));return e.frustumCulled=!1,e}var jt=`
uniform sampler2D panorama;
uniform bool compact;
vec3 roomLight(vec3 d, float lod) {
  vec2 uv=vec2(atan(d.x,-d.z+1.e-6)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
  vec3 rgb=textureLod(panorama,uv,lod).rgb;
  // Expand bright sources and retain the deep shadows between them.
  return rgb*rgb*(.62+1.12*rgb*rgb);
}
vec3 hashCell(vec2 a) {
  vec3 r=fract(a.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.xxy+r.yzz)*r.zyx);
}
// One cap per jittered cell. The upper and lower lobes roll in opposite
// directions as the viewer crosses the glass. All coordinates are in metres.
vec3 moisture(vec2 uv, float scale, float view) {
  vec2 cell=uv*scale;
  vec3 seed=hashCell(floor(cell));
  vec2 o=(fract(cell)-.5-(seed.xy-.5)*.49)/(.035+.164*seed.z*seed.z);
  o.y*=.82;
  float t=dot(o,o);
  float mask=(1.-smoothstep(.59,1.15,t))*smoothstep(.23,.89,seed.z);
  float h=disk(o-vec2(view*.23,.49),9.)+.36*disk(o+vec2(.09,.45),4.);
  return vec3(mask*(h-.25-.29*t),o*mask);
}

float sparkle(vec2 uv) {
  vec2 id=floor(uv);
  vec3 seed=hashCell(id);
  vec2 d=(fract(uv)-.5-(seed.xy-.5)*.67);
  float r=length(d)*mix(13.,6.,seed.z);
  return smoothstep(.45,.94,seed.z)*(disk(d+vec2(.0,.053),217.)+.43*strip(r-.72,.19)-.39*strip(r,.46));
}

vec3 coldGlass(vec3 N,vec3 V,float dist) {
  vec2 local=p.xz-vec2(.62,.226);
  vec2 radial=local/max(length(local),.0001);
  float a=atan(local.x,local.y+1.e-6);
  vec2 uv=vec2(a*.053,p.y);
  float fine=1.-smoothstep(.68,1.91,dist);
  vec3 bead=vec3(0.);
  if(fine>.001 && kind==5.) {
    bead=moisture(uv,85.,V.x);
    if(!compact)bead+=moisture(uv+vec2(.71,.2),206.,V.x)*.59;
    bead*=fine;
  }
  vec3 normal=normalize(N+vec3(radial.y*bead.y,bead.z,-radial.x*bead.y)*.23);
  float mu=clamp(dot(normal,V),0.,1.);
  float F=.043+.957*pow(1.-mu,5.);
  vec3 reflection=roomLight(reflect(-V,normal),mix(3.2,1.63,fine));
  float facing=abs(dot(radial,normalize(V.xz+vec2(.0001))));
  float border=1.-smoothstep(.13,.36,facing);
  vec3 shine=reflection*(.35+F)+pow(reflection,vec3(3.))*.13;
  vec3 colour=vec3(0.);
  if(kind==6.) {
    vec2 coord=mix(uv,p.xz,step(.83,normal.y));
    float pores=texture2D(noise,coord*38.).r;
    float froth=texture2D(noise,coord*9.).r;
    vec3 ivory=mix(vec3(.86,.61,.35),vec3(1.,.96,.84),smoothstep(1.23,1.258,p.y));
    float micro=smoothstep(.22,.62,texture2D(noise,coord*128.).r);
    colour=ivory*(.67+.12*pores+.15*froth+.1*normal.y-.23*border+.1*micro)+shine*.28;
  } else {
  // Two Snell interfaces through the local circular cross-section. The
  // liquid and thick clear foot have different optical paths and IORs.
  float ior=kind==13.?1.51:1.34;
  vec3 entry=vec3(radial.x,0.,radial.y);
  vec3 ray=refract(-V,entry,1./ior);
  float chord=max(0.,-2.*dot(entry,ray)/max(dot(ray.xz,ray.xz),.01));
  vec3 back=normalize(entry+chord*vec3(ray.x,0.,ray.z));
  vec3 outDir=refract(ray,-back,ior);
  if(dot(outDir,outDir)<.001)outDir=reflect(-V,normal);
  vec3 behind=roomLight(outDir,mix(3.7,2.24,fine));
  if(kind==13.) {
    float groove=pow(.5+.5*cos(p.y*584.+.7*normal.y),3.);
    vec3 baseGlass=mix(behind*vec3(.26,.41,.58),vec3(.65,.53,.38),step(1.19,p.y));
    colour=baseGlass+.62*shine+.17*reflection+groove*vec3(.27,.2,.1)+vec3(.04,.04,.05);
  } else {
  float depth=clamp(chord*.5,0.,1.);
  float height=smoothstep(1.06,1.24,p.y);
  vec3 absorption=exp(-vec3(1.,1.72,5.75)*depth);

  float caustic=exp(-abs(facing-.41)*24.);
  float heel=exp(-abs(p.y-1.071)*76.);
  // Backscatter under the head and a concentrated amber edge by the wall.
  vec3 c=absorption*(.13+mix(behind,vec3(dot(behind,vec3(.5,.4,.1))),.72)*.89+vec3(.65,.74,.12)*height);
  c+=mix(vec3(.25,.099,.009),vec3(.57,.4,.032),height)*(.72+.21*sin(a*3.+V.x));
  c+=vec3(.85,.51,.065)*(.35*caustic+heel*.58+.35*exp(-abs(p.y-1.227)*69.));
  if(fine>.001){
    // Scroll is the sole time source so reversing also retraces the bubbles.
    vec2 stream=uv*vec2(101.,88.);
    stream.y-=time*(51.+18.*sin(floor(stream.x)*8.));
    float bubbles=sparkle(stream);
    if(!compact)bubbles+=.54*sparkle((uv-vec2(0.,time*.31))*182.);
    c+=vec3(1.,.88,.55)*fine*bubbles*.49;
    c+=bead.x*vec3(.92,.9,.82);
  }
  float collar=smoothstep(1.222,1.237,p.y+texture2D(noise,uv*34.).r*.007);
  c=mix(c,vec3(.72,.49,.21),collar*.72);
  c*=1.-.89*border;
  c+=vec3(.87,.64,.39)*strip(facing-.249,.023);
  vec2 crest=vec2(a*.69,(p.y-1.159)*12.)+.5;
  float ink=texture2D(printMap,(vec2(3.,0.)+clamp(crest,.005,.995))*.25).a;
  c=mix(c,vec3(1.,.917,.73)*(.69+.31*mu),ink*.79);
  colour=c+shine*(.51-.34*ink)+F*vec3(.24,.28,.32);
  }
  }
  return colour;
}

vec3 bottleGlass(vec3 N,vec3 V,float dist) {
  float mu=clamp(dot(N,V),0.,1.);
  float F=.042+.958*pow(1.-mu,4.7);
  float thin=1.-smoothstep(.1,.77,mu);
  vec3 reflection=roomLight(reflect(-V,N),mix(2.45,4.3,smoothstep(.71,3.2,dist)));
  vec3 trans=roomLight(refract(-V,N,.69),3.7);
  float neck=smoothstep(1.23,1.31,p.y);
  vec3 tint=base*base*1.42+base*.16;
  vec3 c=base*(.14+.09*neck)+tint*(.27+.39*neck+.93*thin)*(.29+trans*.75);
  c+=reflection*(.27+.83*F)+pow(reflection,vec3(3.))*.12;
  return c+vec3(.12,.19,.19)*F;
}
`;function Gt(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),o=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((a,n)=>{e.save(),e.translate(n%4*256,Math.floor(n/4)*256),e.fillStyle=o[n]||(n===12?"#a50009":n===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let c=[1,2,4,5,12,13].includes(n)?"#fff4d8":"#210f0e";if(e.fillStyle=c,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=n===0?"#ab6814":c,e.lineWidth=2,e.strokeRect(7,7,242,242),n>=4&&n<8){let p=n-4,h=["KISSATEN","MIDNIGHT","RAMUNE","SENCHA"][p],v=["#301810","#bc4831","#187590","#398052"][p],m=e.createLinearGradient(0,0,0,245);m.addColorStop(0,"#fff4cf33"),m.addColorStop(.52,"#fff4cf00"),m.addColorStop(1,"#000d273f"),e.fillStyle=m,e.fillRect(0,0,256,256),e.save(),e.globalAlpha=.37,e.lineWidth=2,e.strokeStyle=v;for(let g=0;g<252;g+=24)for(let T=0;T<300;T+=48)for(let y=5;y<=23;y+=6)e.beginPath(),e.arc(T+(g%48?24:0),g,y,Math.PI,2*Math.PI),e.stroke();e.restore(),e.fillStyle=v,e.fillRect(0,10,256,24),e.fillStyle="#fff6e3",e.font="bold 17px Georgia",e.fillText(h,128,22),e.fillStyle=o[n],e.fillRect(82,39,92,155),e.strokeStyle=c,e.lineWidth=1.5,e.strokeRect(82,39,92,155),e.fillStyle=c,e.font="900 "+Math.min(82,Math.floor(128/a.length))+'px "Yu Mincho",serif',Array.from(a).forEach((g,T)=>e.fillText(g,128,115+(T-(a.length-1)*.5)*(130/a.length))),e.fillStyle=v,e.beginPath(),e.arc(180,177,20,0,2*Math.PI),e.fill(),e.fillStyle="#fff0de",e.font="bold 22px serif",e.fillText("\u5BB5",180,176),e.fillStyle=v,e.fillRect(0,207,256,31),e.fillStyle="#ffecc6",e.font="bold 17px serif",e.fillText("\u6771\u4EAC  \u2022  "+["\u6DF1\u714E\u308A","\u7121\u7CD6","\u70AD\u9178","\u56FD\u7523\u8336\u8449"][p],128,223)}else if(n>=12)e.font=n===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,n===12?2.1:5),e.fillText(a,128,n===12?62:26);else if(n===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(a,128,79),e.fillStyle=c,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let p=a.length;e.scale(n>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/p))+'px "Yu Mincho",serif',[...a].forEach((h,v)=>e.fillText(h,n>7?68:128,107+(v-(p-1)/2)*(176/p))),e.font="bold 16px serif",e.fillText(n>7?"\u30FB":"\u6771 \u4EAC",n>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let a of[94,105])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}async function fo(){let t=Le("bounce"),e=await fetch("assets/bh/yoi.bin");if(!e.ok)throw Error("Bar model unavailable");let o=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=new DataView(o);if(i.getUint32(0)!==1498368305)throw Error("Invalid model");let a=4,n=0,f=(m=1)=>{let g=0,T=0;for(let l=0,d=a;l<m;l++){let x=i.getUint32(d,!0),b=i.getUint32(d+4,!0);if(d+=8+x*16+b*4,d>o.byteLength)throw Error("Truncated Yoi batch");g+=x,T+=b}let y=new Uint32Array(T),M=new ee,A=new Float32Array(g*3),u=new Int8Array(g*3),r=new Uint8Array(g*2),s=new Uint8Array(g*4);for(let l=0,d=0,x=0;l<m;l++){let b=i.getUint32(a,!0),S=i.getUint32(a+4,!0);a+=8,l===1&&(n=x);for(let w=d;w<d+b;w++,a+=16){for(let k=0;k<3;k++)A[w*3+k]=i.getInt16(a+2*k,!0)/4e3,u[w*3+k]=i.getInt8(a+6+k);for(let k=0;k<2;k++)r[w*2+k]=i.getUint8(a+9+k);for(let k=0;k<4;k++)s[w*4+k]=i.getUint8(a+11+k)}let D=new Uint32Array(o,a,S);if(d===0)y.set(D);else for(let w=0;w<S;w++)y[x+w]=D[w]+d;a+=S*4,x+=S,d+=b}return M.setAttribute("position",new Z(A,3)),M.setAttribute("normal",new Z(u,3,!0)),M.setAttribute("uv",new Z(r,2,!0)),M.setAttribute("ink",new Z(s,4)),M.setIndex(new Z(y,1)),M.computeBoundingSphere(),M},c=[f(),f(),f(2),n];if(a!==o.byteLength)throw Error("Bad batch lengths");let p=await t,h=p?.byteLength>=16&&new DataView(p).getUint32(0,!0)===o.byteLength&&p.byteLength===16+2*(c[0].attributes.position.count+c[1].attributes.position.count+c[2].attributes.position.count),v=4;for(let m of c.slice(0,3)){let g=m.attributes.position.count,T=h?new Uint8Array(p,v,2*g):new Uint8Array(g*2);if(!h)for(let y=0;y<T.length;y+=2)T[y]=255;m.setAttribute("visibilityField",new Z(T,2,!0)),v+=g*2}return c}function po(){let t=new X(Gt());return t.anisotropy=4,t}var _t=`
attribute vec4 ink;
attribute vec2 visibilityField;
varying vec2 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,vo=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec2 ambient;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${jt}
${Ke}
void main(){
 if(mirror && p.y<1.028)discard;
 vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
 float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
 float distanceToEye=length(cameraPosition-p);
 float lane=mod(p.x+.66,1.32)-.66;
 vec3 delta=vec3(-lane,2.045-p.y,-.43-p.z);
 vec3 L=normalize(delta);
 float lamp=(.45+.55*max(0.,dot(N,L)))/(.7+.59*dot(delta,delta));
 float wash=smoothstep(.6,1.6,p.y)*(1.-smoothstep(2.5,3.4,p.y));
 float shelf=smoothstep(1.48,1.86,-p.z);
 float shelfBand=fract((p.y-.86)/.45);
 float hot=exp(-abs(shelfBand-.865)*3.25);
 float cool=exp(-abs(p.x+3.33)*.71);
 float key=max(0.,dot(N,normalize(vec3(-.72,.35,.72))));
 vec2 wood=vec2(p.x+p.z,p.y+.014*p.z);
 float rot=texture2D(noise,wood*.75).r;
 float grit=texture2D(noise,wood*12.).r;
 vec3 albedo=base;
 vec3 glow=vec3(1.,.51,.24);
 vec3 teal=vec3(.11,.68,.78);
 vec3 irradiance=vec3(.16,.095,.105)+vec3(1.,.64,.36)*lamp*(.71+.28*wash);
 irradiance+=glow*shelf*(.23+hot*.67)*wash+teal*(.14+cool*.74)*key;
 irradiance+=glow*.21*exp(-abs(p.y-.91)*7.);
 if(outside){
   irradiance=vec3(.65,.39,.39)+teal*(.26+.26*key)+glow*.22*wash;
 }
 vec3 c=albedo*irradiance;
 float sheen=pow(max(0.,dot(R,L)),36.);
 // Long strip lights reflected by the glass, a warm key and blue rim.
 float ribbon=strip(R.x+.54,.042)*.7+strip(R.x+.71,.012)+strip(R.x-.72,.025);
 float broad=strip(R.x-.34,.14)*.45;
 vec3 reflection=teal*(ribbon+.12)*max(0.,-R.x)+glow*((ribbon+broad)*max(0.,R.x)+sheen);
 reflection+=vec3(.99,.88,.61)*strip(R.y-.43,.087)*.27*smoothstep(.57,.98,R.x);
 if(kind>=20.){
   float i=kind-20.;
   vec2 offset=vec2(mod(i,4.),3.-floor(i/4.));
   vec3 paper=texture2D(printMap,(offset+mix(vec2(.012),vec2(.988),st))*.25).rgb;
   c=paper*(outside?vec3(.98,1.,1.):(irradiance+vec3(.15,.13,.09)))*(.88+.21*grit);
   if(i>=8. && i<12.)c=paper*vec3(.71,.46,.25)*(.64+.36*sin(st.y*2.6));
   c+=.07*reflection;
 }else if(kind==1.){
   vec2 grain=mix(wood,wood.yx,step(.6,abs(N.y)));
   float fibre=texture2D(sumi,grain*vec2(.59,2.1)+rot*.034).a;
   c*=.28+1.01*fibre+.18*grit;
   c+=glow*.052*strip(R.y-.27,.026)*fibre;
   c+=glow*.19*sheen*(.51+rot)+edge*.085*teal;
 }else if(kind==3.){
   c=albedo*(.14*irradiance+reflection*1.36+vec3(.17)*edge+.11*rot);
   if(!outside && p.z>-.74 && p.y>1.) c+=albedo*roomLight(R,2.6)*.64;
 }else if(kind==4.){
   if(shelf<.1 && !outside && !mirror)c=bottleGlass(N,V,distanceToEye);
   else c=albedo*(.22+.57*edge+.43*key)+reflection*.54;
 }else if(kind==5. || kind==6. || kind==13.){
   if(mirror)c=kind==5.?vec3(.93,.4,.042)+reflection*.41:albedo*.72;
   else c=coldGlass(N,V,distanceToEye);
 }else if(kind==12.){
   c=albedo*(.32+.51*lamp+.42*abs(dot(N,L)));
 }else if(kind==15.){
   vec2 cut=(st-.5)*vec2(2.15,2.14);
   cut.x-=.113*cut.y;
   float r=pow(pow(abs(cut.x),2.85)+pow(abs(cut.y),2.85),1./2.85);
   float crinkle=texture2D(noise,p.xy*28.+p.z*8.).r;
   float fleck=texture2D(noise,p.xz*32.).r;
   float roll=.5+.5*cos(r*32.+crinkle*4.8+.65*sin(17.*cut.x)+atan(cut.y,cut.x+.0001));
   float skin=1.-smoothstep(.64,.99,abs(N.z));
   vec3 fold=mix(vec3(.91,.42,.071),vec3(1.,.83,.34),.51+.49*roll);
   vec3 toast=mix(vec3(.72,.22,.036),vec3(1.09,.71,.143),smoothstep(.19,.62,fleck));
   c=mix(fold,toast,skin)*(.52+.28*key+.31*max(0.,N.y)+.169*crinkle);
   c*=.39+.61*smoothstep(1.047,1.066,p.y);
   c*=.81+.21*smoothstep(.86,.99,1.-abs(cut.x)*.17);
   c+=glow*.23*smoothstep(.71,.91,fleck);
 }else if(kind==16.){
   c=base*(.63+.39*max(N.y,0.)+.21*key);
 }else if(kind==17.){
   vec2 d=vec2(p.x-(p.x<0.?-1.37:(p.x<1.?.255:1.454)),p.z-.21);
   float r=length(d);
   float glaze=texture2D(noise,p.xz*27.).r;
   c=base*(.41+glaze*.53)+.37*reflection;
   c+=vec3(.69,.41,.13)*strip(r-.113,.0016);
   c+=vec3(.74,.67,.42)*smoothstep(.77,.85,glaze);
   c*=.27+.73*smoothstep(.04,.087,length(d*vec2(.82,1.53)));
 }else if(kind==14.){
   float ribs=.81+.19*pow(abs(sin(atan(N.x,N.z)*16.)),4.);
   c=mix(vec3(.9,.22,.016),vec3(1.58,1.13,.62),exp(-abs(p.y-1.113)*28.))*ribs;
 }else if(kind==7. || kind==8.){
   c+=reflection*(kind==7.?.54:.19)+edge*.09;
   c*=.81+.38*grit;
 }else if(kind==9. || (kind==11. && p.z>-.95 && abs(p.x)<3.)){
   float paper=texture2D(sumi,vec2(p.x+p.z,p.y)*vec2(2.4,1.71)).b;
   float ribs=.805+.112*sin(p.y*277.+paper*.86)+.084*paper;
   float flame=1.-smoothstep(.0,.32,abs(p.y-(kind==9.?2.11:2.205)));
   c=mix(base*.44,base*1.18+glow*.4,flame)*ribs*(.84+.29*grit);
   if(kind==9. && N.z>0.){
     vec2 uv=vec2(atan(N.x,N.z)*.67,(p.y-2.11)*3.)+.5;
     float stamp=texture2D(printMap,(vec2(2.,0.)+clamp(uv,.005,.995))*.25).a;
     c*=1.-.86*stamp;
   }
 }else if(kind==10.){
   c=albedo*1.24;
   if(!outside && p.x< -3.5)c=vec3(.084,.42,.49)*(.48+.59*rot);
 }else if(kind==11.){
   c=base*(shelf>.5?(.12+.69*hot):.44);
   if(p.x>3.55){
     vec2 glass=p.zy+vec2(R.z,R.y)*.035;
     float mist=texture2D(sumi,glass*vec2(.63,.26)).b;
     float water=moisture(glass,26.,V.z).x;
     c=vec3(.084,.46,.58)*(.15+.65*rot+.26*mist)*(.51+.49*wash);
     c+=vec3(.04,.148,.19)*water;
     vec2 reflection=vec2(p.z+.43,p.y-2.06)-vec2(V.z,V.y)*.8;
     c+=vec3(.49,.12,.02)*disk(reflection,4.)*(.46+.39*mist);
   }
   // Silhouettes in the soft reflection stand in for the back row of bottles.
   if(mirror && shelf>.5){
     float bay=mod(p.x+.33,.66)-.33;
     float bottle=abs(mod(bay,.143)-.0715);
     float shape=.044-.025*smoothstep(.53,.69,shelfBand);
     c*=1.-.86*strip(bottle,shape)*(1.-smoothstep(.74,.82,shelfBand))*step(abs(bay),.28);
   }
 }
 if(!outside){
   float poolLight=exp(-lane*lane*5.);
   float bay=mod(p.x+.33,.66)-.33;
   c*=1.-.26*shelf*(1.-smoothstep(.01,.4,abs(abs(bay)-.33)));
   c*=1.-shelf*.37*(1.-poolLight);
   if(car.y>0.){
     if(p.x>3.61 && kind==11.){
       vec3 passing=windowLight(p);
       float along=(car.x-p.z)*car.z;
       float body=car.y*smoothstep(.0,.44,along)*(1.-smoothstep(3.55,4.,along));
       c*=1.-body*.65*(1.-smoothstep(1.38,1.69,p.y));
       c+=passing*(.88+.22*grit);
     }else if(p.x>-.6){
       c+=shaft(p)*(.25+.55*max(N.x,0.)+edge*.38);
     }
   }
   if(p.y<.03){
     vec2 foot=vec2(mod(p.x,.902)-.451,p.z-.957);
     c+=vec3(.18,.059,.013)*disk(vec2(lane,p.z-.53),2.6);
     c*=1.-.86*disk(foot,12.);
   }
   if(p.z>.47 && p.z<.64)c+=glow*.34*exp(-abs(p.y-.863)*11.)*(.66+.34*rot);
   c*=1.-.38*shelf*exp(-abs(shelfBand-.14)*12.);
   // Occlusion and the aperture to the shoji are integrated offline in Blender.
   float aperture=ambient.y;
   float strength=kind==9. || kind==14. || kind==11. ? .19 : .61;
   c*=mix(1.,ambient.x,strength);
   c+=vec3(.083,.32,.399)*aperture*(.42+.5*edge)*(.87+.22*grit);
   float fade=1.-smoothstep(2.7,4.0,abs(p.x))*.64;
   c*=fade*(.76+.24*smoothstep(.02,.85,p.y));
   c+=vec3(.86,.073,.013)*disk(vec2(p.x-2.7,p.y-1.61),.91)*.27;
   c+=vec3(.016,.36,.43)*disk(vec2(p.z-.21,p.y-1.7),.72)*smoothstep(2.64,3.61,p.x)*.61;
   c+=vec3(.015,.057,.069)*min(1.,distanceToEye*.2);
   if(p.y<.93 && p.z<.31) c+=glow*exp(-abs(p.y-.91)*9.)*.45*(.23+.77*poolLight);
   if(p.y>1.03 && p.y<1.46) c+=glow*.21*disk(p.xz-vec2(1.44,-.24),7.);
 } else {
   // Project the viewed point onto the vending cabinet's flat front glass.
   vec3 side=vec3(.286715,0.,-.958016),front=vec3(.958016,0.,.286715);
   vec3 d=p-vec3(-2.39,.148,2.72);
   vec3 local=d+V*(.506-dot(front,d))/max(.05,dot(front,V));
   vec2 pane=vec2(dot(local,side),local.y-1.37);
   if(abs(pane.x)<.505 && abs(pane.y)<.446 && dot(V,front)>.05 && dot(front,d)>.3){
     vec2 ray=vec2(dot(V,side),V.y);
     float streak=pane.x-.34*pane.y+ray.x*1.6;
     float rain=0.;
     if(distanceToEye<2.8)rain=moisture(pane,47.,ray.x).x*(1.-smoothstep(2.1,2.8,distanceToEye));
     float fog=texture2D(noise,pane*.64).r;
     vec3 coolGlass=vec3(.45,.87,1.);
     c*=.81+.12*dot(N,V)+.08*fog;
     c+=coolGlass*(.04+strip(streak-.2,.071)*.091+strip(streak-.09,.009)*.31+.041*fog);
     c+=vec3(.93,.18,.07)*disk(vec2(streak+.41,pane.y*1.38-.12),11.)*.22;
     c+=.55*rain;
   }
   c*=.53+.47*ambient.x;
   c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 }
 gl_FragColor=vec4(c,1.);
}`,mo=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap,sumi;
${Ke}
float pool(vec2 v,float k){return exp(-dot(v,v)*k);}
void main(){
 vec3 V=normalize(cameraPosition-p);
 float fresnel=pow(1.-clamp(dot(V,n),0.,1.),2.);
 float age=texture2D(noise,p.xz*vec2(.45,1.3)).r;
 float line=texture2D(noise,p.xz*vec2(.54,18.)+.31*age).r;
 float fibre=texture2D(noise,p.xz*vec2(1.7,44.)+.91*line).r;
 float board=fract(p.z*3.47+.62);
 float cedar=texture2D(sumi,p.xz*vec2(.48,2.2)+vec2(.11*floor(p.z*3.47+.62),line*.006)).a;
 float gloss=texture2D(sumi,p.xz*vec2(.81,3.8)).b;
 float ripple=.0035*line+.0017*fibre+.002*(cedar-.52);
 vec3 baked=texture2D(lightMap,vec2(p.x/6.+.5,(.5-p.z)/1.1)).rgb;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026);
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.003+ripple*1.4+.0047*gloss);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.47,.149,.045)*(.27+line*.41+.24*age+.2*fibre);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 vec2 light=vec2(mod(p.x+.056+.748,1.496)-.748,p.z+.23);
 wood+=vec3(.54,.25,.041)*pool(light,23.)*(1.-smoothstep(1.61,1.9,abs(p.x)));
 wood+=vec3(1.,.34,.055)*pool((p.xz-vec2(.623,.364))*vec2(1.85,.94),82.)*(.25+.64*fibre);
 wood*=.64+.77*cedar;
 wood*=.69+.31*smoothstep(.0,.011,min(board,1.-board));
 vec3 c=wood*(baked*baked*1.18)+image*(.165+.46*fresnel)*(.28+.72*baked.r);
 c+=vec3(.97,.63,.36)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-d.x,1.09,-p.z-.43)))),48.)*(.18+.32*cedar)*baked;
 if(car.y>0.)c+=shaft(p)*(.41+.41*fibre)*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 gl_FragColor=vec4(c,1.);
}`,ho=`
varying vec2 v;
uniform sampler2D plate,zBuffer;
uniform float focus,near,far;
uniform vec2 pixel;
uniform vec3 lamps[5];
uniform bool compact;
void main(){
 float z=texture2D(zBuffer,v).r;
 float metres=near*far/(far-z*(far-near));
 float coc=smoothstep(.03,1.,abs(metres-focus)/max(.18,metres));

 vec3 light=vec3(0.);
 float radius=mix(.55,compact?4.8:9.,coc)*smoothstep(.0,.85,1.4/focus);
 float level=max(0.,log2(max(radius,1.))-.77);
 vec3 c=textureLod(plate,v,level).rgb;
 float weight=1.;
 // In focus the taps are subpixel. Keep a single sample instead.
 vec3 centre=c;
 if(radius>.7){
   for(int i=0;i<10;i++){
     if(compact && i>=6)break;
     float x=float(i)+.5;
     vec2 axis=vec2(cos(2.4*x),sin(2.4*x))*sqrt(x/(compact?6.:10.));
     vec3 col=textureLod(plate,v+axis*pixel*radius,level).rgb;
     float w=1.+col.r*col.r*2.;
     light+=max(vec3(0.),col-.64);
     c+=col*w;weight+=w;
   }
   c=mix(centre,c/weight+light*(compact?.061:.037),smoothstep(.7,1.25,radius));
 }
 // Existing plate mip levels serve as a low-frequency halation mask.
 vec3 bloom=textureLod(plate,v,compact?4.7:5.2).rgb;
 c+=max(bloom-vec3(.46,.51,.63),vec3(.0))*vec3(.30,.19,.05);
 float mist=0.;
 for(int i=0;i<5;i++){
   vec2 d=(v-lamps[i].xy)*vec2(pixel.y/pixel.x,1.)*lamps[i].z;
   float f=1./(1.+6.*dot(d,d));
   mist+=f*f;
 }
 c+=vec3(1.,.23,.035)*.224*mist;
 vec2 q=v-.5;
 float shadow=1.-smoothstep(.072,.55,dot(q,q))*.56;
 c=pow(max(c,vec3(.0)),vec3(1.11,1.105,1.05))*shadow;
 // Preserve hot paper highlights but roll off the red channel in the mids.
 float luma=dot(c,vec3(.23,.68,.09));
 c=mix(c,vec3(luma),.09);
 c+=vec3(-.011,.013,.024)*(1.-smoothstep(.0,.37,luma));
 c+=vec3(.005,.019,.023)*(1.-smoothstep(.0,.34,c.r));
 c-=.8*max(c-.86,vec3(0.))*smoothstep(.86,1.42,c);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 c+=(grain-.5)*.021;
 gl_FragColor=vec4(c,1.);
}`;async function Wt(t,e,o){let[[i,a,n,f],c,p]=await Promise.all([fo(),new Ce().loadAsync("assets/bh/counter-light.webp"),new Ce().loadAsync("assets/bh/counter-shadow.webp")]);c.wrapS=Me;let h={panorama:{value:c},sumi:o,compact:{value:!1},noise:{value:e},printMap:{value:po()},car:{value:new L(0,0,1)},time:{value:0},mirror:{value:!1}};function v(w){return new F({uniforms:{...h,outside:{value:w}},vertexShader:_t,fragmentShader:vo})}let m=new U(i,v(!0));m.layers.enable(1),m.layers.enable(2);let g=new pe,T=new pe,y=new De(1,1),M=new De(1,1,{depthTexture:new bt(1,1,dt)});M.texture.generateMipmaps=!0,M.texture.minFilter=Ne;let A=Array.from({length:5},()=>new L),u=new Se;u.layers.set(1);let r=new ne,s=new L,l=v(!1),d=new U(n,l);d.layers.enable(1);let x=new U(a,new F({uniforms:{noise:{value:e},reflected:{value:y.texture},lightMap:{value:p},sumi:o,car:h.car,reflectionVP:{value:r}},vertexShader:_t,fragmentShader:mo})),b=Ut(h);g.add(d,x,b);let S={lamps:{value:A},plate:{value:M.texture},zBuffer:{value:M.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new ue},compact:{value:!1}},D=new U(new J(2,2),new F({uniforms:S,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ho}));return D.frustumCulled=!1,T.add(D),{vending:m,warm(w){return Promise.all([t.compileAsync(g,w),t.compileAsync(T,w)])},resize(w,k,q){let N=q?.29:.42;y.setSize(Math.ceil(w*N),Math.ceil(k*N)),M.setSize(w,k),S.compact.value=h.compact.value=q,S.pixel.value.set(1/w,1/k)},paint(w,k,q,N){h.time.value=k+(N?.time??0)*.053,b.count=h.compact.value?10:15;let z=(k-1.157)*54;h.car.value.set(z,Ue.smoothstep(k,1.05,1.116)*(1-Ue.smoothstep(k,1.255,1.32)),1),N&&(h.car.value.y*=1-Ue.smoothstep(N.idle,.12,.76)),N&&N.power>h.car.value.y&&h.car.value.set(N.car,N.power,N.direction),S.focus.value=q,S.near.value=w.near,S.far.value=w.far,w.updateMatrixWorld();for(let B=0;B<A.length;B++){let E=A[B].set((B-2)*1.32,2.11+B%2*.095,-.43),O=E.distanceTo(w.position);E.project(w),E.z>1?E.set(-4,-4,30):E.set(E.x*.5+.5,E.y*.5+.5,2.3*O/w.projectionMatrix.elements[5])}u.position.copy(w.position),u.position.y=2.06-w.position.y,w.getWorldDirection(s),s.y*=-1,u.lookAt(s.add(u.position)),u.projectionMatrix.copy(w.projectionMatrix),u.updateMatrixWorld(),r.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),h.mirror.value=!0,t.setRenderTarget(y),n.setDrawRange(f,n.index.count-f),t.render(g,u),n.setDrawRange(0,n.index.count),h.mirror.value=!1,t.setRenderTarget(M),t.render(g,w),t.setRenderTarget(null),t.render(T,w)}}}var $e=Ct+`
uniform float dawn;
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,34.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.003,.051,.069)*sky+vec3(.002,.047,.061)*glow;
 air+=dawn*dawn*vec3(.37,.105,.038)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;function qt(t,e,o,i,a,n){return new F({uniforms:{...a,noise:{value:i},shops:{value:t},signs:{value:e},grain:{value:o},decals:{value:n}},vertexColors:!0,vertexShader:`
    uniform float travel;
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      if(kind>3.5 && kind<4.5) vPos.xz+=vec2(.022,.037)*sin(vPos.z*5.+travel*19.+vPos.y)*smoothstep(.41,1.43,vPos.y);
      if(kind==5. && vPos.y<2.1) vPos.x-=sign(vPos.x)*(.046+.039*sin(vPos.z*4.86+travel*21.));
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,fragmentShader:$e+`
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise,decals,sumi;
    void main(){
      vec3 p=vPos,n=normalize(vNormal);
      vec3 c;
      float lamp=pow(max(0.,cos(p.z*1.632-1.6)),4.);
      float frost=pow(max(0.,sin(p.z*.86-.8)),4.);
      vec3 v=normalize(cameraPosition-p);
      float rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
      vec3 toLamp=lampCentre()-p;
      float bounce=max(0.,dot(n,normalize(toLamp)))/(.54+dot(toLamp,toLamp));
      float shade=visibility(p+n*.024);
      if(style>6.5){
        float ribs=sin(p.y*306.)*(1.-smoothstep(.004,.012,fwidth(p.y)));
        float warmth=.59+.71*max(0.,dot(n,v))+.104*ribs;
        c=vTint*warmth*(.69+.38*texture2D(grain,p.xy*3.).r);
        c+=vec3(.39,.094,.018)*vTint.g;
      }else if(style>4.5){
        c=texture2D(decals,vUV).rgb;
        if(style>5.5){
          c=c*1.48+vec3(.012,.035,.064);
        }else if(p.y<2.25){
          float crease=sin(31.*p.z+.28*sin(23.*travel+p.y));
          float weave=texture2D(grain,p.zy*5.).r;
          c*=vec3(1.,.79,.65)*(.51+.19*crease+.56*weave+.17*shade);
        }else{
          c*=1.24+.18*cos(p.z*9.);
        }
      }else if(style>3.5){
        float leaf=texture2D(noise,p.yz*2.).r;
        c=vTint*(.048+.34*shade+.15*lamp)*(.31+leaf)+vec3(.018,.034,.028)*rim*leaf;
      }else if(style>2.5)c=vTint*2.1;
      else if(style>1.5){
        float pulse=.95+.05*sin(17.*travel+p.z);
        vec2 edge=min(vUV,1.-vUV);
        c=texture2D(signs,vUV).rgb*(1.46*pulse+.12*shade);
        float side=fract(vUV.x*8.);
        float lip=smoothstep(.01,.12,edge.y)*smoothstep(.0,.121,min(side,1.-side));
        c*=.39+.51*lip+.13*cos((vUV.y-.5)*5.97);
        c+=vec3(.11,.043,.016)*pow(1.-abs(n.z),2.);
      }else if(style>.5){
        float top=fract(vUV.y*2.);
        float inset=smoothstep(.0,.13,min(top,1.-top));
        vec3 shop=texture2D(shops,vUV).rgb;
        c=shop*vec3(1.,.68,.54)*(.52+1.12*smoothstep(.15,1.24,p.y))*(.48+.38*inset+.14*shade);
        // Moist panes carry dim sliding reflections from across the lane.
        float bay=fract(vUV.x*2.);
        vec3 ray=reflect(-v,n);
        vec2 wetUV=p.zy*vec2(1.7,.73);
        float wet=texture2D(sumi,wetUV).b;
        float level=sin(p.z*1.72+ray.z*3.1+wet*.13);
        float glint=exp(-19.*abs(level-.36));
        c*=.63+.29*inset+.17*wet;
        c*=.47+.53*smoothstep(.02,.096,min(bay,1.-bay));
        c+=vec3(.026,.109,.147)*glint*(.27+rim*.81);
        c+=vec3(.002,.047,.061)*frost*rim;
        c+=vec3(.38,.048,.014)*bounce*(.11+.95*rim);
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float wood=step(vTint.b*1.41,vTint.r);
        vec2 grainUV=mix(st,st.yx,step(.6,abs(n.y)));
        float age=texture2D(noise,st*.92).r;
        float fibre=texture2D(sumi,grainUV.yx*vec2(.61,2.1)+age*.017).a;
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),mix(46.,18.,wood));
        float ao=.24+.76*smoothstep(.01,1.15,p.y);
        float sill=smoothstep(1.85,2.54,abs(p.x));
        vec3 toward=vec3(sign(p.x)*2.65-p.x,2.77-p.y,0.);
        float shop=1./(.31+dot(toward,toward));
        float spill=shop*max(0.,dot(n,normalize(toward))+.18);
        float seam=abs(mod(p.z-(p.x>0.?8.68:8.)+1.925,3.85)-1.925);
        ao*=1.-sill*.38*smoothstep(1.43,1.83,seam);
        ao*=1.-sill*.32*(1.-smoothstep(.0,.33,abs(p.y-2.95)));
        vec3 light=vec3(.071,.107,.144)+vec3(.11,.52,.67)*max(0.,dot(l,n))*(.32+frost);
        light+=vec3(1.,.096,.037)*(.11+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        light+=vec3(1.,.317,.081)*(.55*spill+.21*shop)*sill;
        float patina=mix(.21+rough*2.,.09+1.47*fibre+.24*age,wood);
        c=vTint*light*patina*ao*(.42+.58*shade);
        c+=highlight*vec3(.12,.43,.58)*rough*(.23+.77*shade);
        c+=vec3(.55,.06,.02)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
        c+=vec3(.03,.095,.124)*rim*(.36+.6*age)*(.3+.7*shade);
        c+=vec3(.93,.18,.045)*bounce*(.29*vTint+.038*rough);
      }
      // Preserve the warm key and soften clipped lightbox whites before haze.
      float hot=max(0.,max(c.r,max(c.g,c.b))-.72);
      c*=1./(1.+.41*hot);
      c*=.74+.26*smoothstep(.03,.55,p.y);
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`})}function Ot(t,e){let o=new je,i=new yt(1.69,3.54,24,1,!1);for(let[a,n]of t){let f=new F({transparent:!0,blending:me,side:st,depthWrite:!1,uniforms:{source:{value:new L(a,3.58,n)},grain:{value:e},compact:{value:!1}},vertexShader:`
     varying vec3 endPoint;
     void main(){vec4 world=modelMatrix*vec4(position,1.);endPoint=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`
    uniform vec3 source;
    uniform bool compact;
    uniform sampler2D grain;
    varying vec3 endPoint;
    void main(){
      vec3 view=endPoint-cameraPosition;
      float d=length(view);
      vec3 dir=view/d;
      vec3 delta=source-cameraPosition;
      // Bound the integration by a sphere through apex and base rim.
      vec3 center=delta-vec3(0.,2.174,0.);
      vec3 ortho=cross(center,dir);
      float start=max(0.,dot(center,dir)-sqrt(max(0.,4.73-dot(ortho,ortho))));
      float sum=0.;
      float jitter=.38+.24*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float stepLen=(d-start)/(compact?5.:9.);
      for(int i=0;i<9;i++){
       if(compact&&i>=5)break;
       vec3 p=dir*(d-(float(i)+jitter)*stepLen)-delta;
       float h=-p.y;
       float cone=1.-smoothstep(.02,1.,dot(p.xz,p.xz)/max(.0001,h*h*.224));
       float beam=step(.0,h)*smoothstep(0.,.26,h)*cone/(.24+h*h*.45);
       sum+=beam;
      }
      float core=length(cross(delta,dir));
      float bloom=.033/(.07+core*core);
      float density=.62+texture2D(grain,endPoint.xy*.08+endPoint.zy*.17).r;
      float scatter=(sum*stepLen*.29+bloom)*density*smoothstep(.01,.29,3.58-endPoint.y)*(.24+.76*smoothstep(.0,1.85,d));
      gl_FragColor=vec4(vec3(.34,.87,1.)*scatter,1.);
    }`}),c=new U(i,f);c.position.set(a,1.81,n),o.add(c)}return o}function Ht(t,e,o,i,a,n,f,c,p){let h=new Se,v=Ye(e,o),m,g;h.layers.set(1),t.traverse(r=>r.layers.enable(1));let T=new De(1,1,{depthBuffer:!0,generateMipmaps:!1}),y=new ne,M={pavement:{value:o},iron:{value:c},image:{value:T.texture},mirrorVP:{value:y},...n.uniforms,noise:{value:f},compact:{value:!1}},A=new F({uniforms:M,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:$e+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron,sumi;
   uniform bool compact;
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float damp=texture2D(noise,st*.23+.46).r;
     float aggregate=texture2D(pavement,st*3.47+damp*.072).r;
     vec3 pebble=texture2D(sumi,ground.xz*.78+vec2(.036,.021)*damp).rgb;
     vec2 micro=pebble.rg-.5;
     float pooling=texture2D(noise,vec2(.36,.22)*ground.xz+.81).r;
     float pool=smoothstep(.365,.66,damp*.49+pooling*.48+.11*height-.13*pebble.b);
     float roughWet=clamp(.19+.61*pebble.b+.25*aggregate-.41*pool,.03,.87);
     // Relief and the chipped lip of a cast iron cover, repeated along the
     // sewer axis. Keep the UV derivatives continuous at the rim.
     vec2 lid=vec2(ground.x-.075,mod(ground.z+3.46,8.6)-4.3);
     float dist=length(lid);
     float ironwork=1.-smoothstep(.343,.354,dist);
     vec2 reliefUV=clamp(lid*vec2(.64,-.64)+vec2(.25,.75),vec2(.006,.503),vec2(.494,.997));
     float relief=texture2D(iron,reliefUV).r*ironwork;
     vec2 bevel=clamp(vec2(dFdx(relief),dFdy(relief)),vec2(-.5),vec2(.5));
     float close=1.-smoothstep(3.,10.,distance(cameraPosition,ground));
     pool=mix(pool,.24+.61*relief,ironwork);
     float water=texture2D(pavement,st*vec2(.53,2.4)+travel*.048).r;
     vec2 grid=ground.xz*1.7;
     vec2 cell=floor(grid);
     float phase=fract(dot(cell,vec2(.235,.797))+travel*(4.2+1.22*sin(cell.x+cell.y)));
     vec2 ripple=fract(grid)-.5+.09*sin(cell.yx*6.71+cell);
     float attenuation=close*(1.-ironwork);
     float r=length(ripple);
     float wave=attenuation*sin(89.*(r-phase*.39))*(1.-phase)*(1.-smoothstep(.02,.09,abs(r-phase*.42)));
     vec2 bend=(slope+wave*ripple*.98)*vec2(.071,.207)*(1.-.63*pool);
     bend+=micro*vec2(.079,.23)*roughWet*close;
     bend+=bevel*.056*close;
     bend.y+=(water-.31)*.049;
     vec2 uv=projected.xy/projected.w*.5+.5+bend;
     vec2 offset=vec2(.002,.002+roughWet*.043+abs(water-.27)*.018);
     vec3 reflectance=texture2D(image,uv).rgb*.5;
     reflectance+=(texture2D(image,uv+offset).rgb+texture2D(image,uv-offset).rgb)*.25;
     if(!compact){
       reflectance=mix(reflectance,(texture2D(image,uv+offset*2.6).rgb+texture2D(image,uv-offset*2.6).rgb)*.5,.23);
     }
     float grazing=1.-normalize(cameraPosition-ground).y;
     float grit=mix(height,aggregate,.34);
     float wet=(.135+grazing*.35+pool*.46)*smoothstep(.045,.315,grit);
     wet*=1.-.67*roughWet;
     float edge=1.-smoothstep(1.975,2.34,abs(ground.x));
     vec3 c=vec3(.022,.035,.045)*height*height+reflectance*wet;
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.118,.185)*sheen*height*height;
     // Red shop spill on the side of walking traffic, broken by the stones.
     vec2 lampside=vec2(abs(ground.x)-1.71,mod(ground.z-2.12*sign(ground.x),3.85)-1.925);
     float splash=exp(-dot(lampside,lampside)*1.58);
     c+=vec3(.205,.042,.008)*splash*(.18+grit+micro.x*.48);
     c*=.57+.68*pebble.b+.17*pool;
     float lamps=sin(.433*(ground.z-2.3)+1.57);
     float spot=pow(max(0.,lamps*lamps),5.)/(1.+3.*pow(abs(ground.x-lamps*1.24),2.));
     c+=vec3(.018,.19,.24)*spot*height*height;
     float shade=visibility(ground);
     vec2 foot=(ground.xz-lampCentre().xz-vec2(.39,-.61))*vec2(1.38,1.06);
     float silhouette=1.-smoothstep(.47,1.19,length(foot));
     // Keep the near-grazing reflection in shade. Only darken the direct light.
     c*=.59+.41*shade;
     c+=vec3(.018,.056,.073)*shade*height*(.18+edge);
     c+=vec3(.085,.012,.003)*exp(-dot(foot,foot)*.29)*height;
     c*=1.-.49*silhouette;
     // Blue drink-case spill, a broken paint edge and dark expansion joints.
     vec2 vendor=(ground.xz-vec2(-1.95,2.83))*vec2(.84,1.17);
     c+=vec3(.04,.21,.33)*grit/((1.+dot(vendor,vendor))*(1.+dot(vendor,vendor)));
     float wear=smoothstep(.12,.49,grit+damp*.19+micro.x*.29-pebble.b*.074);
     float line=abs(abs(ground.x)-1.81+(aggregate-.28)*.023+(damp-.55)*.018);
     float aa=min(.047,fwidth(line)*.7);
     float paint=(1.-smoothstep(.054-aa,.059+aa,line))*wear;
     float joint=abs(mod(ground.z+.26+height*.021+damp*.064,5.51)-2.755);
     c*=1.-.62*(1.-smoothstep(.002,.016,joint))*close;
     c*=mix(1.,.53+1.6*aggregate,close*(1.-pool*.62));
     c+=vec3(.187,.207,.19)*paint*(.32+grit+spot*1.26+.27*splash);
     c=mix(c,c*(.112+.89*relief)+vec3(.064,.094,.1)*relief*(.37+grit),ironwork);
     c+=vec3(.31,.44,.49)*max(0.,dot(bevel,vec2(.5,-.88)))*close;
     // Contact shadows beneath the parked wheels and damp curb.
     vec2 cycle=vec2(abs(ground.x)-1.78,ground.z+(ground.x<0.?1.34:10.51));
     cycle.y=abs(cycle.y)-.54;
     float contact=exp(-44.*dot(cycle,cycle))+.52*exp(-dot(cycle*vec2(3.71,1.31),cycle*vec2(3.71,1.31)));
     c*=1.-.576*contact;
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`}),u=new U(new J(6.6,49),A);return u.rotation.x=-Math.PI*.5,u.position.z=-10,t.add(u),{warm:v.warm,async prepareBar(r){let s=await Wt(e,f,n.uniforms.sumi);await s.warm(r.clone()),g&&s.resize(...g),t.add(s.vending,p),n.invalidate(),m=s},resize(r,s,l){g=[r,s,l],m?.resize(...g);let d=l?.29:.43;T.setSize(Math.max(96,Math.round(r*d)),Math.max(128,Math.round(s*d))),M.compact.value=l;for(let x of a.children)x.material.uniforms.compact.value=l},paint(r,s,l,d=0,x=!1){if(s>=.956)return m&&m.paint(r,s,l,this.living),(!x&&s<=1.17||!m)&&v.paint(r,s,!m),!!m;n.bake(M.compact.value),M.travel.value=(this.living?.time??0)*.24,M.dawn.value=d,h.position.copy(r.position),h.position.y*=-1,h.rotation.set(-r.rotation.x,r.rotation.y,-r.rotation.z,r.rotation.order),h.projectionMatrix.copy(r.projectionMatrix),h.updateMatrixWorld(),y.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),u.visible=i.visible=a.visible=!1,e.setRenderTarget(T),e.render(t,h),e.setRenderTarget(null),u.visible=i.visible=a.visible=!0,e.render(t,r),x||v.paint(r,s)}}}function uo(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(o,i,a)=>{t.strokeStyle=a,t.lineWidth=i,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let o=0;o<30;o++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",o%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),o%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let o of[-190,190])t.fillStyle="#151515",t.fillRect(o-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(o-13,-3,26,6);t.restore()}function Yt(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),uo(e),e.textAlign="center",e.textBaseline="middle";for(let i of[!1,!0]){let a=i?96:0;e.fillStyle=i?"#083637":"#b01009",e.fillRect(512,a,512,96),e.strokeStyle=e.fillStyle=i?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,a+7,496,82),e.font=i?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(i?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,a+50,440);let n=i?768:512;e.fillStyle=i?"#09373c":"#97211c",e.fillRect(n,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...i?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((f,c)=>e.fillText(f,n+(i?96:32)+64*c,261,53));for(let f of[207,316])e.fillRect(n,f,256,2)}for(let i=0;i<4;i++){let a=512+128*i;e.fillStyle=i===0?"#cb1905":"#0048aa",e.fillRect(a,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(i===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",a+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][i],a+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[i,a,n,f]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let c=i===3?914:512+i*134;e.fillStyle=n,e.fillRect(0,c,1024,134),e.strokeStyle=e.fillStyle=f,e.lineWidth=2,e.strokeRect(12,c+7,1e3,120),e.font=i===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(a,512,c+(i===3?55:68),940)}let o=new X(t);return o.colorSpace=he,o.anisotropy=2,o}var le=(t,e,o,i)=>[(t+1)/1024,1-(e+i-1)/1024,(t+o-1)/1024,1-(e+1)/1024];function it(t,e,o,i){let a=o>0,n=(c,p,h,v,m,g)=>{let T=o*h,y=i+o*(c-v*.5),M=y+o*v;t.face([T,p,y],[T,p,M],[T,p+m,M],[T,p+m,y],16777215,5,g)},f=a?6833718:5513499;t.box(o*2.67,2.48,i,.15,.46,2.48,f),n(0,2.271,2.588,2.378,.415,i<-25?le(0,914,1024,110):i<-16?le(0,a?646:512,1024,134):i>-6?le(0,780,1024,134):le(512,a?96:0,512,96)),t.box(o*2.664,.18,i,.68,.06,1.91,8484723);for(let c of[-1,1]){t.box(o*2.64,1.21,i+c*.862,.136,2.1,.097,f),e.box(o*2.675,.44,i+c*.4,.145,.48,.809,f);for(let p=0;p<5;p++)e.box(o*2.666,1.46,i+c*(.063+p*.16),.066,1.55,.023,f);e.rod([o*2.559,.886,i+c*.108],[o*2.559,1.241,i+c*.108],.017,15448425)}if(!(i<-16||i>-6)){t.rod([o*2.491,2.202,i-1.026],[o*2.491,2.202,i+1.026],.027,f);for(let c=0;c<4;c++)n((c-1.5)*.417,1.593+.015*Math.cos(c*4),2.489-.012*c,.404,.622,le((a?768:512)+c*64,192,64,140))}}function Kt(t){let e=(i,a,n)=>[-2.39+.286715*i+.958016*n,.148+a,2.72-.958016*i+.286715*n],o=(i,a,n,f,c,p)=>{let h=i-f*.5,v=i+f*.5;t.face(e(h,a,n),e(v,a,n),e(v,a+c,n),e(h,a+c,n),16777215,6,p)};for(let i=0;i<3;i++){let a=1.008+i*.291;for(let n=0;n<9;n++){let f=(i*3+Math.floor(n/2))%4;o((n-4)*.109,a-.001,.483,.089,.041,le(512+128*f,332,128,84))}}o(.257,.727,.388,.144,.052,le(512,416,120,96)),o(-.021,.319,.395,.216,.063,le(632,416,152,96)),o(-.21,.583,.333,.549,.237,le(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),o(.404,.736,.39,.01,.038,le(516,420,9,83));for(let i=0;i<9;i++){let a=.234+i*.032;t.face(e(-.581,a,-.223),e(-.581,a,.151),e(-.581,a+.013,.151),e(-.581,a+.013,-.223),2364181)}return t.finish()}function $t(t,e,o){let i=new F({uniforms:{dawn:e,noise:{value:o}},vertexShader:`
      attribute float kind;
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      void main(){
        p=position;grid=uv;part=kind;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      uniform float dawn;
      uniform sampler2D noise;
      void main(){
        float light=smoothstep(.23,1.,dawn);
        float haze=exp(-max(0.,p.y)*.28);
        vec3 c;
        if(part<.5){
          float strand=texture2D(noise,p.xy*vec2(.014,.138)+vec2(.045*dawn,0.)).r;
          vec2 sun=p.xy-vec2(.47,1.08+2.42*light);
          float r=length(sun);
          float rim=exp(-r*.36);
          vec3 sky=mix(vec3(.032,.132,.209),vec3(.94,.395,.19),
            exp(-abs(p.y-2.85)*.31)*(.65+.39*strand));
          sky+=vec3(.9,.53,.27)*rim;
          sky+=vec3(.59,.181,.045)*exp(-abs(sun.y)*2.)*exp(-abs(sun.x)*.46);
          sky+=vec3(.6,.81,1.)*(1.-smoothstep(.546,.612,r));
          c=mix(vec3(.004,.027,.059)+haze*vec3(.0,.076,.095),sky,light);
          c=mix(c,vec3(.002,.011,.021),smoothstep(10.,28.,p.y));
        }else{
          float depth=clamp((-p.z-30.)*.079,.08,.93);
          vec2 index=floor(grid);
          float seed=fract(sin(dot(index,vec2(23.32,17.92))+floor(p.z*2.+.5))*7452.);
          vec2 w=abs(fract(grid)-.5);
          vec2 aa=min(vec2(.29),fwidth(grid)*.65);
          vec2 win=1.-smoothstep(vec2(.31,.259)-aa,vec2(.31,.259)+aa,w);
          float farField=smoothstep(-18.,3.,cameraPosition.z);
          float lamps=win.x*win.y*step(.61+light*.15,seed)*(1.-farField*.8);
          lamps*=.35+.59*seed;
          c=vec3(.004,.014,.025)+depth*vec3(.009,.051,.07);
          c+=light*(vec3(.044,.014,.009)+depth*vec3(.27,.094,.048));
          if(part<1.5){
            float column=fract(sin(147.38*index.x+floor(p.z*2.))*226.6);
            float blinds=smoothstep(.33,.51,w.y)*.45;
            float terrace=step(.73,fract(grid.y*.5+.27));
            c*=.81+.21*column-.19*blinds+.038*terrace;
            c+=vec3(.015,.032,.055)*win.x*win.y;
            c+=mix(vec3(.125,.482,.68),vec3(1.,.51,.18),step(.77,seed))*lamps*(.66-.42*depth);
            c+=vec3(.071,.047,.015)*light*step(.949,fract(grid.x*.125));
          }else if(part>2.5)c+=vec3(.95,.047,.012);
          c=mix(c,vec3(.005,.074,.096)+light*vec3(.27,.072,.028),
            min(1.,haze*.63+depth*.18));
        }
        float halo=length(p.xy-vec2(.48,2.9));
        c+=vec3(.55,.189,.042)*exp(-halo*1.52)*light;
        float ground=1.-smoothstep(.1,2.4,p.y);
        c+=ground*light*vec3(.21,.084,.032)*exp(-abs(p.x-.24)*.88);
        c=mix(c,vec3(.006,.091,.119),
          (1.-light)*smoothstep(-15.,2.,cameraPosition.z)*.73*exp(-abs(p.y-1.6)*.27));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),a=t(i),n=(p,h,v,m,g,T,y=1,M=1)=>{let A=p-m/2,u=p+m/2;a.face([A,h,v],[u,h,v],[u,h+g,v],[A,h+g,v],16777215,T,[0,0,y,M])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([p,h,v,m],g)=>{n(p,0,h,v,m,1,Math.ceil(v*(g%2?7:10)),Math.ceil(m*(g%2?5:6))),n(p,m,h,v+.021,.026,2),n(p-v*.18,m,h,v*.32,m*.051,2),g%3===0&&(n(p,m,h,.015,.443,2),n(p,m+.44,h,.036,.034,3))}),n(0,0,-46,78,52,0);let c=a.finish();return c.renderOrder=1,c}function Ze(t){let e=[],o=[],i=[],a=[],n=[],f=[];function c(m,g,T,y,M,A=0,u=[0,0,1,1]){let r=e.length/3,[s,l,d,x]=u,b=new L(...m),S=new L(...g).sub(b).cross(new L(...y).sub(b)).normalize();e.push(...m,...g,...T,...y);let D=new be(M);for(let w=0;w<4;w++)i.push(D.r,D.g,D.b),n.push(A),a.push(S.x,S.y,S.z);o.push(s,l,d,l,d,x,s,x),f.push(r,r+1,r+2,r,r+2,r+3)}function p(m,g,T,y,M,A,u,r=0){let s=m-y*.5,l=s+y,d=g-M*.5,x=d+M,b=T+A*.5,S=b-A;c([s,d,b],[l,d,b],[l,x,b],[s,x,b],u,r),c([l,d,S],[s,d,S],[s,x,S],[l,x,S],u,r),c([s,d,S],[s,d,b],[s,x,b],[s,x,S],u,r),c([l,d,b],[l,d,S],[l,x,S],[l,x,b],u,r),c([s,x,b],[l,x,b],[l,x,S],[s,x,S],u,r),c([s,d,S],[l,d,S],[l,d,b],[s,d,b],u,r)}function h(m,g,T,y,M=6,A=0){let u=new L(...m),r=new L(...g),s=r.clone().sub(u).normalize(),l=new L(Math.abs(s.y)>.9?1:0,Math.abs(s.y)>.9?0:1,0).cross(s).normalize().multiplyScalar(T),d=s.clone().cross(l),x=(b,S)=>b.clone().addScaledVector(l,Math.cos(2*Math.PI*S/M)).addScaledVector(d,Math.sin(2*Math.PI*S/M)).toArray();for(let b=0;b<M;b++)c(x(u,b),x(u,b+1),x(r,b+1),x(r,b),y,A)}function v(){let m=new ee;for(let[g,T,y]of[["position",e,3],["normal",a,3],["color",i,3],["kind",n,1],["uv",o,2]])m.setAttribute(g,new ke(T,y));return m.setIndex(f),m.computeBoundingSphere(),new U(m,t)}return{box:p,rod:h,face:c,finish:v}}function xo(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C"].forEach((a,n)=>{let f=n*128,c=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620"][n],p=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08"][n];e.fillStyle=c,e.fillRect(f,0,128,512),e.fillStyle=p,e.strokeStyle=p,e.lineWidth=2,e.strokeRect(f+8,12,112,488),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let h=Math.min(138,435/a.length);[...a].forEach((v,m)=>{let g=261+(m-(a.length-1)/2)*h;v==="\u30FC"?e.fillRect(f+60,g-31,8,66):e.fillText(v,f+64,g)});for(let v of[34,478])e.fillRect(f+47,v,34,4)});let i=new X(t);return i.colorSpace=he,i.anisotropy=2,i}function go(t,e){let o=Ze(e),i=Ze(e),{box:a,face:n,rod:f}=o,c=[],p=6041635,h=4149588,v=2503478,m=16750416,g=4848381,T=(u,r,s,l)=>{let d=u;for(let x=1;x<=10;x++){let b=x*.1,S=u.map((D,w)=>D+(r[w]-D)*b-(w===1?4*s*b*(1-b):0));i.rod(d,S,l,1380629,4),d=S}};for(let u of[-1,1]){let r=u;a(r*2.7,.07,-10,.85,.14,46,5656914),a(r*2.1375,.009,-10,.275,.018,46,1251356);for(let s of[2.002,2.127,2.262])a(r*s,.024,-10,.02,.016,46,8426388);for(let s=0;s<72;s++)if(i.box(r*2.7,.146,10-s*.6,.84,.013,.585,6575185),s%7===0)for(let l=0;l<14;l++)i.box(r*2.1375,.023,10.27-s*.6-l*.042,.25,.014,.016,10661289);else i.box(r*2.1375,.021,10-s*.6,.255,.014,.583,7368555);for(let s=0;s<11;s++){let l=8-s*3.85+(r>0?.68:0),d=r*(2.88+.09*Math.sin(s*37)),x=(r>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[s],b=6.2+Math.cos(s*25.8+r)*.7,S=r<0&&(s===4||s===7||s===9)||r>0&&(s===6||s===8);S&&it(o,i,r,l),r===1&&s===3&&it(o,i,r,-3.75),a(d+r*.84,b/2,l,1.66,b,3.83,s%2?4404010:2634552),a(d-r*.03,.25,l,.15,.25,3.8,2431513);let D=l-r*1.82,w=l+r*1.82,k=d-r*.018,q=x%2*.5,N=x<2?.5:0;n([k,.31,D],[k,.31,w],[k,2.77,w],[k,2.77,D],16777215,1,[q+.009,N+.012,q+.49,N+.49]);for(let z of[-1,1])a(d-r*.07,1.66,l+z*1.84,.22,3.3,.14,p),a(d-r*.12,1.5,l+z*1.71,.085,2.72,.05,h);for(let z of[.34,2.74,3.17,b-.18])a(d-r*.12,z,l,.26,.12,3.84,p);if(x!==3){a(d-r*.11,1.01,l,.29,.085,3.52,p),a(d-r*.09,2.41,l,.13,.06,3.56,2692886);for(let z of[-1,0,1])a(d-r*.072,1.7,l+z*1.14,.085,2.06,.049,2299415);if(s<7)for(let z=0;z<18;z++){let B=l-1.6+.183*z;i.box(d-r*.145,.66,B,.085,.6,.07,3742227),x===1&&(z<3||z>14)&&i.box(d-r*.16,1.67,B,.11,1.34,.04,2626061)}}for(let z=0;z<3;z++)a(d-r*(.18+z*.242),3.12-.104*z,l,.32,.115,3.85,v);if(f([d-r*.8,2.86,l-1.92],[d-r*.8,2.86,l+1.92],.056,h),s<8){for(let z=0;z<21;z++)i.rod([d,3.25,l-1.84+z*.183],[d-r*.83,2.9,l-1.84+z*.183],.042,3491145,5);for(let z of[-1,1])i.rod([d-r*.1,2.33,l+1.63*z],[d-r*.63,2.93,l+1.63*z],.048,p,5)}a(d-r*.35,2.79,l,.065,.044,2.96,s%4===0?g:m,3),a(d-r*.028,4.35,l,.05,1.64,2.9,857372);for(let z=0;z<5;z++)a(d-r*.062,4.31,l-1.15+.57*z,.051,1.26,.5,(s+z*2+r)%7===0?16422492:1521220,(s+z*2+r)%7===0?3:0);for(let z=0;z<3;z++)a(d-r*.17,3.65+.19*z,l,.1,.041,3.3,h);if(f([d-r*.21,.19,l-1.53],[d-r*.21,b,l-1.53],.069,h),s<8){let z=r===1&&s===3?2.44:r*(1.85+.22*Math.sin(7*s)),B=r===1&&s===3||r===-1&&s===1?3.72:2.99+.47*Math.sin(12*s+r),E=l-1.12,O=S?r<0?1:5:r<0&&s===3?4:(s*3+(r===1?3:0))%8;c.push([z,B,E+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232][O]]),a(z,B,E,.54,1.82,.19,v),n([z-.244,B-.868,E+.097],[z+.244,B-.868,E+.097],[z+.244,B+.868,E+.097],[z-.244,B+.868,E+.097],16777215,2,[(O+.025)/8,.01,(O+.975)/8,.99]);for(let C of[-.61,.61])a(r*2.36,B+C,E,1.1,.05,.06,h);if(s%2===0){i.box(d-r*.32,3.76,l+.67,.54,.72,1.12,11183257),i.box(d-r*.6,3.76,l+.6,.025,.56,.81,v);for(let C=0;C<9;C++)i.box(d-r*.62,3.518+C*.06,l+.61,.03,.021,.84,9798775)}if(i.box(d-r*.23,1.58,l+1.53,.24,.41,.32,7499873),(s+r)%3===0&&!S)for(let C=0;C<(r>0?2:3);C++){let R=.32+C*.352,I=r*2.29;i.box(I,R,l+.91,.52,.33,.68,5775384);for(let $ of[-.34,.34]){for(let W=0;W<5;W++)i.box(I-.22+W*.109,R,l+.91+$,.032,.31,.032,11025446);for(let W of[-.15,.011,.15])i.box(I,R+W,l+.91+$,.56,.044,.035,11547167)}}else if(s%2===0){let C=r*2.28,R=S?l+1.49:l-.324,I=S?O:(s+3+r)%8;a(C,.6,R-.18,.34,.89,.34,p),n([C-.135,.25,R],[C+.135,.25,R],[C+.135,.94,R],[C-.135,.94,R],16777215,2,[(I+.02)/8,.01,(I+.98)/8,.99]),s!==2&&c.push([C,.57,R+.05,1.3,1.38,16736530])}if(s>0&&(s+r)%3!==0&&(s+r)%4!==2){let C=r*2.38,R=l+(s%2===0?-1.31:1.18);i.rod([C,.145,R],[C,.463,R],.16,7684136,9),i.rod([C,.409,R],[C,.45,R],.178,10575928,9);for(let I=0;I<10;I++){let $=[C+.27*Math.cos(4*I),.94+.41*Math.sin(23*I),R+.38*Math.sin(4*I)];i.rod([C,.38,R],$,.012,3693351,3);for(let W=1;W<=5;W++){let ce=17*W+4*I,fe=$[0],Y=$[1]-.064*W,xe=$[2],de=.226*Math.cos(ce),ae=.21*Math.sin(ce),K=[fe,Y,xe],Q=[fe+de,Y-.115-.043*Math.cos(I),xe+ae],ve=[fe+de*.5-ae*.084,Y+.012*Math.sin(I+W),xe+ae*.5+de*.084],ye=[fe+de*.5+ae*.084,Y+.012*Math.sin(I+W),xe+ae*.5-de*.084];i.face(K,ve,Q,ye,6526532,4),i.face(K,ye,Q,ve,5075254,4)}}}}}for(let s=0;s<5;s++){let l=5.7-s*7.7+r*1.1+(r<0&&s>=3?1.87:0);f([r*2.04,0,l],[r*2.04,7.36,l],.086,h,9);for(let d of[.44,.7,.96])i.rod([r*2.04,d,l],[r*2.04,d+.112,l],.089,16761401,10);for(let d of[3.91,5.25,6.8])a(r*2.04,d,l,1.24,.061,.084,h);a(r*1.77,4.61,l,.35,.74,.38,6451833);for(let d=0;d<4;d++){let x=r*(1.59+d*.26),b=4.05+d*.72;T([x,b,l],[x,b,l-7.7],.4+d%2*.34,.016),r>0&&T([x,b,l],[-x,b-.2,l-2.2-d*.28],.47+.12*d,.012)}}}for(let u of[-1,1])f([u*1.93,0,-29.61],[u*1.93,4.76,-29.61],.14,8660760,9),a(u*1.93,.44,-29.61,.38,.88,.38,h),i.rod([u*1.93,2.77,-29.61],[u*1.15,3.54,-29.61],.066,p);a(0,3.62,-29.61,4.48,.18,.28,9511192),a(0,4.2,-29.61,4.68,.37,.31,8987931),a(0,4.44,-29.61,4.8,.14,.49,1385777);for(let u of[-26.5,-30.4]){T([-2.36,3.76,u],[2.36,3.76,u],.41,.016);for(let r=-5;r<=5;r++){let s=r*.397,l=3.12+.41*(s/2.36)**2;f([s,l-.151,u],[s,l+.16,u],.115,r%2?16724747:16751448,10,7),i.box(s,l+.18,u,.12,.098,.12,h),i.box(s,l-.162,u,.12,.034,.12,h),c.push([s,l,u+.13,.93,1.15,r%2?16264717:16746821])}}for(let[u,r]of Zt)c.push([u,3.58,r+.16,2.9,1.77,6678015]),a(u,3.69,r,.7,.14,.29,h),a(u,3.595,r,.55,.06,.24,12517375,3),f([u,3.73,r],[Math.sign(u)*2.85,4.03,r],.042,h);f([1.33,4.24,-5],[2.93,4.24,-5],.049,h);let y=new se(new J(1,1),new F({transparent:!0,blending:me,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.42*exp(-6.*v)+.15*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),c.length);c.forEach(([u,r,s,l,d,x],b)=>{y.setMatrixAt(b,new ne().makeScale(l,d,1).setPosition(u,r,s)),y.setColorAt(b,new be(x))}),t.add(y);let M=i.finish(),A=o.finish();return A.layers.enable(2),M.layers.enable(2),t.add(A,M),M}var Zt=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function Xt(t,e){let o=new Ce,[i,a,n,f]=await Promise.all([o.loadAsync("assets/bh/shop-atlas.webp"),o.loadAsync("assets/bh/stone.webp"),Le("sumi"),Le("roji")]);i.colorSpace=he,i.anisotropy=4,a.wrapS=a.wrapT=Me,e.initTexture(i),e.initTexture(a),await new Promise(y=>setTimeout(y,0));let c=At(t,e),p=qe();c.uniforms.dawn={value:0},c.uniforms.sumi={value:Ft(n)},t.add($t(Ze,c.uniforms.dawn,p));let h=Yt(),v=qt(i,xo(),a,p,c.uniforms,h),m=go(t,v),g=Ot(Zt,a);t.add(g),t.background=new be(199958);let T=Ht(t,e,a,m,g,c,p,h,Kt(Ze(v)));return Nt(t,f,c.uniforms,$e)&&(e.domElement.dataset.craft=n?"ready":"base"),t.add(Rt(p,c.uniforms.travel)),T}function Jt(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let o=e.getContext("2d");o.scale(e.width/1536,e.height/960);let i=o.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((v,m)=>i.addColorStop(m/6,v)),o.fillStyle=i,o.fillRect(0,0,1536,960);let a=o.createRadialGradient(794,440,0,790,443,412);if(a.addColorStop(0,"#ffbe59ac"),a.addColorStop(1,"#ff280000"),o.fillStyle=a,o.fillRect(0,0,1536,960),o.fillStyle="#230907",o.textAlign="center",o.textBaseline="middle",t){o.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((v,m)=>{o.lineWidth=3,o.strokeStyle="#250905",o.fillText(v,768,302+m*176),o.strokeText(v,768,302+m*176)}),o.font="bold 34px Space,sans-serif",o.fillText("OPEN  HOURS",768,795),o.beginPath(),o.arc(768,148,42,0,Math.PI*2),o.stroke(),o.fillRect(738,126,60,8),o.fillRect(742,145,52,6);for(let v of[-1,1])o.save(),o.translate(768+v*15,132),o.rotate(-v*.12),o.fillRect(-4,0,8,39),o.restore();o.beginPath(),o.arc(768,161,5,0,Math.PI*2),o.fill()}else for(let v=0;v<1536;v+=128)o.fillStyle="#75181360",o.fillRect(v,0,4,960);for(let v=0;v<38;v++){let m=v*117.3%1536;o.fillStyle="rgba(68,12,4,"+(.022+.021*Math.cos(v*7))+")",o.fillRect(m,21,21+27*Math.sin(v),916)}for(let v=0;v<960;v+=24)o.fillStyle="#3101087f",o.fillRect(0,v,1536,3),o.fillStyle="#ffcc8466",o.fillRect(0,v+3,1536,1.8),o.fillStyle="#40000026",o.fillRect(0,v+18,1536,6);let n=147,f=document.createElement("canvas");f.width=f.height=192;let c=f.getContext("2d"),p=c.createImageData(192,192);for(let v=0;v<p.data.length;v+=4)n=Math.imul(n,1664525)+1013904223>>>0,p.data[v]=p.data[v+1]=p.data[v+2]=n>>>24,p.data[v+3]=255;c.putImageData(p,0,0),o.setTransform(1,0,0,1,0,0),o.globalAlpha=.27,o.globalCompositeOperation="soft-light",o.fillStyle=o.createPattern(f,"repeat"),o.fillRect(0,0,e.width,e.height);let h=new X(e);return h.colorSpace=he,h.anisotropy=4,t?new F({uniforms:{paper:{value:h}},vertexShader:`
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      st=uv;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      viewNormal=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform sampler2D paper;
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      vec3 wash=texture2D(paper,st).rgb;
      vec3 n=normalize(viewNormal);
      float side=clamp(dot(n,normalize(eye)),0.,1.);
      float rim=pow(1.-side,3.);
      float tension=.32*sin(st.x*135.+st.y*2.7)+.22*sin(st.x*32.+1.2);
      float rib=sin(251.3274*st.y+tension);
      float lip=smoothstep(.0,.109,min(st.y,1.-st.y));
      float backlight=.54+.73*side*side+.067*rib+.033*sin(st.x*115.+11.*st.y);
      // Raised paper absorbs moisture under each bamboo ridge.
      vec2 uv=st*vec2(188.,90.);
      vec2 cell=floor(uv);
      vec2 seed=fract(sin(vec2(dot(cell,vec2(9.43,27.7)),dot(cell,vec2(21.3,9.12))))*7312.);
      vec2 q=fract(uv)-.5+(seed-.5)*.49;
      float wet=step(.82,seed.x)*(1.-smoothstep(.046,.2,length(q)))*(1.-smoothstep(.001,.006,fwidth(st.y)));
      vec3 c=wash*vec3(1.,.79,.65)*backlight*(.26+.74*lip);
      c+=vec3(.074,.36,.44)*rim*max(.0,-n.x)*(.55+.16*rib);
      c+=vec3(.86,.21,.068)*rim*max(.0,n.x);
      c*=1.-.39*wet;
      c+=vec3(.72,.93,1.)*wet*smoothstep(.02,.079,q.y)*(.24+.67*rim);
      c*=.93+.07*smoothstep(.04,.31,side);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}):new Ge({map:h})}function bo(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#ff5028"),o.addColorStop(.4,"#fe161967"),o.addColorStop(1,"#ed0b0200"),e.fillStyle=o,e.fillRect(0,0,128,128);let i=new X(t);return i.colorSpace=he,new mt({map:i,blending:me,opacity:.66,depthWrite:!1})}function Qt(t){let e=t?120:9,o=[];for(let i=0;i<=e;i++){let a=i/e,n=.356+.235*Math.pow(Math.sin(Math.PI*a),.52)+.0045*Math.cos(a*80*Math.PI);o.push(new ue(n,1.68*(a-.5)))}return new _e(o,t?40:14,-Math.PI)}function yo(){return new _e([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.013,1.05],[.013,2.45]].map(([t,e])=>new ue(t,e)),18)}async function ra(t){let e=t.querySelector(".paper-lights"),o=innerWidth*innerHeight*devicePixelRatio**2<34e5,i=e.getContext("webgl2",{alpha:!0,antialias:o,powerPreference:"low-power"});if(!i)return;let a=new kt({canvas:e,context:i,alpha:!0,antialias:o}),n=new pe,f=new Se(42,1,.06,68),c=new et({color:3282451,roughness:.27,metalness:.4}),p=new tt(7471103,4),h=new tt(16752472,4.2);p.position.set(-4,3,-2),h.position.set(3,5,3),n.add(p,h,new Tt(16762790,.5)),n.fog=new vt(530974,.054);let v=await Xt(n,a);await new Promise(P=>setTimeout(P,0));let m=Qt(!0),g=Qt(!1),T=Jt(!0),y=Jt(!1),M=bo(),A=yo(),u=new je,r=new ht(M);r.scale.set(3.35,3.8,1),r.position.z=-.12,u.add(new U(m,T),new U(A,c),r);let s=new U(g,T);s.layers.set(1),u.add(s),n.add(u);let l=new et({color:11494192,metalness:.63,roughness:.36}),d=new wt(.343,.008,8,56);for(let P of[-.905,.912]){let j=new U(d,l);j.rotation.x=Math.PI/2,j.position.y=P,u.add(j)}let x=22,b=new se(g,y,x),S=new _e([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.019,.96],[.019,2.54]].map(([P,j])=>new ue(P,j)),10),D=new se(S,new Ge({color:2297614}),x),w=new se(new J(1,1),new Ge({map:M.map,blending:me,depthWrite:!1,transparent:!0,opacity:.76}),x),k=new pt;function q(P){let j=0;for(let V=0;V<12;V++)for(let G of[-1,1]){if(G===1&&(V===4||V===5))continue;let H=8-V*2.7+G*.44;k.position.set(G*1.98,2.31+.12*Math.cos(V),H);let _=.35+.095*Math.sin(V*9.3+G);k.scale.setScalar(_),k.rotation.z=.112*Math.sin(13*P+H*.51+G)+.024*Math.sin(28*P+V),k.position.x+=2.54*_*Math.sin(k.rotation.z),k.position.y+=2.54*_*(1-Math.cos(k.rotation.z)),k.updateMatrix(),b.setMatrixAt(j,k.matrix),D.setMatrixAt(j,k.matrix),k.scale.multiplyScalar(4.4),k.position.z+=.08,k.updateMatrix(),w.setMatrixAt(j,k.matrix),j++}for(let V of[b,D,w])V.instanceMatrix.needsUpdate=!0}q(0),b.layers.enable(1),n.add(b,D,w);let N=new ee,z=[];for(let P=1;P<=1150;P++){let j=2.16*Math.sin(P*717),V=5*(P*.4139%1),G=9-41*(P*.618%1);z.push(j,V,G,j,V,G)}N.setAttribute("position",new ke(z,3));let B=new xt(N,new F({transparent:!0,depthWrite:!1,blending:me,uniforms:{travel:{value:0}},vertexShader:`
       varying float alpha;
       uniform float travel;
       void main(){
         float tail=mod(float(gl_VertexID),2.);
         vec3 p=position;
         float seed=fract(position.z*14.);
         p.y=mod(p.y-travel*(7.+seed*4.),5.)-tail*(.052+seed*.095);
         p.x+=.125*sin(5.*travel+seed*3.)+.014*tail;
         vec4 mv=viewMatrix*vec4(p,1.);
         float bright=.28+.64*pow(max(0.,cos(p.z*.86+.15)),5.);
         alpha=bright*smoothstep(.48,2.4,-mv.z)*(1.-smoothstep(3.,16.,-mv.z))*(.41-.34*tail);
         gl_Position=projectionMatrix*mv;
       }`,fragmentShader:`
        varying float alpha;
        void main(){gl_FragColor=vec4(.71,.91,1.,alpha);}
       `}));n.add(B);let E,O,C=0,R=-1,I=!0,$=P=>(P=Math.min(1,Math.max(0,P)),P*P*(3-2*P));Bt(e,f,t);let W=It(a,v,f,e,()=>{Number(t.dataset.travel)>.8&&(R=-1,ie())}),ce=0,fe=0,Y=!1;function xe(P,j){E=P,O=j;let V=P<=720||matchMedia("(pointer:coarse)").matches,G=!V&&P*devicePixelRatio>=1920&&!Y,H=V?Y?53e4:81e4:G?3840*2160:146e4,_=Math.min(V?1.58:G?2:1.55,devicePixelRatio,Math.sqrt(H/(P*j)))*(Y?.76:1);a.setDrawingBufferSize(P,j,_),v.resize(e.width,e.height,V||Y),e.dataset.quality=Y?"eco":V?"compact":"full"}let de=0,ae=0,K=0,Q=null,ve=0,ye=!1,ge={time:0,car:0,power:0};v.living=ge,new IntersectionObserver(([P])=>{ye=P.isIntersecting,ye?(ae=0,ie()):clearTimeout(de)}).observe(e);function eo(){R=-1,ie()}document.addEventListener("vinyl-state",eo);function Xe(P,j=!1){if(clearTimeout(de),C=0,!I||document.hidden)return;let V=e.clientWidth,G=e.clientHeight,H=Number(t.dataset.travel||0)||(j?.001:0);if(!V||!G||H===0||!document.body.classList.contains("play"))return;(V!==E||G!==O)&&(xe(V,G),R=-1,ce=0);let _=Number(t.dataset.walk??-1),we=Re(_),Pe=R===H,rt=_<0?H<.956:we%2===1,nt=!rt&&we===0,Be=ye&&_<24.9-.45&&(rt||nt||we===2||we===4||we===10||we===8&&document.body.dataset.sound==="on");if(Pe&&!Be)return;Be&&(de=setTimeout(ie,Pe?Y||V<=720?58:36:205));let to=ae?Math.min(.22,Math.max(0,(P-ae)/1e3)):0;if(ae=P,K+=to,ge.time=K,ge.idle=Pe?Math.max(0,(P-ce)/1e3):0,nt&&Be){if(ve||(ve=K+1.6+Math.random()*1.1),K>=ve){let re=2.3+Math.random()*1.75;Q={start:K,duration:re,direction:Math.random()<.72?1:-1},ve=K+re+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:Q}))}if(Q){let re=(K-Q.start)/Q.duration;ge.direction=Q.direction,ge.car=Q.direction===1?-5.4+13.4*re:6.4-13.4*re,ge.power=$(re/.15)*(1-$((re-.77)/.23))}}else ge.power=ve=0,Q=null;e.dataset.slider&&(e.dataset.slider="");let Je=P-ce;Je>=90&&(fe=0),!Pe&&!Y&&Je<90&&ce>0&&(fe=Math.max(0,fe+(Je>29?1:-.7)),fe>=6&&(Y=!0,xe(V,G))),R=H,Pe||(ce=P);let Ee=V<=720,oo=V/G;f.aspect=oo,H>1.3&&W.prepare(_);let Ie=_>=0?We(_):H;if((_>=0?Re(_)%2:H<.956)&&(u.position.set(1.33,1.87,-5),u.rotation.z=.0456*Math.sin(Ie*10.8+K*.93),u.position.x+=Math.sin(u.rotation.z)*2.37,u.rotation.y=(Ee?-.04:-.32)+.49*(1-$(Ie/.735))-$((Ie-.82)/.136)*.35,B.material.uniforms.travel.value=K*.91,q(Ie+K*.049)),_>=0){let re=W.paint(_,Ee,P,Be);e.classList.toggle("inside",_<St[0]&&!!re),e.classList.toggle("shop-still",!re),e.classList.add("painted");return}e.classList.remove("shop-still");let ao=He(f,H,Ee),io=W.firstDoor(H,Ee,ao);e.classList.toggle("inside",!!io),e.classList.add("painted")}function ie(){C||(C=requestAnimationFrame(Xe))}e.addEventListener("webglcontextlost",P=>{P.preventDefault(),I=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{R=-1,I=!0,ie()}),f.position.set(0,1.41,9),f.layers.enable(1),await Promise.all([a.compileAsync(n,f),v.warm(f)]),f.layers.disable(1),v.prepareBar(f).then(()=>{e.dataset.bar="ready",R=-1,ie()}).catch(P=>{console.warn("Bar fallback",P)}),Number(t.dataset.travel)||(await new Promise(P=>requestAnimationFrame(P)),Xe(performance.now(),!0),ce=0),t.addEventListener("travel",()=>{C||Xe(performance.now())}),window.addEventListener("resize",ie),document.addEventListener("visibilitychange",ie),document.addEventListener("motion",()=>{R=-1,ie()}),ie()}export{ra as enterAlley};
