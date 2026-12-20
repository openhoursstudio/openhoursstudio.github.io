import{a as zt,b as Pt,c as _e,d as Dt}from"./shared-IARLZGQU.js";import{a as Tt,c as Mt,d as Q,e as Ge,f as Ce,g as kt,h as St}from"./shared-RQPTDG4G.js";import{C as je,D as X,G as gt,I as F,J as Ze,K as De,M as Xe,N as bt,O as yt,P as wt,a as ze,b as Fe,c as ge,d as dt,e as fe,f as we,g as Te,h as Pe,i as me,l as $e,m as pt,n as vt,o as Ne,p as U,r as ie,s as ht,t as mt,u as Z,v as ut,z as xt}from"./shared-3P6PQBH3.js";import{fa as Be,h as at,hc as Ie,i as Ee,ic as he,kc as A,l as pe,la as st,mc as ae,na as lt,o as it,pc as ft,rc as Me,sa as ct,v as rt,yb as ve,z as nt}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";var Ue=new A,Ve=new Float32Array(8);function Je(t,e,o){let a=0;for(;a<t.length-2&&e>t[a+1][0];)a++;let i=t[a],n=t[a+1],c=t[a-1]||i,d=t[a+2]||n,p=n[0]-i[0],g=Math.min(1,Math.max(0,(e-i[0])/p));for(let y=1;y<=8;y++){let M=(n[y]-c[y])*p/(n[0]-c[0]),S=(d[y]-i[y])*p/(d[0]-i[0]);Ve[y-1]=i[y]+(n[y]-i[y])*g*g*(3-2*g)+g*(1-g)*(M*(1-g)-S*g)}o.position.fromArray(Ve);let f=Math.sin(Math.PI*Math.min(1,Math.max(0,(e-t[0][0])/(t[t.length-1][0]-t[0][0])))),x=t[0][0]===0,b=e*(x&&t[t.length-1][0]===1?17.95:31.6),k=(x?.019:.005)*f*Math.sin(b);return o.position.x+=k,o.position.y+=f*((x?.01:.002)*Math.cos(2*b)+.002*Math.sin(23*e)),Ue.fromArray(Ve,3),Ue.x+=k*.36,o.lookAt(Ue),o.rotateZ(Ve[7]+(x?.0038:.0015)*f*Math.sin(b-.4)),o.fov=Ve[6],o.updateProjectionMatrix(),o.position.distanceTo(Ue)}var Ct=t=>[[0,.45,4.76,10.64,-.4,1.04,3.8,56,-.11],[.115,.16,2.38,7.88,-.34,1.64,1.39,53,-.043],[.188,.02,1.49,5.84,-1.32,1.37,2.14,52,.024],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47,.04],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42,.017],[.389,-.49,1.13,3.11,-1.52,1.05,1.23,54,-.036],[.468,.09,.43,2.48,-.07,.15,-.43,54,-.058],[.538,.28,.39,1.92,.16,.48,-2.14,49,-.034],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47,.015],[.735,t?1.19:.035,t?.86:1.75,t?1.45:-.64,t?1.32:.035,t?.86:1.75,-5,43,0],[.815,t?1.34:.14,t?.82:1.84,t?1.31:-.93,t?1.32:.14,t?.82:1.84,-5,42,0],[.875,t?1.21:.39,t?1.03:1.78,t?.87:-1.64,t?1.56:1.12,1.55,-4.9,42,-.017],[.901,.57,1.56,-2.99,2.69,1.72,-3.85,56,.006],[.925,1.08,1.53,-3.6,3.45,1.57,-3.75,58,.003],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60,0]],Vt=t=>[[.956,1.56,1.71,3.46,3.44,1.64,.09,t?63:58,.003],[1.093,1.35,1.605,2.85,3.36,1.71,.06,t?61:54,-.013],[1.177,.98,1.514,2.57,t?3.16:2.87,1.65,.09,t?58:51,-.008],[1.244,.42,1.46,2.46,t?2.54:2.12,1.59,-.035,t?56:51,.004],[1.341,-.653,1.519,2.38,.69,1.4,-.31,t?55:52,.014],[1.408,-.952,1.533,2.2,.08,1.33,-.294,t?54:51,.008],[1.477,-.611,1.464,1.61,.22,1.236,.09,t?52:47,-.004],[1.536,-.14,1.363,.979,.266,1.151,.178,t?48:41,-.012],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38,-.008],[1.61,.182,1.277,t?1.043:.79,t?.439:.471,1.147,.197,t?56:38,.001],[1.636,.306,1.247,t?.917:.786,t?.593:.625,1.165,.165,t?52:38,.005],[1.661,.423,1.232,.784,t?.666:.735,1.179,.147,t?48:38,.006],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37,0],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42,-.006],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49,0],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51,0]],to=[[Ct(!1),Vt(!1)],[Ct(!0),Vt(!0)]];function We(t,e,o){return Je(to[+o][+(e>=.956)],e,t)}function Rt(t,e,o){let a=new A,i=new A,n=new yt,c=new A(-2.39,.148,2.72),d=new A(.958016,0,.286715),p=new $e().setFromNormalAndCoplanarPoint(d,c.clone().addScaledVector(d,.483)),g=new $e(new A(0,0,1),-1.691),f=new Pe(new A(.32,.969,.33),.117),x=new Pe(new A(0,.049,0),.084),b=(k,y=0)=>document.dispatchEvent(new CustomEvent("shop-"+k,{detail:y}));document.addEventListener("click",k=>{if(k.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!o.closest(".night-run"))return;let y=t.getBoundingClientRect(),M=(k.clientX-y.left)/y.width,S=(k.clientY-y.top)/y.height;if(M<0||M>1||S<0||S>1)return;n.setFromCamera({x:M*2-1,y:1-2*S},e);let m=n.ray,r=+o.dataset.travel,s=+o.dataset.walk;if(r>.222&&r<.36&&m.intersectPlane(p,a)){i.copy(a).sub(c);let l=Math.round((.286715*i.x-.958016*i.z)/.109)+4,v=Math.floor((i.y-.958)/.291);l>=0&&l<9&&v>=0&&v<3&&b("drink",1+(v*3+Math.floor(l/2))%4)}else if(s>3.83&&s<4.2&&m.intersectPlane(g,a)){let l=Math.round((a.x+1.213)/.306),v=Math.round((1.558-a.y)/.113);v>=0&&v<5&&l>=0&&l<2&&b("dish",v*2+l)}else s>4.44&&s<5.55&&m.intersectsSphere(f)?b("queue"):s>8.85&&s<9.96&&m.intersectsSphere(x)?b("stamp"):s>2.96&&s<3.36&&M>.1&&M<.9?b("door",1):s>7.38&&s<7.76&&M>.1&&M<.9?b("door",2):s>11.78&&s<12.15?b("door",3):s>16.12&&s<16.51?b("door",4):s>13.12&&s<14.26&&m.intersectsSphere(new Pe(new A(0,.37,0),.24))?b("petal"):s>17.55&&s<18.62&&m.intersectsSphere(new Pe(new A(0,.092,0),.16))&&b("play")})}function oo(t){let e=document.createElement("canvas");e.height=e.width=512;let o=e.getContext("2d");o.translate(256,256);for(let[a,i]of[[225,5],[208,2]])o.beginPath(),o.arc(0,0,a,0,Math.PI*2),o.strokeStyle="#fff3d4",o.lineWidth=i,o.stroke();return t?(o.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff3d4",o.fillText(t,0,9),new Z(e)):(o.scale(4.63,4.63),o.translate(-32,-29),o.fillStyle="#fff3d4",o.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),o.beginPath(),o.arc(32,41,5,0,Math.PI*2),o.fillStyle="#ff352e",o.fill(),new Z(e))}function qe(t,e,o,a=[1,1,1]){let i=new fe,n={mark:{value:oo(o)},tint:{value:new A(...a)},grain:{value:e},ratio:{value:1},t:{value:0}},c=new F({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:`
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
  `}),d=new X(1,1,58,18);c.side=Ee;let p=new ie(d,c,2);return p.frustumCulled=!1,i.add(p),{warm(g){return t.compileAsync(i,g)},paint(g,f,x=!1){f<=.846||(n.t.value=f,n.ratio.value=g.aspect,t.autoClear=x,t.render(i,g),t.autoClear=!0)}}}async function ao(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let o=[],a=[],i=[];for(let c=0;c<e.byteLength;c+=11){for(let d=0;d<3;d++)o.push(e.getInt16(c+2*d,!0)/1e4),a.push(e.getInt8(c+6+d)/126);i.push(e.getInt8(c+9),e.getInt8(c+10))}for(let c of[0,1,2,2,1,3])o.push(c%2?.87:-.87,c>1?2.23:.19,-.034),a.push(0,0,1),i.push(4,0);let n=new me;for(let[c,d,p]of[["position",o,3],["normal",a,3],["rail",i,2]])n.setAttribute(c,new Te(d,p));return n}async function Lt(t,e){let o=await ao(),a=new fe,i=new he,n,c={room:{value:null},noise:{value:e},pixels:{value:i},slide:{value:0},blend:{value:0},tone:{value:new ge},stain:{value:new ge},sun:{value:0}},d=new F({uniforms:c,side:Ee,transparent:!0,forceSinglePass:!0,vertexShader:`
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
    }`}),p=new U(o,d);return a.add(p),{capture(){t.getDrawingBufferSize(i),(!n||n.image.width!==i.x||n.image.height!==i.y)&&(n?.dispose(),n=new mt(i.x,i.y),n.magFilter=n.minFilter=st,c.room.value=n),t.copyFramebufferToTexture(n)},paint(g,[f,x,b,k],y,M){p.rotation.y=-f*Math.PI/2,p.position.set(2.435*f,0,x),c.tone.value.set(b),c.stain.value.set(k).convertLinearToSRGB(),c.slide.value=Q(y,.16,.9),c.blend.value=Q(y,0,.2);let S=t.domElement,m=c.slide.value;S.dataset.slider=m.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:m,z:x}})),c.sun.value=M,t.autoClear=!1,t.clearDepth(),t.render(a,g),t.autoClear=!0}}}var ke=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function io([t,e],o){let a=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.38,1.51,e+.025,t*3.8,1.55,e,60,.002],[.264,t*.38,1.57,e+.12,t*2.92,1.81,e-.12,59,.006*t]];if(!o)return[...a,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[i,n]=o;return[...a,[.41,.12*t,1.57,e-.84,.23*t,1.72,e-4.4,54,.009*t],[.56,-.1*t,1.53,n+1.23,i*1.86,1.8,n-.96,54,-.003*t],[.686,-i*.13,1.57,n+.4,2.56*i,1.92,n,57,-.009*t],[.775,.46*i,1.55,n+.14,2.71*i,1.74,n,59,-.006*t],[.91,1.64*i,1.5,n+.015,3.8*i,1.53,n,60,0],[1,2.28*i,1.49,n,4*i,1.49,n,60,0]]}var ro=ke.map((t,e)=>io(t,ke[e+1]));function At(t,e,o,a,i){let n=_e(),c=qe(t,n),d={},p={2:0,4:0,6:0,8:0,10:0},g=0,f=-1,x,b=o.clone();Lt(t,n).then(u=>{x=u,a.dataset.rail="ready",i()}).catch(()=>{a.dataset.rail="cloth"});let k=()=>new Promise(u=>window.requestIdleCallback?requestIdleCallback(u,{timeout:350}):setTimeout(u,30)),y={2:()=>import("./shared-ZV4IHBVX.js"),4:()=>import("./shared-MJIMGT3Y.js"),6:()=>import("./shared-ZEMCT2IE.js"),8:()=>import("./shared-4DMKTCS5.js"),10:()=>import("./shared-6I2QORWS.js")},M=!1,S=!1;async function m(u){for(let h of u){let z=Mt[h];try{let w=await y[h]();await k();let P=await w[z](k),C=o.clone();P.pose(C,.45,a.clientWidth<=720),await t.compileAsync(P.scene,C),d[h]=P,a.dataset[z]="ready",i()}catch(w){console.warn("Using shop still",z,w)}}}function r(u){M||(M=!0,m([2,4])),u>4&&!S&&(S=!0,m([6,8,10]))}function s(u,h,z,w){if(w.aspect=o.aspect,u===0){let P=h<0?.956:2.13-.19*Q(h,0,.62)+.19*Q(h,.62,1);return e.paint(w,P,We(w,P,z),0,!!x)}return d[u]?(d[u].pose(w,u===2?St(h):h,z,p[u]),t.render(d[u].scene,w),!0):!1}function l(u,h,z){let w=(u-.879)/.077,P=!!x&&a.dataset.bar==="ready";P&&w>0&&w<1&&(s(0,-1,h,b),x.capture());let C=e.paint(o,u,z,0,P);return P&&w>0&&w<1&&x.paint(o,ke[0],w,0),C}function v(u,h,z,w){let P=Ce(u),C=kt(u,P);if(w&&f===P&&(p[P]+=Math.max(0,Math.min(.15,(z-g)/1e3))),g=z,f=w?P:-1,!(P%2)){let B=s(P,C,h,o);return B||t.clear(),!x&&P<10&&C>.91&&c.paint(o,.846+.112*Q(C,.91,1)),!x&&P>0&&C<.12&&c.paint(o,.958+.205*Q(C,0,.12)),B}let I=(P-1)/2,H=C-.054*Math.sin(Math.PI*2*C),T=Je(ro[I],H,o);h&&(o.fov+=7,o.updateProjectionMatrix());let E=H<.31,j=E?1-H/.31:(H-.675)/.325,K=E?I:I+1,V=Q(u,6,24.9),R=j>0&&ke[K]&&x&&s(K*2,E?1:0,h,b);return R&&x.capture(),e.paint(o,Ge(u),T,V,!0),R&&x.paint(o,ke[K],j,V),!x&&ke[K]&&j>.58&&c.paint(o,E?1.163-.205*Q(j,.58,1):.846+.112*Q(j,.58,1)),!0}return{prepare:r,paint:v,firstDoor:l}}var Oe=`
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
`;function Et(t){let e=new ie(new X(1,1,11,7),new F({uniforms:{time:t.time,noise:t.noise,printMap:t.printMap,car:t.car},transparent:!0,depthWrite:!1,blending:it,blendSrc:rt,blendDst:nt,vertexShader:`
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
      ${Oe}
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
      }`}),15);for(let o=0;o<7;o++)e.setMatrixAt(o,new ae().makeTranslation(3.355,2.911,-1.85+.93*o));[.255,-1.37,1.454].forEach((o,a)=>e.setMatrixAt(7+a,new ae().makeTranslation(o,1.082,.21)));for(let o=0;o<5;o++)e.setMatrixAt(o+10,new ae().makeTranslation((o-2)*1.32,1.28+.095*(o%2),-.43));return e.frustumCulled=!1,e}var Bt=`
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
`;function It(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),o=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((i,n)=>{e.save(),e.translate(n%4*256,Math.floor(n/4)*256),e.fillStyle=o[n]||(n===12?"#a50009":n===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let d=[1,2,4,5,12,13].includes(n)?"#fff4d8":"#210f0e";if(e.fillStyle=d,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=n===0?"#ab6814":d,e.lineWidth=2,e.strokeRect(7,7,242,242),n>=12)e.font=n===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,n===12?2.1:5),e.fillText(i,128,n===12?62:26);else if(n===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(i,128,79),e.fillStyle=d,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let p=i.length;e.scale(n>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/p))+'px "Yu Mincho",serif',[...i].forEach((g,f)=>e.fillText(g,n>7?68:128,107+(f-(p-1)/2)*(176/p))),e.font="bold 16px serif",e.fillText(n>7?"\u30FB":"\u6771 \u4EAC",n>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let i of[94,105])e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}async function no(){let t=await fetch("assets/bh/yoi.bin");if(!t.ok)throw Error("Bar model unavailable");let e=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=new DataView(e);if(o.getUint32(0)!==1498368305)throw Error("Invalid model");let a=4,i=0,n=(d=1)=>{let p=0,g=0;for(let S=0,m=a;S<d;S++){let r=o.getUint32(m,!0),s=o.getUint32(m+4,!0);if(m+=8+r*16+s*4,m>e.byteLength)throw Error("Truncated Yoi batch");p+=r,g+=s}let f=new Uint32Array(g),x=new me,b=new Float32Array(p*3),k=new Int8Array(p*3),y=new Uint8Array(p*2),M=new Uint8Array(p*4);for(let S=0,m=0,r=0;S<d;S++){let s=o.getUint32(a,!0),l=o.getUint32(a+4,!0);a+=8,S===1&&(i=r);for(let u=m;u<m+s;u++,a+=16){for(let h=0;h<3;h++)b[u*3+h]=o.getInt16(a+2*h,!0)/4e3,k[u*3+h]=o.getInt8(a+6+h);for(let h=0;h<2;h++)y[u*2+h]=o.getUint8(a+9+h);for(let h=0;h<4;h++)M[u*4+h]=o.getUint8(a+11+h)}let v=new Uint32Array(e,a,l);if(m===0)f.set(v);else for(let u=0;u<l;u++)f[r+u]=v[u]+m;a+=l*4,r+=l,m+=s}return x.setAttribute("position",new we(b,3)),x.setAttribute("normal",new we(k,3,!0)),x.setAttribute("uv",new we(y,2,!0)),x.setAttribute("ink",new we(M,4)),x.setIndex(new we(f,1)),x.computeBoundingSphere(),x},c=[n(),n(),n(2),i];if(a!==e.byteLength)throw Error("Bad batch lengths");return c}function so(){let t=new Z(It());return t.anisotropy=4,t}var Ft=`
attribute vec4 ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,lo=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${Bt}
${Oe}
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
   float fibre=texture2D(noise,grain*vec2(.8,13.)+rot*.21).r;
   c*=.53+.67*fibre+.16*grit;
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
   float ribs=.8+.2*sin(p.y*277.);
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
   if(p.x>3.55)c=vec3(.084,.52,.62)*(.25+.74*rot)*(.51+.49*wash);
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
   c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 }
 gl_FragColor=vec4(c,1.);
}`,co=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap;
${Oe}
float pool(vec2 v,float k){return exp(-dot(v,v)*k);}
void main(){
 vec3 V=normalize(cameraPosition-p);
 float fresnel=pow(1.-clamp(dot(V,n),0.,1.),2.);
 float age=texture2D(noise,p.xz*vec2(.45,1.3)).r;
 float line=texture2D(noise,p.xz*vec2(.54,18.)+.31*age).r;
 float fibre=texture2D(noise,p.xz*vec2(1.7,44.)+.91*line).r;
 float ripple=.0035*line+.0017*fibre;
 vec3 baked=texture2D(lightMap,vec2(p.x/6.+.5,(.5-p.z)/1.1)).rgb;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026);
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.002+ripple*1.25);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.47,.149,.045)*(.27+line*.41+.24*age+.2*fibre);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 vec2 light=vec2(mod(p.x+.056+.748,1.496)-.748,p.z+.23);
 wood+=vec3(.54,.25,.041)*pool(light,23.)*(1.-smoothstep(1.61,1.9,abs(p.x)));
 wood+=vec3(1.,.34,.055)*pool((p.xz-vec2(.623,.364))*vec2(1.85,.94),82.)*(.25+.64*fibre);
 vec3 c=wood*(baked*baked*1.21)+image*(.22+.46*fresnel)*(.32+.68*baked.r);
 if(car.y>0.)c+=shaft(p)*(.41+.41*fibre)*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 gl_FragColor=vec4(c,1.);
}`,fo=`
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
 c=pow(max(c,vec3(.0)),vec3(1.13,1.095,1.04))*shadow;
 c+=vec3(.005,.019,.023)*(1.-smoothstep(.0,.34,c.r));
 c-=.8*max(c-.86,vec3(0.))*smoothstep(.86,1.42,c);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 c+=(grain-.5)*.021;
 gl_FragColor=vec4(c,1.);
}`;async function Nt(t,e){let[[o,a,i,n],c,d]=await Promise.all([no(),new De().loadAsync("assets/bh/counter-light.webp"),new De().loadAsync("assets/bh/counter-shadow.webp")]);c.wrapS=Be;let p={panorama:{value:c},compact:{value:!1},noise:{value:e},printMap:{value:so()},car:{value:new A(0,0,1)},time:{value:0},mirror:{value:!1}};function g(w){return new F({uniforms:{...p,outside:{value:w}},vertexShader:Ft,fragmentShader:lo})}let f=new U(o,g(!0));f.layers.enable(1),f.layers.enable(2);let x=new fe,b=new fe,k=new ze(1,1),y=new ze(1,1,{depthTexture:new ut(1,1,ct)});y.texture.generateMipmaps=!0,y.texture.minFilter=lt;let M=Array.from({length:5},()=>new A),S=new Me;S.layers.set(1);let m=new ae,r=new A,s=g(!1),l=new U(i,s);l.layers.enable(1);let v=new U(a,new F({uniforms:{noise:{value:e},reflected:{value:k.texture},lightMap:{value:d},car:p.car,reflectionVP:{value:m}},vertexShader:Ft,fragmentShader:co})),u=Et(p);x.add(l,v,u);let h={lamps:{value:M},plate:{value:y.texture},zBuffer:{value:y.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new he},compact:{value:!1}},z=new U(new X(2,2),new F({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:fo}));return z.frustumCulled=!1,b.add(z),{vending:f,warm(w){return Promise.all([t.compileAsync(x,w),t.compileAsync(b,w)])},resize(w,P,C){let I=C?.29:.42;k.setSize(Math.ceil(w*I),Math.ceil(P*I)),y.setSize(w,P),h.compact.value=p.compact.value=C,h.pixel.value.set(1/w,1/P)},paint(w,P,C,I){p.time.value=P+(I?.time??0)*.053,u.count=p.compact.value?10:15;let H=(P-1.157)*54;p.car.value.set(H,Ie.smoothstep(P,1.05,1.116)*(1-Ie.smoothstep(P,1.255,1.32)),1),I&&(p.car.value.y*=1-Ie.smoothstep(I.idle,.12,.76)),I&&I.power>p.car.value.y&&p.car.value.set(I.car,I.power,I.direction),h.focus.value=C,h.near.value=w.near,h.far.value=w.far,w.updateMatrixWorld();for(let T=0;T<M.length;T++){let E=M[T].set((T-2)*1.32,2.11+T%2*.095,-.43),j=E.distanceTo(w.position);E.project(w),E.z>1?E.set(-4,-4,30):E.set(E.x*.5+.5,E.y*.5+.5,2.3*j/w.projectionMatrix.elements[5])}S.position.copy(w.position),S.position.y=2.06-w.position.y,w.getWorldDirection(r),r.y*=-1,S.lookAt(r.add(S.position)),S.projectionMatrix.copy(w.projectionMatrix),S.updateMatrixWorld(),m.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),p.mirror.value=!0,t.setRenderTarget(k),i.setDrawRange(n,i.index.count-n),t.render(x,S),i.setDrawRange(0,i.index.count),p.mirror.value=!1,t.setRenderTarget(y),t.render(x,w),t.setRenderTarget(null),t.render(b,w)}}}var jt=Pt+`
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
`;function Gt(t,e,o,a,i,n){return new F({uniforms:{...i,noise:{value:a},shops:{value:t},signs:{value:e},grain:{value:o},decals:{value:n}},vertexColors:!0,vertexShader:`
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
    }`,fragmentShader:jt+`
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise,decals;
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
      if(style>4.5){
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
        c*=.77+.23*smoothstep(.01,.12,edge.y);
      }else if(style>.5){
        float top=fract(vUV.y*2.);
        float inset=smoothstep(.0,.13,min(top,1.-top));
        vec3 shop=texture2D(shops,vUV).rgb;
        c=shop*vec3(1.,.68,.54)*(.52+1.12*smoothstep(.15,1.24,p.y))*(.48+.38*inset+.14*shade);
        c+=vec3(.002,.047,.061)*frost*rim;
        c+=vec3(.38,.048,.014)*bounce*(.11+.95*rim);
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float wood=step(vTint.b*1.41,vTint.r);
        vec2 grainUV=mix(st,st.yx,step(.6,abs(n.y)));
        float age=texture2D(noise,st*.92).r;
        float fibre=texture2D(noise,grainUV*vec2(4.3,.24)+age*.139).r;
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),mix(46.,18.,wood));
        float ao=.21+.79*smoothstep(.03,1.3,p.y);
        vec3 light=vec3(.071,.107,.144)+vec3(.11,.52,.67)*max(0.,dot(l,n))*(.32+frost);
        light+=vec3(1.,.096,.037)*(.11+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        float patina=mix(.22+rough*2.,.13+1.23*fibre+.44*age,wood);
        c=vTint*light*patina*ao*(.42+.58*shade);
        c+=highlight*vec3(.12,.43,.58)*rough*(.23+.77*shade);
        c+=vec3(.55,.06,.02)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
        c+=vec3(.058,.136,.152)*rim*(.36+.6*age)*(.3+.7*shade);
        c+=vec3(.93,.18,.045)*bounce*(.29*vTint+.038*rough);
      }
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`})}function _t(t,e){let o=new Fe,a=new xt(1.69,3.54,24,1,!1);for(let[i,n]of t){let c=new F({transparent:!0,blending:pe,side:at,depthWrite:!1,uniforms:{source:{value:new A(i,3.58,n)},grain:{value:e},compact:{value:!1}},vertexShader:`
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
    }`}),d=new U(a,c);d.position.set(i,1.81,n),o.add(d)}return o}function Ut(t,e,o,a,i,n,c,d,p){let g=new Me,f=qe(e,o),x,b;g.layers.set(1),t.traverse(r=>r.layers.enable(1));let k=new ze(1,1,{depthBuffer:!0,generateMipmaps:!1}),y=new ae,M={pavement:{value:o},iron:{value:d},image:{value:k.texture},mirrorVP:{value:y},...n.uniforms,noise:{value:c},compact:{value:!1}},S=new F({uniforms:M,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:jt+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron;
   uniform bool compact;
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float damp=texture2D(noise,st*.23+.46).r;
     float aggregate=texture2D(pavement,st*3.47+damp*.072).r;
     float pool=smoothstep(.29,.62,damp*.77+height*.62+aggregate*.1);
     // Relief and the chipped lip of a cast iron cover, repeated along the
     // sewer axis. Keep the UV derivatives continuous at the rim.
     vec2 lid=vec2(ground.x-.075,mod(ground.z+3.46,8.6)-4.3);
     float dist=length(lid);
     float ironwork=1.-smoothstep(.343,.354,dist);
     vec2 reliefUV=clamp(lid*vec2(.64,-.64)+vec2(.25,.25),vec2(.006,.003),vec2(.494,.497));
     float relief=texture2D(iron,reliefUV).r*ironwork;
     vec2 bevel=clamp(vec2(dFdx(relief),dFdy(relief)),vec2(-.5),vec2(.5));
     float close=1.-smoothstep(3.,10.,distance(cameraPosition,ground));
     pool=mix(pool,.24+.61*relief,ironwork);
     float water=texture2D(pavement,st*vec2(.53,2.4)+travel*.048).r;
     vec2 grid=ground.xz*1.7;
     vec2 cell=floor(grid);
     float phase=fract(dot(cell,vec2(.235,.797))+travel*7.);
     vec2 ripple=fract(grid)-.5+.09*sin(cell.yx*6.71+cell);
     float attenuation=close*(1.-ironwork);
     float r=length(ripple);
     float wave=attenuation*sin(89.*(r-phase*.39))*(1.-phase)*(1.-smoothstep(.02,.09,abs(r-phase*.42)));
     vec2 bend=(slope+wave*ripple*.61)*vec2(.046,.18)*(1.-.78*pool);
     bend+=bevel*.056*close;
     bend.y+=(water-.31)*.049;
     vec2 uv=projected.xy/projected.w*.5+.5+bend;
     vec2 offset=vec2(.001,.008+abs(water-.27)*.036);
     vec3 reflectance=texture2D(image,uv).rgb*.5;
     reflectance+=(texture2D(image,uv+offset).rgb+texture2D(image,uv-offset).rgb)*.25;
     if(!compact){
       reflectance=mix(reflectance,(texture2D(image,uv+offset*2.6).rgb+texture2D(image,uv-offset*2.6).rgb)*.5,.23);
     }
     float grazing=1.-normalize(cameraPosition-ground).y;
     float grit=mix(height,aggregate,.34);
     float wet=(.096+grazing*.32+pool*.44)*smoothstep(.075,.35,grit);
     float edge=1.-smoothstep(1.975,2.34,abs(ground.x));
     vec3 c=vec3(.022,.035,.045)*height*height+reflectance*wet;
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.17,.19)*sheen*height*height;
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
     float wear=smoothstep(.084,.37,grit+damp*.24);
     float line=abs(abs(ground.x)-1.81+(aggregate-.28)*.023+(damp-.55)*.018);
     float aa=min(.047,fwidth(line)*.7);
     float paint=(1.-smoothstep(.054-aa,.059+aa,line))*wear;
     float joint=abs(mod(ground.z+.26+height*.021+damp*.064,5.51)-2.755);
     c*=1.-.62*(1.-smoothstep(.002,.016,joint))*close;
     c*=mix(1.,.53+1.6*aggregate,close*(1.-pool*.62));
     c+=vec3(.145,.195,.204)*paint*(.44+grit+spot*1.26);
     c=mix(c,c*(.112+.89*relief)+vec3(.064,.094,.1)*relief*(.37+grit),ironwork);
     c+=vec3(.31,.44,.49)*max(0.,dot(bevel,vec2(.5,-.88)))*close;
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`}),m=new U(new X(6.6,49),S);return m.rotation.x=-Math.PI*.5,m.position.z=-10,t.add(m),{warm:f.warm,async prepareBar(r){let s=await Nt(e,c);await s.warm(r.clone()),b&&s.resize(...b),t.add(s.vending,p),n.invalidate(),x=s},resize(r,s,l){b=[r,s,l],x?.resize(...b);let v=l?.29:.43;k.setSize(Math.max(96,Math.round(r*v)),Math.max(128,Math.round(s*v))),M.compact.value=l;for(let u of i.children)u.material.uniforms.compact.value=l},paint(r,s,l,v=0,u=!1){if(s>=.956)return x&&x.paint(r,s,l,this.living),(!u&&s<=1.17||!x)&&f.paint(r,s,!x),!!x;n.bake(M.compact.value),M.travel.value=(this.living?.time??0)*.24,M.dawn.value=v,g.position.copy(r.position),g.position.y*=-1,g.rotation.set(-r.rotation.x,r.rotation.y,-r.rotation.z,r.rotation.order),g.projectionMatrix.copy(r.projectionMatrix),g.updateMatrixWorld(),y.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),m.visible=a.visible=i.visible=!1,e.setRenderTarget(k),e.render(t,g),e.setRenderTarget(null),m.visible=a.visible=i.visible=!0,e.render(t,r),u||f.paint(r,s)}}}function po(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(o,a,i)=>{t.strokeStyle=i,t.lineWidth=a,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let o=0;o<30;o++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",o%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),o%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let o of[-190,190])t.fillStyle="#151515",t.fillRect(o-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(o-13,-3,26,6);t.restore()}function Wt(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),po(e),e.textAlign="center",e.textBaseline="middle";for(let a of[!1,!0]){let i=a?96:0;e.fillStyle=a?"#083637":"#b01009",e.fillRect(512,i,512,96),e.strokeStyle=e.fillStyle=a?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,i+7,496,82),e.font=a?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(a?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,i+50,440);let n=a?768:512;e.fillStyle=a?"#09373c":"#97211c",e.fillRect(n,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...a?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((c,d)=>e.fillText(c,n+(a?96:32)+64*d,261,53));for(let c of[207,316])e.fillRect(n,c,256,2)}for(let a=0;a<4;a++){let i=512+128*a;e.fillStyle=a===0?"#cb1905":"#0048aa",e.fillRect(i,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(a===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",i+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][a],i+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[a,i,n,c]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let d=a===3?914:512+a*134;e.fillStyle=n,e.fillRect(0,d,1024,134),e.strokeStyle=e.fillStyle=c,e.lineWidth=2,e.strokeRect(12,d+7,1e3,120),e.font=a===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(i,512,d+(a===3?55:68),940)}let o=new Z(t);return o.colorSpace=ve,o.anisotropy=2,o}var ne=(t,e,o,a)=>[(t+1)/1024,1-(e+a-1)/1024,(t+o-1)/1024,1-(e+1)/1024];function et(t,e,o,a){let i=o>0,n=(d,p,g,f,x,b)=>{let k=o*g,y=a+o*(d-f*.5),M=y+o*f;t.face([k,p,y],[k,p,M],[k,p+x,M],[k,p+x,y],16777215,5,b)},c=i?6833718:5513499;t.box(o*2.67,2.48,a,.15,.46,2.48,c),n(0,2.271,2.588,2.378,.415,a<-25?ne(0,914,1024,110):a<-16?ne(0,i?646:512,1024,134):a>-6?ne(0,780,1024,134):ne(512,i?96:0,512,96)),t.box(o*2.664,.18,a,.68,.06,1.91,8484723);for(let d of[-1,1]){t.box(o*2.64,1.21,a+d*.862,.136,2.1,.097,c),e.box(o*2.675,.44,a+d*.4,.145,.48,.809,c);for(let p=0;p<5;p++)e.box(o*2.666,1.46,a+d*(.063+p*.16),.066,1.55,.023,c);e.rod([o*2.559,.886,a+d*.108],[o*2.559,1.241,a+d*.108],.017,15448425)}if(!(a<-16||a>-6)){t.rod([o*2.491,2.202,a-1.026],[o*2.491,2.202,a+1.026],.027,c);for(let d=0;d<4;d++)n((d-1.5)*.417,1.593+.015*Math.cos(d*4),2.489-.012*d,.404,.622,ne((i?768:512)+d*64,192,64,140))}}function qt(t){let e=(a,i,n)=>[-2.39+.286715*a+.958016*n,.148+i,2.72-.958016*a+.286715*n],o=(a,i,n,c,d,p)=>{let g=a-c*.5,f=a+c*.5;t.face(e(g,i,n),e(f,i,n),e(f,i+d,n),e(g,i+d,n),16777215,6,p)};for(let a=0;a<3;a++){let i=1.008+a*.291;for(let n=0;n<9;n++){let c=(a*3+Math.floor(n/2))%4;o((n-4)*.109,i-.001,.483,.089,.041,ne(512+128*c,332,128,84))}}o(.257,.727,.388,.144,.052,ne(512,416,120,96)),o(-.021,.319,.395,.216,.063,ne(632,416,152,96)),o(-.21,.583,.333,.549,.237,ne(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),o(.404,.736,.39,.01,.038,ne(516,420,9,83));for(let a=0;a<9;a++){let i=.234+a*.032;t.face(e(-.581,i,-.223),e(-.581,i,.151),e(-.581,i+.013,.151),e(-.581,i+.013,-.223),2364181)}return t.finish()}function Ot(t,e,o){let a=new F({uniforms:{dawn:e,noise:{value:o}},vertexShader:`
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
          c=vec3(.004,.014,.025)+depth*vec3(.009,.051,.07);
          c+=light*(vec3(.044,.014,.009)+depth*vec3(.27,.094,.048));
          if(part<1.5){
            c+=vec3(.015,.032,.055)*win.x*win.y;
            c+=mix(vec3(.125,.482,.68),vec3(1.,.51,.18),step(.77,seed))*lamps*(.66-.42*depth);
            c+=vec3(.071,.047,.015)*light*step(.949,fract(grid.x*.125));
          }else if(part>2.5)c+=vec3(.95,.047,.012);
          c=mix(c,vec3(.005,.074,.096)+light*vec3(.27,.072,.028),
            min(1.,haze*.63+depth*.18));
        }
        float ground=1.-smoothstep(.1,2.4,p.y);
        c+=ground*light*vec3(.21,.084,.032)*exp(-abs(p.x-.24)*.88);
        c=mix(c,vec3(.006,.091,.119),
          (1.-light)*smoothstep(-15.,2.,cameraPosition.z)*.73*exp(-abs(p.y-1.6)*.27));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),i=t(a),n=(p,g,f,x,b,k,y=1,M=1)=>{let S=p-x/2,m=p+x/2;i.face([S,g,f],[m,g,f],[m,g+b,f],[S,g+b,f],16777215,k,[0,0,y,M])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([p,g,f,x],b)=>{n(p,0,g,f,x,1,Math.ceil(f*(b%2?7:10)),Math.ceil(x*(b%2?5:6))),n(p,x,g,f+.021,.026,2),n(p-f*.18,x,g,f*.32,x*.051,2),b%3===0&&(n(p,x,g,.015,.443,2),n(p,x+.44,g,.036,.034,3))}),n(0,0,-46,78,52,0);let d=i.finish();return d.renderOrder=1,d}function Ye(t){let e=[],o=[],a=[],i=[],n=[],c=[];function d(x,b,k,y,M,S=0,m=[0,0,1,1]){let r=e.length/3,[s,l,v,u]=m,h=new A(...x),z=new A(...b).sub(h).cross(new A(...y).sub(h)).normalize();e.push(...x,...b,...k,...y);let w=new ge(M);for(let P=0;P<4;P++)a.push(w.r,w.g,w.b),n.push(S),i.push(z.x,z.y,z.z);o.push(s,l,v,l,v,u,s,u),c.push(r,r+1,r+2,r,r+2,r+3)}function p(x,b,k,y,M,S,m,r=0){let s=x-y*.5,l=s+y,v=b-M*.5,u=v+M,h=k+S*.5,z=h-S;d([s,v,h],[l,v,h],[l,u,h],[s,u,h],m,r),d([l,v,z],[s,v,z],[s,u,z],[l,u,z],m,r),d([s,v,z],[s,v,h],[s,u,h],[s,u,z],m,r),d([l,v,h],[l,v,z],[l,u,z],[l,u,h],m,r),d([s,u,h],[l,u,h],[l,u,z],[s,u,z],m,r),d([s,v,z],[l,v,z],[l,v,h],[s,v,h],m,r)}function g(x,b,k,y,M=6,S=0){let m=new A(...x),r=new A(...b),s=r.clone().sub(m).normalize(),l=new A(Math.abs(s.y)>.9?1:0,Math.abs(s.y)>.9?0:1,0).cross(s).normalize().multiplyScalar(k),v=s.clone().cross(l),u=(h,z)=>h.clone().addScaledVector(l,Math.cos(2*Math.PI*z/M)).addScaledVector(v,Math.sin(2*Math.PI*z/M)).toArray();for(let h=0;h<M;h++)d(u(m,h),u(m,h+1),u(r,h+1),u(r,h),y,S)}function f(){let x=new me;for(let[b,k,y]of[["position",e,3],["normal",i,3],["color",a,3],["kind",n,1],["uv",o,2]])x.setAttribute(b,new Te(k,y));return x.setIndex(c),x.computeBoundingSphere(),new U(x,t)}return{box:p,rod:g,face:d,finish:f}}function vo(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C"].forEach((i,n)=>{let c=n*128,d=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620"][n],p=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08"][n];e.fillStyle=d,e.fillRect(c,0,128,512),e.fillStyle=p,e.strokeStyle=p,e.lineWidth=2,e.strokeRect(c+8,12,112,488),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let g=Math.min(138,435/i.length);[...i].forEach((f,x)=>{let b=261+(x-(i.length-1)/2)*g;f==="\u30FC"?e.fillRect(c+60,b-31,8,66):e.fillText(f,c+64,b)});for(let f of[34,478])e.fillRect(c+47,f,34,4)});let a=new Z(t);return a.colorSpace=ve,a.anisotropy=2,a}function ho(t,e){let o=Ye(e),a=Ye(e),{box:i,face:n,rod:c}=o,d=[],p=6041635,g=4149588,f=2503478,x=16750416,b=4848381,k=(m,r,s,l)=>{let v=m;for(let u=1;u<=10;u++){let h=u*.1,z=m.map((w,P)=>w+(r[P]-w)*h-(P===1?4*s*h*(1-h):0));a.rod(v,z,l,1380629,4),v=z}};for(let m of[-1,1]){let r=m;i(r*2.7,.07,-10,.85,.14,46,5656914),i(r*2.1375,.009,-10,.275,.018,46,1251356);for(let s of[2.002,2.127,2.262])i(r*s,.024,-10,.02,.016,46,8426388);for(let s=0;s<72;s++)if(a.box(r*2.7,.146,10-s*.6,.84,.013,.585,6575185),s%7===0)for(let l=0;l<14;l++)a.box(r*2.1375,.023,10.27-s*.6-l*.042,.25,.014,.016,10661289);else a.box(r*2.1375,.021,10-s*.6,.255,.014,.583,7368555);for(let s=0;s<11;s++){let l=8-s*3.85+(r>0?.68:0),v=r*(2.88+.09*Math.sin(s*37)),u=(r>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[s],h=6.2+Math.cos(s*25.8+r)*.7,z=r<0&&(s===4||s===7||s===9)||r>0&&(s===6||s===8);z&&et(o,a,r,l),r===1&&s===3&&et(o,a,r,-3.75),i(v+r*.84,h/2,l,1.66,h,3.83,s%2?4404010:2634552),i(v-r*.03,.25,l,.15,.25,3.8,2431513);let w=l-r*1.82,P=l+r*1.82,C=v-r*.018,I=u%2*.5,H=u<2?.5:0;n([C,.31,w],[C,.31,P],[C,2.77,P],[C,2.77,w],16777215,1,[I+.009,H+.012,I+.49,H+.49]);for(let T of[-1,1])i(v-r*.07,1.66,l+T*1.84,.22,3.3,.14,p),i(v-r*.12,1.5,l+T*1.71,.085,2.72,.05,g);for(let T of[.34,2.74,3.17,h-.18])i(v-r*.12,T,l,.26,.12,3.84,p);if(u!==3){i(v-r*.11,1.01,l,.29,.085,3.52,p),i(v-r*.09,2.41,l,.13,.06,3.56,2692886);for(let T of[-1,0,1])i(v-r*.072,1.7,l+T*1.14,.085,2.06,.049,2299415);if(s<7)for(let T=0;T<18;T++){let E=l-1.6+.183*T;a.box(v-r*.145,.66,E,.085,.6,.07,3742227),u===1&&(T<3||T>14)&&a.box(v-r*.16,1.67,E,.11,1.34,.04,2626061)}}for(let T=0;T<3;T++)i(v-r*(.18+T*.242),3.12-.104*T,l,.32,.115,3.85,f);if(c([v-r*.8,2.86,l-1.92],[v-r*.8,2.86,l+1.92],.056,g),s<8){for(let T=0;T<21;T++)a.rod([v,3.25,l-1.84+T*.183],[v-r*.83,2.9,l-1.84+T*.183],.042,3491145,5);for(let T of[-1,1])a.rod([v-r*.1,2.33,l+1.63*T],[v-r*.63,2.93,l+1.63*T],.048,p,5)}i(v-r*.35,2.79,l,.065,.044,2.96,s%4===0?b:x,3),i(v-r*.028,4.35,l,.05,1.64,2.9,857372);for(let T=0;T<5;T++)i(v-r*.062,4.31,l-1.15+.57*T,.051,1.26,.5,(s+T*2+r)%7===0?16422492:1521220,(s+T*2+r)%7===0?3:0);for(let T=0;T<3;T++)i(v-r*.17,3.65+.19*T,l,.1,.041,3.3,g);if(c([v-r*.21,.19,l-1.53],[v-r*.21,h,l-1.53],.069,g),s<8){let T=r===1&&s===3?2.44:r*(1.85+.22*Math.sin(7*s)),E=r===1&&s===3||r===-1&&s===1?3.72:2.99+.47*Math.sin(12*s+r),j=l-1.12,K=z?r<0?1:5:r<0&&s===3?4:(s*3+(r===1?3:0))%8;d.push([T,E,j+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232][K]]),i(T,E,j,.54,1.82,.19,f),n([T-.244,E-.868,j+.097],[T+.244,E-.868,j+.097],[T+.244,E+.868,j+.097],[T-.244,E+.868,j+.097],16777215,2,[(K+.025)/8,.01,(K+.975)/8,.99]);for(let V of[-.61,.61])i(r*2.36,E+V,j,1.1,.05,.06,g);if(s%2===0){a.box(v-r*.32,3.76,l+.67,.54,.72,1.12,11183257),a.box(v-r*.6,3.76,l+.6,.025,.56,.81,f);for(let V=0;V<9;V++)a.box(v-r*.62,3.518+V*.06,l+.61,.03,.021,.84,9798775)}if(a.box(v-r*.23,1.58,l+1.53,.24,.41,.32,7499873),(s+r)%3===0&&!z)for(let V=0;V<(r>0?2:3);V++){let R=.32+V*.352,B=r*2.29;a.box(B,R,l+.91,.52,.33,.68,5775384);for(let $ of[-.34,.34]){for(let W=0;W<5;W++)a.box(B-.22+W*.109,R,l+.91+$,.032,.31,.032,11025446);for(let W of[-.15,.011,.15])a.box(B,R+W,l+.91+$,.56,.044,.035,11547167)}}else if(s%2===0){let V=r*2.28,R=z?l+1.49:l-.324,B=z?K:(s+3+r)%8;i(V,.6,R-.18,.34,.89,.34,p),n([V-.135,.25,R],[V+.135,.25,R],[V+.135,.94,R],[V-.135,.94,R],16777215,2,[(B+.02)/8,.01,(B+.98)/8,.99]),s!==2&&d.push([V,.57,R+.05,1.3,1.38,16736530])}if(s>0&&(s+r)%3!==0&&(s+r)%4!==2){let V=r*2.38,R=l+(s%2===0?-1.31:1.18);a.rod([V,.145,R],[V,.463,R],.16,7684136,9),a.rod([V,.409,R],[V,.45,R],.178,10575928,9);for(let B=0;B<10;B++){let $=[V+.27*Math.cos(4*B),.94+.41*Math.sin(23*B),R+.38*Math.sin(4*B)];a.rod([V,.38,R],$,.012,3693351,3);for(let W=1;W<=5;W++){let se=17*W+4*B,le=$[0],O=$[1]-.064*W,ue=$[2],ce=.226*Math.cos(se),ee=.21*Math.sin(se),Y=[le,O,ue],J=[le+ce,O-.115-.043*Math.cos(B),ue+ee],de=[le+ce*.5-ee*.084,O+.012*Math.sin(B+W),ue+ee*.5+ce*.084],be=[le+ce*.5+ee*.084,O+.012*Math.sin(B+W),ue+ee*.5-ce*.084];a.face(Y,de,J,be,6526532,4),a.face(Y,be,J,de,5075254,4)}}}}}for(let s=0;s<5;s++){let l=5.7-s*7.7+r*1.1+(r<0&&s>=3?1.87:0);c([r*2.04,0,l],[r*2.04,7.36,l],.086,g,9);for(let v of[.44,.7,.96])a.rod([r*2.04,v,l],[r*2.04,v+.112,l],.089,16761401,10);for(let v of[3.91,5.25,6.8])i(r*2.04,v,l,1.24,.061,.084,g);i(r*1.77,4.61,l,.35,.74,.38,6451833);for(let v=0;v<4;v++){let u=r*(1.59+v*.26),h=4.05+v*.72;k([u,h,l],[u,h,l-7.7],.4+v%2*.34,.016),r>0&&k([u,h,l],[-u,h-.2,l-2.2-v*.28],.47+.12*v,.012)}}}for(let m of[-1,1])c([m*1.93,0,-29.61],[m*1.93,4.76,-29.61],.14,8660760,9),i(m*1.93,.44,-29.61,.38,.88,.38,g),a.rod([m*1.93,2.77,-29.61],[m*1.15,3.54,-29.61],.066,p);i(0,3.62,-29.61,4.48,.18,.28,9511192),i(0,4.2,-29.61,4.68,.37,.31,8987931),i(0,4.44,-29.61,4.8,.14,.49,1385777);for(let m of[-26.5,-30.4]){k([-2.36,3.76,m],[2.36,3.76,m],.41,.016);for(let r=-5;r<=5;r++){let s=r*.397,l=3.12+.41*(s/2.36)**2;c([s,l-.151,m],[s,l+.16,m],.115,r%2?16724747:16751448,8,3),a.box(s,l+.18,m,.12,.098,.12,g),a.box(s,l-.162,m,.12,.034,.12,g),d.push([s,l,m+.13,.93,1.15,r%2?16264717:16746821])}}for(let[m,r]of Yt)d.push([m,3.58,r+.16,2.9,1.77,6678015]),i(m,3.69,r,.7,.14,.29,g),i(m,3.595,r,.55,.06,.24,12517375,3),c([m,3.73,r],[Math.sign(m)*2.85,4.03,r],.042,g);c([1.33,4.24,-5],[2.93,4.24,-5],.049,g);let y=new ie(new X(1,1),new F({transparent:!0,blending:pe,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.42*exp(-6.*v)+.15*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),d.length);d.forEach(([m,r,s,l,v,u],h)=>{y.setMatrixAt(h,new ae().makeScale(l,v,1).setPosition(m,r,s)),y.setColorAt(h,new ge(u))}),t.add(y);let M=a.finish(),S=o.finish();return S.layers.enable(2),M.layers.enable(2),t.add(S,M),M}var Yt=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function Ht(t,e){let o=new De,[a,i]=await Promise.all(["shop-atlas","stone"].map(b=>o.loadAsync("assets/bh/"+b+".webp")));a.colorSpace=ve,a.anisotropy=4,i.wrapS=i.wrapT=Be,e.initTexture(a),e.initTexture(i),await new Promise(b=>setTimeout(b,0));let n=zt(t,e),c=_e();n.uniforms.dawn={value:0},t.add(Ot(Ye,n.uniforms.dawn,c));let d=Wt(),p=Gt(a,vo(),i,c,n.uniforms,d),g=ho(t,p),f=_t(Yt,i);t.add(f),t.background=new ge(199958);let x=Ut(t,e,i,g,f,n,c,d,qt(Ye(p)));return t.add(Dt(c,n.uniforms.travel)),x}function Kt(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let o=e.getContext("2d");o.scale(e.width/1536,e.height/960);let a=o.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((f,x)=>a.addColorStop(x/6,f)),o.fillStyle=a,o.fillRect(0,0,1536,960);let i=o.createRadialGradient(794,440,0,790,443,412);if(i.addColorStop(0,"#ffbe59ac"),i.addColorStop(1,"#ff280000"),o.fillStyle=i,o.fillRect(0,0,1536,960),o.fillStyle="#230907",o.textAlign="center",o.textBaseline="middle",t){o.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((f,x)=>{o.lineWidth=3,o.strokeStyle="#250905",o.fillText(f,768,302+x*176),o.strokeText(f,768,302+x*176)}),o.font="bold 34px Space,sans-serif",o.fillText("OPEN  HOURS",768,795),o.beginPath(),o.arc(768,148,42,0,Math.PI*2),o.stroke(),o.fillRect(738,126,60,8),o.fillRect(742,145,52,6);for(let f of[-1,1])o.save(),o.translate(768+f*15,132),o.rotate(-f*.12),o.fillRect(-4,0,8,39),o.restore();o.beginPath(),o.arc(768,161,5,0,Math.PI*2),o.fill()}else for(let f=0;f<1536;f+=128)o.fillStyle="#75181360",o.fillRect(f,0,4,960);for(let f=0;f<960;f+=24)o.fillStyle="#3101087f",o.fillRect(0,f,1536,3),o.fillStyle="#ffcc8466",o.fillRect(0,f+3,1536,1.8),o.fillStyle="#40000026",o.fillRect(0,f+18,1536,6);let n=147,c=document.createElement("canvas");c.width=c.height=192;let d=c.getContext("2d"),p=d.createImageData(192,192);for(let f=0;f<p.data.length;f+=4)n=Math.imul(n,1664525)+1013904223>>>0,p.data[f]=p.data[f+1]=p.data[f+2]=n>>>24,p.data[f+3]=255;d.putImageData(p,0,0),o.setTransform(1,0,0,1,0,0),o.globalAlpha=.27,o.globalCompositeOperation="soft-light",o.fillStyle=o.createPattern(c,"repeat"),o.fillRect(0,0,e.width,e.height);let g=new Z(e);return g.colorSpace=ve,g.anisotropy=4,t?new F({uniforms:{paper:{value:g}},vertexShader:`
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
      float rib=sin(251.3274*st.y);
      float lip=smoothstep(.0,.109,min(st.y,1.-st.y));
      float backlight=.67+.69*side*side+.061*rib;
      vec3 c=wash*vec3(1.,.79,.65)*backlight*(.26+.74*lip);
      c+=vec3(.074,.36,.44)*rim*max(.0,-n.x)*(.55+.16*rib);
      c+=vec3(.86,.21,.068)*rim*max(.0,n.x);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}):new Ne({map:g})}function mo(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#ff5028"),o.addColorStop(.4,"#fe161967"),o.addColorStop(1,"#ed0b0200"),e.fillStyle=o,e.fillRect(0,0,128,128);let a=new Z(t);return a.colorSpace=ve,new pt({map:a,blending:pe,opacity:.66,depthWrite:!1})}function $t(t){let e=t?120:9,o=[];for(let a=0;a<=e;a++){let i=a/e,n=.356+.235*Math.pow(Math.sin(Math.PI*i),.52)+.0045*Math.cos(i*80*Math.PI);o.push(new he(n,1.68*(i-.5)))}return new je(o,t?40:14,-Math.PI)}function uo(){return new je([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.013,1.05],[.013,2.45]].map(([t,e])=>new he(t,e)),18)}async function Jo(t){let e=t.querySelector(".paper-lights"),o=innerWidth*innerHeight*devicePixelRatio**2<34e5,a=e.getContext("webgl2",{alpha:!0,antialias:o,powerPreference:"low-power"});if(!a)return;let i=new wt({canvas:e,context:a,alpha:!0,antialias:o}),n=new fe,c=new Me(42,1,.06,68),d=new Ze({color:3282451,roughness:.27,metalness:.4}),p=new Xe(7471103,4),g=new Xe(16752472,4.2);p.position.set(-4,3,-2),g.position.set(3,5,3),n.add(p,g,new bt(16762790,.5)),n.fog=new dt(530974,.054);let f=await Ht(n,i);await new Promise(D=>setTimeout(D,0));let x=$t(!0),b=$t(!1),k=Kt(!0),y=Kt(!1),M=mo(),S=uo(),m=new Fe,r=new vt(M);r.scale.set(3.35,3.8,1),r.position.z=-.12,m.add(new U(x,k),new U(S,d),r);let s=new U(b,k);s.layers.set(1),m.add(s),n.add(m);let l=new Ze({color:11494192,metalness:.63,roughness:.36}),v=new gt(.343,.008,8,56);for(let D of[-.905,.912]){let N=new U(v,l);N.rotation.x=Math.PI/2,N.position.y=D,m.add(N)}let u=22,h=new ie(b,y,u),z=new je([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.019,.96],[.019,2.54]].map(([D,N])=>new he(D,N)),10),w=new ie(z,new Ne({color:2297614}),u),P=new ie(new X(1,1),new Ne({map:M.map,blending:pe,depthWrite:!1,transparent:!0,opacity:.76}),u),C=new ft;function I(D){let N=0;for(let L=0;L<12;L++)for(let G of[-1,1]){if(G===1&&(L===4||L===5))continue;let q=8-L*2.7+G*.44;C.position.set(G*1.98,2.31+.12*Math.cos(L),q);let _=.35+.095*Math.sin(L*9.3+G);C.scale.setScalar(_),C.rotation.z=.112*Math.sin(13*D+q*.51+G)+.024*Math.sin(28*D+L),C.position.x+=2.54*_*Math.sin(C.rotation.z),C.position.y+=2.54*_*(1-Math.cos(C.rotation.z)),C.updateMatrix(),h.setMatrixAt(N,C.matrix),w.setMatrixAt(N,C.matrix),C.scale.multiplyScalar(4.4),C.position.z+=.08,C.updateMatrix(),P.setMatrixAt(N,C.matrix),N++}for(let L of[h,w,P])L.instanceMatrix.needsUpdate=!0}I(0),h.layers.enable(1),n.add(h,w,P);let H=new me,T=[];for(let D=1;D<=1150;D++){let N=2.16*Math.sin(D*717),L=5*(D*.4139%1),G=9-41*(D*.618%1);T.push(N,L,G,N,L,G)}H.setAttribute("position",new Te(T,3));let E=new ht(H,new F({transparent:!0,depthWrite:!1,blending:pe,uniforms:{travel:{value:0}},vertexShader:`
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
       `}));n.add(E);let j,K,V=0,R=-1,B=!0,$=D=>(D=Math.min(1,Math.max(0,D)),D*D*(3-2*D));Rt(e,c,t);let W=At(i,f,c,e,()=>{Number(t.dataset.travel)>.8&&(R=-1,te())}),se=0,le=0,O=!1;function ue(D,N){j=D,K=N;let L=D<=720||matchMedia("(pointer:coarse)").matches,G=!L&&D*devicePixelRatio>=1920&&!O,q=L?O?53e4:81e4:G?3840*2160:146e4,_=Math.min(L?1.58:G?2:1.55,devicePixelRatio,Math.sqrt(q/(D*N)))*(O?.76:1);i.setDrawingBufferSize(D,N,_),f.resize(e.width,e.height,L||O),e.dataset.quality=O?"eco":L?"compact":"full"}let ce=0,ee=0,Y=0,J=null,de=0,be=!1,xe={time:0,car:0,power:0};f.living=xe,new IntersectionObserver(([D])=>{be=D.isIntersecting,be?(ee=0,te()):clearTimeout(ce)}).observe(e);function Zt(){R=-1,te()}document.addEventListener("vinyl-state",Zt);function He(D,N=!1){if(clearTimeout(ce),V=0,!B||document.hidden)return;let L=e.clientWidth,G=e.clientHeight,q=Number(t.dataset.travel||0)||(N?.001:0);if(!L||!G||q===0||!document.body.classList.contains("play"))return;(L!==j||G!==K)&&(ue(L,G),R=-1,se=0);let _=Number(t.dataset.walk??-1),ye=Ce(_),Se=R===q,tt=_<0?q<.956:ye%2===1,ot=!tt&&ye===0,Re=be&&_<24.9-.45&&(tt||ot||ye===2||ye===4||ye===10||ye===8&&document.body.dataset.sound==="on");if(Se&&!Re)return;Re&&(ce=setTimeout(te,Se?O||L<=720?58:36:205));let Xt=ee?Math.min(.22,Math.max(0,(D-ee)/1e3)):0;if(ee=D,Y+=Xt,xe.time=Y,xe.idle=Se?Math.max(0,(D-se)/1e3):0,ot&&Re){if(de||(de=Y+1.6+Math.random()*1.1),Y>=de){let oe=2.3+Math.random()*1.75;J={start:Y,duration:oe,direction:Math.random()<.72?1:-1},de=Y+oe+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:J}))}if(J){let oe=(Y-J.start)/J.duration;xe.direction=J.direction,xe.car=J.direction===1?-5.4+13.4*oe:6.4-13.4*oe,xe.power=$(oe/.15)*(1-$((oe-.77)/.23))}}else xe.power=de=0,J=null;e.dataset.slider&&(e.dataset.slider="");let Ke=D-se;Ke>=90&&(le=0),!Se&&!O&&Ke<90&&se>0&&(le=Math.max(0,le+(Ke>29?1:-.7)),le>=6&&(O=!0,ue(L,G))),R=q,Se||(se=D);let Le=L<=720,Jt=L/G;c.aspect=Jt,q>1.3&&W.prepare(_);let Ae=_>=0?Ge(_):q;if((_>=0?Ce(_)%2:q<.956)&&(m.position.set(1.33,1.87,-5),m.rotation.z=.0456*Math.sin(Ae*10.8+Y*.93),m.position.x+=Math.sin(m.rotation.z)*2.37,m.rotation.y=(Le?-.04:-.32)+.49*(1-$(Ae/.735))-$((Ae-.82)/.136)*.35,E.material.uniforms.travel.value=Y*.91,I(Ae+Y*.049)),_>=0){let oe=W.paint(_,Le,D,Re);e.classList.toggle("inside",_<Tt[0]&&!!oe),e.classList.toggle("shop-still",!oe),e.classList.add("painted");return}e.classList.remove("shop-still");let Qt=We(c,q,Le),eo=W.firstDoor(q,Le,Qt);e.classList.toggle("inside",!!eo),e.classList.add("painted")}function te(){V||(V=requestAnimationFrame(He))}e.addEventListener("webglcontextlost",D=>{D.preventDefault(),B=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{R=-1,B=!0,te()}),c.position.set(0,1.41,9),c.layers.enable(1),await Promise.all([i.compileAsync(n,c),f.warm(c)]),c.layers.disable(1),f.prepareBar(c).then(()=>{e.dataset.bar="ready",R=-1,te()}).catch(D=>{console.warn("Bar fallback",D)}),Number(t.dataset.travel)||(await new Promise(D=>requestAnimationFrame(D)),He(performance.now(),!0),se=0),t.addEventListener("travel",()=>{V||He(performance.now())}),window.addEventListener("resize",te),document.addEventListener("visibilitychange",te),document.addEventListener("motion",()=>{R=-1,te()}),te()}export{Jo as enterAlley};
