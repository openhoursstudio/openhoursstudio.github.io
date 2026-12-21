import{a as Rt,b as Ft,c as Oe,d as Bt}from"./shared-CCEA7LLR.js";import{a as Vt,c as Ct,d as B,e as qe,f as Ee,g as At,h as Lt}from"./shared-RQPTDG4G.js";import{B as kt,E as We,F as $,I as St,K as U,L as et,M as Be,O as tt,P as zt,Q as Pt,R as Dt,a as ht,b as Pe,c as mt,d as Ge,e as we,f as xt,g as oe,h as J,i as De,j as Fe,k as ae,n as Qe,o as gt,p as bt,q as _e,r as I,s as yt,t as de,u as wt,v as Tt,w as Q,x as Mt}from"./shared-F6DYLUTA.js";import{fa as ze,h as ct,hc as ge,i as Se,ic as ce,kc as A,l as xe,la as Re,mc as fe,na as je,o as ft,pc as ut,rc as Ve,sa as vt,v as dt,yb as le,z as pt}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";var Te=new A,ot=new A,vo=new A(0,1,0),ho=[20,15,6,1],ie=480,It=new WeakMap,at=(t,e,o)=>t+(e-t)*o;function mo(t){let e=new Float64Array((ie+1)*8),o=new Float32Array((ie+1)*9),a=t[0][0],i=t.at(-1)[0]-a,s=i===1,p=0;for(let d=0;d<=ie;d++){let g=a+i*d/ie;for(;p<t.length-2&&g>t[p+1][0];)p++;let c=t[p],f=t[p+1],v=t[p-1]||c,x=t[p+2]||f,w=f[0]-c[0],T=(g-c[0])/w;for(let k=1;k<=8;k++){let u=(f[k]-v[k])*w/(f[0]-v[0]),r=(x[k]-c[k])*w/(x[0]-c[0]);e[d*8+k-1]=at(c[k],f[k],T*T*(3-2*T))+T*(1-T)*(u*(1-T)-r*T)}}let m=0;for(let d=0;d<=ie;d++){let g=Math.min(1,d/30,(ie-d)/30),c=(s?33:i<1?10:8)*g,f=9*d;for(let v=0;v<8;v++){let x=v>=3&&v<6,w=d+(x?s?4:1.45:0)*g,T=c*(x?1.27:1),k=0;for(let u=-3;u<=3;u++){let r=Math.max(0,Math.min(ie,w+T*u/3)),n=Math.min(ie-1,Math.floor(r)),l=ho[Math.abs(u)]/64;k+=l*at(e[n*8+v],e[n*8+v+8],r-n)}o[f+v]=k}d&&(m+=Math.hypot(o[f]-o[f-9],o[f+2]-o[f-7])),o[f+8]=m}return It.set(t,o),o}function it(t,e,o){let a=It.get(t)||mo(t),i=t[0][0],s=t.at(-1)[0]-i,p=Math.min(1,Math.max(0,(e-i)/s)),m=Math.min(ie-1,Math.floor(p*ie)),d=p*ie-m,g=m*9,c=r=>at(a[g+r],a[g+r+9],d);o.position.set(c(0),c(1),c(2)),Te.set(c(3),c(4),c(5));let f=c(8),v=o.position.distanceTo(Te),x=f*(Math.PI/.717)+.21*Math.sin(f*1.93),w=Math.min(1,p*8,(1-p)*8),T=w*w*(3-2*w)*Math.min(1,v*.45)*Math.min(1,o.position.y*.86)*(i===0?1:.49),k=(.018*Math.sin(x)+.0045*Math.sin(.63*f))*T,u=(.009*Math.cos(2*x-.54)+.0027*Math.sin(x+.49))*T;return ot.subVectors(Te,o.position).cross(vo).normalize(),o.position.addScaledVector(ot,k),o.position.y+=u,Te.addScaledVector(ot,.58*k),Te.y+=.61*u,o.lookAt(Te),o.rotateZ(c(7)*.78+.0032*T*Math.sin(x-.56)),o.fov=c(6),o.updateProjectionMatrix(),o.position.distanceTo(Te)}var Et=t=>[[0,.45,4.76,10.64,-.4,1.04,3.8,56,-.11],[.115,.16,2.38,7.88,-.34,1.64,1.39,53,-.043],[.188,.02,1.49,5.84,-1.32,1.37,2.14,52,.024],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47,.04],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42,.017],[.389,-.49,1.13,3.11,-1.52,1.05,1.23,54,-.036],[.468,.09,.43,2.48,-.07,.15,-.43,54,-.058],[.538,.28,.39,1.92,.16,.48,-2.14,49,-.034],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47,.015],[.735,t?1.19:.035,t?.86:1.75,t?1.45:-.64,t?1.32:.035,t?.86:1.75,-5,43,0],[.815,t?1.34:.14,t?.82:1.84,t?.96:-.93,t?1.32:.14,t?.97:1.84,-5,42,0],[.857,t?.96:.31,t?1.23:1.72,t?-.56:-1.65,t?1.63:1.21,1.58,-4.67,47,-.017],[.882,.54,1.48,-2.31,2.1,1.63,-4.19,53,-.009],[.904,.67,1.56,-3.13,2.86,1.66,-3.84,56,.005],[.925,1.08,1.53,-3.6,3.45,1.57,-3.75,58,.003],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60,0]],Ut=t=>[[.956,1.56,1.71,3.46,3.44,1.64,.09,t?63:58,.003],[1.093,1.35,1.605,2.85,3.36,1.71,.06,t?61:54,-.013],[1.177,.98,1.514,2.57,t?3.16:2.87,1.65,.09,t?58:51,-.008],[1.244,.42,1.46,2.46,t?2.54:2.12,1.59,-.035,t?56:51,.004],[1.341,-.653,1.519,2.38,.69,1.4,-.31,t?55:52,.014],[1.408,-.952,1.533,2.2,.08,1.33,-.294,t?54:51,.008],[1.477,-.611,1.464,1.61,.22,1.236,.09,t?52:47,-.004],[1.536,-.14,1.363,.979,.266,1.151,.178,t?48:41,-.012],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38,-.008],[1.61,.182,1.277,t?1.043:.79,t?.439:.471,1.147,.197,t?56:38,.001],[1.636,.306,1.247,t?.917:.786,t?.593:.625,1.165,.165,t?52:38,.005],[1.661,.423,1.232,.784,t?.666:.735,1.179,.147,t?48:38,.006],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37,0],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42,-.006],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49,0],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51,0]],uo=[[Et(!1),Ut(!1)],[Et(!0),Ut(!0)]];function He(t,e,o){return it(uo[+o][+(e>=.956)],e,t)}function Nt(t,e,o){let a=new A,i=new A,s=new Pt,p=new A(-2.39,.148,2.72),m=new A(.958016,0,.286715),d=new Qe().setFromNormalAndCoplanarPoint(m,p.clone().addScaledVector(m,.483)),g=new Qe(new A(0,0,1),-1.691),c=new Fe(new A(.32,.969,.33),.117),f=new Fe(new A(0,.049,0),.084),v=(x,w=0)=>document.dispatchEvent(new CustomEvent("shop-"+x,{detail:w}));document.addEventListener("click",x=>{if(x.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!o.closest(".night-run"))return;let w=t.getBoundingClientRect(),T=(x.clientX-w.left)/w.width,k=(x.clientY-w.top)/w.height;if(T<0||T>1||k<0||k>1)return;s.setFromCamera({x:T*2-1,y:1-2*k},e);let u=s.ray,r=+o.dataset.travel,n=+o.dataset.walk;if(r>.222&&r<.36&&u.intersectPlane(d,a)){i.copy(a).sub(p);let l=Math.round((.286715*i.x-.958016*i.z)/.109)+4,h=Math.floor((i.y-.958)/.291);l>=0&&l<9&&h>=0&&h<3&&v("drink",1+(h*3+Math.floor(l/2))%4)}else if(n>3.83&&n<4.2&&u.intersectPlane(g,a)){let l=Math.round((a.x+1.213)/.306),h=Math.round((1.558-a.y)/.113);h>=0&&h<5&&l>=0&&l<2&&v("dish",h*2+l)}else n>4.44&&n<5.55&&u.intersectsSphere(c)?v("queue"):n>8.85&&n<9.96&&u.intersectsSphere(f)?v("stamp"):n>2.96&&n<3.36&&T>.1&&T<.9?v("door",1):n>7.38&&n<7.76&&T>.1&&T<.9?v("door",2):n>11.78&&n<12.15?v("door",3):n>16.12&&n<16.51?v("door",4):n>13.12&&n<14.26&&u.intersectsSphere(new Fe(new A(0,.37,0),.24))?v("petal"):n>17.55&&n<18.62&&u.intersectsSphere(new Fe(new A(0,.092,0),.16))&&v("play")})}function xo(t){let e=document.createElement("canvas");e.height=e.width=512;let o=e.getContext("2d");o.translate(256,256);for(let[a,i]of[[225,5],[208,2]])o.beginPath(),o.arc(0,0,a,0,Math.PI*2),o.strokeStyle="#fff3d4",o.lineWidth=i,o.stroke();return t?(o.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff3d4",o.fillText(t,0,9),new Q(e)):(o.scale(4.63,4.63),o.translate(-32,-29),o.fillStyle="#fff3d4",o.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),o.beginPath(),o.arc(32,41,5,0,Math.PI*2),o.fillStyle="#ff352e",o.fill(),new Q(e))}function Ye(t,e,o,a=[1,1,1]){let i=new oe,s={mark:{value:xo(o)},tint:{value:new A(...a)},grain:{value:e},ratio:{value:1},t:{value:0}},p=new U({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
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
  `}),m=new $(1,1,58,18);p.side=Se;let d=new de(m,p,2);return d.frustumCulled=!1,i.add(d),{warm(g){return t.compileAsync(i,g)},paint(g,c,f=!1){c<=.846||(s.t.value=c,s.ratio.value=g.aspect,t.autoClear=f,t.render(i,g),t.autoClear=!0)}}}async function go(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let o=[],a=[],i=[];for(let p=0;p<e.byteLength;p+=11){for(let m=0;m<3;m++)o.push(e.getInt16(p+2*m,!0)/1e4),a.push(e.getInt8(p+6+m)/126);i.push(e.getInt8(p+9),e.getInt8(p+10))}for(let p of[0,1,2,2,1,3])o.push(p%2?.87:-.87,p>1?2.23:.19,-.034),a.push(0,0,1),i.push(4,0);let s=new ae;for(let[p,m,d]of[["position",o,3],["normal",a,3],["rail",i,2]])s.setAttribute(p,new De(m,d));return s}async function jt(t,e){let o=await go(),a=new oe,i=new ce,s,p={room:{value:null},noise:{value:e},pixels:{value:i},slide:{value:0},blend:{value:0},tone:{value:new we},stain:{value:new we},sun:{value:0}},m=new U({uniforms:p,side:Se,transparent:!0,forceSinglePass:!0,vertexShader:`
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
    }`}),d=new I(o,m);return a.add(d),{capture(){t.getDrawingBufferSize(i),(!s||s.image.width!==i.x||s.image.height!==i.y)&&(s?.dispose(),s=new Tt(i.x,i.y),s.magFilter=s.minFilter=Re,p.room.value=s),t.copyFramebufferToTexture(s)},paint(g,[c,f,v,x],w,T){d.rotation.y=-c*Math.PI/2,d.position.set(2.435*c,0,f),p.tone.value.set(v),p.stain.value.set(x).convertLinearToSRGB(),p.slide.value=B(w,.16,.9),p.blend.value=B(w,0,.2);let k=t.domElement,u=p.slide.value;k.dataset.slider=u.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:u,z:f}})),p.sun.value=T,t.autoClear=!1,t.clearDepth(),t.render(a,g),t.autoClear=!0}}}var Ce=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function bo([t,e],o){let a=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.46,1.51,e+.015,t*3.69,1.55,e-.08,60,.002],[.264,t*.38,1.57,e-.11,t*2.71,1.73,e-.84,59,.006*t]];if(!o)return[...a,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[i,s]=o;return[...a,[.404,.094*t,1.576,e+.303*(s-e),.31*t,1.67,e+.303*(s-e)-3.37,54,.009*t],[.547,.038*t,1.536,e+.666*(s-e),i*1.89,1.77,s-1.21,54,-.003*t],[.674,-i*.046,1.57,s+.478,2.61*i,1.816,s-.165,57,-.009*t],[.775,.46*i,1.55,s+.14,2.71*i,1.74,s,59,-.006*t],[.91,1.64*i,1.5,s+.015,3.8*i,1.53,s,60,0],[1,2.28*i,1.49,s,4*i,1.49,s,60,0]]}var yo=Ce.map((t,e)=>bo(t,Ce[e+1])),wo=t=>t-.021*Math.sin(Math.PI*2*t);function Gt(t,e,o,a,i){let s=Oe(),p=Ye(t,s),m={},d={2:0,4:0,6:0,8:0,10:0},g=0,c=-1,f,v=o.clone();jt(t,s).then(b=>{f=b,a.dataset.rail="ready",i()}).catch(()=>{a.dataset.rail="cloth"});let x=()=>new Promise(b=>window.requestIdleCallback?requestIdleCallback(b,{timeout:350}):setTimeout(b,30)),w={2:()=>import("./shared-ECVKILCZ.js"),4:()=>import("./shared-LJWUL2EA.js"),6:()=>import("./shared-3XXTDGSX.js"),8:()=>import("./shared-55OTFXEW.js"),10:()=>import("./shared-UOHFNAZK.js")},T=!1,k=!1;async function u(b){for(let y of b){let z=Ct[y];try{let V=await w[y]();await x();let M=await V[z](x),S=o.clone();M.pose(S,.45,a.clientWidth<=720),await t.compileAsync(M.scene,S),m[y]=M,a.dataset[z]="ready",i()}catch(V){console.warn("Using shop still",z,V)}}}function r(b){T||(T=!0,u([2,4])),b>4&&!k&&(k=!0,u([6,8,10]))}function n(b,y,z,V){if(V.aspect=o.aspect,b===0){let E=y<0?.956:2.13-.19*B(y,0,.62)+.19*B(y,.62,1);return e.paint(V,E,He(V,E,z),0,!!f)}if(!m[b])return!1;let M=Math.min(y,1-y),S=M*(1-B(M,0,.112))*.73,q=b===2?Lt(y):b===10?y:y+(y<.5?-S:S);return m[b].pose(V,q,z,d[b]),e.optics.detail(m[b].scene,V,b,q),!0}function l(b,y,z){let V=(b-.879)/.077,M=!!f&&a.dataset.bar==="ready";M&&V>0&&V<1&&(n(0,-1,y,v),f.capture());let S=e.paint(o,b,z,0,M);return M&&V>0&&V<1&&f.paint(o,Ce[0],V,0),S}function h(b,y,z,V){let M=Ee(b),S=At(b,M);if(V&&c===M&&(d[M]+=Math.max(0,Math.min(.15,(z-g)/1e3))),g=z,c=V?M:-1,!(M%2)){let R=n(M,S,y,o);return R||t.clear(),!f&&M<10&&S>.91&&p.paint(o,.846+.112*B(S,.91,1)),!f&&M>0&&S<.12&&p.paint(o,.958+.205*B(S,0,.12)),R}let q=(M-1)/2,E=wo(S),P=it(yo[q],E,o);y&&(o.fov+=7,o.updateProjectionMatrix());let N=E<.31,G=N?1-E/.31:(E-.675)/.325,Y=N?q:q+1,C=B(b,6,24.9),L=G>0&&Ce[Y]&&f&&n(Y*2,N?1:0,y,v);return L&&f.capture(),e.paint(o,qe(b),P,C,!0,E),L&&f.paint(o,Ce[Y],G,C),!f&&Ce[Y]&&G>.58&&p.paint(o,N?1.163-.205*B(G,.58,1):.846+.112*B(G,.58,1)),!0}return{prepare:r,paint:h,firstDoor:l}}async function Ae(t){if(!window.DecompressionStream)return null;try{let e=await fetch("assets/bh/"+t+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!e.ok)throw Error(e.status);return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(e){return console.warn("Base materials only",t,e),null}}function _t(t){let e=t?.byteLength===45396,o=e?new Uint8Array(t):new Uint8Array([0,0,0,112]),a=new mt(o,e?13:1,e?9:1,e?97:1);return a.minFilter=a.magFilter=Re,a.needsUpdate=!0,a}function Wt(t){let a=t?.byteLength===307200,i=new Uint8Array([128,128,112,139]);if(a){let p=new Uint16Array(t,0,102400),m=new Uint8Array(t,102400*2);i=new Uint8Array(4*102400);for(let d=0;d<102400;d++)i[4*d]=(p[d]&15)*17,i[4*d+1]=(p[d]>>4&15)*17,i[4*d+2]=(p[d]>>8&15)*17,i[4*d+3]=m[d]*8}let s=new yt(i,a?320:1,a?320:1);return s.wrapS=s.wrapT=ze,s.generateMipmaps=!0,s.minFilter=je,s.magFilter=Re,s.needsUpdate=!0,s}function qt(t,e,o,a){if(!e||e.byteLength<8)return!1;let i=new DataView(e),s=i.getUint32(0,!0),p=i.getUint32(4,!0);if(e.byteLength!==8+s*13+p*6||s>65535)return!1;let m=new ae,d=new Float32Array(s*3),g=new Int8Array(s*3),c=new Uint8Array(s*4);for(let r=0,n=8;r<s;r++,n+=13){for(let l=0;l<3;l++)d[r*3+l]=i.getInt16(n+2*l,!0)/(l===2?960:l===1?5e3:8e3),g[r*3+l]=i.getInt8(n+6+l);for(let l=0;l<4;l++)c[r*4+l]=i.getUint8(n+9+l)}let f=new Uint16Array(p*3);for(let r=0;r<f.length;r++)f[r]=i.getUint16(8+s*13+2*r,!0);m.setIndex(new J(f,1)),m.setAttribute("position",new J(d,3)),m.setAttribute("normal",new J(g,3,!0)),m.setAttribute("finish",new J(c,4,!0));let v=new U({side:Se,uniforms:o,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:a+`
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
 }`}),x=new I(m,v);x.layers.enable(2),t.add(x);let w=Array.from({length:44},(r,n)=>{let l=0;for(;l<f.length&&d[3*f[l]+2]>9-n;)l+=3;return l});x.onBeforeRender=(r,n,l)=>{let h=l.isOrthographicCamera?0:w[Math.max(0,Math.min(43,Math.floor(4-l.position.z)))],b=l.isOrthographicCamera?f.length:w[Math.min(43,Math.ceil(27-l.position.z))];m.setDrawRange(h,b-h)};let T=new ae;for(let r in m.attributes)T.setAttribute(r,m.attributes[r]);let k=[];for(let r=0;r<f.length;r+=3){let n=f[r]*3;if(d[n+1]<.026)continue;let l=0;for(let h=0;h<3;h++){let b=d[f[r+1]*3+h]-d[n+h],y=d[f[r+2]*3+h]-d[n+h];l+=b*b+y*y}l>.013&&d[n+2]>-13&&k.push(f[r],f[r+1],f[r+2])}T.setIndex(k);let u=new I(T,v);return u.layers.set(1),t.add(u),!0}function Ot(t){let e=new Pe(1,1,{colorSpace:le,depthTexture:new Mt(1,1,vt),generateMipmaps:!0,minFilter:je}),o=new oe,a={image:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new ce},optics:{value:new ht},compact:{value:!1},display:{value:!1}},i=new I(new $(2,2),new U({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}));i.frustumCulled=!1,o.add(i);let s=t.domElement,p=new A,m=new A;function d(f,v,x,w){return f.getWorldDirection(p),Math.max(.09,m.set(v,x,w).sub(f.position).dot(p))}function g(f,v,x,w,T=!1){if(s.dataset.quality==="eco"){t.render(f,v);return}let k=a.compact.value,u=Math.min(k?4.1:15.5,(k?.0058:.0092)*Math.min(e.width,e.height));a.display.value=T,a.optics.value.set(1/v.near,1/v.far,x,w*u);try{t.setRenderTarget(e),t.render(f,v)}finally{t.setRenderTarget(null)}t.render(o,v)}let c=(f,v,x)=>1/((1-x)/f+x/v);return{film:e,warm:f=>t.compileAsync(o,f),resize(f,v,x){e.setSize(f,v),a.compact.value=x,a.pixel.value.set(1/f,1/v)},street(f,v,x,w,T){if(T!==void 0){let h=B(T,.23,.39)*(1-B(T,.6,.736));g(f,v,w,h*.43);return}let k=B(x,.165,.265)*(1-B(x,.333,.425)),u=B(x,.36,.484)*(1-B(x,.505,.615)),r=B(x,.573,.733)*(1-B(x,.805,.89)),n=c(w,d(v,-1.92,1.41,2.76),k);n=c(n,d(v,.075,.016,.84),u),n=c(n,d(v,1.33,1.86,-4.59),r);let l=B(x,.075,.182)*(1-B(x,.816,.877))*(.29+k*.48+u*.51+r*.74);g(f,v,n,l)},detail(f,v,x,w){let T=B(w,.17,.42)*(1-B(w,.672,.88)),k,u;if(x===2){k=d(v,.317,.966,.335);let r=B(w,.055,.148)*(1-B(w,.175,.247));k=c(k,d(v,-1.034,1.32,1.69),r),u=.83*T+.55*r}else if(x===4)k=d(v,0,.062,0),u=T*.93;else if(x===6)k=d(v,0,.329,.092),u=T;else if(x===8)k=d(v,0,.09,0),u=T*.82;else{t.render(f,v);return}g(f,v,k,u,x===4)}}}var Ke=`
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
`;function Ht(t){let e=new de(new $(1,1,11,7),new U({uniforms:{time:t.time,noise:t.noise,printMap:t.printMap,car:t.car},transparent:!0,depthWrite:!1,blending:ft,blendSrc:dt,blendDst:pt,vertexShader:`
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
      }`}),15);for(let o=0;o<7;o++)e.setMatrixAt(o,new fe().makeTranslation(3.355,2.911,-1.85+.93*o));[.255,-1.37,1.454].forEach((o,a)=>e.setMatrixAt(7+a,new fe().makeTranslation(o,1.082,.21)));for(let o=0;o<5;o++)e.setMatrixAt(o+10,new fe().makeTranslation((o-2)*1.32,1.28+.095*(o%2),-.43));return e.frustumCulled=!1,e}var Yt=`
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
`;function Kt(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),o=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((i,s)=>{e.save(),e.translate(s%4*256,Math.floor(s/4)*256),e.fillStyle=o[s]||(s===12?"#a50009":s===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let m=[1,2,4,5,12,13].includes(s)?"#fff4d8":"#210f0e";if(e.fillStyle=m,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=s===0?"#ab6814":m,e.lineWidth=2,e.strokeRect(7,7,242,242),s>=4&&s<8){let d=s-4,g=["KISSATEN","MIDNIGHT","RAMUNE","SENCHA"][d],c=["#301810","#bc4831","#187590","#398052"][d],f=e.createLinearGradient(0,0,0,245);f.addColorStop(0,"#fff4cf33"),f.addColorStop(.52,"#fff4cf00"),f.addColorStop(1,"#000d273f"),e.fillStyle=f,e.fillRect(0,0,256,256),e.save(),e.globalAlpha=.37,e.lineWidth=2,e.strokeStyle=c;for(let v=0;v<252;v+=24)for(let x=0;x<300;x+=48)for(let w=5;w<=23;w+=6)e.beginPath(),e.arc(x+(v%48?24:0),v,w,Math.PI,2*Math.PI),e.stroke();e.restore(),e.fillStyle=c,e.fillRect(0,10,256,24),e.fillStyle="#fff6e3",e.font="bold 17px Georgia",e.fillText(g,128,22),e.fillStyle=o[s],e.fillRect(82,39,92,155),e.strokeStyle=m,e.lineWidth=1.5,e.strokeRect(82,39,92,155),e.fillStyle=m,e.font="900 "+Math.min(82,Math.floor(128/i.length))+'px "Yu Mincho",serif',Array.from(i).forEach((v,x)=>e.fillText(v,128,115+(x-(i.length-1)*.5)*(130/i.length))),e.fillStyle=c,e.beginPath(),e.arc(180,177,20,0,2*Math.PI),e.fill(),e.fillStyle="#fff0de",e.font="bold 22px serif",e.fillText("\u5BB5",180,176),e.fillStyle=c,e.fillRect(0,207,256,31),e.fillStyle="#ffecc6",e.font="bold 17px serif",e.fillText("\u6771\u4EAC  \u2022  "+["\u6DF1\u714E\u308A","\u7121\u7CD6","\u70AD\u9178","\u56FD\u7523\u8336\u8449"][d],128,223)}else if(s>=12)e.font=s===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,s===12?2.1:5),e.fillText(i,128,s===12?62:26);else if(s===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(i,128,79),e.fillStyle=m,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let d=i.length;e.scale(s>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/d))+'px "Yu Mincho",serif',[...i].forEach((g,c)=>e.fillText(g,s>7?68:128,107+(c-(d-1)/2)*(176/d))),e.font="bold 16px serif",e.fillText(s>7?"\u30FB":"\u6771 \u4EAC",s>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let i of[94,105])e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}async function To(){let t=Ae("bounce"),e=await fetch("assets/bh/yoi.bin");if(!e.ok)throw Error("Bar model unavailable");let o=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),a=new DataView(o);if(a.getUint32(0)!==1498368305)throw Error("Invalid model");let i=4,s=0,p=(f=1)=>{let v=0,x=0;for(let l=0,h=i;l<f;l++){let b=a.getUint32(h,!0),y=a.getUint32(h+4,!0);if(h+=8+b*16+y*4,h>o.byteLength)throw Error("Truncated Yoi batch");v+=b,x+=y}let w=new Uint32Array(x),T=new ae,k=new Float32Array(v*3),u=new Int8Array(v*3),r=new Uint8Array(v*2),n=new Uint8Array(v*4);for(let l=0,h=0,b=0;l<f;l++){let y=a.getUint32(i,!0),z=a.getUint32(i+4,!0);i+=8,l===1&&(s=b);for(let M=h;M<h+y;M++,i+=16){for(let S=0;S<3;S++)k[M*3+S]=a.getInt16(i+2*S,!0)/4e3,u[M*3+S]=a.getInt8(i+6+S);for(let S=0;S<2;S++)r[M*2+S]=a.getUint8(i+9+S);for(let S=0;S<4;S++)n[M*4+S]=a.getUint8(i+11+S)}let V=new Uint32Array(o,i,z);if(h===0)w.set(V);else for(let M=0;M<z;M++)w[b+M]=V[M]+h;i+=z*4,b+=z,h+=y}return T.setAttribute("position",new J(k,3)),T.setAttribute("normal",new J(u,3,!0)),T.setAttribute("uv",new J(r,2,!0)),T.setAttribute("ink",new J(n,4)),T.setIndex(new J(w,1)),T.computeBoundingSphere(),T},m=[p(),p(),p(2),s];if(i!==o.byteLength)throw Error("Bad batch lengths");let d=await t,g=d?.byteLength>=16&&new DataView(d).getUint32(0,!0)===o.byteLength&&d.byteLength===16+3*(m[0].attributes.position.count+m[1].attributes.position.count+m[2].attributes.position.count),c=4;for(let f of m.slice(0,3)){let v=f.attributes.position.count,x=g?new Uint8Array(d,c,3*v):new Uint8Array(v*3);if(!g)for(let w=0;w<x.length;w+=3)x[w]=255;f.setAttribute("visibilityField",new J(x,3,!0)),c+=v*3}return m}function Mo(){let t=new Q(Kt());return t.anisotropy=4,t}var $t=`
attribute vec4 ink;
attribute vec3 visibilityField;
varying vec3 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,ko=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec3 ambient;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${Yt}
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
}`,So=`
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
}`,zo=`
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
}`;async function Zt(t,e,o,a){let[[i,s,p,m],d,g]=await Promise.all([To(),new Be().loadAsync("assets/bh/counter-light.webp"),new Be().loadAsync("assets/bh/counter-shadow.webp")]);d.wrapS=ze;let c={panorama:{value:d},sumi:o,compact:{value:!1},noise:{value:e},printMap:{value:Mo()},car:{value:new A(0,0,1)},time:{value:0},mirror:{value:!1}};function f(M){return new U({uniforms:{...c,outside:{value:M}},vertexShader:$t,fragmentShader:ko})}let v=new I(i,f(!0));v.layers.enable(1),v.layers.enable(2);let x=new oe,w=new oe,T=new Pe(1,1),k=Array.from({length:5},()=>new A),u=new Ve;u.layers.set(1);let r=new fe,n=new A,l=f(!1),h=new I(p,l);h.layers.enable(1);let b=new I(s,new U({uniforms:{noise:{value:e},reflected:{value:T.texture},lightMap:{value:g},sumi:o,car:c.car,reflectionVP:{value:r}},vertexShader:$t,fragmentShader:So})),y=Ht(c);x.add(h,b,y);let z={lamps:{value:k},plate:{value:a.texture},zBuffer:{value:a.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new ce},compact:{value:!1}},V=new I(new $(2,2),new U({uniforms:z,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:zo}));return V.frustumCulled=!1,w.add(V),{vending:v,warm(M){return Promise.all([t.compileAsync(x,M),t.compileAsync(w,M)])},resize(M,S,q){let E=q?.29:.42;T.setSize(Math.ceil(M*E),Math.ceil(S*E)),z.compact.value=c.compact.value=q,z.pixel.value.set(1/M,1/S)},paint(M,S,q,E){c.time.value=S+(E?.time??0)*.053,y.count=c.compact.value?10:15;let P=(S-1.157)*54;c.car.value.set(P,ge.smoothstep(S,1.05,1.116)*(1-ge.smoothstep(S,1.255,1.32)),1),E&&(c.car.value.y*=1-ge.smoothstep(E.idle,.12,.76)),E&&E.power>c.car.value.y&&c.car.value.set(E.car,E.power,E.direction);let N=ge.smoothstep(S,1.539,1.649),G=ge.smoothstep(S,1.408,1.54)*(1-ge.smoothstep(S,1.75,1.834));M.getWorldDirection(n);let Y=(.62-M.position.x)*n.x+(1.166-M.position.y)*n.y+(.26-M.position.z)*n.z,C=(.255-M.position.x)*n.x+(1.095-M.position.y)*n.y+(.21-M.position.z)*n.z,L=ge.lerp(C,Y,N);z.focus.value=1/((1-G)/q+G/Math.max(.15,L)),z.near.value=M.near,z.far.value=M.far,M.updateMatrixWorld();for(let R=0;R<k.length;R++){let j=k[R].set((R-2)*1.32,2.11+R%2*.095,-.43),W=j.distanceTo(M.position);j.project(M),j.z>1?j.set(-4,-4,30):j.set(j.x*.5+.5,j.y*.5+.5,2.3*W/M.projectionMatrix.elements[5])}u.position.copy(M.position),u.position.y=2.06-M.position.y,M.getWorldDirection(n),n.y*=-1,u.lookAt(n.add(u.position)),u.projectionMatrix.copy(M.projectionMatrix),u.updateMatrixWorld(),r.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),c.mirror.value=!0,t.setRenderTarget(T),p.setDrawRange(m,p.index.count-m),t.render(x,u),p.setDrawRange(0,p.index.count),c.mirror.value=!1,t.setRenderTarget(a),t.render(x,M),t.setRenderTarget(null),t.render(w,M)}}}var $e=Ft+`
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
`;function Xt(t,e,o,a,i,s){return new U({uniforms:{...i,noise:{value:a},shops:{value:t},signs:{value:e},grain:{value:o},decals:{value:s}},vertexColors:!0,vertexShader:`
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
        float condensation=texture2D(noise,p.zy*vec2(4.8,.24)).r;
        float film=(1.-smoothstep(.0,.13,min(bay,1.-bay)))*.52+
              (1.-smoothstep(.08,.27,top))*.4;
        c*=1.-film*.52*smoothstep(.33,.63,condensation+.16*wet);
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
    }`})}function Jt(t,e){let o=new Ge,a=new kt(1.69,3.54,24,1,!1);for(let[i,s]of t){let p=new U({transparent:!0,blending:xe,side:ct,depthWrite:!1,uniforms:{source:{value:new A(i,3.58,s)},grain:{value:e},compact:{value:!1}},vertexShader:`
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
    }`}),m=new I(a,p);m.position.set(i,1.81,s),o.add(m)}return o}function Qt(t,e,o,a,i,s,p,m,d){let g=new Ve,c=Ye(e,o),f=Ot(e),v,x;g.layers.set(1),t.traverse(n=>n.layers.enable(1));let w=new Pe(1,1,{depthBuffer:!0,generateMipmaps:!1}),T=new fe,k={pavement:{value:o},iron:{value:m},image:{value:w.texture},mirrorVP:{value:T},...s.uniforms,noise:{value:p},compact:{value:!1}},u=new U({uniforms:k,vertexShader:`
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
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`}),r=new I(new $(6.6,49),u);return r.rotation.x=-Math.PI*.5,r.position.z=-10,t.add(r),{optics:f,warm(n){return Promise.all([c.warm(n),f.warm(n)])},async prepareBar(n){let l=await Zt(e,p,s.uniforms.sumi,f.film);await l.warm(n.clone()),x&&l.resize(...x),t.add(l.vending,d),s.invalidate(),v=l},resize(n,l,h){x=[n,l,h],f.resize(...x),v?.resize(...x);let b=h?.29:.43;w.setSize(Math.max(96,Math.round(n*b)),Math.max(128,Math.round(l*b))),k.compact.value=h;for(let y of i.children)y.material.uniforms.compact.value=h},paint(n,l,h,b=0,y=!1,z){if(l>=.956)return v&&v.paint(n,l,h,this.living),(!y&&l<=1.17||!v)&&c.paint(n,l,!v),!!v;s.bake(k.compact.value),k.travel.value=(this.living?.time??0)*.24,k.dawn.value=b,g.position.copy(n.position),g.position.y*=-1,g.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z,n.rotation.order),g.projectionMatrix.copy(n.projectionMatrix),g.updateMatrixWorld(),T.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),r.visible=a.visible=i.visible=!1,e.setRenderTarget(w),e.render(t,g),e.setRenderTarget(null),r.visible=a.visible=i.visible=!0,f.street(t,n,l,h,z),y||c.paint(n,l)}}}function Po(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(o,a,i)=>{t.strokeStyle=i,t.lineWidth=a,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let o=0;o<30;o++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",o%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),o%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let o of[-190,190])t.fillStyle="#151515",t.fillRect(o-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(o-13,-3,26,6);t.restore()}function eo(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),Po(e),e.textAlign="center",e.textBaseline="middle";for(let a of[!1,!0]){let i=a?96:0;e.fillStyle=a?"#083637":"#b01009",e.fillRect(512,i,512,96),e.strokeStyle=e.fillStyle=a?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,i+7,496,82),e.font=a?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(a?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,i+50,440);let s=a?768:512;e.fillStyle=a?"#09373c":"#97211c",e.fillRect(s,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...a?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((p,m)=>e.fillText(p,s+(a?96:32)+64*m,261,53));for(let p of[207,316])e.fillRect(s,p,256,2)}for(let a=0;a<4;a++){let i=512+128*a;e.fillStyle=a===0?"#cb1905":"#0048aa",e.fillRect(i,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(a===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",i+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][a],i+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[a,i,s,p]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let m=a===3?914:512+a*134;e.fillStyle=s,e.fillRect(0,m,1024,134),e.strokeStyle=e.fillStyle=p,e.lineWidth=2,e.strokeRect(12,m+7,1e3,120),e.font=a===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(i,512,m+(a===3?55:68),940)}let o=new Q(t);return o.colorSpace=le,o.anisotropy=2,o}var pe=(t,e,o,a)=>[(t+1)/1024,1-(e+a-1)/1024,(t+o-1)/1024,1-(e+1)/1024];function nt(t,e,o,a){let i=o>0,s=(m,d,g,c,f,v)=>{let x=o*g,w=a+o*(m-c*.5),T=w+o*c;t.face([x,d,w],[x,d,T],[x,d+f,T],[x,d+f,w],16777215,5,v)},p=i?6833718:5513499;t.box(o*2.67,2.48,a,.15,.46,2.48,p),s(0,2.271,2.588,2.378,.415,a<-25?pe(0,914,1024,110):a<-16?pe(0,i?646:512,1024,134):a>-6?pe(0,780,1024,134):pe(512,i?96:0,512,96)),t.box(o*2.664,.18,a,.68,.06,1.91,8484723);for(let m of[-1,1]){t.box(o*2.64,1.21,a+m*.862,.136,2.1,.097,p),e.box(o*2.675,.44,a+m*.4,.145,.48,.809,p);for(let d=0;d<5;d++)e.box(o*2.666,1.46,a+m*(.063+d*.16),.066,1.55,.023,p);e.rod([o*2.559,.886,a+m*.108],[o*2.559,1.241,a+m*.108],.017,15448425)}if(!(a<-16||a>-6)){t.rod([o*2.491,2.202,a-1.026],[o*2.491,2.202,a+1.026],.027,p);for(let m=0;m<4;m++)s((m-1.5)*.417,1.593+.015*Math.cos(m*4),2.489-.012*m,.404,.622,pe((i?768:512)+m*64,192,64,140))}}function to(t){let e=(a,i,s)=>[-2.39+.286715*a+.958016*s,.148+i,2.72-.958016*a+.286715*s],o=(a,i,s,p,m,d)=>{let g=a-p*.5,c=a+p*.5;t.face(e(g,i,s),e(c,i,s),e(c,i+m,s),e(g,i+m,s),16777215,6,d)};for(let a=0;a<3;a++){let i=1.008+a*.291;for(let s=0;s<9;s++){let p=(a*3+Math.floor(s/2))%4;o((s-4)*.109,i-.001,.483,.089,.041,pe(512+128*p,332,128,84))}}o(.257,.727,.388,.144,.052,pe(512,416,120,96)),o(-.021,.319,.395,.216,.063,pe(632,416,152,96)),o(-.21,.583,.333,.549,.237,pe(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),o(.404,.736,.39,.01,.038,pe(516,420,9,83));for(let a=0;a<9;a++){let i=.234+a*.032;t.face(e(-.581,i,-.223),e(-.581,i,.151),e(-.581,i+.013,.151),e(-.581,i+.013,-.223),2364181)}return t.finish()}function oo(t,e,o){let a=new U({uniforms:{dawn:e,noise:{value:o}},vertexShader:`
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
      }`}),i=t(a),s=(d,g,c,f,v,x,w=1,T=1)=>{let k=d-f/2,u=d+f/2;i.face([k,g,c],[u,g,c],[u,g+v,c],[k,g+v,c],16777215,x,[0,0,w,T])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([d,g,c,f],v)=>{s(d,0,g,c,f,1,Math.ceil(c*(v%2?7:10)),Math.ceil(f*(v%2?5:6))),s(d,f,g,c+.021,.026,2),s(d-c*.18,f,g,c*.32,f*.051,2),v%3===0&&(s(d,f,g,.015,.443,2),s(d,f+.44,g,.036,.034,3))}),s(0,0,-46,78,52,0);let m=i.finish();return m.renderOrder=1,m}function Ze(t){let e=[],o=[],a=[],i=[],s=[],p=[];function m(f,v,x,w,T,k=0,u=[0,0,1,1]){let r=e.length/3,[n,l,h,b]=u,y=new A(...f),z=new A(...v).sub(y).cross(new A(...w).sub(y)).normalize();e.push(...f,...v,...x,...w);let V=new we(T);for(let M=0;M<4;M++)a.push(V.r,V.g,V.b),s.push(k),i.push(z.x,z.y,z.z);o.push(n,l,h,l,h,b,n,b),p.push(r,r+1,r+2,r,r+2,r+3)}function d(f,v,x,w,T,k,u,r=0){let n=f-w*.5,l=n+w,h=v-T*.5,b=h+T,y=x+k*.5,z=y-k;m([n,h,y],[l,h,y],[l,b,y],[n,b,y],u,r),m([l,h,z],[n,h,z],[n,b,z],[l,b,z],u,r),m([n,h,z],[n,h,y],[n,b,y],[n,b,z],u,r),m([l,h,y],[l,h,z],[l,b,z],[l,b,y],u,r),m([n,b,y],[l,b,y],[l,b,z],[n,b,z],u,r),m([n,h,z],[l,h,z],[l,h,y],[n,h,y],u,r)}function g(f,v,x,w,T=6,k=0){let u=new A(...f),r=new A(...v),n=r.clone().sub(u).normalize(),l=new A(Math.abs(n.y)>.9?1:0,Math.abs(n.y)>.9?0:1,0).cross(n).normalize().multiplyScalar(x),h=n.clone().cross(l),b=(y,z)=>y.clone().addScaledVector(l,Math.cos(2*Math.PI*z/T)).addScaledVector(h,Math.sin(2*Math.PI*z/T)).toArray();for(let y=0;y<T;y++)m(b(u,y),b(u,y+1),b(r,y+1),b(r,y),w,k)}function c(){let f=new ae;for(let[v,x,w]of[["position",e,3],["normal",i,3],["color",a,3],["kind",s,1],["uv",o,2]])f.setAttribute(v,new De(x,w));return f.setIndex(p),f.computeBoundingSphere(),new I(f,t)}return{box:d,rod:g,face:m,finish:c}}function Do(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C"].forEach((i,s)=>{let p=s*128,m=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620"][s],d=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08"][s];e.fillStyle=m,e.fillRect(p,0,128,512),e.fillStyle=d,e.strokeStyle=d,e.lineWidth=2,e.strokeRect(p+8,12,112,488),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let g=Math.min(138,435/i.length);[...i].forEach((c,f)=>{let v=261+(f-(i.length-1)/2)*g;c==="\u30FC"?e.fillRect(p+60,v-31,8,66):e.fillText(c,p+64,v)});for(let c of[34,478])e.fillRect(p+47,c,34,4)});let a=new Q(t);return a.colorSpace=le,a.anisotropy=2,a}function Vo(t,e){let o=Ze(e),a=Ze(e),{box:i,face:s,rod:p}=o,m=[],d=6041635,g=4149588,c=2503478,f=16750416,v=4848381,x=(u,r,n,l)=>{let h=u;for(let b=1;b<=10;b++){let y=b*.1,z=u.map((V,M)=>V+(r[M]-V)*y-(M===1?4*n*y*(1-y):0));a.rod(h,z,l,1380629,4),h=z}};for(let u of[-1,1]){let r=u;i(r*2.7,.07,-10,.85,.14,46,5656914),i(r*2.1375,.009,-10,.275,.018,46,1251356);for(let n of[2.002,2.127,2.262])i(r*n,.024,-10,.02,.016,46,8426388);for(let n=0;n<72;n++)if(a.box(r*2.7,.146,10-n*.6,.84,.013,.585,6575185),n%7===0)for(let l=0;l<14;l++)a.box(r*2.1375,.023,10.27-n*.6-l*.042,.25,.014,.016,10661289);else a.box(r*2.1375,.021,10-n*.6,.255,.014,.583,7368555);for(let n=0;n<11;n++){let l=8-n*3.85+(r>0?.68:0),h=r*(2.88+.09*Math.sin(n*37)),b=(r>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[n],y=6.2+Math.cos(n*25.8+r)*.7,z=r<0&&(n===4||n===7||n===9)||r>0&&(n===6||n===8);z&&nt(o,a,r,l),r===1&&n===3&&nt(o,a,r,-3.75),i(h+r*.84,y/2,l,1.66,y,3.83,n%2?4404010:2634552),i(h-r*.03,.25,l,.15,.25,3.8,2431513);let V=l-r*1.82,M=l+r*1.82,S=h-r*.018,q=b%2*.5,E=b<2?.5:0;s([S,.31,V],[S,.31,M],[S,2.77,M],[S,2.77,V],16777215,1,[q+.009,E+.012,q+.49,E+.49]);for(let P of[-1,1])i(h-r*.07,1.66,l+P*1.84,.22,3.3,.14,d),i(h-r*.12,1.5,l+P*1.71,.085,2.72,.05,g);for(let P of[.34,2.74,3.17,y-.18])i(h-r*.12,P,l,.26,.12,3.84,d);if(b!==3){i(h-r*.11,1.01,l,.29,.085,3.52,d),i(h-r*.09,2.41,l,.13,.06,3.56,2692886);for(let P of[-1,0,1])i(h-r*.072,1.7,l+P*1.14,.085,2.06,.049,2299415);if(n<7)for(let P=0;P<18;P++){let N=l-1.6+.183*P;a.box(h-r*.145,.66,N,.085,.6,.07,3742227),b===1&&(P<3||P>14)&&a.box(h-r*.16,1.67,N,.11,1.34,.04,2626061)}}for(let P=0;P<3;P++)i(h-r*(.18+P*.242),3.12-.104*P,l,.32,.115,3.85,c);if(p([h-r*.8,2.86,l-1.92],[h-r*.8,2.86,l+1.92],.056,g),n<8){for(let P=0;P<21;P++)a.rod([h,3.25,l-1.84+P*.183],[h-r*.83,2.9,l-1.84+P*.183],.042,3491145,5);for(let P of[-1,1])a.rod([h-r*.1,2.33,l+1.63*P],[h-r*.63,2.93,l+1.63*P],.048,d,5)}i(h-r*.35,2.79,l,.065,.044,2.96,n%4===0?v:f,3),i(h-r*.028,4.35,l,.05,1.64,2.9,857372);for(let P=0;P<5;P++)i(h-r*.062,4.31,l-1.15+.57*P,.051,1.26,.5,(n+P*2+r)%7===0?16422492:1521220,(n+P*2+r)%7===0?3:0);for(let P=0;P<3;P++)i(h-r*.17,3.65+.19*P,l,.1,.041,3.3,g);if(p([h-r*.21,.19,l-1.53],[h-r*.21,y,l-1.53],.069,g),n<8){let P=r===1&&n===3?2.44:r*(1.85+.22*Math.sin(7*n)),N=r===1&&n===3||r===-1&&n===1?3.72:2.99+.47*Math.sin(12*n+r),G=l-1.12,Y=z?r<0?1:5:r<0&&n===3?4:(n*3+(r===1?3:0))%8;m.push([P,N,G+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232][Y]]),i(P,N,G,.54,1.82,.19,c),s([P-.244,N-.868,G+.097],[P+.244,N-.868,G+.097],[P+.244,N+.868,G+.097],[P-.244,N+.868,G+.097],16777215,2,[(Y+.025)/8,.01,(Y+.975)/8,.99]);for(let C of[-.61,.61])i(r*2.36,N+C,G,1.1,.05,.06,g);if(n%2===0){a.box(h-r*.32,3.76,l+.67,.54,.72,1.12,11183257),a.box(h-r*.6,3.76,l+.6,.025,.56,.81,c);for(let C=0;C<9;C++)a.box(h-r*.62,3.518+C*.06,l+.61,.03,.021,.84,9798775)}if(a.box(h-r*.23,1.58,l+1.53,.24,.41,.32,7499873),(n+r)%3===0&&!z)for(let C=0;C<(r>0?2:3);C++){let L=.32+C*.352,R=r*2.29;a.box(R,L,l+.91,.52,.33,.68,5775384);for(let j of[-.34,.34]){for(let W=0;W<5;W++)a.box(R-.22+W*.109,L,l+.91+j,.032,.31,.032,11025446);for(let W of[-.15,.011,.15])a.box(R,L+W,l+.91+j,.56,.044,.035,11547167)}}else if(n%2===0){let C=r*2.28,L=z?l+1.49:l-.324,R=z?Y:(n+3+r)%8;i(C,.6,L-.18,.34,.89,.34,d),s([C-.135,.25,L],[C+.135,.25,L],[C+.135,.94,L],[C-.135,.94,L],16777215,2,[(R+.02)/8,.01,(R+.98)/8,.99]),n!==2&&m.push([C,.57,L+.05,1.3,1.38,16736530])}if(n>0&&(n+r)%3!==0&&(n+r)%4!==2){let C=r*2.38,L=l+(n%2===0?-1.31:1.18);a.rod([C,.145,L],[C,.463,L],.16,7684136,9),a.rod([C,.409,L],[C,.45,L],.178,10575928,9);for(let R=0;R<10;R++){let j=[C+.27*Math.cos(4*R),.94+.41*Math.sin(23*R),L+.38*Math.sin(4*R)];a.rod([C,.38,L],j,.012,3693351,3);for(let W=1;W<=5;W++){let ve=17*W+4*R,he=j[0],Z=j[1]-.064*W,be=j[2],me=.226*Math.cos(ve),re=.21*Math.sin(ve),X=[he,Z,be],te=[he+me,Z-.115-.043*Math.cos(R),be+re],ue=[he+me*.5-re*.084,Z+.012*Math.sin(R+W),be+re*.5+me*.084],Me=[he+me*.5+re*.084,Z+.012*Math.sin(R+W),be+re*.5-me*.084];a.face(X,ue,te,Me,6526532,4),a.face(X,Me,te,ue,5075254,4)}}}}}for(let n=0;n<5;n++){let l=5.7-n*7.7+r*1.1+(r<0&&n>=3?1.87:0);p([r*2.04,0,l],[r*2.04,7.36,l],.086,g,9);for(let h of[.44,.7,.96])a.rod([r*2.04,h,l],[r*2.04,h+.112,l],.089,16761401,10);for(let h of[3.91,5.25,6.8])i(r*2.04,h,l,1.24,.061,.084,g);i(r*1.77,4.61,l,.35,.74,.38,6451833);for(let h=0;h<4;h++){let b=r*(1.59+h*.26),y=4.05+h*.72;x([b,y,l],[b,y,l-7.7],.4+h%2*.34,.016),r>0&&x([b,y,l],[-b,y-.2,l-2.2-h*.28],.47+.12*h,.012)}}}for(let u of[-1,1])p([u*1.93,0,-29.61],[u*1.93,4.76,-29.61],.14,8660760,9),i(u*1.93,.44,-29.61,.38,.88,.38,g),a.rod([u*1.93,2.77,-29.61],[u*1.15,3.54,-29.61],.066,d);i(0,3.62,-29.61,4.48,.18,.28,9511192),i(0,4.2,-29.61,4.68,.37,.31,8987931),i(0,4.44,-29.61,4.8,.14,.49,1385777);for(let u of[-26.5,-30.4]){x([-2.36,3.76,u],[2.36,3.76,u],.41,.016);for(let r=-5;r<=5;r++){let n=r*.397,l=3.12+.41*(n/2.36)**2;p([n,l-.151,u],[n,l+.16,u],.115,r%2?16724747:16751448,10,7),a.box(n,l+.18,u,.12,.098,.12,g),a.box(n,l-.162,u,.12,.034,.12,g),m.push([n,l,u+.13,.93,1.15,r%2?16264717:16746821])}}for(let[u,r]of ao)m.push([u,3.58,r+.16,2.9,1.77,6678015]),i(u,3.69,r,.7,.14,.29,g),i(u,3.595,r,.55,.06,.24,12517375,3),p([u,3.73,r],[Math.sign(u)*2.85,4.03,r],.042,g);p([1.33,4.24,-5],[2.93,4.24,-5],.049,g);let w=new de(new $(1,1),new U({transparent:!0,blending:xe,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.239*exp(-6.*v)+.113*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),m.length);m.forEach(([u,r,n,l,h,b],y)=>{w.setMatrixAt(y,new fe().makeScale(l,h,1).setPosition(u,r,n)),w.setColorAt(y,new we(b))}),t.add(w);let T=a.finish(),k=o.finish();return k.layers.enable(2),T.layers.enable(2),t.add(k,T),T}var ao=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function io(t,e){let o=new Be,[a,i,s,p,m]=await Promise.all([o.loadAsync("assets/bh/shop-atlas.webp"),o.loadAsync("assets/bh/stone.webp"),Ae("sumi"),Ae("roji"),Ae("spill")]);a.colorSpace=le,a.anisotropy=4,i.wrapS=i.wrapT=ze,e.initTexture(a),e.initTexture(i),await new Promise(T=>setTimeout(T,0));let d=Rt(t,e),g=Oe();d.uniforms.dawn={value:0},d.uniforms.spillLight={value:_t(m)},e.domElement.dataset.bounce=m?.byteLength===45396?"baked":"base",d.uniforms.sumi={value:Wt(s)},t.add(oo(Ze,d.uniforms.dawn,g));let c=eo(),f=Xt(a,Do(),i,g,d.uniforms,c),v=Vo(t,f),x=Jt(ao,i);t.add(x),t.background=new we(199958);let w=Qt(t,e,i,v,x,d,g,c,to(Ze(f)));return qt(t,p,d.uniforms,$e)&&(e.domElement.dataset.craft=s?"ready":"base"),t.add(Bt(g,d.uniforms.travel)),w}function ro(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let o=e.getContext("2d");o.scale(e.width/1536,e.height/960);let a=o.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((c,f)=>a.addColorStop(f/6,c)),o.fillStyle=a,o.fillRect(0,0,1536,960);let i=o.createRadialGradient(794,440,0,790,443,412);if(i.addColorStop(0,"#ffbe59ac"),i.addColorStop(1,"#ff280000"),o.fillStyle=i,o.fillRect(0,0,1536,960),o.fillStyle="#230907",o.textAlign="center",o.textBaseline="middle",t){o.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((c,f)=>{o.lineWidth=3,o.strokeStyle="#250905",o.fillText(c,768,302+f*176),o.strokeText(c,768,302+f*176)}),o.font="bold 34px Space,sans-serif",o.fillText("OPEN  HOURS",768,795),o.beginPath(),o.arc(768,148,42,0,Math.PI*2),o.stroke(),o.fillRect(738,126,60,8),o.fillRect(742,145,52,6);for(let c of[-1,1])o.save(),o.translate(768+c*15,132),o.rotate(-c*.12),o.fillRect(-4,0,8,39),o.restore();o.beginPath(),o.arc(768,161,5,0,Math.PI*2),o.fill()}else for(let c=0;c<1536;c+=128)o.fillStyle="#75181360",o.fillRect(c,0,4,960);for(let c=0;c<38;c++){let f=c*117.3%1536;o.fillStyle="rgba(68,12,4,"+(.022+.021*Math.cos(c*7))+")",o.fillRect(f,21,21+27*Math.sin(c),916)}for(let c=0;c<960;c+=24)o.fillStyle="#3101087f",o.fillRect(0,c,1536,3),o.fillStyle="#ffcc8466",o.fillRect(0,c+3,1536,1.8),o.fillStyle="#40000026",o.fillRect(0,c+18,1536,6);let s=147,p=document.createElement("canvas");p.width=p.height=192;let m=p.getContext("2d"),d=m.createImageData(192,192);for(let c=0;c<d.data.length;c+=4)s=Math.imul(s,1664525)+1013904223>>>0,d.data[c]=d.data[c+1]=d.data[c+2]=s>>>24,d.data[c+3]=255;m.putImageData(d,0,0),o.setTransform(1,0,0,1,0,0),o.globalAlpha=.27,o.globalCompositeOperation="soft-light",o.fillStyle=o.createPattern(p,"repeat"),o.fillRect(0,0,e.width,e.height);let g=new Q(e);return g.colorSpace=le,g.anisotropy=4,t?new U({uniforms:{paper:{value:g}},vertexShader:`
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
    }`}):new _e({map:g})}function Co(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#ff5028"),o.addColorStop(.4,"#fe161967"),o.addColorStop(1,"#ed0b0200"),e.fillStyle=o,e.fillRect(0,0,128,128);let a=new Q(t);return a.colorSpace=le,new gt({map:a,blending:xe,opacity:.48,depthWrite:!1})}function no(t){let e=t?120:9,o=[];for(let a=0;a<=e;a++){let i=a/e,s=.356+.235*Math.pow(Math.sin(Math.PI*i),.52)+.0045*Math.cos(i*80*Math.PI);o.push(new ce(s,1.68*(i-.5)))}return new We(o,t?40:14,-Math.PI)}function Ao(){return new We([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.013,1.05],[.013,2.45]].map(([t,e])=>new ce(t,e)),18)}async function ba(t){let e=t.querySelector(".paper-lights"),o=innerWidth*innerHeight*devicePixelRatio**2<34e5,a=e.getContext("webgl2",{alpha:!0,antialias:o,powerPreference:"low-power"});if(!a)return;let i=new Dt({canvas:e,context:a,alpha:!0,antialias:o}),s=new oe,p=new Ve(42,1,.06,68),m=new et({color:3282451,roughness:.27,metalness:.4}),d=new tt(7471103,4),g=new tt(16752472,4.2);d.position.set(-4,3,-2),g.position.set(3,5,3),s.add(d,g,new zt(16762790,.5)),s.fog=new xt(530974,.054);let c=await io(s,i);await new Promise(D=>setTimeout(D,0));let f=no(!0),v=no(!1),x=ro(!0),w=ro(!1),T=Co(),k=Ao(),u=new Ge,r=new bt(T);r.scale.set(3.35,3.8,1),r.position.z=-.12,u.add(new I(f,x),new I(k,m),r);let n=new I(v,x);n.layers.set(1),u.add(n),s.add(u);let l=new et({color:11494192,metalness:.63,roughness:.36}),h=new St(.343,.008,8,56);for(let D of[-.905,.912]){let _=new I(h,l);_.rotation.x=Math.PI/2,_.position.y=D,u.add(_)}let b=22,y=new de(v,w,b),z=new We([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.019,.96],[.019,2.54]].map(([D,_])=>new ce(D,_)),10),V=new de(z,new _e({color:2297614}),b),M=new de(new $(1,1),new _e({map:T.map,blending:xe,depthWrite:!1,transparent:!0,opacity:.55}),b),S=new ut;function q(D){let _=0;for(let F=0;F<12;F++)for(let O of[-1,1]){if(O===1&&(F===4||F===5))continue;let K=8-F*2.7+O*.44;S.position.set(O*1.98,2.31+.12*Math.cos(F),K);let H=.35+.095*Math.sin(F*9.3+O);S.scale.setScalar(H),S.rotation.z=.112*Math.sin(13*D+K*.51+O)+.024*Math.sin(28*D+F),S.position.x+=2.54*H*Math.sin(S.rotation.z),S.position.y+=2.54*H*(1-Math.cos(S.rotation.z)),S.updateMatrix(),y.setMatrixAt(_,S.matrix),V.setMatrixAt(_,S.matrix),S.scale.multiplyScalar(4.4),S.position.z+=.08,S.updateMatrix(),M.setMatrixAt(_,S.matrix),_++}for(let F of[y,V,M])F.instanceMatrix.needsUpdate=!0}q(0),y.layers.enable(1),s.add(y,V,M);let E=new ae,P=[];for(let D=1;D<=1150;D++){let _=2.16*Math.sin(D*717),F=5*(D*.4139%1),O=9-41*(D*.618%1);P.push(_,F,O,_,F,O)}E.setAttribute("position",new De(P,3));let N=new wt(E,new U({transparent:!0,depthWrite:!1,blending:xe,uniforms:{travel:{value:0}},vertexShader:`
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
       `}));s.add(N);let G,Y,C=0,L=-1,R=!0,j=D=>(D=Math.min(1,Math.max(0,D)),D*D*(3-2*D));Nt(e,p,t);let W=Gt(i,c,p,e,()=>{Number(t.dataset.travel)>.8&&(L=-1,ne())}),ve=0,he=0,Z=!1;function be(D,_){G=D,Y=_;let F=D<=720||matchMedia("(pointer:coarse)").matches,O=!F&&D*devicePixelRatio>=1920&&!Z,K=F?Z?53e4:81e4:O?3840*2160:146e4,H=Math.min(F?1.58:O?2:1.55,devicePixelRatio,Math.sqrt(K/(D*_)))*(Z?.76:1);i.setDrawingBufferSize(D,_,H),c.resize(e.width,e.height,F||Z),e.dataset.quality=Z?"eco":F?"compact":"full"}let me=0,re=0,X=0,te=null,ue=0,Me=!1,ye={time:0,car:0,power:0};c.living=ye,new IntersectionObserver(([D])=>{Me=D.isIntersecting,Me?(re=0,ne()):clearTimeout(me)}).observe(e);function so(){L=-1,ne()}document.addEventListener("vinyl-state",so);function Xe(D,_=!1){if(clearTimeout(me),C=0,!R||document.hidden)return;let F=e.clientWidth,O=e.clientHeight,K=Number(t.dataset.travel||0)||(_?.001:0);if(!F||!O||K===0||!document.body.classList.contains("play"))return;(F!==G||O!==Y)&&(be(F,O),L=-1,ve=0);let H=Number(t.dataset.walk??-1),ke=Ee(H),Le=L===K,st=H<0?K<.956:ke%2===1,lt=!st&&ke===0,Ue=Me&&H<24.9-.45&&(st||lt||ke===2||ke===4||ke===10||ke===8&&document.body.dataset.sound==="on");if(Le&&!Ue)return;Ue&&(me=setTimeout(ne,Le?Z||F<=720?58:36:205));let lo=re?Math.min(.22,Math.max(0,(D-re)/1e3)):0;if(re=D,X+=lo,ye.time=X,ye.idle=Le?Math.max(0,(D-ve)/1e3):0,lt&&Ue){if(ue||(ue=X+1.6+Math.random()*1.1),X>=ue){let se=2.3+Math.random()*1.75;te={start:X,duration:se,direction:Math.random()<.72?1:-1},ue=X+se+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:te}))}if(te){let se=(X-te.start)/te.duration;ye.direction=te.direction,ye.car=te.direction===1?-5.4+13.4*se:6.4-13.4*se,ye.power=j(se/.15)*(1-j((se-.77)/.23))}}else ye.power=ue=0,te=null;e.dataset.slider&&(e.dataset.slider="");let Je=D-ve;Je>=90&&(he=0),!Le&&!Z&&Je<90&&ve>0&&(he=Math.max(0,he+(Je>29?1:-.7)),he>=6&&(Z=!0,be(F,O))),L=K,Le||(ve=D);let Ie=F<=720,co=F/O;p.aspect=co,K>1.3&&W.prepare(H);let Ne=H>=0?qe(H):K;if((H>=0?Ee(H)%2:K<.956)&&(u.position.set(1.33,1.87,-5),u.rotation.z=.0456*Math.sin(Ne*10.8+X*.93),u.position.x+=Math.sin(u.rotation.z)*2.37,u.rotation.y=(Ie?-.04:-.32)+.49*(1-j(Ne/.735))-j((Ne-.82)/.136)*.35,N.material.uniforms.travel.value=X*.91,q(Ne+X*.049)),H>=0){let se=W.paint(H,Ie,D,Ue);e.classList.toggle("inside",H<Vt[0]&&!!se),e.classList.toggle("shop-still",!se),e.classList.add("painted");return}e.classList.remove("shop-still");let fo=He(p,K,Ie),po=W.firstDoor(K,Ie,fo);e.classList.toggle("inside",!!po),e.classList.add("painted")}function ne(){C||(C=requestAnimationFrame(Xe))}e.addEventListener("webglcontextlost",D=>{D.preventDefault(),R=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{L=-1,R=!0,ne()}),p.position.set(0,1.41,9),p.layers.enable(1),await Promise.all([i.compileAsync(s,p),c.warm(p)]),p.layers.disable(1),c.prepareBar(p).then(()=>{e.dataset.bar="ready",L=-1,ne()}).catch(D=>{console.warn("Bar fallback",D)}),Number(t.dataset.travel)||(await new Promise(D=>requestAnimationFrame(D)),Xe(performance.now(),!0),ve=0),t.addEventListener("travel",()=>{C||Xe(performance.now())}),window.addEventListener("resize",ne),document.addEventListener("visibilitychange",ne),document.addEventListener("motion",()=>{L=-1,ne()}),ne()}export{ba as enterAlley};
