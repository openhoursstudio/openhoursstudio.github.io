import{a as Et,b as qt,c as Ze,d as Nt}from"./shared-QSD7V3CI.js";import{a as Bt,c as Ut,d as I,e as Ke,f as qe,g as It,h as Ft}from"./shared-RQPTDG4G.js";import{B as Dt,E as He,F as ae,I as Ct,K as B,L as rt,M as Ee,O as nt,P as Rt,Q as Vt,R as Lt,a as yt,b as Le,c as bt,d as Oe,e as Se,f as Tt,g as le,h as L,i as Be,j as Pe,k as Y,n as it,o as kt,p as Mt,q as Ye,r as U,s as zt,t as ue,u as St,v as Pt,w as $,x as At}from"./shared-F6DYLUTA.js";import{fa as Ve,h as ht,hc as ke,i as te,ic as he,kc as V,l as Te,la as Fe,mc as me,na as We,o as mt,pc as wt,rc as Ue,sa as xt,v as ut,yb as oe,z as gt}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";var Ae=new V,st=new V,wo=new V(0,1,0),To=[20,15,6,1],ce=480,Gt=new WeakMap,lt=(t,e,a)=>t+(e-t)*a;function ko(t){let e=new Float64Array((ce+1)*8),a=new Float32Array((ce+1)*9),r=t[0][0],o=t.at(-1)[0]-r,s=o===1,p=0;for(let y=0;y<=ce;y++){let g=r+o*y/ce;for(;p<t.length-2&&g>t[p+1][0];)p++;let m=t[p],l=t[p+1],c=t[p-1]||m,d=t[p+2]||l,x=l[0]-m[0],u=(g-m[0])/x;for(let w=1;w<=8;w++){let v=(l[w]-c[w])*x/(l[0]-c[0]),i=(d[w]-m[w])*x/(d[0]-m[0]);e[y*8+w-1]=lt(m[w],l[w],u*u*(3-2*u))+u*(1-u)*(v*(1-u)-i*u)}}let h=0;for(let y=0;y<=ce;y++){let g=Math.min(1,y/30,(ce-y)/30),m=(s?33:o<1?10:8)*g,l=9*y;for(let c=0;c<8;c++){let d=c>=3&&c<6,x=y+(d?s?4:1.45:0)*g,u=m*(d?1.27:1),w=0;for(let v=-3;v<=3;v++){let i=Math.max(0,Math.min(ce,x+u*v/3)),n=Math.min(ce-1,Math.floor(i)),f=To[Math.abs(v)]/64;w+=f*lt(e[n*8+c],e[n*8+c+8],i-n)}a[l+c]=w}y&&(h+=Math.hypot(a[l]-a[l-9],a[l+2]-a[l-7])),a[l+8]=h}return Gt.set(t,a),a}function ct(t,e,a){let r=Gt.get(t)||ko(t),o=t[0][0],s=t.at(-1)[0]-o,p=Math.min(1,Math.max(0,(e-o)/s)),h=Math.min(ce-1,Math.floor(p*ce)),y=p*ce-h,g=h*9,m=i=>lt(r[g+i],r[g+i+9],y);a.position.set(m(0),m(1),m(2)),Ae.set(m(3),m(4),m(5));let l=m(8),c=a.position.distanceTo(Ae),d=l*(Math.PI/.717)+.21*Math.sin(l*1.93),x=Math.min(1,p*8,(1-p)*8),u=x*x*(3-2*x)*Math.min(1,c*.45)*Math.min(1,a.position.y*.86)*(o===0?1:.49),w=(.018*Math.sin(d)+.0045*Math.sin(.63*l))*u,v=(.009*Math.cos(2*d-.54)+.0027*Math.sin(d+.49))*u;return st.subVectors(Ae,a.position).cross(wo).normalize(),a.position.addScaledVector(st,w),a.position.y+=v,Ae.addScaledVector(st,.58*w),Ae.y+=.61*v,a.lookAt(Ae),a.rotateZ(m(7)*.78+.0032*u*Math.sin(d-.56)),a.fov=m(6),a.updateProjectionMatrix(),a.position.distanceTo(Ae)}var _t=t=>[[0,.45,4.53,10.64,-.4,2.22,3.8,57,-.11],[.115,.16,2.25,7.88,-.34,2.16,1.39,55,-.043],[.188,.02,1.49,5.84,-1.32,1.37,2.14,52,.024],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47,.04],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42,.017],[.389,-.49,1.13,3.11,t?-1.86:-1.66,.92,1.23,54,-.036],[.468,.09,.43,2.48,-.07,.15,-.43,54,-.058],[.538,.28,.39,1.92,.16,.48,-2.14,49,-.034],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47,.015],[.735,t?1.19:.035,t?.86:1.75,t?1.45:-.64,t?1.32:.035,t?.86:1.75,-5,43,0],[.815,t?1.34:.14,t?.82:1.84,t?.96:-.93,t?1.32:.14,t?.97:1.84,-5,42,0],[.857,t?.96:.31,t?1.23:1.72,t?-.56:-1.65,t?1.63:1.21,1.58,-4.67,47,-.017],[.882,.54,1.48,-2.31,2.1,1.63,-4.19,53,-.009],[.904,.67,1.56,-3.13,2.86,1.66,-3.84,56,.005],[.925,1.08,1.53,-3.6,3.45,1.57,-3.75,58,.003],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60,0]],jt=t=>[[.956,1.56,1.71,3.46,3.44,1.64,.09,t?63:58,.003],[1.093,1.35,1.605,2.85,3.36,1.71,.06,t?61:54,-.013],[1.177,.98,1.514,2.57,t?3.16:2.87,1.65,.09,t?58:51,-.008],[1.244,.42,1.46,2.46,t?2.54:2.12,1.59,-.035,t?56:51,.004],[1.341,-.653,1.519,2.38,.69,1.4,-.31,t?55:52,.014],[1.408,-.952,1.533,2.2,.08,1.33,-.294,t?54:51,.008],[1.477,-.611,1.464,1.61,.22,1.236,.09,t?52:47,-.004],[1.536,-.14,1.363,.979,.266,1.151,.178,t?48:41,-.012],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38,-.008],[1.61,.182,1.277,t?1.043:.79,t?.439:.471,1.147,.197,t?56:38,.001],[1.636,.306,1.247,t?.917:.786,t?.593:.625,1.165,.165,t?52:38,.005],[1.661,.423,1.232,.784,t?.666:.735,1.179,.147,t?48:38,.006],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37,0],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42,-.006],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49,0],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51,0]],Mo=[[_t(!1),jt(!1)],[_t(!0),jt(!0)]];function $e(t,e,a){return ct(Mo[+a][+(e>=.956)],e,t)}function Wt(t,e,a){let r=new V,o=new V,s=new Vt,p=new V(-2.39,.148,2.72),h=new V(.958016,0,.286715),y=new it().setFromNormalAndCoplanarPoint(h,p.clone().addScaledVector(h,.483)),g=new it(new V(0,0,1),-1.691),m=new Pe(new V(.32,.969,.33),.117),l=new Pe(new V(0,.049,0),.084),c=(d,x=0)=>document.dispatchEvent(new CustomEvent("shop-"+d,{detail:x}));document.addEventListener("click",d=>{if(d.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!a.closest(".night-run"))return;let x=t.getBoundingClientRect(),u=(d.clientX-x.left)/x.width,w=(d.clientY-x.top)/x.height;if(u<0||u>1||w<0||w>1)return;s.setFromCamera({x:u*2-1,y:1-2*w},e);let v=s.ray,i=+a.dataset.travel,n=+a.dataset.walk;if(i>.222&&i<.36&&v.intersectPlane(y,r)){o.copy(r).sub(p);let f=Math.round((.286715*o.x-.958016*o.z)/.109)+4,b=Math.floor((o.y-.958)/.291);f>=0&&f<9&&b>=0&&b<3&&c("drink",1+(b*3+Math.floor(f/2))%4)}else if(n>3.83&&n<4.2&&v.intersectPlane(g,r)){let f=Math.round((r.x+1.213)/.306),b=Math.round((1.558-r.y)/.113);b>=0&&b<5&&f>=0&&f<2&&c("dish",b*2+f)}else n>4.44&&n<5.55&&v.intersectsSphere(m)?c("queue"):n>8.85&&n<9.96&&v.intersectsSphere(l)?c("stamp"):n>2.96&&n<3.36&&u>.1&&u<.9?c("door",1):n>7.38&&n<7.76&&u>.1&&u<.9?c("door",2):n>11.78&&n<12.15?c("door",3):n>16.12&&n<16.51?c("door",4):n>13.12&&n<14.26&&v.intersectsSphere(new Pe(new V(0,.37,0),.24))?c("petal"):n>17.55&&n<18.62&&v.intersectsSphere(new Pe(new V(0,.092,0),.16))&&c("play")})}function zo(t){let e=document.createElement("canvas");e.height=e.width=512;let a=e.getContext("2d");a.translate(256,256);for(let[r,o]of[[225,5],[208,2]])a.beginPath(),a.arc(0,0,r,0,Math.PI*2),a.strokeStyle="#fff3d4",a.lineWidth=o,a.stroke();return t?(a.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle="#fff3d4",a.fillText(t,0,9),new $(e)):(a.scale(4.63,4.63),a.translate(-32,-29),a.fillStyle="#fff3d4",a.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),a.beginPath(),a.arc(32,41,5,0,Math.PI*2),a.fillStyle="#ff352e",a.fill(),new $(e))}function Xe(t,e,a,r=[1,1,1]){let o=new le,s={mark:{value:zo(a)},tint:{value:new V(...r)},grain:{value:e},ratio:{value:1},t:{value:0}},p=new B({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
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
  `}),h=new ae(1,1,58,18);p.side=te;let y=new ue(h,p,2);return y.frustumCulled=!1,o.add(y),{warm(g){return t.compileAsync(o,g)},paint(g,m,l=!1){m<=.846||(s.t.value=m,s.ratio.value=g.aspect,t.autoClear=l,t.render(o,g),t.autoClear=!0)}}}async function So(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let a=[],r=[],o=[];for(let p=0;p<e.byteLength;p+=11){for(let h=0;h<3;h++)a.push(e.getInt16(p+2*h,!0)/1e4),r.push(e.getInt8(p+6+h)/126);o.push(e.getInt8(p+9),e.getInt8(p+10))}for(let p of[0,1,2,2,1,3])a.push(p%2?.87:-.87,p>1?2.23:.19,-.034),r.push(0,0,1),o.push(4,0);let s=new Y;for(let[p,h,y]of[["position",a,3],["normal",r,3],["rail",o,2]])s.setAttribute(p,new Be(h,y));return s}async function Ot(t,e){let a=await So(),r=new le,o=new he,s,p={room:{value:null},noise:{value:e},pixels:{value:o},slide:{value:0},blend:{value:0},tone:{value:new Se},stain:{value:new Se},sun:{value:0}},h=new B({uniforms:p,side:te,transparent:!0,forceSinglePass:!0,vertexShader:`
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
        // Feet darken the threshold. Palms wear the lacquer at handle height.
        float grain=texture2D(noise,p.xy*vec2(14.,.94)).r;
        float touch=exp(-19.*(p.y-1.11)*(p.y-1.11));
        float toe=1.-smoothstep(.01,.29,p.y+.094*grain);
        float rubbed=smoothstep(.28,.92,.53*grain+.47*varnish)*touch;
        c*=1.-.48*toe;
        c+=vec3(.18,.091,.027)*rubbed*(.32+.76*lip+.3*spec);
        c+=tone*(.035+.08*smoothstep(1.3,2.1,p.y));
      }
      gl_FragColor=vec4(c,blend);
    }`}),y=new U(a,h);return r.add(y),{capture(){t.getDrawingBufferSize(o),(!s||s.image.width!==o.x||s.image.height!==o.y)&&(s?.dispose(),s=new Pt(o.x,o.y),s.magFilter=s.minFilter=Fe,p.room.value=s),t.copyFramebufferToTexture(s)},paint(g,[m,l,c,d],x,u){y.rotation.y=-m*Math.PI/2,y.position.set(2.435*m,0,l),p.tone.value.set(c),p.stain.value.set(d).convertLinearToSRGB(),p.slide.value=I(x,.16,.9),p.blend.value=I(x,0,.2);let w=t.domElement,v=p.slide.value;w.dataset.slider=v.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:v,z:l}})),p.sun.value=u,t.autoClear=!1,t.clearDepth(),t.render(r,g),t.autoClear=!0}}}var Ie=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function Po([t,e],a){let r=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.46,1.51,e+.015,t*3.69,1.55,e-.08,60,.002],[.264,t*.38,1.57,e-.11,t*2.71,1.73,e-.84,59,.006*t]];if(!a)return[...r,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[o,s]=a;return[...r,[.404,.094*t,1.576,e+.303*(s-e),.31*t,1.67,e+.303*(s-e)-3.37,54,.009*t],[.547,.038*t,1.536,e+.666*(s-e),o*1.89,1.77,s-1.21,54,-.003*t],[.674,-o*.046,1.57,s+.478,2.61*o,1.816,s-.165,57,-.009*t],[.775,.46*o,1.55,s+.14,2.71*o,1.74,s,59,-.006*t],[.91,1.64*o,1.5,s+.015,3.8*o,1.53,s,60,0],[1,2.28*o,1.49,s,4*o,1.49,s,60,0]]}var Ao=Ie.map((t,e)=>Po(t,Ie[e+1])),Do=t=>t-.021*Math.sin(Math.PI*2*t);function Yt(t,e,a,r,o){let s=Ze(),p=Xe(t,s),h={},y={2:0,4:0,6:0,8:0,10:0},g=0,m=-1,l,c=a.clone();Ot(t,s).then(T=>{l=T,r.dataset.rail="ready",o()}).catch(()=>{r.dataset.rail="cloth"});let d=()=>new Promise(T=>window.requestIdleCallback?requestIdleCallback(T,{timeout:350}):setTimeout(T,30)),x={2:()=>import("./shared-ECVKILCZ.js"),4:()=>import("./shared-LJWUL2EA.js"),6:()=>import("./shared-3XXTDGSX.js"),8:()=>import("./shared-55OTFXEW.js"),10:()=>import("./shared-Y2Y5EYVJ.js")},u=!1,w=!1;async function v(T){for(let k of T){let z=Ut[k];try{let C=await x[k]();await d();let M=await C[z](d),P=a.clone();M.pose(P,.45,r.clientWidth<=720),await t.compileAsync(M.scene,P),h[k]=M,r.dataset[z]="ready",o()}catch(C){console.warn("Using shop still",z,C)}}}function i(T){u||(u=!0,v([2,4])),T>4&&!w&&(w=!0,v([6,8,10]))}function n(T,k,z,C){if(C.aspect=a.aspect,T===0){let R=k<0?.956:2.13-.19*I(k,0,.62)+.19*I(k,.62,1);return e.paint(C,R,$e(C,R,z),0,!!l)}if(!h[T])return!1;let M=Math.min(k,1-k),P=M*(1-I(M,0,.112))*.73,G=T===2?Ft(k):T===10?k:k+(k<.5?-P:P);return h[T].pose(C,G,z,y[T]),e.optics.detail(h[T].scene,C,T,G),!0}function f(T,k,z){let C=(T-.879)/.077,M=!!l&&r.dataset.bar==="ready";M&&C>0&&C<1&&(n(0,-1,k,c),l.capture());let P=e.paint(a,T,z,0,M);return M&&C>0&&C<1&&l.paint(a,Ie[0],C,0),P}function b(T,k,z,C){let M=qe(T),P=It(T,M);if(C&&m===M&&(y[M]+=Math.max(0,Math.min(.15,(z-g)/1e3))),g=z,m=C?M:-1,!(M%2)){let E=n(M,P,k,a);return E||t.clear(),!l&&M<10&&P>.91&&p.paint(a,.846+.112*I(P,.91,1)),!l&&M>0&&P<.12&&p.paint(a,.958+.205*I(P,0,.12)),E}let G=(M-1)/2,R=Do(P),xe=ct(Ao[G],R,a);k&&(a.fov+=7,a.updateProjectionMatrix());let S=R<.31,F=S?1-R/.31:(R-.675)/.325,W=S?G:G+1,ee=I(T,6,24.9),X=F>0&&Ie[W]&&l&&n(W*2,S?1:0,k,c);return X&&l.capture(),e.paint(a,Ke(T),xe,ee,!0,R),X&&l.paint(a,Ie[W],F,ee),!l&&Ie[W]&&F>.58&&p.paint(a,S?1.163-.205*I(F,.58,1):.846+.112*I(F,.58,1)),!0}return{prepare:i,paint:b,firstDoor:f}}async function De(t){if(!window.DecompressionStream)return null;try{let e=await fetch("assets/bh/"+t+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!e.ok)throw Error(e.status);return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(e){return console.warn("Base materials only",t,e),null}}function Ht(t){let e=t?.byteLength===45396,a=e?new Uint8Array(t):new Uint8Array([0,0,0,112]),r=new bt(a,e?13:1,e?9:1,e?97:1);return r.minFilter=r.magFilter=Fe,r.needsUpdate=!0,r}function Kt(t){let r=t?.byteLength===307200,o=new Uint8Array([128,128,112,139]);if(r){let p=new Uint16Array(t,0,102400),h=new Uint8Array(t,102400*2);o=new Uint8Array(4*102400);for(let y=0;y<102400;y++)o[4*y]=(p[y]&15)*17,o[4*y+1]=(p[y]>>4&15)*17,o[4*y+2]=(p[y]>>8&15)*17,o[4*y+3]=h[y]*8}let s=new zt(o,r?320:1,r?320:1);return s.wrapS=s.wrapT=Ve,s.generateMipmaps=!0,s.minFilter=We,s.magFilter=Fe,s.needsUpdate=!0,s}function Zt(t,e,a,r){if(!e||e.byteLength<8)return!1;let o=new DataView(e),s=o.getUint32(0,!0),p=o.getUint32(4,!0);if(e.byteLength!==8+s*13+p*6||s>65535)return!1;let h=new Y,y=new Float32Array(s*3),g=new Int8Array(s*3),m=new Uint8Array(s*4);for(let i=0,n=8;i<s;i++,n+=13){for(let f=0;f<3;f++)y[i*3+f]=o.getInt16(n+2*f,!0)/(f===2?960:f===1?5e3:8e3),g[i*3+f]=o.getInt8(n+6+f);for(let f=0;f<4;f++)m[i*4+f]=o.getUint8(n+9+f)}let l=new Uint16Array(p*3);for(let i=0;i<l.length;i++)l[i]=o.getUint16(8+s*13+2*i,!0);h.setIndex(new L(l,1)),h.setAttribute("position",new L(y,3)),h.setAttribute("normal",new L(g,3,!0)),h.setAttribute("finish",new L(m,4,!0));let c=new B({side:te,uniforms:a,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:r+`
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
    vec3 diff=indirect(p,n);
    c+=diff*(.014+pigment.rgb*(.42+.3*max(n.y,0.)));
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
 }`}),d=new U(h,c);d.layers.enable(2),t.add(d);let x=Array.from({length:44},(i,n)=>{let f=0;for(;f<l.length&&y[3*l[f]+2]>9-n;)f+=3;return f});d.onBeforeRender=(i,n,f)=>{let b=f.isOrthographicCamera?0:x[Math.max(0,Math.min(43,Math.floor(4-f.position.z)))],T=f.isOrthographicCamera?l.length:x[Math.min(43,Math.ceil(27-f.position.z))];h.setDrawRange(b,T-b)};let u=new Y;for(let i in h.attributes)u.setAttribute(i,h.attributes[i]);let w=[];for(let i=0;i<l.length;i+=3){let n=l[i]*3;if(y[n+1]<.026)continue;let f=0;for(let b=0;b<3;b++){let T=y[l[i+1]*3+b]-y[n+b],k=y[l[i+2]*3+b]-y[n+b];f+=T*T+k*k}f>.013&&y[n+2]>-13&&w.push(l[i],l[i+1],l[i+2])}u.setIndex(w);let v=new U(u,c);return v.layers.set(1),t.add(v),!0}function $t(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d"),a=173;function r(){return a=Math.imul(1664525,a)+1013904223>>>0,a/4294967296}function o(l,c,d,x,u){e.fillStyle=u,e.fillRect(l,c,d,x)}function s(l,c,d,x){e.fillStyle=x,e.beginPath(),e.arc(l,c,d,0,2*Math.PI),e.fill()}function p(l,c,d,x){let u=e.createRadialGradient(l,c,0,l,c,d);u.addColorStop(0,x),u.addColorStop(1,"transparent"),s(l,c,d,u)}function h(l,c,d){e.save(),e.translate(l,c);for(let x=0;x<19;x++){e.save(),e.rotate((r()-.5)*1.48);let u=37+r()*46;o(0,-u,1,u,"#667044");for(let w=0;w<6;w++)e.fillStyle=["#758443","#3c5332","#698065","#1f443b"][x%4],e.beginPath(),e.ellipse(w%2?4:-3,-u*.41-w*4,3,8,w%2?.65:-.65,0,Math.PI*2),e.fill();if(x%3!==1)for(let w=0;w<18;w++){let v=w*2.4,i=Math.sqrt(w)*1.45;s(Math.cos(v)*i,-u+Math.sin(v)*i,1.3+2*r(),w%4===0?"#ffc786":d)}e.restore()}o(-17,-34,34,34,"#514539"),o(-15,-34,9,33,"#938170"),o(-19,-35,38,4,"#bfaa86"),o(-12,-21,24,10,"#dbc692"),o(-8,-18,16,1,"#443a30"),o(-6,-16,12,1,"#443a30"),e.restore()}let y=["#cb5746","#d9ae78","#274260","#953934","#79a799","#d5c8ab"];function g(l,c,d){e.save(),e.translate(l,c),e.rotate((r()-.5)*.064),o(-2,-1,52,51,"#130b08"),o(0,0,48,48,y[d%6]);let x=d%2?"#22283b":"#fff4ce";if(d%4===0)s(23,25,18,"#101821"),s(23,25,5,x),s(23,25,1,"#461b17");else if(d%4===1)for(let u=0;u<8;u++)o(7+u*4,12+Math.sin(u*.5)*8,2,18,x);else if(d%4===2){s(30,17,10,"#f97836");for(let u=0;u<16;u++)o(u*3,37-r()*12,3,11,"#141b30")}else for(let u=0;u<6;u++)s(11+u%3*13,16+Math.floor(u/3)*14,6,u===4?"#fff9df":x);e.font="bold 4px Georgia",e.fillStyle=x,e.fillText(["NEON","\u591C\u306E\u97F3","TOKYO","AM 04"][d%4],4,6),o(36,2,9,1,x),o(0,45,48,2,x),e.restore()}for(let l=0;l<=1;l++){e.save(),e.translate(l*512,0),e.beginPath(),e.rect(0,0,512,512),e.clip(),o(0,0,512,512,l?"#132435":"#23342a");for(let c of[132,247,362,477]){if(p(71,c-55,102,"#ba6936"),p(319,c-51,154,l?"#a25433":"#ce854c"),o(0,c-101,512,5,"#f9b371"),l){for(let d=0;d<512;d+=3)o(d,c-62-r()*9,1+r(),76,y[Math.floor(r()*6)]);for(let d=0;d<8;d++)g(7+63*d,c-48,d+Math.floor(c/115)*3)}else for(let d=0;d<7;d++)h(44+72*d,c,["#fff7d7","#ef6652","#eab590","#e99ea8"][Math.floor(r()*4)]);o(0,c,512,15,"#321814"),o(0,c,512,3,"#b96d3f")}for(let c of[56,208,374]){let d=c===208?110:75;o(c,0,2,d,"#190e0a"),p(c,d,113,"#ff9946b0"),s(c,d,11,"#ffefb4"),e.fillStyle="#241918",e.beginPath(),e.arc(c,d-3,24,Math.PI,Math.PI*2),e.fill(),o(c-24,d-4,48,3,"#d78241")}e.restore()}let m=new $(t);return m.colorSpace=oe,m.anisotropy=2,m}function Xt(t){let e=new Le(1,1,{colorSpace:oe,depthTexture:new At(1,1,xt),generateMipmaps:!0,minFilter:We}),a=new le,r={image:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new he},optics:{value:new yt},compact:{value:!1},display:{value:!1}},o=new U(new ae(2,2),new B({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 uv0;
      void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 uv0;
      uniform sampler2D image,depth;
      uniform vec2 pixel;
      uniform vec4 optics;
      uniform bool compact,display;
      // Linear in diopters, so a change of focus has a consistent speed
      // between the counter and the far wall. Negative on the near side.
      float defocus(vec2 st){
        return 1.-optics.z*mix(optics.x,optics.y,texture2D(depth,st).r);
      }
      void main(){
        float delta=defocus(uv0);
        float radius=min(1.,max(0.,abs(delta)-.087)*1.48)*optics.w;
        vec3 clean=textureLod(image,uv0,0.).rgb;
        // Suppress sub-pixel glints on wet edges without blurring the
        // rest of a label. Reuse the film mip chain instead of MSAA targets.
        float edge=smoothstep(.03,.24,fwidth(delta));
        float energy=fwidth(dot(clean,vec3(.2126,.7152,.0722)));
        float aa=min(.56,.41*edge+.29*smoothstep(.134,.46,energy));
        vec3 col=mix(clean,textureLod(image,uv0,1.).rgb,aa);
        if(radius>.48){
          // Use the prefiltered cone for large offsets. Reject nearer,
          // sharply focused silhouettes rather than smearing them into light.
          float level=max(0.,log2(max(radius,1.))-(compact?1.12:1.55));
          vec3 sum=textureLod(image,uv0,level).rgb;
          float norm=1.;
          for(int i=0;i<12;i++){
            if(compact && i>=5)break;
            float k=float(i)+.5;
            vec2 iris=vec2(cos(2.39996323*k),sin(2.39996323*k))*sqrt(k/(compact?5.:12.));
            vec2 st=uv0+pixel*radius*iris;
            float other=defocus(st);
            float mask=smoothstep(.04,.31,abs(other));
            float keep=delta>0.?smoothstep(.0,.22,other):mix(.15,1.,mask);
            vec3 c=textureLod(image,st,level).rgb;
            float w=keep*(1.+dot(c*c,vec3(2.65,2.38,1.26)));
            sum+=c*w; norm+=w;
          }
          col=mix(col,sum/norm,smoothstep(.48,1.65,radius));
        }
        // Kaede has an authored display response. The other sets provide
        // linear radiance, including the wet street's secondary reflections.
        if(!display)col=sRGBTransferOETF(vec4(max(col,vec3(0.)),1.)).rgb;
        gl_FragColor=vec4(col,1.);
      }`}));o.frustumCulled=!1,a.add(o);let s=t.domElement,p=new V,h=new V;function y(l,c,d,x){return l.getWorldDirection(p),Math.max(.09,h.set(c,d,x).sub(l.position).dot(p))}function g(l,c,d,x,u=!1){if(s.dataset.quality==="eco"){t.render(l,c);return}let w=r.compact.value,v=Math.min(w?4.1:15.5,(w?.0058:.0092)*Math.min(e.width,e.height));r.display.value=u,r.optics.value.set(1/c.near,1/c.far,d,x*v);try{t.setRenderTarget(e),t.render(l,c)}finally{t.setRenderTarget(null)}t.render(a,c)}let m=(l,c,d)=>1/((1-d)/l+d/c);return{film:e,warm:l=>t.compileAsync(a,l),resize(l,c,d){e.setSize(l,c),r.compact.value=d,r.pixel.value.set(1/l,1/c)},street(l,c,d,x,u){if(u!==void 0){let b=I(u,.23,.39)*(1-I(u,.6,.736));g(l,c,x,b*.43);return}let w=I(d,.165,.265)*(1-I(d,.333,.425)),v=I(d,.36,.484)*(1-I(d,.505,.615)),i=I(d,.573,.733)*(1-I(d,.805,.89)),n=m(x,y(c,-1.92,1.41,2.76),w);n=m(n,y(c,.075,.016,.84),v),n=m(n,y(c,1.33,1.86,-4.59),i);let f=I(d,.075,.182)*(1-I(d,.816,.877))*(.29+w*.48+v*.51+i*.74);g(l,c,n,f)},detail(l,c,d,x){let u=I(x,.17,.42)*(1-I(x,.672,.88)),w,v;if(d===2){w=y(c,.317,.966,.335);let i=I(x,.055,.148)*(1-I(x,.175,.247));w=m(w,y(c,-1.034,1.32,1.69),i),v=.83*u+.55*i}else if(d===4)w=y(c,0,.062,0),v=u*.93;else if(d===6)w=y(c,0,.329,.092),v=u;else if(d===8)w=y(c,0,.09,0),v=u*.82;else{t.render(l,c);return}g(l,c,w,v,d===4)}}}var Je=`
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
`;function Jt(t){let e=new ue(new ae(1,1,11,7),new B({uniforms:{time:t.time,noise:t.noise,printMap:t.printMap,car:t.car},transparent:!0,depthWrite:!1,blending:mt,blendSrc:ut,blendDst:gt,vertexShader:`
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
      ${Je}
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
      }`}),15);for(let a=0;a<7;a++)e.setMatrixAt(a,new me().makeTranslation(3.355,2.911,-1.85+.93*a));[.255,-1.37,1.454].forEach((a,r)=>e.setMatrixAt(7+r,new me().makeTranslation(a,1.082,.21)));for(let a=0;a<5;a++)e.setMatrixAt(a+10,new me().makeTranslation((a-2)*1.32,1.28+.095*(a%2),-.43));return e.frustumCulled=!1,e}var Qt=`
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
`;function eo(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),a=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((o,s)=>{e.save(),e.translate(s%4*256,Math.floor(s/4)*256),e.fillStyle=a[s]||(s===12?"#a50009":s===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let h=[1,2,4,5,12,13].includes(s)?"#fff4d8":"#210f0e";if(e.fillStyle=h,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=s===0?"#ab6814":h,e.lineWidth=2,e.strokeRect(7,7,242,242),s>=4&&s<8){let y=s-4,g=["KISSATEN","MIDNIGHT","RAMUNE","SENCHA"][y],m=["#301810","#bc4831","#187590","#398052"][y],l=e.createLinearGradient(0,0,0,245);l.addColorStop(0,"#fff4cf33"),l.addColorStop(.52,"#fff4cf00"),l.addColorStop(1,"#000d273f"),e.fillStyle=l,e.fillRect(0,0,256,256),e.save(),e.globalAlpha=.37,e.lineWidth=2,e.strokeStyle=m;for(let c=0;c<252;c+=24)for(let d=0;d<300;d+=48)for(let x=5;x<=23;x+=6)e.beginPath(),e.arc(d+(c%48?24:0),c,x,Math.PI,2*Math.PI),e.stroke();e.restore(),e.fillStyle=m,e.fillRect(0,10,256,24),e.fillStyle="#fff6e3",e.font="bold 17px Georgia",e.fillText(g,128,22),e.fillStyle=a[s],e.fillRect(82,39,92,155),e.strokeStyle=h,e.lineWidth=1.5,e.strokeRect(82,39,92,155),e.fillStyle=h,e.font="900 "+Math.min(82,Math.floor(128/o.length))+'px "Yu Mincho",serif',Array.from(o).forEach((c,d)=>e.fillText(c,128,115+(d-(o.length-1)*.5)*(130/o.length))),e.fillStyle=m,e.beginPath(),e.arc(180,177,20,0,2*Math.PI),e.fill(),e.fillStyle="#fff0de",e.font="bold 22px serif",e.fillText("\u5BB5",180,176),e.fillStyle=m,e.fillRect(0,207,256,31),e.fillStyle="#ffecc6",e.font="bold 17px serif",e.fillText("\u6771\u4EAC  \u2022  "+["\u6DF1\u714E\u308A","\u7121\u7CD6","\u70AD\u9178","\u56FD\u7523\u8336\u8449"][y],128,223)}else if(s>=12)e.font=s===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,s===12?2.1:5),e.fillText(o,128,s===12?62:26);else if(s===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(o,128,79),e.fillStyle=h,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let y=o.length;e.scale(s>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/y))+'px "Yu Mincho",serif',[...o].forEach((g,m)=>e.fillText(g,s>7?68:128,107+(m-(y-1)/2)*(176/y))),e.font="bold 16px serif",e.fillText(s>7?"\u30FB":"\u6771 \u4EAC",s>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let o of[94,105])e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}async function Co(){let t=De("bounce"),e=await fetch("assets/bh/yoi.bin");if(!e.ok)throw Error("Bar model unavailable");let a=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=new DataView(a);if(r.getUint32(0)!==1498368305)throw Error("Invalid model");let o=4,s=0,p=(l=1)=>{let c=0,d=0;for(let f=0,b=o;f<l;f++){let T=r.getUint32(b,!0),k=r.getUint32(b+4,!0);if(b+=8+T*16+k*4,b>a.byteLength)throw Error("Truncated Yoi batch");c+=T,d+=k}let x=new Uint32Array(d),u=new Y,w=new Float32Array(c*3),v=new Int8Array(c*3),i=new Uint8Array(c*2),n=new Uint8Array(c*4);for(let f=0,b=0,T=0;f<l;f++){let k=r.getUint32(o,!0),z=r.getUint32(o+4,!0);o+=8,f===1&&(s=T);for(let M=b;M<b+k;M++,o+=16){for(let P=0;P<3;P++)w[M*3+P]=r.getInt16(o+2*P,!0)/4e3,v[M*3+P]=r.getInt8(o+6+P);for(let P=0;P<2;P++)i[M*2+P]=r.getUint8(o+9+P);for(let P=0;P<4;P++)n[M*4+P]=r.getUint8(o+11+P)}let C=new Uint32Array(a,o,z);if(b===0)x.set(C);else for(let M=0;M<z;M++)x[T+M]=C[M]+b;o+=z*4,T+=z,b+=k}return u.setAttribute("position",new L(w,3)),u.setAttribute("normal",new L(v,3,!0)),u.setAttribute("uv",new L(i,2,!0)),u.setAttribute("ink",new L(n,4)),u.setIndex(new L(x,1)),u.computeBoundingSphere(),u},h=[p(),p(),p(2),s];if(o!==a.byteLength)throw Error("Bad batch lengths");let y=await t,g=y?.byteLength>=16&&new DataView(y).getUint32(0,!0)===a.byteLength&&y.byteLength===16+3*(h[0].attributes.position.count+h[1].attributes.position.count+h[2].attributes.position.count),m=4;for(let l of h.slice(0,3)){let c=l.attributes.position.count,d=g?new Uint8Array(y,m,3*c):new Uint8Array(c*3);if(!g)for(let x=0;x<d.length;x+=3)d[x]=255;l.setAttribute("visibilityField",new L(d,3,!0)),m+=c*3}return h}function Ro(){let t=new $(eo());return t.anisotropy=4,t}var to=`
attribute vec4 ink;
attribute vec3 visibilityField;
varying vec3 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Vo=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec3 ambient;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${Qt}
${Je}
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
   // One diffuse bounce returned by the real shelf, floor and lantern
   // geometry. Do not light the lamp filament with its own energy.
   c+=vec3(1.,.51,.224)*ambient.z*(.126+.46*albedo)*strength;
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
   // Powder-coat chips accumulate around the cabinet seal. Keep paper
   // labels, price tags and cans behind the pane intact.
   if(dot(front,d)<.46 && kind<8. && base.r>base.g*1.43) {
     float rail=abs(dot(side,d));
     float wear=1.-smoothstep(.004,.042,abs(rail-.579));
     float drip=texture2D(noise,vec2(rail*6.44,local.y*.43)).r;
     float rust=wear*smoothstep(.35,.76,grit+.18*rot)*(.24+.54*drip);
     c=mix(c,vec3(.269,.156,.098)+.48*edge,rust);
     c*=.76+.24*smoothstep(.16,.59,local.y-.21*drip);
   }
   c*=.53+.47*ambient.x;
   c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 }
 gl_FragColor=vec4(c,1.);
 if(outside){
   gl_FragColor=sRGBTransferEOTF(gl_FragColor);
   #include <colorspace_fragment>
 }
}`,Lo=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap,sumi;
${Je}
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
 // Catch fine polishing arcs around the beer coaster and a faded trace
 // of a previous glass. Modulate specular spread more than the albedo.
 vec2 ring=p.xz-vec2(.457,.309);
 float mark=abs(length(ring)+.00092*(fibre-.5)-.047);
 float ghost=(1.-smoothstep(.0004,.0029+fwidth(mark),mark))*
   smoothstep(.33,.63,gloss*.43+line*.82)*(1.-smoothstep(.0012,.004,fwidth(mark)));
 float scuff=smoothstep(.48,.78,texture2D(noise,p.xz*vec2(3.57,71.3)+fibre*.072).r)*
   smoothstep(.925,1.03,p.y)*smoothstep(.195,.44,p.z);
 float use=ghost*.57+scuff*.43;
 float ripple=.0035*line+.0017*fibre+.002*(cedar-.52)+.004*use;
 vec3 baked=texture2D(lightMap,vec2(p.x/6.+.5,(.5-p.z)/1.1)).rgb;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026);
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.003+ripple*1.4+.0047*gloss+.01*use);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.47,.149,.045)*(.27+line*.41+.24*age+.2*fibre);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 vec2 light=vec2(mod(p.x+.056+.748,1.496)-.748,p.z+.23);
 wood+=vec3(.54,.25,.041)*pool(light,23.)*(1.-smoothstep(1.61,1.9,abs(p.x)));
 wood+=vec3(1.,.34,.055)*pool((p.xz-vec2(.623,.364))*vec2(1.85,.94),82.)*(.25+.64*fibre);
 wood*=.64+.77*cedar;
 wood=mix(wood,vec3(.49,.233,.132),use*.36);
 image*=1.-.43*use;
 wood*=.69+.31*smoothstep(.0,.011,min(board,1.-board));
 vec3 c=wood*(baked*baked*1.18)+image*(.165+.46*fresnel)*(.28+.72*baked.r);
 c+=vec3(.97,.63,.36)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-d.x,1.09,-p.z-.43)))),48.)*(.18+.32*cedar)*baked;
 if(car.y>0.)c+=shaft(p)*(.41+.41*fibre)*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 gl_FragColor=vec4(c,1.);
}`,Bo=`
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
 float blurLimit=min(compact?4.35:14.,(compact?.0068:.011)/max(pixel.x,pixel.y));
 float radius=mix(.42,blurLimit,coc)*smoothstep(.0,.85,1.4/focus);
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
}`;async function oo(t,e,a,r){let[[o,s,p,h],y,g]=await Promise.all([Co(),new Ee().loadAsync("assets/bh/counter-light.webp"),new Ee().loadAsync("assets/bh/counter-shadow.webp")]);y.wrapS=Ve;let m={panorama:{value:y},sumi:a,compact:{value:!1},noise:{value:e},printMap:{value:Ro()},car:{value:new V(0,0,1)},time:{value:0},mirror:{value:!1}};function l(M){return new B({uniforms:{...m,outside:{value:M}},vertexShader:to,fragmentShader:Vo})}let c=new U(o,l(!0));c.layers.enable(1),c.layers.enable(2);let d=new le,x=new le,u=new Le(1,1),w=Array.from({length:5},()=>new V),v=new Ue;v.layers.set(1);let i=new me,n=new V,f=l(!1),b=new U(p,f);b.layers.enable(1);let T=new U(s,new B({uniforms:{noise:{value:e},reflected:{value:u.texture},lightMap:{value:g},sumi:a,car:m.car,reflectionVP:{value:i}},vertexShader:to,fragmentShader:Lo})),k=Jt(m);d.add(b,T,k);let z={lamps:{value:w},plate:{value:r.texture},zBuffer:{value:r.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new he},compact:{value:!1}},C=new U(new ae(2,2),new B({uniforms:z,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Bo}));return C.frustumCulled=!1,x.add(C),{vending:c,warm(M){return Promise.all([t.compileAsync(d,M),t.compileAsync(x,M)])},resize(M,P,G){let R=G?.29:.42;u.setSize(Math.ceil(M*R),Math.ceil(P*R)),z.compact.value=m.compact.value=G,z.pixel.value.set(1/M,1/P)},paint(M,P,G,R){m.time.value=P+(R?.time??0)*.053,k.count=m.compact.value?10:15;let xe=(P-1.157)*54;m.car.value.set(xe,ke.smoothstep(P,1.05,1.116)*(1-ke.smoothstep(P,1.255,1.32)),1),R&&(m.car.value.y*=1-ke.smoothstep(R.idle,.12,.76)),R&&R.power>m.car.value.y&&m.car.value.set(R.car,R.power,R.direction);let S=ke.smoothstep(P,1.539,1.649),F=ke.smoothstep(P,1.408,1.54)*(1-ke.smoothstep(P,1.75,1.834));M.getWorldDirection(n);let W=(.62-M.position.x)*n.x+(1.166-M.position.y)*n.y+(.26-M.position.z)*n.z,ee=(.255-M.position.x)*n.x+(1.095-M.position.y)*n.y+(.21-M.position.z)*n.z,X=ke.lerp(ee,W,S);z.focus.value=1/((1-F)/G+F/Math.max(.15,X)),z.near.value=M.near,z.far.value=M.far,M.updateMatrixWorld();for(let E=0;E<w.length;E++){let A=w[E].set((E-2)*1.32,2.11+E%2*.095,-.43),q=A.distanceTo(M.position);A.project(M),A.z>1?A.set(-4,-4,30):A.set(A.x*.5+.5,A.y*.5+.5,2.3*q/M.projectionMatrix.elements[5])}v.position.copy(M.position),v.position.y=2.06-M.position.y,M.getWorldDirection(n),n.y*=-1,v.lookAt(n.add(v.position)),v.projectionMatrix.copy(M.projectionMatrix),v.updateMatrixWorld(),i.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),m.mirror.value=!0,t.setRenderTarget(u),p.setDrawRange(h,p.index.count-h),t.render(d,v),p.setDrawRange(0,p.index.count),m.mirror.value=!1,t.setRenderTarget(r),t.render(d,M),t.setRenderTarget(null),t.render(x,M)}}}var Ne=qt+`
uniform float dawn;
uniform highp sampler3D spillLight;
vec3 indirect(vec3 p, vec3 n){
 // Offset into the incident hemisphere to keep walls from leaking across
 // the lattice. Light volume stays in world space even in the mirror.
 vec3 q=p+vec3(.27,.19,.23)*n;
 vec3 uvw=((q+vec3(2.76,-.17,32.))/vec3(.46,.56,.45)+.5)/vec3(13.,9.,97.);
 vec4 field=texture(spillLight,uvw);
 vec3 reflected=field.rgb*field.rgb*.514;
 float sky=field.a*(.5+.45*n.y);
 return reflected*(1.-.41*dawn)+sky*mix(vec3(.006,.026,.043),vec3(.32,.147,.079),dawn*dawn);
}
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,34.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.003,.051,.069)*sky+vec3(.002,.047,.061)*glow;
 air+=dawn*dawn*vec3(.37,.105,.038)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;function ao(t,e,a,r,o,s){return new B({uniforms:{...o,noise:{value:r},shops:{value:t},displayPaper:{value:$t()},signs:{value:e},grain:{value:a},decals:{value:s}},vertexColors:!0,vertexShader:`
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
    }`,fragmentShader:Ne+`
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise,decals,sumi,displayPaper;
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
      if(style>8.5){
        // The stock sits a little behind wet glass. The drift is limited
        // at grazing angles so neither half can sample the neighbouring shop.
        float pane=step(9.5,style);
        float moisture=texture2D(sumi,p.zy*vec2(2.67,.4)).b;
        float reeds=sin(p.z*197.)*(1.-smoothstep(.003,.02,fwidth(p.z)));
        vec2 drift=vec2(-v.z*sign(p.x),-v.y)*vec2(.078,.12)/(.46+abs(v.x));
        vec2 st=clamp((vUV-.5)*vec2(.855,.593)+.5+drift+vec2(.0019,.00043)*reeds+.005*(moisture-.5),.014,.986);
        vec3 display=texture2D(displayPaper,vec2(.5*(pane+st.x),st.y)).rgb;
        vec2 paneEdge=min(vUV,1.-vUV);
        float edge=smoothstep(.014,.22,min(paneEdge.x,paneEdge.y));
        vec3 ray=reflect(-v,n);
        float band=exp(-15.*abs(ray.z+.28*sin(1.52*p.z)+.02*reeds));
        float shade=exp(-11.*abs(ray.y-.33));
        float spots=.5+.5*cos(5.14*p.z+.42);
        c=display*vec3(1.16,.81,.574)*(.12+.84*edge)*(.7+.5*moisture)*(.32+.94*spots);
        c+=vec3(.11,.047,.016)*spots*edge*smoothstep(.52,.86,st.y);
        c+=vec3(.01,.024,.031)*(.2+.9*moisture);
        c+=vec3(.061,.16,.24)*(.28*rim+.34*band)+vec3(.16,.072,.028)*shade;
      }else if(style>7.5){
        // A wrapped cable reads as a continuous silhouette. The wood edge
        // pass would otherwise brighten every join of a sagging span.
        c=vec3(.004,.006,.008)+(.11+.78*max(0.,n.y))*
          (vec3(.014,.026,.034)+vec3(.087,.035,.018)*dawn+indirect(p,n)*.09);
      }else if(style>6.5){
        float ribs=sin(p.y*306.)*(1.-smoothstep(.004,.012,fwidth(p.y)));
        float middle=1.-smoothstep(.0,.49,abs(vUV.y-.5));
        float warmth=.21+.52*max(0.,dot(n,v))+.42*middle+.086*ribs;
        c=vTint*warmth*(.69+.38*texture2D(grain,p.xy*3.).r);
        c+=vec3(.39,.094,.018)*vTint.g*middle;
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
        float side=fract(vUV.x*16.);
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
        float condensation=texture2D(noise,p.zy*vec2(4.8,.24)).r;
        float film=(1.-smoothstep(.0,.13,min(bay,1.-bay)))*.52+
              (1.-smoothstep(.08,.27,top))*.4;
        c*=1.-film*.52*smoothstep(.33,.63,condensation+.16*wet);
        // Muted activity behind a few lit panes. Silhouettes move under
        // the reflections and the grille, never on top of the glass.
        if(vUV.y>.5 && p.y<2.14 && p.y>1.01){
          float bayIndex=floor((p.z-(p.x>0.?8.68:8.)+1.925)/3.85);
          float shift=fract(bayIndex*.347+sign(p.x)*.17+travel*.321);
          vec2 person=vec2((bay-.5)*3.64-(shift-.5)*12.,p.y-1.55);
          person.x+=v.z*.17*sign(p.x);
          person.y+=.022*cos(shift*132.)+.037*cos(shift*26.);
          float head=length(person*vec2(1.23,1.))-.15;
          float shoulders=length(vec2(person.x*1.16,max(0.,person.y+.396)))-.29;
          c*=.24+.76*smoothstep(-.056,.094,min(head,shoulders));
        }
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
        // Wet feet, a dry overhang, runoff along uprights, and polish
        // restricted to exposed corners. Measure edge width in metres.
        vec2 faceSpan=vec2(length(vec2(dFdx(vUV.x),dFdy(vUV.x))),
                           length(vec2(dFdx(vUV.y),dFdy(vUV.y))));
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        vec2 boundary=min(vUV,1.-vUV)*footprint/max(vec2(.0001),faceSpan);
        float cut=1.-smoothstep(.002,.021+footprint,min(boundary.x,boundary.y));
        float rain=texture2D(noise,st*vec2(2.76,.18)+vec2(.07,1.)*age*.19).r;
        float tide=1.-smoothstep(.11,.84,p.y+.23*rain-.16*age);
        float damp=tide*.59+.55*smoothstep(.44,.8,rain)*(1.-abs(n.y));
        float scuff=cut*smoothstep(.41,.78,rain*.59+age*.54)*(1.-smoothstep(.009,.051,footprint));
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
        vec3 diffuse=indirect(p,n);
        vec3 timber=vTint*(1.-.29*damp);
        timber=mix(timber,mix(vec3(.18,.087,.042),vec3(.31,.155,.069),wood),.54*scuff);
        vec3 edgeColour=mix(vec3(.26,.205,.135),vec3(.24,.119,.052),wood);
        c=timber*(light*patina*ao*(.42+.58*shade)+diffuse*(.82+.31*patina));
        c+=edgeColour*scuff*(.27+.42*shade);
        c+=diffuse*(.024+.18*damp+.06*rim);
        c+=vec3(.068,.14,.18)*damp*highlight;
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
    }`})}function io(t,e){let a=new Oe,r=new Dt(1.69,3.54,24,1,!1);for(let[o,s]of t){let p=new B({transparent:!0,blending:Te,side:ht,depthWrite:!1,uniforms:{source:{value:new V(o,3.58,s)},grain:{value:e},compact:{value:!1}},vertexShader:`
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
      float scatter=(sum*stepLen*.194+bloom*.85)*density*smoothstep(.01,.29,3.58-endPoint.y)*(.24+.76*smoothstep(.0,1.85,d));
      gl_FragColor=vec4(vec3(.34,.87,1.)*scatter,1.);
    }`}),h=new U(r,p);h.position.set(o,1.81,s),a.add(h)}return a}function ro(t,e,a,r,o,s,p,h,y){let g=new Ue,m=Xe(e,a),l=Xt(e),c,d;g.layers.set(1),t.traverse(n=>n.layers.enable(1));let x=new Le(1,1,{depthBuffer:!0,generateMipmaps:!1}),u=new me,w={pavement:{value:a},iron:{value:h},image:{value:x.texture},mirrorVP:{value:u},...s.uniforms,noise:{value:p},compact:{value:!1}},v=new B({uniforms:w,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:Ne+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron,sumi;
   uniform float footTime;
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
     vec3 bounce=indirect(ground,vec3(0.,1.,0.));
     c+=bounce*(.018+.25*grit+.18*roughWet)*(1.-.64*pool);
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
     // Oxidation accumulates in the recessed grooves. Raised sections are
     // burnished by tyres and remain cooler and smoother than the iron rim.
     float oxide=ironwork*close*smoothstep(.37,.68,pebble.b*.49+damp*.45+.22*grit)
        *(1.-smoothstep(.12,.79,relief));
     c=mix(c,vec3(.129,.047,.016)*(.38+grit),oxide*.77);
     c+=vec3(.31,.44,.49)*max(0.,dot(bevel,vec2(.5,-.88)))*close;
     // Contact shadows beneath the parked wheels and damp curb.
     vec2 cycle=vec2(abs(ground.x)-1.78,ground.z+(ground.x<0.?1.34:10.51));
     cycle.y=abs(cycle.y)-.54;
     float contact=exp(-44.*dot(cycle,cycle))+.52*exp(-dot(cycle*vec2(3.71,1.31),cycle*vec2(3.71,1.31)));
     c*=1.-.576*contact;
     if(footTime>=0. && footTime<13.1){
       float path=-6.6-1.1*footTime;
       vec2 offset=ground.xz-vec2(-.38,path);
       float visibility=smoothstep(4.,6.25,cameraPosition.z-path)*smoothstep(-21.,-18.,path);
       // Soft occlusion in the pool of light below the moving umbrella.
       c*=1.-visibility*(.44*exp(-4.*dot(offset,offset))+.27*exp(-dot(offset*vec2(21.,6.),offset)));
     }
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`}),i=new U(new ae(6.6,49),v);return i.rotation.x=-Math.PI*.5,i.position.z=-10,t.add(i),{optics:l,warm(n){return Promise.all([m.warm(n),l.warm(n)])},async prepareBar(n){let f=await oo(e,p,s.uniforms.sumi,l.film);await f.warm(n.clone()),d&&f.resize(...d),t.add(f.vending,y),s.invalidate(),c=f},resize(n,f,b){d=[n,f,b],l.resize(...d),c?.resize(...d);let T=b?.29:.43;x.setSize(Math.max(96,Math.round(n*T)),Math.max(128,Math.round(f*T))),w.compact.value=b;for(let k of o.children)k.material.uniforms.compact.value=b},paint(n,f,b,T=0,k=!1,z){if(f>=.956)return c&&c.paint(n,f,b,this.living),(!k&&f<=1.17||!c)&&m.paint(n,f,!c),!!c;s.bake(w.compact.value),w.travel.value=(this.living?.time??0)*.24,w.dawn.value=T,w.railTime.value=this.living?.rail??0,w.footTime.value=z==null&&e.domElement.dataset.amagasa==="ready"?this.living?.foot??0:-1,g.position.copy(n.position),g.position.y*=-1,g.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z,n.rotation.order),g.projectionMatrix.copy(n.projectionMatrix),g.updateMatrixWorld(),u.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),i.visible=r.visible=o.visible=!1,e.setRenderTarget(x),e.render(t,g),e.setRenderTarget(null),i.visible=r.visible=o.visible=!0,l.street(t,n,f,b,z),k||m.paint(n,f)}}}function Uo(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(a,r,o)=>{t.strokeStyle=o,t.lineWidth=r,t.beginPath(),t.arc(0,0,a,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let a=0;a<30;a++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",a%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),a%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let a of[-190,190])t.fillStyle="#151515",t.fillRect(a-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(a-13,-3,26,6);t.restore()}function no(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),Uo(e),e.textAlign="center",e.textBaseline="middle";for(let r of[!1,!0]){let o=r?96:0;e.fillStyle=r?"#083637":"#b01009",e.fillRect(512,o,512,96),e.strokeStyle=e.fillStyle=r?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,o+7,496,82),e.font=r?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(r?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,o+50,440);let s=r?768:512;e.fillStyle=r?"#09373c":"#97211c",e.fillRect(s,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...r?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((p,h)=>e.fillText(p,s+(r?96:32)+64*h,261,53));for(let p of[207,316])e.fillRect(s,p,256,2)}for(let r=0;r<4;r++){let o=512+128*r;e.fillStyle=r===0?"#cb1905":"#0048aa",e.fillRect(o,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(r===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",o+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][r],o+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[r,o,s,p]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let h=r===3?914:512+r*134;e.fillStyle=s,e.fillRect(0,h,1024,134),e.strokeStyle=e.fillStyle=p,e.lineWidth=2,e.strokeRect(12,h+7,1e3,120),e.font=r===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(o,512,h+(r===3?55:68),940)}let a=new $(t);return a.colorSpace=oe,a.anisotropy=2,a}var ge=(t,e,a,r)=>[(t+1)/1024,1-(e+r-1)/1024,(t+a-1)/1024,1-(e+1)/1024];function pt(t,e,a,r){let o=a>0,s=(h,y,g,m,l,c)=>{let d=a*g,x=r+a*(h-m*.5),u=x+a*m;t.face([d,y,x],[d,y,u],[d,y+l,u],[d,y+l,x],16777215,5,c)},p=o?6833718:5513499;t.box(a*2.67,2.48,r,.15,.46,2.48,p),s(0,2.271,2.588,2.378,.415,r<-25?ge(0,914,1024,110):r<-16?ge(0,o?646:512,1024,134):r>-6?ge(0,780,1024,134):ge(512,o?96:0,512,96)),t.box(a*2.664,.18,r,.68,.06,1.91,8484723);for(let h of[-1,1]){t.box(a*2.64,1.21,r+h*.862,.136,2.1,.097,p),e.box(a*2.675,.44,r+h*.4,.145,.48,.809,p);for(let y=0;y<5;y++)e.box(a*2.666,1.46,r+h*(.063+y*.16),.066,1.55,.023,p);e.rod([a*2.559,.886,r+h*.108],[a*2.559,1.241,r+h*.108],.017,15448425)}if(!(r<-16||r>-6)){t.rod([a*2.491,2.202,r-1.026],[a*2.491,2.202,r+1.026],.027,p);for(let h=0;h<4;h++)s((h-1.5)*.417,1.593+.015*Math.cos(h*4),2.489-.012*h,.404,.622,ge((o?768:512)+h*64,192,64,140))}}function so(t){let e=(r,o,s)=>[-2.39+.286715*r+.958016*s,.148+o,2.72-.958016*r+.286715*s],a=(r,o,s,p,h,y)=>{let g=r-p*.5,m=r+p*.5;t.face(e(g,o,s),e(m,o,s),e(m,o+h,s),e(g,o+h,s),16777215,6,y)};for(let r=0;r<3;r++){let o=1.008+r*.291;for(let s=0;s<9;s++){let p=(r*3+Math.floor(s/2))%4;a((s-4)*.109,o-.001,.483,.089,.041,ge(512+128*p,332,128,84))}}a(.257,.727,.388,.144,.052,ge(512,416,120,96)),a(-.021,.319,.395,.216,.063,ge(632,416,152,96)),a(-.21,.583,.333,.549,.237,ge(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),a(.404,.736,.39,.01,.038,ge(516,420,9,83));for(let r=0;r<9;r++){let o=.234+r*.032;t.face(e(-.581,o,-.223),e(-.581,o,.151),e(-.581,o+.013,.151),e(-.581,o+.013,-.223),2364181)}return t.finish()}function lo(t,e,a,r,o){let s=new B({uniforms:{dawn:e,travel:r,railTime:o,noise:{value:a}},vertexShader:`
      attribute float kind;
      uniform float railTime;
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      void main(){
        p=position;grid=uv;part=kind;
        // A whole consist slides on the same elevated track, with the
        // turnaround outside both views. Time never follows scroll velocity.
        if(kind>=5.)p.x+=mod(railTime*1.83+5.8,34.)-8.;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      uniform float dawn, travel;
      uniform sampler2D noise;
      void main(){
        float light=smoothstep(.23,1.,dawn);
        float haze=exp(-max(0.,p.y)*.28);
        vec3 c;
        if(part<.5){
          float strand=texture2D(noise,p.xy*vec2(.014,.138)+vec2(.045*dawn+.0012*travel,.002*travel)).r;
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
        }else if(part>3.5){
          // Steel viaduct, catenary and the early commuter service.
          float city=1.-smoothstep(-25.,-9.,cameraPosition.z);
          vec3 steel=vec3(.012,.032,.047)+vec3(.121,.049,.037)*light;
          c=steel;
          if(part<4.5){
            float rib=1.-smoothstep(.035,.105,abs(fract(p.x*3.3)-.5));
            float edge=smoothstep(.8,1.,grid.y);
            c*=.71+.42*rib+.59*edge;
          }else if(part<5.5){
            vec2 uv=grid;
            float y=uv.y;
            float panel=fract(uv.x*4.);
            vec2 aa=max(fwidth(vec2(panel,y)),vec2(.004));
            float x=abs(panel-.5);
            float door=smoothstep(.301-aa.x,.301+aa.x,x);
            float seam=abs(x-.315);
            float trim=smoothstep(.002,.026+aa.x,seam);
            float rim=smoothstep(.38,.462,y)*(1.-smoothstep(.79,.84,y));
            float edge=mix(.261,.43,door);
            float glass=rim*trim*smoothstep(.007,.027+aa.x,x)*
              (1.-smoothstep(edge-aa.x*.6,edge+aa.x*.6,x));
            float stripe=smoothstep(.19,.22,y)*(1.-smoothstep(.31,.34,y));
            vec3 shell=steel*(1.26+1.17*y+.22*door);
            shell=mix(shell,vec3(.048,.244,.213),stripe);
            shell*=.68+.32*trim;
            float seed=fract(sin(17.32*floor(uv.x*16.))*95.63);
            float people=1.-smoothstep(.034,.086,length(vec2((fract(uv.x*16.)-.5)*.26,y-.51-.17*seed)));
            vec3 inside=mix(vec3(.41,.84,1.),vec3(1.,.685,.323),seed);
            inside*=(.52+.39*y)*(.91-.62*people-.24*door);
            c=mix(shell,inside,glass);
            c+=vec3(.48,.3,.145)*smoothstep(.957,1.,y)*light;
          }else if(part<6.5){
            c=steel*.72;
          }else if(part<7.5){
            c=vec3(1.54,.98,.63);
          }else c=vec3(1.,.04,.008);
          vec3 air=mix(vec3(.003,.075,.098),vec3(.39,.148,.077),light);
          c=mix(c,air,.31+.53*(1.-city));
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
          }else if(part>2.5){
            float blink=smoothstep(.47,.98,cos(11.*travel+floor(p.x)));
            c+=vec3(.95,.047,.012)*(.22+.74*blink);
          }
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
      }`}),p=t(s),h=(l,c,d,x,u,w,v=1,i=1)=>{let n=l-x/2,f=l+x/2;p.face([n,c,d],[f,c,d],[f,c+u,d],[n,c+u,d],16777215,w,[0,0,v,i])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([l,c,d,x],u)=>{h(l,0,c,d,x,1,Math.ceil(d*(u%2?7:10)),Math.ceil(x*(u%2?5:6))),h(l,x,c,d+.021,.026,2),h(l-d*.18,x,c,d*.32,x*.051,2),u%3===0&&(h(l,x,c,.015,.443,2),h(l,x+.44,c,.036,.034,3))});let g=-31.59;h(0,.915,g,15,.175,4),h(0,1.078,g+.01,15,.022,4),h(0,1.618,g,15,.008,4);for(let l=-2;l<=2;l++){let c=l*2.88+.86;h(c,0,g,.132,.915,4),h(c,.77,g+.002,.35,.14,4),h(c,1.084,g+.02,.026,.66,4),h(c,1.646,g+.02,.285,.024,4),h(c-.102,1.617,g+.02,.021,.038,4)}for(let l=0;l<7;l++){let c=-.98-1.96*l;h(c,1.134,g-.035,1.935,.323,5),h(c,1.09,g-.049,1.948,.049,6),h(c,1.452,g-.05,1.83,.029,6);for(let d of[-1,1])h(c+d*.46,1.48,g-.05,.42,.038,6);(l===0||l===6)&&h(c+(l===0?.944:-.944),1.235,g-.02,.044,.036,l===0?7:8)}h(0,0,-46,78,52,0);let m=p.finish();return m.renderOrder=1,m}function co(t,e,a,r){if(!(e instanceof ArrayBuffer)||e.byteLength<84)return!1;let o=new DataView(e);if(o.getUint32(0)!==1431784241)return!1;let s=[],p=4,h=0,y=10;for(let v=0;v<20;v++){if(p+4>e.byteLength)return!1;let i=o.getInt16(p,!0)/960,n=o.getUint16(p+2,!0);if(i>=y||i<-31||!n||n>512)return!1;y=i,s.push({z:i,size:n,start:h*6}),p+=4+n*28,h+=n}if(p!==e.byteLength)return!1;let g=new Y,m=new Float32Array(h*12),l=new Uint8Array(h*16),c=new Uint8Array(h*8),d=new Uint16Array(h*6);p=4;let x=0;for(let v of s){p+=4;for(let i=0;i<v.size;i++,x++,p+=28){if(o.getUint8(p+3)>10)return!1;let n=x*4;d.set([n,n+1,n+2,n,n+2,n+3],x*6),c.set([0,0,1,0,1,1,0,1],x*8);for(let f=0;f<4;f++){let b=(n+f)*3,T=p+4+f*6;m[b]=o.getInt16(T,!0)/8e3,m[b+1]=o.getInt16(T+2,!0)/4e3,m[b+2]=o.getInt16(T+4,!0)/960;for(let k=0;k<4;k++)l[(n+f)*4+k]=o.getUint8(p+k)}}}g.setAttribute("position",new L(m,3)),g.setAttribute("uv",new L(c,2)),g.setAttribute("finish",new L(l,4)),g.setIndex(new L(d,1)),g.computeVertexNormals();let u=new B({uniforms:a,side:te,vertexShader:`
      attribute vec4 finish;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      void main(){
        p=position; N=normal; st=uv; pigment=vec4(finish.rgb/255.,finish.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:r+`
      uniform sampler2D sumi;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      // Fall back to the mean on subpixel fins and wire guards.
      float grooves(float phase, float span){
        return cos(phase)*(1.-smoothstep(.86,3.16,span));
      }
      void main(){
        vec3 v=normalize(cameraPosition-p), n=normalize(N);
        if(dot(n,v)<0.) n=-n;
        vec3 r=reflect(-v,n);
        float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
        vec2 s=vec2(p.z+p.x,p.y);
        vec2 grad=fwidth(s);
        vec4 worn=texture2D(sumi,s*vec2(.58,.225));
        float type=floor(pigment.w+.5);
        float hot=max(0.,cos(1.632*p.z-1.74));
        float sparkle=exp(-8.*abs(r.y+.38));
        vec3 sun=vec3(.136,.238,.34)+vec3(.445,.117,.032)*dawn;
        vec3 lit=sun*(.39+.59*visibility(p+n*.025));
        lit*=.81+.34*n.y+.16*n.z;
        lit+=vec3(.97,.25,.079)*(.38+.57*hot)*(.88-.33*n.y-.21*n.z)*exp(-1.58*max(0.,p.y-3.2));
        vec3 tint=pigment.rgb*pigment.rgb;
        vec3 color=tint*lit*(.69+.39*worn.r+.2*worn.b);
        color+=indirect(p,n)*pigment.rgb*.64;
        if(type==6. || type>=9.){
          vec2 uv=st + vec2(v.z*.033,.032*v.y);
          float lens=1.-dot(uv-.5,uv-.5)*1.73;
          float blur=.53+.47*max(0.,lens);
          float curtain=grooves(49.*s.x+sin(s.y*2.5)*.63,49.*grad.x);
          if(type==6.){
            float mullion=grooves(st.y*50.265,fwidth(st.y)*50.265);
            float fine=grooves(st.x*100.53,fwidth(st.x)*100.53);
            blur*=.91-.37*smoothstep(.48,.98,max(mullion,fine));
          }else if(type==10.){
            // A short walk past the curtain, once every ~19s. Offset each
            // household by its bay rather than moving all windows in unison.
            float phase=travel*.218+(p.x<0.?.05:.58)+(p.z< -9.?.27:0.);
            vec2 q=uv-vec2(fract(phase)*8.-.64,.719+.014*sin(phase*178.));
            float head=length(q*vec2(1.43,1.));
            float shoulders=length(vec2(q.x*1.52,max(0.,q.y+.32)));
            float shadow=min(head-.105,shoulders-.224);
            blur*=(.78+.125*curtain)*(.21+.79*smoothstep(-.052,.098,shadow));
          }else{
            blur*=.64+.13*curtain;
          }
          color+=tint*blur*(type==9.?.47:.74)*(1.-.65*dawn)*(.72+.4*worn.b);
        }else if(type==8.){
          vec2 g=st-.5;
          float radius=length(g);
          float lines=grooves(radius*119.,fwidth(radius)*119.);
          float mesh=grooves(g.x*147.,fwidth(g.x)*147.);
          float fanBlade=smoothstep(.24,.78,sin(3.*atan(g.y,g.x+.00001)+radius*3.8+travel*18.));
          color*=mix(.23+.082*fanBlade+.12*lines+.085*mesh,1.,smoothstep(.45,.48,radius));
          color+=vec3(.06,.042,.029)*(1.-smoothstep(.065,.081,radius));
        }else if(type==2.){
          vec2 stripes=cos(80.*s)*(1.-smoothstep(vec2(.8),vec2(3.),80.*grad));
          color*=.87+.24*worn.r-.41*smoothstep(.32,.99,max(stripes.x,stripes.y));
        }else if(type==0. || type==1. || type==7.){
          float vertical=type==7.?s.y:s.x;
          float edge=type==7.?grad.y:grad.x;
          float freq=type==0.?35.:type==7.?93.:71.;
          float amount=grooves(vertical*freq,edge*freq);
          color*=.84+.32*worn.a+.28*amount;
          color+=.037*vec3(.78,.93,1.)*max(0.,amount)*rim;
        }
        if(type==3. || type==1. || type==5.)
          color+=vec3(.067,.153,.198)*rim*(.29+sparkle)+vec3(.31,.109,.071)*sparkle*hot;
        gl_FragColor=vec4(mist(color,p),1.);
        #include <colorspace_fragment>
      }`}),w=new U(g,u);return w.layers.enable(2),w.onBeforeRender=(v,i,n)=>{let f=n.position.z,b=n.isOrthographicCamera?0:s.find(k=>k.z<f+5)?.start??d.length,T=n.isOrthographicCamera?d.length:s.find(k=>k.z<f-25)?.start??d.length;g.setDrawRange(b,T-b)},t.add(w),!0}function Io(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");["\u751F\u30D3\u30FC\u30EB","\u3064\u304F\u306D","\u306D\u304E\u307E","\u7802\u809D","\u624B\u7FBD\u5148","\u713C\u9CE5","\u3082\u3082","\u76AE","\u55B6\u696D\u4E2D","\u5473\u7389","\u5869\u305D\u3070","\u713C\u9903\u5B50","\u304A","\u3067","\u3093","\u73C8\u7432"].forEach((o,s)=>{e.save(),e.translate(s%8*128,s<8?0:256);let p=s>=12&&s<15,h=s===8||s===15;e.fillStyle=p?"#1d3540":h?"#fff7d7":"#f8e9ca",e.fillRect(0,0,128,256);let y=p?"#fff2cf":s===0||s===5||s===8?"#a3220b":"#221509";e.fillStyle=e.strokeStyle=y,p?(e.fillRect(0,22,128,3),e.fillRect(0,229,128,3),e.fillRect(0,235,128,2)):(e.lineWidth=2,e.strokeRect(8,8,112,240),e.strokeStyle="#b23915",e.lineWidth=4,e.strokeRect(77,205,24,23),e.beginPath(),e.moveTo(79,215),e.lineTo(100,215),e.moveTo(89,206),e.lineTo(89,223),e.stroke());let g=Math.min(97,170/o.length);e.font="bold "+(p?94:Math.min(73,g))+"px 'Yu Mincho','Hiragino Mincho ProN',serif",e.textBaseline="middle",e.textAlign="center",[...o].forEach((m,l)=>{let c=(p?125:116)+(l-(o.length-1)*.5)*g;m==="\u30FC"?e.fillRect(61,c-15,6,34):e.fillText(m,64,c,94)}),e.restore()});let r=new $(t);return r.colorSpace=oe,r.anisotropy=2,r}function fo(t,e,a,r){if(!(e instanceof ArrayBuffer)||e.byteLength<12)return!1;let o=new DataView(e),s=o.getUint32(4,!0),p=o.getUint32(8,!0),h=12+s*12;if(o.getUint32(0,!0)!==826428238||!s||s>65535||!p||p>16384||e.byteLength!==h+p*6)return!1;let y=new Uint16Array(e,h);for(let v of y)if(v>=s)return!1;let g=new Float32Array(s*3),m=new Uint8Array(s*4),l=new Uint8Array(s*2);for(let v=0,i=12;v<s;v++,i+=12){g[3*v]=o.getInt16(i,!0)/8e3,g[3*v+1]=o.getInt16(i+2,!0)/8e3,g[3*v+2]=o.getInt16(i+4,!0)/1e3;for(let n=0;n<4;n++)m[4*v+n]=o.getUint8(i+6+n);l[2*v]=o.getUint8(i+10),l[2*v+1]=o.getUint8(i+11)}let c=new Y;c.setAttribute("position",new L(g,3)),c.setAttribute("finish",new L(m,4)),c.setAttribute("uv",new L(l,2,!0)),c.setIndex(new L(y,1));let d=new B({uniforms:{...a,slips:{value:Io()}},side:te,vertexShader:`
      uniform float travel;
      attribute vec4 finish;
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      void main(){
        p=position;
        base=finish.rgb*(1./255.);
        base*=base;
        kind=finish.w;
        float tile=kind-8.;
        sheet=(vec2(mod(tile,8.),1.-floor(tile/8.))+mix(vec2(.042,.018),vec2(.958,.982),uv))/vec2(8.,2.);
        // The bottom hem and three loose noren panels lift in the same gust.
        bool split=kind>=20. && kind<=22.;
        if(kind==3. || split){
          float gust=.52+.34*sin(4.1*travel+.49*p.z)+.14*cos(7.6*travel);
          float weight=1.-uv.y;
          float wave=sin(17.1*travel+3.3*p.z+.8*sin(9.*travel+p.z));
          p.x+=sign(p.x)*(.008+.022*wave)*gust*weight;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:r+`
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      uniform sampler2D sumi,slips;
      void main(){
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        vec3 v=normalize(cameraPosition-p);
        vec2 st=vec2(p.z+.83*p.x,p.y);
        vec4 patina=texture2D(sumi,st*vec2(1.7,.63));
        vec3 printInk=texture2D(slips,sheet).rgb;
        vec3 reflection=reflect(-v,n);
        float sky=visibility(p+n*.02);
        vec3 pigment=base;
        float edge=pow(1.-clamp(dot(n,v),.0,1.),3.);
        vec3 glow=vec3(0.);
        if(kind>7.5){
          pigment=printInk;
          if(abs(kind-16.)<.5 || kind>22.5) glow=vec3(1.56,.77,.29)*pigment;
          else if(kind<19.5) glow=vec3(.26,.106,.03)*pigment;
          else pigment*=.8+.24*cos(51.*p.z);
        }else if(kind>4.5){
          glow=vec3(1.4,.82,.41)*pigment;
        }else if(kind>3.5){
          float reeds=cos(398.*p.y)*(1.-smoothstep(.005,.017,fwidth(p.y)));
          pigment*=.59+.32*reeds;
          glow=vec3(.33,.18,.04)*pigment;
        }else if(kind>1.5){
          float thread=cos(231.*st.x)*(1.-smoothstep(.01,.028,fwidth(st.x)));
          pigment*=.92+.106*thread;
          glow=pigment*vec3(.21,.19,.14);
        }
        float key=max(dot(n,normalize(vec3(-sign(p.x),1.3,.52))),.0);
        vec3 light=vec3(.096,.15,.205)+vec3(.57,.31,.117)*(.43+key)+
          vec3(.23,.46,.68)*(.09+sky)*key+vec3(.27,.14,.071)*dawn;
        vec3 c=glow+pigment*light+(.021+.63*pigment)*indirect(p,n);
        c*=.77+.28*patina.r+.13*patina.g;
        float strip=exp(-21.*abs(reflection.y-.21));
        float sheen=1.-smoothstep(.0,.46,abs(kind-1.));
        c+=vec3(.21,.46,.57)*edge*(.054+.21*sheen);
        c+=vec3(1.,.47,.11)*strip*(.019+.26*sheen);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }`}),x=new U(c,d);x.layers.enable(2);let u=0,w=Array.from({length:40},(v,i)=>{for(;u<y.length&&g[y[u]*3+2]+g[y[u+1]*3+2]+g[y[u+2]*3+2]>3*(8-i);)u+=3;return u});return x.onBeforeRender=(v,i,n)=>{let f=n.isOrthographicCamera?0:w[Math.max(0,Math.min(39,Math.floor(3-n.position.z)))],b=n.isOrthographicCamera?y.length:w[Math.min(39,Math.ceil(33-n.position.z))];c.setDrawRange(f,b-f)},t.add(x),!0}function po(t,e,a,r){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let o=new DataView(e),s=o.getUint16(4,!0),p=o.getUint16(6,!0);if(o.getUint32(0)!==1128354865||!s||!p||e.byteLength!==8+14*s+6*p)return!1;let h=new Y,y=new Float32Array(s*3),g=new Int8Array(s*3),m=new Uint8Array(s*4),l=new Uint8Array(s);for(let u=0,w=8;u<s;u++,w+=14){for(let v=0;v<3;v++)y[3*u+v]=o.getInt16(w+v*2,!0)/6e4,g[3*u+v]=o.getInt8(w+6+v);l[u]=o.getUint8(w+9);for(let v=0;v<4;v++)m[4*u+v]=o.getUint8(w+10+v)}let c=new Uint16Array(e,8+14*s);if(c.some(u=>u>=s))return!1;h.setIndex(new L(c,1)),h.setAttribute("position",new L(y,3)),h.setAttribute("normal",new L(g,3,!0)),h.setAttribute("zone",new L(l,1)),h.setAttribute("tint",new L(m,4,!0));let d=new B({uniforms:a,side:te,vertexShader:`
    uniform float travel;
    attribute float zone;
    attribute vec4 tint;
    varying vec3 p,N,q;
    varying float vZone;
    varying vec4 fur;
    mat2 turn(float a){
      float c=cos(a),s=sin(a);
      return mat2(c,s,-s,c);
    }
    float pulse(float x,float a,float b,float c,float d){
      return smoothstep(a,b,x)*(1.-smoothstep(c,d,x));
    }
    void main(){
      vec3 v=position,n=normal;
      vZone=zone;fur=tint;q=v;
      float t=travel/.24;
      float phase=mod(t,10.73);
      float look=pulse(phase,2.4,3.23,5.31,6.16);
      float flick=pulse(phase,2.15,2.28,2.31,2.6);
      float breath=sin(t*2.52+.19*sin(.82*t));
      if(zone==1.){
        float chest=smoothstep(.1,.25,v.y);
        v.x*=1.+chest*.021*breath;
        v.y+=chest*.0028*breath;
      }else if(zone>=2.&&zone<=4.){
        if(zone==3.) v.x+=sign(v.x)*max(0.,v.y-.343)*.37*(v.x<0.?flick:pulse(phase,5.2,5.29,5.32,5.55));
        if(zone==4.) v.y=mix(v.y,.32,.97*pulse(mod(t,4.82),1.13,1.23,1.28,1.52));
        mat2 yaw=turn(.65-.49*look+.043*sin(t*1.81));
        mat2 pitch=turn(.046-.21*look+.049*sin(t*1.52));
        vec3 hinge=vec3(0.,.296,.06);
        v-=hinge;
        v.yz=pitch*v.yz;
        n.yz=pitch*n.yz;
        v.xz=yaw*v.xz;
        n.xz=yaw*n.xz;
        v+=hinge;
        v.y+=.0028*breath;
      }else if(zone==5.){
        float weight=smoothstep(.0,.194,-v.y);
        mat2 sway=turn(weight*(.15*sin(t*2.8-weight)+.36*pulse(phase,2.79,3.43,3.51,4.17)));
        v.xy=sway*(v.xy+vec2(.1,0.))-vec2(.1,0.);
        n.xy=sway*n.xy;
      }
      N=mat3(modelMatrix)*n;
      p=(modelMatrix*vec4(v,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:r+`
    varying vec3 p,N,q;
    varying float vZone;
    varying vec4 fur;
    void main(){
      float part=floor(vZone+.5);
      vec3 n=normalize(N),v=normalize(cameraPosition-p);
      if(dot(v,n)<0.)n=-n;
      float rim=pow(1.-clamp(dot(v,n),0.,1.),3.);
      vec3 color=fur.rgb*fur.rgb;
      float fiber=sin(630.*q.y+14.*sin(130.*q.z+q.x*680.));
      float ao=fur.a;
      if(part==0.){
        n=normalize(cross(dFdx(p),dFdy(p)));
        float slat=sin(q.y*505.+3.*sin(q.y*143.+q.x*13.));
        color*=.92+.084*slat+.04*fiber;
        vec2 s=q.xz/vec2(.136,.21);
        vec2 paw=(abs(q.xz)-vec2(.029,.109))/vec2(.029,.038);
        ao*=1.-.93*smoothstep(-.015,0.,q.y)*exp(-dot(paw,paw));
        ao*=1.-.94*smoothstep(-.015,0.,q.y)*exp(-dot(s,s));
        ao*=.36+.64*smoothstep(-.307,-.17,q.y);
      }else if(part==4.){
        color*=1.52;
      }else if(fur.g>.48 && fur.b<.4){
        float stripe=part==5.?q.y*107.+q.x*21.:q.y*130.+4.*sin(q.z*39.)+q.x*44.+1.25*cos(q.z*105.+19.*q.y);
        float bib=smoothstep(.073,.089,q.z+.02*sin(q.y*53.)-.54*abs(q.x));
        if(part==2.){
          stripe=abs(q.x)*388.+q.y*108.+4.*sin(q.y*69.);
          bib=smoothstep(.104,.122,q.z-max(.0,q.y-.316)*1.75-.52*abs(q.x));
        }
        if(part>2.)bib=0.;
        float edge=.63+fwidth(stripe)*.26;
        color=mix(color,vec3(.39,.21,.125),.29);
        color*=1.-.66*smoothstep(.51-edge,.51+edge,sin(stripe+.28*fiber));
        color=mix(color,vec3(.96,.84,.66),bib);
        color*=.98+.04*fiber;
      }
      vec3 key=normalize(vec3(.51,.61,.76));
      vec3 fill=indirect(p,n)+vec3(.066,.125,.18);
      vec3 c=color*(fill+vec3(1.07,.72,.49)*max(0.,dot(n,key)))*ao;
      c+=vec3(.144,.46,.63)*rim*(part==0.?.08:.59)*ao;
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`}),x=new U(h,d);return x.position.set(-2.412,.458,.761),x.rotation.y=Math.PI/2,t.add(x),!0}function vo(t,e,a,r){if(!(e instanceof ArrayBuffer)||e.byteLength<8||!a.footTime)return!1;let o=new DataView(e),s=o.getUint16(4,!0),p=o.getUint16(6,!0);if(o.getUint32(0)!==1263747377||!s||!p||8+13*s+6*p!==e.byteLength)return!1;let h=new Y,y=new Float32Array(s*3),g=new Int8Array(s*3),m=new Uint8Array(s*4);for(let x=0,u=8;x<s;x++,u+=13){for(let w=0;w<3;w++)y[3*x+w]=o.getInt16(u+2*w,!0)/12e3,g[3*x+w]=o.getInt8(u+6+w);for(let w=0;w<4;w++)m[4*x+w]=o.getUint8(u+9+w)}let l=new Uint16Array(3*p);for(let x=0;x<l.length;x++){let u=o.getUint16(8+s*13+2*x,!0);if(u>=s)return!1;l[x]=u}h.setIndex(new L(l,1)),h.setAttribute("position",new L(y,3)),h.setAttribute("normal",new L(g,3,!0)),h.setAttribute("skin",new L(m,4)),h.boundingSphere=new Pe(new V(-.38,1,-13.8),8.15);let c=new B({uniforms:a,side:te,vertexShader:`
      uniform float footTime;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      varying float canopy,fade;
      mat2 turn(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }
      void main(){
        float t=clamp(footTime,0.,13.15);
        float phase=t/1.14;
        float stepAngle=phase*6.283185;
        float swing=cos(stepAngle);
        float lift=-.019*cos(2.*stepAngle-.41);
        float lean=.027*sin(stepAngle+.37);
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        canopy=step(5.5,zone);
        coat=skin.yzw/255.;
        if(zone==2.){
          // While the sole bears weight its forward velocity is exactly zero:
          // the local ankle cancels the 1.10 m/s translation for 54% of a gait.
          float u=fract(phase+step(0.,v.x)*.5);
          float release=clamp((u-.54)/.46,0.,1.);
          float arc=sin(3.141593*release);
          float foot=(u-.27-smoothstep(0.,1.,release))*1.254;
          float ankle=arc*arc*(.105+.049*cos(release*3.141593));
          float below=1.-smoothstep(.135,.65,v.y);
          float upper=smoothstep(.125,.84,v.y);
          float knee=1.-smoothstep(.01,.35,abs(v.y-.449));
          if(v.y<.133){
            mat2 toe=turn(-.48*arc*arc*cos(3.141593*release));
            v.yz=toe*(v.yz-vec2(.07,0.))+vec2(.07,0.);
            n.yz=toe*n.yz;
          }
          v.z+=foot*(1.-upper)-knee*(.085*arc+.025*sin(u*6.283185));
          v.y+=below*ankle+upper*lift;
          v.x+=upper*lean;
        }else{
          if(zone==1.){
            float hem=1.-smoothstep(.531,.98,v.y);
            v.z+=.118*hem*sin(v.x*7.)*cos(stepAngle-.32);
            v.y+=.019*hem*sin(2.*stepAngle+v.x*4.);
          }else if(zone==3.){
            mat2 arm=turn(-.32*cos(stepAngle-.17));
            v.yz=arm*(v.yz-vec2(1.32,-.041))+vec2(1.32,-.041);
            n.yz=arm*n.yz;
          }else if(zone==4.){
            v.z+=.027*sin(stepAngle-.53);
            v.y+=.008*sin(2.*stepAngle-.68);
          }
          mat2 shoulder=turn(-.094*swing*smoothstep(.88,1.33,v.y));
          v.xz=shoulder*v.xz;
          n.xz=shoulder*n.xz;
          if(zone>=5.){
            // Pivot at the knuckles, with inertia from the shoulder.
            mat2 yaw=turn(.028*sin(stepAngle-.59)+.041*sin(t*1.21));
            mat2 tilt=turn(-.13+.023*sin(stepAngle-.5));
            v-=vec3(.16,1.23,-.22);
            v.xy=yaw*v.xy;v.yz=tilt*v.yz;
            n.xy=yaw*n.xy;n.yz=tilt*n.yz;
            v+=vec3(.16,1.23,-.22);
          }
          v.y+=lift;
          v.x+=lean;
        }
        float path=-6.6-t*1.1;
        p=v+vec3(-.38,0.,path);N=n;
        fade=smoothstep(4.,6.25,cameraPosition.z-path)*smoothstep(-21.,-18.,path);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragmentShader:r+`
      varying vec3 p,N,coat,local;
      varying float canopy,fade;
      void main(){
        // World distance controls both passes. Dither instead of alpha blending
        // so the front of the canopy never shows through the back.
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(fade<=grain)discard;
        vec3 v=normalize(cameraPosition-p),n=normalize(N);
        if(dot(v,n)<0.)n=-n;
        float rim=pow(1.-clamp(dot(v,n),0.,1.),2.25);
        vec3 key=normalize(vec3(-.72,.56,-.39));
        vec3 fill=indirect(p,n);
        float cold=.5+.5*cos((p.z+7.3)*.897);
        float edge=.25+.75*max(0.,dot(n,key));
        vec3 tint=mix(vec3(1.,.24,.072),vec3(.12,.65,.98),cold);
        vec3 c=coat*coat*(fill+vec3(.15,.19,.24)+tint*edge);
        float pleats=sin(91.*local.x+2.*sin(12.*local.y));
        c*=1.+.13*pleats*smoothstep(.98,1.2,1.9-local.y);
        c+=rim*(.018+.32*edge)*tint;
        c+=vec3(.22,.049,.014)*rim*max(0.,n.x);
        if(canopy>.5){
          vec2 uv=local.xz-vec2(.03,-.118);
          float a=atan(uv.y,uv.x)*16.;
          float fold=.5+.5*cos(a);
          float red=1.-.61*pow(fold,13.)-.42*smoothstep(.54,.563,length(uv));
          float band=1.-smoothstep(.003,.016,abs(length(uv)-.529));
          c=vec3(.68,.021,.011)*(.59+.5*edge+.27*fold+.15*band)*red;
          c+=.19*fill+.29*rim*tint;
          c+=vec3(.32,.27,.19)*pow(max(0.,dot(reflect(-v,n),key)),14.);
        }
        c*=.52+.48*smoothstep(.0,.22,p.y);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }
    `}),d=new U(h,c);return d.layers.enable(1),d.onBeforeRender=(x,u,w)=>{let v=a.footTime.value,i=v>=0&&v<13.1&&w.position.z+6.6+1.1*v>4;h.setDrawRange(0,i?l.length:0)},t.add(d),!0}function Qe(t){let e=[],a=[],r=[],o=[],s=[],p=[];function h(l,c,d,x,u,w=0,v=[0,0,1,1]){let i=e.length/3,[n,f,b,T]=v,k=new V(...l),z=new V(...c).sub(k).cross(new V(...x).sub(k)).normalize();e.push(...l,...c,...d,...x);let C=new Se(u);for(let M=0;M<4;M++)r.push(C.r,C.g,C.b),s.push(w),o.push(z.x,z.y,z.z);a.push(n,f,b,f,b,T,n,T),p.push(i,i+1,i+2,i,i+2,i+3)}function y(l,c,d,x,u,w,v,i=0){let n=l-x*.5,f=n+x,b=c-u*.5,T=b+u,k=d+w*.5,z=k-w;h([n,b,k],[f,b,k],[f,T,k],[n,T,k],v,i),h([f,b,z],[n,b,z],[n,T,z],[f,T,z],v,i),h([n,b,z],[n,b,k],[n,T,k],[n,T,z],v,i),h([f,b,k],[f,b,z],[f,T,z],[f,T,k],v,i),h([n,T,k],[f,T,k],[f,T,z],[n,T,z],v,i),h([n,b,z],[f,b,z],[f,b,k],[n,b,k],v,i)}function g(l,c,d,x,u=6,w=0){let v=new V(...l),i=new V(...c),n=i.clone().sub(v).normalize(),f=new V(Math.abs(n.y)>.9?1:0,Math.abs(n.y)>.9?0:1,0).cross(n).normalize().multiplyScalar(d),b=n.clone().cross(f),T=(k,z)=>k.clone().addScaledVector(f,Math.cos(2*Math.PI*z/u)).addScaledVector(b,Math.sin(2*Math.PI*z/u)).toArray();for(let k=0;k<u;k++)h(T(v,k),T(v,k+1),T(i,k+1),T(i,k),x,w)}function m(l=!1){let c=new Y;for(let[x,u,w]of[["position",e,3],["normal",o,3],["color",r,3],["kind",s,1],["uv",a,2]])c.setAttribute(x,new Be(u,w));c.setIndex(p),c.computeBoundingSphere();let d=new U(c,t);if(l){let x=Array.from({length:46},()=>[]);for(let v=0;v<p.length;v+=6){let i=p[v]*3,n=(e[i+2]+e[i+5]+e[i+8]+e[i+11])*.25,f=Math.min(45,Math.max(0,Math.floor(11-n)));for(let b=v;b<v+6;b++)x[f].push(p[b])}let u=0,w=x.map(v=>{let i=u;return c.index.array.set(v,u),u+=v.length,i});w.push(u),d.onBeforeRender=(v,i,n)=>{let f=n.position.z,b=n.isOrthographicCamera?0:w[Math.max(0,Math.min(46,Math.floor(5-f)))],T=n.isOrthographicCamera?u:w[Math.min(46,Math.ceil(31-f))];c.setDrawRange(b,T-b)}}return d}return{box:y,rod:g,face:h,finish:m}}function Fo(){let t=document.createElement("canvas");t.width=2048,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C","\u82B1\u65E5\u548C","\u97F3\u76E4","\u6D0B\u9152","\u7D14\u55AB\u8336","\u304A\u3067\u3093","\u7ACB\u5451\u307F","\u5BFF\u53F8","\u5C0F\u6599\u7406"].forEach((o,s)=>{let p=s*128,h=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620","#3f4e42","#131d3c","#231118","#4b332a","#203346","#fff2c3","#254452","#95352e"][s],y=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08","#ffddcf","#ffcb88","#f94927","#fff4d2","#f8e3ac","#231912","#f8f8df","#ffe6c5"][s];if(e.fillStyle=h,e.fillRect(p,0,128,512),e.fillStyle=y,e.strokeStyle=y,e.lineWidth=s===2||s===4?3:2,s!==3&&s!==7&&e.strokeRect(p+8,12,112,488),s===8||s===9||s===10){if(e.lineWidth=3,e.beginPath(),e.arc(p+64,81,34,0,Math.PI*2),e.stroke(),s===8)for(let l=0;l<5;l++){let c=l*Math.PI*.4;e.beginPath(),e.arc(p+64+Math.sin(c)*13,81-Math.cos(c)*13,9,0,Math.PI*2),e.fill()}if(s===9)for(let l of[27,13,6])e.beginPath(),e.arc(p+64,81,l,0,Math.PI*2),e.stroke();s===10&&(e.font="bold 18px Georgia,serif",e.fillText("BAR",p+64,81))}(s===3||s===5)&&(e.beginPath(),e.arc(p+64,s===3?261:91,s===3?56:27,0,Math.PI*2),e.stroke(),s===5&&e.fillRect(p+51,84,26,14)),(s===2||s===4)&&(e.shadowColor=y,e.shadowBlur=8),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let g=s>=8&&s<=10,m=Math.min(138,(g?321:435)/o.length);if([...o].forEach((l,c)=>{let d=(g?296:261)+(c-(o.length-1)/2)*m;l==="\u30FC"?e.fillRect(p+60,d-31,8,66):e.fillText(l,p+64,d)}),e.shadowBlur=0,s===7||s===3)for(let l of[1,-1])e.fillRect(p+8,256+l*178,112,7),e.fillRect(p+8,256+l*191,112,2);else for(let l of[34,478])e.fillRect(p+47,l,34,4)});let r=new $(t);return r.colorSpace=oe,r.anisotropy=2,r}var _e=[];for(let t=0;t<12;t++)for(let e of[-1,1]){if(e===1&&(t===4||t===5))continue;let a=2.31+.12*Math.cos(t),r=.35+.095*Math.sin(t*9.3+e);_e.push({i:t,side:e,x:e*1.98,y:a,z:8-t*2.7+e*.44,scale:r,hook:a+2.54*r})}function Eo(t,e){let a=Qe(e),r=Qe(e),{box:o,face:s,rod:p}=a,h=[],y=6041635,g=4149588,m=2503478,l=16750416,c=4848381,d=(v,i,n,f)=>{let b=v;for(let T=1;T<=10;T++){let k=T*.1,z=v.map((C,M)=>C+(i[M]-C)*k-(M===1?4*n*k*(1-k):0));r.rod(b,z,f,1380629,5,8),b=z}};for(let v of[-1,1]){let i=v;o(i*2.7,.07,-10,.85,.14,46,5656914),o(i*2.1375,.009,-10,.275,.018,46,1251356);for(let n of[2.002,2.127,2.262])o(i*n,.024,-10,.02,.016,46,8426388);for(let n=0;n<72;n++)if(r.box(i*2.7,.146,10-n*.6,.84,.013,.585,6575185),n%7===0)for(let f=0;f<14;f++)r.box(i*2.1375,.023,10.27-n*.6-f*.042,.25,.014,.016,10661289);else r.box(i*2.1375,.021,10-n*.6,.255,.014,.583,7368555);for(let n=0;n<11;n++){let f=8-n*3.85+(i>0?.68:0),b=i*(2.88+.09*Math.sin(n*37)),T=(i>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[n],k=6.2+Math.cos(n*25.8+i)*.7,z=i<0&&(n===4||n===7||n===9)||i>0&&(n===6||n===8);z&&pt(a,r,i,f),i===1&&n===3&&pt(a,r,i,-3.75),o(b+i*.84,k/2,f,1.66,k,3.83,n%2?4404010:2634552),o(b-i*.03,.25,f,.15,.25,3.8,2431513);let C=f-i*1.82,M=f+i*1.82,P=b-i*.018,G=i<0&&n===7?9:i>0&&n===8?10:0,R=T%2*.5,xe=T<2?.5:0;s([P,.31,C],[P,.31,M],[P,2.77,M],[P,2.77,C],16777215,G||1,G?[0,0,1,1]:[R+.009,xe+.012,R+.49,xe+.49]);for(let S of[-1,1])o(b-i*.07,1.66,f+S*1.84,.22,3.3,.14,y),o(b-i*.12,1.5,f+S*1.71,.085,2.72,.05,g);for(let S of[.34,2.74,3.17,k-.18])o(b-i*.12,S,f,.26,.12,3.84,y);if(G)for(let S of[-1,1])o(b-i*.106,1.61,f+S*1.41,.079,2.19,.032,7753781),o(b-i*.137,.69,f+S*1.24,.18,.079,.954,6897961);if(T!==3){o(b-i*.11,1.01,f,.29,.085,3.52,y),o(b-i*.09,2.41,f,.13,.06,3.56,2692886);for(let S of[-1,0,1])o(b-i*.072,1.7,f+S*1.14,.085,2.06,.049,2299415);if(n<7)for(let S=0;S<18;S++){let F=f-1.6+.183*S;r.box(b-i*.145,.66,F,.085,.6,.07,3742227),T===1&&(S<3||S>14)&&r.box(b-i*.16,1.67,F,.11,1.34,.04,2626061)}}for(let S=0;S<3;S++)o(b-i*(.18+S*.242),3.12-.104*S,f,.32,.115,3.85,m);if(p([b-i*.8,2.86,f-1.92],[b-i*.8,2.86,f+1.92],.056,g),n<8){for(let S=0;S<21;S++)r.rod([b,3.25,f-1.84+S*.183],[b-i*.83,2.9,f-1.84+S*.183],.042,3491145,5);for(let S of[-1,1])r.rod([b-i*.1,2.33,f+1.63*S],[b-i*.63,2.93,f+1.63*S],.048,y,5)}o(b-i*.35,2.79,f,.065,.044,2.96,n%4===0?c:l,3),o(b-i*.028,4.35,f,.05,1.64,2.9,857372);for(let S=0;S<5;S++)o(b-i*.062,4.31,f-1.15+.57*S,.051,1.26,.5,(n+S*2+i)%7===0?16422492:1521220,(n+S*2+i)%7===0?3:0);for(let S=0;S<3;S++)o(b-i*.17,3.65+.19*S,f,.1,.041,3.3,g);if(p([b-i*.21,.19,f-1.53],[b-i*.21,k,f-1.53],.069,g),n<8||z){let S=i===1&&n===3?2.44:i*(1.85+.22*Math.sin(7*n)),F=i===1&&n===3||i===-1&&n===1?3.72:2.99+.47*Math.sin(12*n+i),W=f-1.12,ee=(i<0?[0,3,4,13,1,7,2,8,15,11]:[3,2,12,10,14,0,5,12,9])[n];h.push([S,F,W+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232,16748402,8165375,16725025,16756054,14840626,16760406,6741247,16730147][ee]]);let X=[.252,.264,.211,.324,.232,.288,.292,.208,.232,.27,.22,.24,.215,.205,.21,.235][ee],E=[.79,.88,.733,.578,.782,.761,.856,.644,.87,.75,.74,.78,.686,.716,.63,.82][ee];o(S,F,W,X*2+.045,E*2+.061,.19,m);for(let A of[-1,1])r.box(S,F+A*(E+.018),W,X*2+.06,.027,.225,4345941),r.box(S+A*(X+.009),F,W+.095,.019,E*2,.025,7488821);s([S-X,F-E,W+.097],[S+X,F-E,W+.097],[S+X,F+E,W+.097],[S-X,F+E,W+.097],16777215,2,[(ee+.025)/16,.01,(ee+.975)/16,.99]);for(let A of[-E*.73,E*.73])o(i*2.36,F+A,W,1.1,.05,.06,g);if(n%2===0&&n<8){r.box(b-i*.32,3.76,f+.67,.54,.72,1.12,11183257),r.box(b-i*.6,3.76,f+.6,.025,.56,.81,m);for(let A=0;A<9;A++)r.box(b-i*.62,3.518+A*.06,f+.61,.03,.021,.84,9798775)}if(r.box(b-i*.23,1.58,f+1.53,.24,.41,.32,7499873),(n+i)%3===0&&!z)for(let A=0;A<(i>0?2:3);A++){let q=.32+A*.352,N=i*2.29;r.box(N,q,f+.91,.52,.33,.68,5775384);for(let ne of[-.34,.34]){for(let O=0;O<5;O++)r.box(N-.22+O*.109,q,f+.91+ne,.032,.31,.032,11025446);for(let O of[-.15,.011,.15])r.box(N,q+O,f+.91+ne,.56,.044,.035,11547167)}}else if(n%2===0){let A=i*2.28,q=z?f+1.49:f-.324,N=ee;o(A,.6,q-.18,.34,.89,.34,y),s([A-.135,.25,q],[A+.135,.25,q],[A+.135,.94,q],[A-.135,.94,q],16777215,2,[(N+.02)/16,.01,(N+.98)/16,.99]),n!==2&&h.push([A,.57,q+.05,1.3,1.38,16736530])}if(n>0&&(n+i)%3!==0&&(n+i)%4!==2){let A=i*2.38,q=f+(n%2===0?-1.31:1.18);r.rod([A,.145,q],[A,.463,q],.16,7684136,9),r.rod([A,.409,q],[A,.45,q],.178,10575928,9);for(let N=0;N<10;N++){let ne=[A+.27*Math.cos(4*N),.94+.41*Math.sin(23*N),q+.38*Math.sin(4*N)];r.rod([A,.38,q],ne,.012,3693351,3);for(let O=1;O<=5;O++){let Me=17*O+4*N,ie=ne[0],ze=ne[1]-.064*O,be=ne[2],fe=.226*Math.cos(Me),K=.21*Math.sin(Me),se=[ie,ze,be],we=[ie+fe,ze-.115-.043*Math.cos(N),be+K],Ce=[ie+fe*.5-K*.084,ze+.012*Math.sin(N+O),be+K*.5+fe*.084],J=[ie+fe*.5+K*.084,ze+.012*Math.sin(N+O),be+K*.5-fe*.084];r.face(se,Ce,we,J,6526532,4),r.face(se,J,we,Ce,5075254,4)}}}}}for(let{side:n,x:f,hook:b,z:T}of _e)n===i&&(r.rod([f,b,T],[i*2.86,b,T],.021,g,5,8),r.rod([f,b-.054,T],[f,b+.021,T],.029,10121279,6));for(let n=0;n<5;n++){let f=5.7-n*7.7+i*1.1+(i<0&&n>=3?1.87:0);p([i*2.04,0,f],[i*2.04,7.36,f],.086,g,9);for(let b of[.44,.7,.96])r.rod([i*2.04,b,f],[i*2.04,b+.112,f],.089,16761401,10);for(let b of[3.91,5.25,6.8])o(i*2.04,b,f,1.24,.061,.084,g);o(i*1.77,4.61,f,.35,.74,.38,6451833);for(let b=0;b<4;b++){let T=i*(1.59+b*.26),k=[4.04,5.38,6.93,4.04][b];r.rod([T,k-.142,f],[T,k+.028,f],.036,8881269,5,8),r.rod([T,k-.079,f],[T,k-.049,f],.058,6447720,5),n<4&&d([T,k,f],[T,k,f-7.7+(i<0&&n===2?1.87:0)],.4+b%2*.34,.016),i>0&&d([T,k,f],[-T,k,f-2.2+(n>=3?1.87:0)],.47+.12*b,.012)}}}for(let v of[-1,1])p([v*1.93,0,-29.61],[v*1.93,4.76,-29.61],.14,8660760,9),o(v*1.93,.44,-29.61,.38,.88,.38,g),r.rod([v*1.93,2.77,-29.61],[v*1.15,3.54,-29.61],.066,y);o(0,3.62,-29.61,4.48,.18,.28,9511192),o(0,4.2,-29.61,4.68,.37,.31,8987931),o(0,4.44,-29.61,4.8,.14,.49,1385777);for(let v of[-1,1]){for(let i of[.91,2.73,3.78,4.015])r.rod([v*1.93,i,-29.61],[v*1.93,i+.044,-29.61],.16,10448441,10);for(let i of[3.62,4.2]){r.box(v*1.93,i,-29.432,.255,.122,.061,4205348);for(let n of[-.072,.072])r.rod([v*1.93+n,i,-29.411],[v*1.93+n,i,-29.377],.027,12219187,8)}}for(let v=-11;v<=11;v++){let i=v*.204;r.box(i,4.346,-29.571,.092,.092,.562,6763042),r.rod([i,4.494,-29.86],[i,4.494,-29.319],.067,3621708,7),r.rod([i,4.494,-29.316],[i,4.494,-29.29],.036,10782294,7)}for(let v of[-26.5,-30.4]){d([-2.36,3.76,v],[2.36,3.76,v],.41,.016);for(let i=-5;i<=5;i++){let n=i*.397,f=3.12+.41*(n/2.36)**2;r.rod([n,f+.162,v],[n,f+.241,v],.01,g,4,8),p([n,f-.151,v],[n,f+.16,v],.124,i%2?16724747:16751448,12,7),r.box(n,f+.18,v,.12,.098,.12,g),r.box(n,f-.162,v,.12,.034,.12,g),h.push([n,f,v+.13,.93,1.15,i%2?16264717:16746821])}}for(let[v,i]of ho)h.push([v,3.58,i+.16,2.9,1.77,6678015]),o(v,3.69,i,.7,.14,.29,g),o(v,3.595,i,.55,.06,.24,12517375,3),p([v,3.73,i],[Math.sign(v)*2.85,4.03,i],.042,g);p([1.33,4.24,-5],[2.93,4.24,-5],.049,g),p([1.4,4.24,-5],[2.75,3.73,-5],.033,g),p([1.33,4.16,-5],[1.33,4.32,-5],.065,9925456,8);let x=new ue(new ae(1,1),new B({transparent:!0,blending:Te,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.239*exp(-6.*v)+.113*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),h.length);h.forEach(([v,i,n,f,b,T],k)=>{x.setMatrixAt(k,new me().makeScale(f,b,1).setPosition(v,i,n)),x.setColorAt(k,new Se(T))}),t.add(x);let u=r.finish(!0),w=a.finish();return w.layers.enable(2),u.layers.enable(2),t.add(w,u),u}var ho=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function mo(t,e){let a=new Ee,[r,o,s,p,h]=await Promise.all([a.loadAsync("assets/bh/shop-atlas.webp"),a.loadAsync("assets/bh/stone.webp"),De("sumi"),De("roji"),De("spill")]),y=[["uwakai",co],["nokiba",fo],["neko",po],["amagasa",vo]].map(([w,v])=>[w,v,De(w)]);r.colorSpace=oe,r.anisotropy=4,o.wrapS=o.wrapT=Ve,e.initTexture(r),e.initTexture(o),await new Promise(w=>setTimeout(w,0));let g=Et(t,e),m=Ze();g.uniforms.dawn={value:0},g.uniforms.spillLight={value:Ht(h)},e.domElement.dataset.bounce=h?.byteLength===45396?"baked":"base",g.uniforms.sumi={value:Kt(s)},g.uniforms.footTime={value:0},g.uniforms.railTime={value:0},t.add(lo(Qe,g.uniforms.dawn,m,g.uniforms.travel,g.uniforms.railTime));let l=no(),c=ao(r,Fo(),o,m,g.uniforms,l),d=Eo(t,c),x=io(ho,o);t.add(x),t.background=new Se(199958);let u=ro(t,e,o,d,x,g,m,l,so(Qe(c)));Zt(t,p,g.uniforms,Ne)&&(e.domElement.dataset.craft=s?"ready":"base"),t.add(Nt(m,g.uniforms.travel));for(let[w,v,i]of y)i.then(n=>{let f=v(t,n,g.uniforms,Ne);e.domElement.dataset[w]=f?"ready":"base",f&&(w==="uwakai"||w==="nokiba")&&g.invalidate()}).catch(n=>{e.domElement.dataset[w]="base",console.warn("Optional street kit",w,n)});return u}function uo(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let a=e.getContext("2d");a.scale(e.width/1536,e.height/960);let r=a.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((m,l)=>r.addColorStop(l/6,m)),a.fillStyle=r,a.fillRect(0,0,1536,960);let o=a.createRadialGradient(794,440,0,790,443,412);if(o.addColorStop(0,"#ffbe59ac"),o.addColorStop(1,"#ff280000"),a.fillStyle=o,a.fillRect(0,0,1536,960),a.fillStyle="#230907",a.textAlign="center",a.textBaseline="middle",t){a.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((m,l)=>{a.lineWidth=3,a.strokeStyle="#250905",a.fillText(m,768,302+l*176),a.strokeText(m,768,302+l*176)}),a.font="bold 34px Space,sans-serif",a.fillText("OPEN  HOURS",768,795),a.beginPath(),a.arc(768,148,42,0,Math.PI*2),a.stroke(),a.fillRect(738,126,60,8),a.fillRect(742,145,52,6);for(let m of[-1,1])a.save(),a.translate(768+m*15,132),a.rotate(-m*.12),a.fillRect(-4,0,8,39),a.restore();a.beginPath(),a.arc(768,161,5,0,Math.PI*2),a.fill()}else for(let m=0;m<1536;m+=128)a.fillStyle="#75181360",a.fillRect(m,0,4,960);for(let m=0;m<38;m++){let l=m*117.3%1536;a.fillStyle="rgba(68,12,4,"+(.022+.021*Math.cos(m*7))+")",a.fillRect(l,21,21+27*Math.sin(m),916)}for(let m=0;m<960;m+=24)a.fillStyle="#3101087f",a.fillRect(0,m,1536,3),a.fillStyle="#ffcc8466",a.fillRect(0,m+3,1536,1.8),a.fillStyle="#40000026",a.fillRect(0,m+18,1536,6);let s=147,p=document.createElement("canvas");p.width=p.height=192;let h=p.getContext("2d"),y=h.createImageData(192,192);for(let m=0;m<y.data.length;m+=4)s=Math.imul(s,1664525)+1013904223>>>0,y.data[m]=y.data[m+1]=y.data[m+2]=s>>>24,y.data[m+3]=255;h.putImageData(y,0,0),a.setTransform(1,0,0,1,0,0),a.globalAlpha=.27,a.globalCompositeOperation="soft-light",a.fillStyle=a.createPattern(p,"repeat"),a.fillRect(0,0,e.width,e.height);let g=new $(e);return g.colorSpace=oe,g.anisotropy=4,t?new B({uniforms:{paper:{value:g}},vertexShader:`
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
    }`}):new Ye({map:g})}function qo(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),a=e.createRadialGradient(64,64,3,64,64,64);a.addColorStop(0,"#ff5028"),a.addColorStop(.4,"#fe161967"),a.addColorStop(1,"#ed0b0200"),e.fillStyle=a,e.fillRect(0,0,128,128);let r=new $(t);return r.colorSpace=oe,new kt({map:r,blending:Te,opacity:.48,depthWrite:!1})}function dt(t,e=t?120:9){let a=[];for(let r=0;r<=e;r++){let o=r/e,s=.356+.235*Math.pow(Math.sin(Math.PI*o),.52)+(e===120?.0045*Math.cos(o*80*Math.PI):0);a.push(new he(s,1.68*(o-.5)))}return new He(a,t?40:14,-Math.PI)}function No(){return new He([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.021,1.05],[.021,2.4]].map(([t,e])=>new he(t,e)),18)}async function Ea(t){let e=t.querySelector(".paper-lights"),a=innerWidth*innerHeight*devicePixelRatio**2<34e5,r=e.getContext("webgl2",{alpha:!0,antialias:a,powerPreference:"low-power"});if(!r)return;let o=new Lt({canvas:e,context:r,alpha:!0,antialias:a}),s=new le,p=new Ue(42,1,.06,68),h=new rt({color:3282451,roughness:.27,metalness:.4}),y=new nt(7471103,4),g=new nt(16752472,4.2);y.position.set(-4,3,-2),g.position.set(3,5,3),s.add(y,g,new Rt(16762790,.5)),s.fog=new Tt(530974,.054);let m=await mo(s,o);await new Promise(D=>setTimeout(D,0));let l=dt(!0),c=dt(!0,24),d=dt(!1),x=uo(!0),u=uo(!1),w=qo(),v=No(),i=new Oe,n=new Mt(w);n.scale.set(3.35,3.8,1),n.position.z=-.12;let f=new U(l,x);i.add(f,new U(v,h),n);let b=new U(d,x);b.layers.set(1),i.add(b),s.add(i);let T=new rt({color:11494192,metalness:.63,roughness:.36}),k=new Ct(.343,.008,8,56);for(let D of[-.905,.912]){let _=new U(k,T);_.rotation.x=Math.PI/2,_.position.y=D,i.add(_)}let z=_e.length,C=new ue(d,u,z),M=new He([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.03,.96],[.03,2.54]].map(([D,_])=>new he(D,_)),10),P=new ue(M,new Ye({color:2297614}),z),G=new ue(new ae(1,1),new Ye({map:w.map,blending:Te,depthWrite:!1,transparent:!0,opacity:.55}),z),R=new wt;function xe(D){let _=0;for(let{i:j,side:re,x:Q,y:Z,z:de,scale:ye}of _e)R.position.set(Q,Z,de),R.scale.setScalar(ye),R.rotation.z=.112*Math.sin(13*D+de*.51+re)+.024*Math.sin(28*D+j),R.position.x+=2.54*ye*Math.sin(R.rotation.z),R.position.y+=2.54*ye*(1-Math.cos(R.rotation.z)),R.updateMatrix(),C.setMatrixAt(_,R.matrix),P.setMatrixAt(_,R.matrix),R.scale.multiplyScalar(4.4),R.position.z+=.08,R.updateMatrix(),G.setMatrixAt(_,R.matrix),_++;for(let j of[C,P,G])j.instanceMatrix.needsUpdate=!0}xe(0),C.layers.enable(1),s.add(C,P,G);let S=new Y,F=[];for(let D=1;D<=1150;D++){let _=2.16*Math.sin(D*717),j=5*(D*.4139%1),re=9-41*(D*.618%1);F.push(_,j,re,_,j,re)}S.setAttribute("position",new Be(F,3));let W=new St(S,new B({transparent:!0,depthWrite:!1,blending:Te,uniforms:{travel:{value:0}},vertexShader:`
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
       `}));s.add(W);let ee,X,E=0,A=-1,q=!0,N=D=>(D=Math.min(1,Math.max(0,D)),D*D*(3-2*D));Wt(e,p,t);let ne=Yt(o,m,p,e,()=>{Number(t.dataset.travel)>.8&&(A=-1,pe())}),O=0,Me=0,ie=!1;function ze(D,_){ee=D,X=_;let j=D<=720||matchMedia("(pointer:coarse)").matches,re=!j&&D*devicePixelRatio>=1920&&!ie,Q=j?ie?53e4:81e4:re?3840*2160:146e4,Z=Math.min(j?1.58:re?2:1.55,devicePixelRatio,Math.sqrt(Q/(D*_)))*(ie?.76:1);o.setDrawingBufferSize(D,_,Z),m.resize(e.width,e.height,j||ie),e.dataset.quality=ie?"eco":j?"compact":"full"}let be=0,fe=0,K=0,se=null,we=0,Ce=!1,J={time:0,car:0,power:0,foot:0,rail:0};m.living=J,new IntersectionObserver(([D])=>{Ce=D.isIntersecting,Ce?(fe=0,pe()):clearTimeout(be)}).observe(e);function go(){A=-1,pe()}document.addEventListener("vinyl-state",go);function et(D,_=!1){if(clearTimeout(be),E=0,!q||document.hidden)return;let j=e.clientWidth,re=e.clientHeight,Q=Number(t.dataset.travel||0)||(_?.001:0);if(!j||!re||Q===0||!document.body.classList.contains("play"))return;(j!==ee||re!==X)&&(ze(j,re),A=-1,O=0);let Z=Number(t.dataset.walk??-1),de=qe(Z),ye=A===Q,tt=Z<0?Q<.956:de%2===1,vt=!tt&&de===0,Re=Ce&&Z<24.9-.45&&(tt||vt||de===2||de===4||de===10||de===8&&document.body.dataset.sound==="on");if(ye&&!Re)return;Re&&(be=setTimeout(pe,ye?ie||j<=720?58:36:205));let ot=fe?Math.min(.22,Math.max(0,(D-fe)/1e3)):0;if(fe=D,K+=ot,J.time=K,Q<.018?J.foot=0:Re&&!_&&(J.foot=Math.min(14,J.foot+ot)),Re&&tt&&!_&&(J.rail+=ot),de===8&&(J.rail=0),J.idle=ye?Math.max(0,(D-O)/1e3):0,vt&&Re){if(we||(we=K+1.6+Math.random()*1.1),K>=we){let ve=2.3+Math.random()*1.75;se={start:K,duration:ve,direction:Math.random()<.72?1:-1},we=K+ve+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:se}))}if(se){let ve=(K-se.start)/se.duration;J.direction=se.direction,J.car=se.direction===1?-5.4+13.4*ve:6.4-13.4*ve,J.power=N(ve/.15)*(1-N((ve-.77)/.23))}}else J.power=we=0,se=null;e.dataset.slider&&(e.dataset.slider="");let at=D-O;at>=90&&(Me=0),!ye&&!ie&&at<90&&O>0&&(Me=Math.max(0,Me+(at>29?1:-.7)),Me>=6&&(ie=!0,ze(j,re))),A=Q,ye||(O=D);let je=j<=720,xo=j/re;p.aspect=xo,Q>1.3&&ne.prepare(Z);let Ge=Z>=0?Ke(Z):Q;if((Z>=0?qe(Z)%2:Q<.956)&&(f.geometry=Z<0&&Q>.532?l:c,i.position.set(1.33,1.87,-5),i.rotation.z=.0456*Math.sin(Ge*10.8+K*.93),i.position.x+=Math.sin(i.rotation.z)*2.37,i.rotation.y=(je?-.04:-.32)+.49*(1-N(Ge/.735))-N((Ge-.82)/.136)*.35,W.material.uniforms.travel.value=K*.91,xe(Ge+K*.049)),Z>=0){let ve=ne.paint(Z,je,D,Re);e.classList.toggle("inside",Z<Bt[0]&&!!ve),e.classList.toggle("shop-still",!ve),e.classList.add("painted");return}e.classList.remove("shop-still");let yo=$e(p,Q,je),bo=ne.firstDoor(Q,je,yo);e.classList.toggle("inside",!!bo),e.classList.add("painted")}function pe(){E||(E=requestAnimationFrame(et))}e.addEventListener("webglcontextlost",D=>{D.preventDefault(),q=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{A=-1,q=!0,pe()}),p.position.set(0,1.41,9),p.layers.enable(1),await Promise.all([o.compileAsync(s,p),m.warm(p)]),p.layers.disable(1),m.prepareBar(p).then(()=>{e.dataset.bar="ready",A=-1,pe()}).catch(D=>{console.warn("Bar fallback",D)}),Number(t.dataset.travel)||(await new Promise(D=>requestAnimationFrame(D)),et(performance.now(),!0),O=0),t.addEventListener("travel",()=>{E||et(performance.now())}),window.addEventListener("resize",pe),document.addEventListener("visibilitychange",pe),document.addEventListener("motion",()=>{A=-1,pe()}),pe()}export{Ea as enterAlley};
