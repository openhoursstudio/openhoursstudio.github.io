import{a as ge,c as be,d as Te,e as Me,f as Oe,g as Ye}from"./shared-RHZUWA7I.js";import{A as W,D as lt,F as B,G as We,H as we,I as ct,J as Ue,K as ft,L as dt,M as pt,a as le,b as Se,c as Pe,d as ot,e as ce,f as pe,g as De,h as Ne,i as ve,j as Ge,k as at,l as rt,m as he,n as G,o as it,p as O,q as nt,r as Y,s as Ce,w as st,z as Ve}from"./shared-GWJNXFGO.js";import{Ha as Qe,Hb as et,fa as de,h as He,hc as je,i as ke,ic as te,kc as L,l as J,la as Ie,mc as _,na as Xe,o as Ke,oa as Je,pc as tt,rc as me,sa as ze,v as $e,yb as ae,z as Ze}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";var Le=new L,ye=new Float32Array(8);function _e(t,e,o){let a=0;for(;a<t.length-2&&e>t[a+1][0];)a++;let i=t[a],n=t[a+1],c=t[a-1]||i,m=t[a+2]||n,p=n[0]-i[0],h=Math.min(1,Math.max(0,(e-i[0])/p));for(let M=1;M<=8;M++){let k=(n[M]-c[M])*p/(n[0]-c[0]),b=(m[M]-i[M])*p/(m[0]-i[0]);ye[M-1]=i[M]+(n[M]-i[M])*h*h*(3-2*h)+h*(1-h)*(k*(1-h)-b*h)}o.position.fromArray(ye);let f=Math.sin(Math.PI*Math.min(1,Math.max(0,(e-t[0][0])/(t[t.length-1][0]-t[0][0])))),u=e*46.1,w=.008*f*Math.sin(u);return o.position.x+=w,o.position.y+=f*(.003*Math.cos(2*u)+.002*Math.sin(23*e)),Le.fromArray(ye,3),Le.x+=w*.36,o.lookAt(Le),o.rotateZ(ye[7]+.0018*f*Math.sin(u-.4)),o.fov=ye[6],o.updateProjectionMatrix(),o.position.distanceTo(Le)}var vt=t=>[[0,.45,4.76,10.64,-.4,1.04,3.8,56,-.11],[.115,.16,2.38,7.88,-.34,1.64,1.39,53,-.043],[.188,.02,1.49,5.84,-1.32,1.37,2.14,52,.024],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47,.04],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42,.017],[.389,-.49,1.13,3.11,-1.52,1.05,1.23,54,-.036],[.468,.09,.43,2.48,-.07,.15,-.43,54,-.058],[.538,.28,.39,1.92,.16,.48,-2.14,49,-.034],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47,.015],[.735,t?1.19:.035,t?.86:1.75,t?1.45:-.64,t?1.32:.035,t?.86:1.75,-5,43,0],[.815,t?1.34:.14,t?.82:1.84,t?1.31:-.93,t?1.32:.14,t?.82:1.84,-5,42,0],[.875,t?1.21:.39,t?1.03:1.78,t?.87:-1.64,t?1.56:1.12,1.55,-4.9,42,-.017],[.956,1.34,1.57,-2.47,2.92,1.45,-4.04,48,-.008]],ht=t=>[[.956,1.56,1.71,3.46,3.44,1.64,.09,t?63:58,.003],[1.093,1.35,1.605,2.85,3.36,1.71,.06,t?61:54,-.013],[1.177,.98,1.514,2.57,t?3.16:2.87,1.65,.09,t?58:51,-.008],[1.244,.42,1.46,2.46,t?2.54:2.12,1.59,-.035,t?56:51,.004],[1.341,-.653,1.519,2.38,.69,1.4,-.31,t?55:52,.014],[1.408,-.952,1.533,2.2,.08,1.33,-.294,t?54:51,.008],[1.477,-.611,1.464,1.61,.22,1.236,.09,t?52:47,-.004],[1.536,-.14,1.363,.979,.266,1.151,.178,t?48:41,-.012],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38,-.008],[1.61,.182,1.277,t?1.043:.79,t?.439:.471,1.147,.197,t?56:38,.001],[1.636,.306,1.247,t?.917:.786,t?.593:.625,1.165,.165,t?52:38,.005],[1.661,.423,1.232,.784,t?.666:.735,1.179,.147,t?48:38,.006],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37,0],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42,-.006],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49,0],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51,0]],Gt=[[vt(!1),ht(!1)],[vt(!0),ht(!0)]];function Re(t,e,o){return _e(Gt[+o][+(e>=.956)],e,t)}function mt(t,e,o){let a=new L,i=new L,n=new dt,c=new L(-2.39,.148,2.72),m=new L(.958016,0,.286715),p=new Ge().setFromNormalAndCoplanarPoint(m,c.clone().addScaledVector(m,.483)),h=new Ge(new L(0,0,1),-1.691),f=new Ne(new L(.32,.969,.33),.117),u=new Ne(new L(0,.049,0),.084),w=(M,k=0)=>document.dispatchEvent(new CustomEvent("shop-"+M,{detail:k}));document.addEventListener("click",M=>{if(M.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!o.closest(".night-run"))return;let k=t.getBoundingClientRect(),b=(M.clientX-k.left)/k.width,y=(M.clientY-k.top)/k.height;if(b<0||b>1||y<0||y>1)return;n.setFromCamera({x:b*2-1,y:1-2*y},e);let v=n.ray,r=+o.dataset.travel,s=+o.dataset.walk;if(r>.222&&r<.36&&v.intersectPlane(p,a)){i.copy(a).sub(c);let l=Math.round((.286715*i.x-.958016*i.z)/.109)+4,d=Math.floor((i.y-.958)/.291);l>=0&&l<9&&d>=0&&d<3&&w("drink",1+(d*3+Math.floor(l/2))%4)}else if(s>3.83&&s<4.2&&v.intersectPlane(h,a)){let l=Math.round((a.x+1.213)/.306),d=Math.round((1.558-a.y)/.113);d>=0&&d<5&&l>=0&&l<2&&w("dish",d*2+l)}else s>4.44&&s<5.55&&v.intersectsSphere(f)?w("queue"):s>8.85&&s<9.96&&v.intersectsSphere(u)?w("stamp"):s>2.96&&s<3.36&&b>.1&&b<.9?w("door",1):s>7.38&&s<7.76&&b>.1&&b<.9&&w("door",2)})}function Wt(t){let e=document.createElement("canvas");e.height=e.width=512;let o=e.getContext("2d");o.translate(256,256);for(let[a,i]of[[225,5],[208,2]])o.beginPath(),o.arc(0,0,a,0,Math.PI*2),o.strokeStyle="#fff3d4",o.lineWidth=i,o.stroke();return t?(o.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff3d4",o.fillText(t,0,9),new Y(e)):(o.scale(4.63,4.63),o.translate(-32,-29),o.fillStyle="#fff3d4",o.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),o.beginPath(),o.arc(32,41,5,0,Math.PI*2),o.fillStyle="#ff352e",o.fill(),new Y(e))}function ue(t,e,o,a=[1,1,1]){let i=new ce,n={mark:{value:Wt(o)},tint:{value:new L(...a)},grain:{value:e},ratio:{value:1},t:{value:0}},c=new B({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:`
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
  `}),m=new W(1,1,58,18);c.side=ke;let p=new O(m,c,2);return p.frustumCulled=!1,i.add(p),{warm(h){return t.compileAsync(i,h)},paint(h,f,u=!1){f<=.846||(n.t.value=f,n.ratio.value=h.aspect,t.autoClear=u,t.render(i,h),t.autoClear=!0)}}}function ut(t,e){let o=new ct(-4,4,22,-22,.1,39);o.position.set(-4.3,19,-3.8),o.up.set(0,0,-1),o.lookAt(0,0,-10),o.layers.set(2),o.updateMatrixWorld();let a=new Ce(1,1,ze);a.minFilter=a.magFilter=Ie,a.compareFunction=et;let i=new le(1,1,{depthTexture:a}),n=new he({side:ke,colorWrite:!1}),c=!0;return e.domElement.addEventListener("webglcontextrestored",()=>{c=!0}),{uniforms:{shadeMap:{value:a},lightVP:{value:new _().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)},lightTexel:{value:new te},travel:{value:0}},invalidate(){c=!0},bake(m){if(!c)return;let p=m?384:704,h=m?1536:2816;i.setSize(p,h),this.uniforms.lightTexel.value.set(1/p,1/h),t.overrideMaterial=n;try{e.setRenderTarget(i),e.render(t,o),c=!1}finally{e.setRenderTarget(null),t.overrideMaterial=null}}}}var xt=`
 uniform highp sampler2DShadow shadeMap;
 uniform mat4 lightVP;
 uniform vec2 lightTexel;
 uniform float travel;
 float visibility(vec3 p){
   vec3 q=(lightVP*vec4(p,1.)).xyz*.5+.5;
   q.z-=.00055;
   vec2 r=lightTexel*.8;
   return (texture(shadeMap,q+vec3(r,0.))+
           texture(shadeMap,q-vec3(r,0.))+
           texture(shadeMap,q+vec3(-r.x,r.y,0.))+
           texture(shadeMap,q+vec3(r.x,-r.y,0.)))*.25;
 }
 vec3 lampCentre(){
   return vec3(1.33+.108*sin(travel*10.8),1.87,-5.);
 }
`;function Ae(){let e=new Float32Array(65536),o=127,a=(c,m,p)=>c+(m-c)*p,i=c=>c*c*(3-2*c);for(let c=4;c<=128;c*=2){let m=Float32Array.from({length:c*c},()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296-.5),p=(f,u)=>m[u%c*c+f%c],h=Math.pow(4/c,.74);for(let f=0;f<256;f++){let u=f*c/256,w=Math.floor(u),M=i(u-w);for(let k=0;k<256;k++){let b=k*c/256,y=Math.floor(b),v=i(b-y);e[f*256+k]+=h*a(a(p(y,w),p(y+1,w),v),a(p(y,w+1),p(y+1,w+1),v),M)}}}let n=new it(Uint8Array.from(e,c=>Math.min(255,Math.max(0,128+c*174))),256,256,Qe);return n.generateMipmaps=!0,n.minFilter=Je,n.magFilter=Ie,n.wrapS=n.wrapT=de,n.needsUpdate=!0,n}function gt(t,e){let o=[[-1.85,.89,2.4],[1.84,.85,-2.62],[-1.8,1.05,-6.8],[1.67,.88,-10.65],[-1.64,.8,-14]],a=new B({uniforms:{noise:{value:t},travel:e},transparent:!0,blending:J,depthWrite:!1,vertexShader:`
    uniform float travel;
    varying vec2 st;
    varying float side,strength;
    void main(){
      vec4 w=instanceMatrix*vec4(position,1.);
      vec4 mv=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
      side=sign(instanceMatrix[3].x);
      strength=smoothstep(.35,2.4,-mv.z);
      st=uv;
      float breeze=sin(uv.y*3.+travel*12.+w.z);
      mv.x+=position.x-.43*side*uv.y+.23*breeze*uv.y;
      mv.y+=position.y;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec2 st;
    varying float side,strength;
    uniform sampler2D noise;
    uniform float travel;
    void main(){
     vec2 v=st*vec2(.7,.57)-vec2(.085,.61)*travel;
     float curl=texture2D(noise,v).r;
     float trail=texture2D(noise,v*1.94+curl*.34+vec2(.14,-.27)*travel).r;
     float u=(st.x-.5+(curl-.5)*.24*st.y)/(.06+.36*st.y);
     float plume=exp(-u*u*1.7)*smoothstep(0.,.16,st.y)*(1.-smoothstep(.3,1.,st.y));
     float density=plume*strength*smoothstep(.22,.86,trail*.65+curl*.55);
     gl_FragColor=vec4(side>0.?vec3(.99,.52,.32):vec3(.54,.87,1.),density*.36);
    }`}),i=new O(new W(1.76,1.76),a,o.length);return o.forEach((n,c)=>i.setMatrixAt(c,new _().makeTranslation(...n))),i}var Ut=[[[0,1.53,1.52,-3.69,2.77,1.64,-4.21,56,.007],[.24,.46,1.46,-3.09,2.18,1.77,-4.85,59,-.022],[.48,-.1,1.33,-4.43,-.29,1.76,-9.6,57,-.009],[.72,-.06,1.39,-6.32,-2.39,1.92,-7.59,61,.021],[.87,-.64,1.56,-7.07,-2.56,1.87,-7.4,64,.009],[1,-1.73,1.62,-7.37,-2.56,1.69,-7.4,58,0]],[[0,-1.73,1.62,-7.37,-2.56,1.69,-7.4,58,0],[.24,-.24,1.48,-7.22,-2.48,1.86,-7.49,62,.014],[.44,.13,1.32,-8.56,-.1,1.57,-13.6,52,.019],[.63,-.24,.96,-11.86,1.22,1.46,-15.09,55,-.014],[.84,.19,1.53,-14.02,2.56,1.92,-14.42,61,-.019],[1,1.73,1.62,-14.37,2.56,1.69,-14.42,58,0]],[[0,1.73,1.62,-14.37,2.56,1.69,-14.42,58,0],[.3,.64,1.36,-14.11,2.52,1.95,-14.69,62,-.016],[.6,0,1.19,-14.88,.18,2.08,-19.2,57,.019],[1,-.05,1.45,-17.24,0,3.8,-19.71,60,0]]];function wt(t,e,o,a,i){let n=Ae(),c=ue(t,n),m=ue(t,n,"\u9EBA",[4.6,.47,.21]),p=ue(t,n,"\u6953",[.46,1.32,.82]),h=[c,m,m,p,p],f={},u=()=>new Promise(b=>window.requestIdleCallback?requestIdleCallback(b,{timeout:350}):setTimeout(b,30)),w=!1;async function M(){if(!w){w=!0;for(let b of[2,4])try{let y=b===2?(await import("./shared-HI2ED4T3.js")).hotaru:(await import("./shared-GO6O6ZTZ.js")).kaede;await u();let v=await y(u),r=o.clone();v.pose(r,.45,a.clientWidth<=720),await t.compileAsync(v.scene,r),f[b]=v,a.dataset[b===2?"hotaru":"kaede"]="ready",i()}catch(y){console.warn("Using shop still",y)}}}function k(b,y){let v=Me(b),r=Oe(b,v),s=!0;if(v===0){let l=2.13-.19*be(r,0,.62)+.19*be(r,.62,1),d=Re(o,l,y);s=e.paint(o,l,d)}else if(v%2){let l=_e(Ut[(v-1)/2],r,o);y&&(o.fov+=7,o.updateProjectionMatrix()),e.paint(o,Te(b),l,be(b,3.8,11.8))}else f[v]?(f[v].pose(o,v===2?Ye(r):r,y),t.render(f[v].scene,o)):(t.clear(),s=!1);for(let l=0;l<ge.length;l++){let d=b-ge[l];if(Math.abs(d)>.39)continue;let g=(l%2?1:-1)*d;h[l].paint(o,.958+g*(g<0?.342:.59))}return s}return{prepare:M,paint:k}}var Be=`
uniform vec2 car;
vec3 windowLight(vec3 world){
  float dz=world.z-car.x;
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
  float ray=p.z-car.x-.63*reach;
  return car.y*exp(-ray*ray*.88)*grid*vec3(.34,.69,1.)/(1.+.62*reach);
}
`;function yt(t){let e=new O(new W(1,1,11,7),new B({uniforms:{time:t.time,noise:t.noise,printMap:t.printMap,car:t.car},transparent:!0,depthWrite:!1,blending:Ke,blendSrc:$e,blendDst:Ze,vertexShader:`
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
      ${Be}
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
      }`}),15);for(let o=0;o<7;o++)e.setMatrixAt(o,new _().makeTranslation(3.355,2.911,-1.85+.93*o));[.255,-1.37,1.454].forEach((o,a)=>e.setMatrixAt(7+a,new _().makeTranslation(o,1.082,.21)));for(let o=0;o<5;o++)e.setMatrixAt(o+10,new _().makeTranslation((o-2)*1.32,1.28+.095*(o%2),-.43));return e.frustumCulled=!1,e}var bt=`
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
  if(kind==6.) {
    vec2 coord=mix(uv,p.xz,step(.83,normal.y));
    float pores=texture2D(noise,coord*38.).r;
    float froth=texture2D(noise,coord*9.).r;
    vec3 ivory=mix(vec3(.86,.61,.35),vec3(1.,.96,.84),smoothstep(1.23,1.258,p.y));
    float micro=smoothstep(.22,.62,texture2D(noise,coord*128.).r);
    return ivory*(.67+.12*pores+.15*froth+.1*normal.y-.23*border+.1*micro)+shine*.28;
  }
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
    return baseGlass+.62*shine+.17*reflection+groove*vec3(.27,.2,.1)+vec3(.04,.04,.05);
  }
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
  return c+shine*(.51-.34*ink)+F*vec3(.24,.28,.32);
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
`;function Tt(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),o=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((i,n)=>{e.save(),e.translate(n%4*256,Math.floor(n/4)*256),e.fillStyle=o[n]||(n===12?"#a50009":n===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let m=[1,2,4,5,12,13].includes(n)?"#fff4d8":"#210f0e";if(e.fillStyle=m,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=n===0?"#ab6814":m,e.lineWidth=2,e.strokeRect(7,7,242,242),n>=12)e.font=n===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,n===12?2.1:5),e.fillText(i,128,n===12?62:26);else if(n===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(i,128,79),e.fillStyle=m,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let p=i.length;e.scale(n>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/p))+'px "Yu Mincho",serif',[...i].forEach((h,f)=>e.fillText(h,n>7?68:128,107+(f-(p-1)/2)*(176/p))),e.font="bold 16px serif",e.fillText(n>7?"\u30FB":"\u6771 \u4EAC",n>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let i of[94,105])e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}async function _t(){let t=await fetch("assets/bh/yoi.bin");if(!t.ok)throw Error("Bar model unavailable");let e=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=new DataView(e);if(o.getUint32(0)!==1498368305)throw Error("Invalid model");let a=4,i=0,n=(m=1)=>{let p=0,h=0;for(let y=0,v=a;y<m;y++){let r=o.getUint32(v,!0),s=o.getUint32(v+4,!0);if(v+=8+r*16+s*4,v>e.byteLength)throw Error("Truncated Yoi batch");p+=r,h+=s}let f=new Uint32Array(h),u=new ve,w=new Float32Array(p*3),M=new Int8Array(p*3),k=new Uint8Array(p*2),b=new Uint8Array(p*4);for(let y=0,v=0,r=0;y<m;y++){let s=o.getUint32(a,!0),l=o.getUint32(a+4,!0);a+=8,y===1&&(i=r);for(let g=v;g<v+s;g++,a+=16){for(let x=0;x<3;x++)w[g*3+x]=o.getInt16(a+2*x,!0)/4e3,M[g*3+x]=o.getInt8(a+6+x);for(let x=0;x<2;x++)k[g*2+x]=o.getUint8(a+9+x);for(let x=0;x<4;x++)b[g*4+x]=o.getUint8(a+11+x)}let d=new Uint32Array(e,a,l);if(v===0)f.set(d);else for(let g=0;g<l;g++)f[r+g]=d[g]+v;a+=l*4,r+=l,v+=s}return u.setAttribute("position",new pe(w,3)),u.setAttribute("normal",new pe(M,3,!0)),u.setAttribute("uv",new pe(k,2,!0)),u.setAttribute("ink",new pe(b,4)),u.setIndex(new pe(f,1)),u.computeBoundingSphere(),u},c=[n(),n(),n(2),i];if(a!==e.byteLength)throw Error("Bad batch lengths");return c}function qt(){let t=new Y(Tt());return t.anisotropy=4,t}var Mt=`
attribute vec4 ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Ot=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${bt}
${Be}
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
       float body=smoothstep(.0,.44,car.x-p.z)*(1.-smoothstep(3.55,4.,car.x-p.z));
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
}`,Yt=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap;
${Be}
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
}`,Ht=`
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
}`;async function kt(t,e){let[[o,a,i,n],c,m]=await Promise.all([_t(),new we().loadAsync("assets/bh/counter-light.webp"),new we().loadAsync("assets/bh/counter-shadow.webp")]);c.wrapS=de;let p={panorama:{value:c},compact:{value:!1},noise:{value:e},printMap:{value:qt()},car:{value:new te},time:{value:0},mirror:{value:!1}};function h(P){return new B({uniforms:{...p,outside:{value:P}},vertexShader:Mt,fragmentShader:Ot})}let f=new G(o,h(!0));f.layers.enable(1),f.layers.enable(2);let u=new ce,w=new ce,M=new le(1,1),k=new le(1,1,{depthTexture:new Ce(1,1,ze)});k.texture.generateMipmaps=!0,k.texture.minFilter=Xe;let b=Array.from({length:5},()=>new L),y=new me;y.layers.set(1);let v=new _,r=new L,s=h(!1),l=new G(i,s);l.layers.enable(1);let d=new G(a,new B({uniforms:{noise:{value:e},reflected:{value:M.texture},lightMap:{value:m},car:p.car,reflectionVP:{value:v}},vertexShader:Mt,fragmentShader:Yt})),g=yt(p);u.add(l,d,g);let x={lamps:{value:b},plate:{value:k.texture},zBuffer:{value:k.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new te},compact:{value:!1}},S=new G(new W(2,2),new B({uniforms:x,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ht}));return S.frustumCulled=!1,w.add(S),{vending:f,warm(P){return Promise.all([t.compileAsync(u,P),t.compileAsync(w,P)])},resize(P,D,q){let K=q?.29:.42;M.setSize(Math.ceil(P*K),Math.ceil(D*K)),k.setSize(P,D),x.compact.value=p.compact.value=q,x.pixel.value.set(1/P,1/D)},paint(P,D,q){p.time.value=D,g.count=p.compact.value?10:15;let K=(D-1.157)*54;p.car.value.set(K,je.smoothstep(D,1.05,1.116)*(1-je.smoothstep(D,1.255,1.32))),x.focus.value=q,x.near.value=P.near,x.far.value=P.far,P.updateMatrixWorld();for(let H=0;H<b.length;H++){let T=b[H].set((H-2)*1.32,2.11+H%2*.095,-.43),N=T.distanceTo(P.position);T.project(P),T.z>1?T.set(-4,-4,30):T.set(T.x*.5+.5,T.y*.5+.5,2.3*N/P.projectionMatrix.elements[5])}y.position.copy(P.position),y.position.y=2.06-P.position.y,P.getWorldDirection(r),r.y*=-1,y.lookAt(r.add(y.position)),y.projectionMatrix.copy(P.projectionMatrix),y.updateMatrixWorld(),v.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),p.mirror.value=!0,t.setRenderTarget(M),i.setDrawRange(n,i.index.count-n),t.render(u,y),i.setDrawRange(0,i.index.count),p.mirror.value=!1,t.setRenderTarget(k),t.render(u,P),t.setRenderTarget(null),t.render(w,P)}}}var zt=xt+`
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
`;function St(t,e,o,a,i,n){return new B({uniforms:{...i,noise:{value:a},shops:{value:t},signs:{value:e},grain:{value:o},decals:{value:n}},vertexColors:!0,vertexShader:`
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
    }`,fragmentShader:zt+`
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
    }`})}function Pt(t,e){let o=new Se,a=new st(1.69,3.54,24,1,!1);for(let[i,n]of t){let c=new B({transparent:!0,blending:J,side:He,depthWrite:!1,uniforms:{source:{value:new L(i,3.58,n)},grain:{value:e},compact:{value:!1}},vertexShader:`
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
    }`}),m=new G(a,c);m.position.set(i,1.81,n),o.add(m)}return o}function Dt(t,e,o,a,i,n,c,m,p){let h=new me,f=ue(e,o),u,w;h.layers.set(1),t.traverse(r=>r.layers.enable(1));let M=new le(1,1,{depthBuffer:!0,generateMipmaps:!1}),k=new _,b={pavement:{value:o},iron:{value:m},image:{value:M.texture},mirrorVP:{value:k},...n.uniforms,noise:{value:c},compact:{value:!1}},y=new B({uniforms:b,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:zt+`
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
     vec2 reliefUV=clamp(lid*vec2(.64,-1.28)+vec2(.25,.5),vec2(.006),vec2(.494,.994));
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
   }`}),v=new G(new W(6.6,49),y);return v.rotation.x=-Math.PI*.5,v.position.z=-10,t.add(v),{warm:f.warm,async prepareBar(r){let s=await kt(e,c);await s.warm(r.clone()),w&&s.resize(...w),t.add(s.vending,p),n.invalidate(),u=s},resize(r,s,l){w=[r,s,l],u?.resize(...w);let d=l?.29:.43;M.setSize(Math.max(96,Math.round(r*d)),Math.max(128,Math.round(s*d))),b.compact.value=l;for(let g of i.children)g.material.uniforms.compact.value=l},paint(r,s,l,d=0){if(s>=.956)return u&&u.paint(r,s,l),(s<=1.17||!u)&&f.paint(r,s,!u),!!u;n.bake(b.compact.value),b.travel.value=s,b.dawn.value=d,h.position.copy(r.position),h.position.y*=-1,h.rotation.set(-r.rotation.x,r.rotation.y,-r.rotation.z,r.rotation.order),h.projectionMatrix.copy(r.projectionMatrix),h.updateMatrixWorld(),k.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),v.visible=a.visible=i.visible=!1,e.setRenderTarget(M),e.render(t,h),e.setRenderTarget(null),v.visible=a.visible=i.visible=!0,e.render(t,r),f.paint(r,s)}}}function Kt(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(o,a,i)=>{t.strokeStyle=i,t.lineWidth=a,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let o=0;o<30;o++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",o%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),o%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let o of[-190,190])t.fillStyle="#151515",t.fillRect(o-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(o-13,-3,26,6);t.restore()}function Ct(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");Kt(e),e.textAlign="center",e.textBaseline="middle";for(let a of[!1,!0]){let i=a?96:0;e.fillStyle=a?"#083637":"#b01009",e.fillRect(512,i,512,96),e.strokeStyle=e.fillStyle=a?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,i+7,496,82),e.font=a?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(a?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,i+50,440);let n=a?768:512;e.fillStyle=a?"#09373c":"#97211c",e.fillRect(n,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...a?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((c,m)=>e.fillText(c,n+(a?96:32)+64*m,261,53));for(let c of[207,316])e.fillRect(n,c,256,2)}for(let a=0;a<4;a++){let i=512+128*a;e.fillStyle=a===0?"#cb1905":"#0048aa",e.fillRect(i,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(a===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",i+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][a],i+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);let o=new Y(t);return o.colorSpace=ae,o.anisotropy=2,o}var fe=(t,e,o,a)=>[(t+1)/1024,1-(e+a-1)/512,(t+o-1)/1024,1-(e+1)/512];function Vt(t,e,o,a){let i=o>0,n=(m,p,h,f,u,w)=>{let M=o*h,k=a+o*(m-f*.5),b=k+o*f;t.face([M,p,k],[M,p,b],[M,p+u,b],[M,p+u,k],16777215,5,w)},c=i?6833718:5513499;t.box(o*2.67,2.48,a,.15,.46,2.48,c),n(0,2.271,2.588,2.378,.415,fe(512,i?96:0,512,96)),t.box(o*2.664,.18,a,.68,.06,1.91,8484723);for(let m of[-1,1]){t.box(o*2.64,1.21,a+m*.862,.136,2.1,.097,c),e.box(o*2.675,.44,a+m*.4,.145,.48,.809,c);for(let p=0;p<5;p++)e.box(o*2.666,1.46,a+m*(.063+p*.16),.066,1.55,.023,c);e.rod([o*2.559,.886,a+m*.108],[o*2.559,1.241,a+m*.108],.017,15448425)}t.rod([o*2.491,2.202,a-1.026],[o*2.491,2.202,a+1.026],.027,c);for(let m=0;m<4;m++)n((m-1.5)*.417,1.593+.015*Math.cos(m*4),2.489-.012*m,.404,.622,fe((i?768:512)+m*64,192,64,140))}function Lt(t){let e=(a,i,n)=>[-2.39+.286715*a+.958016*n,.148+i,2.72-.958016*a+.286715*n],o=(a,i,n,c,m,p)=>{let h=a-c*.5,f=a+c*.5;t.face(e(h,i,n),e(f,i,n),e(f,i+m,n),e(h,i+m,n),16777215,6,p)};for(let a=0;a<3;a++){let i=1.008+a*.291;for(let n=0;n<9;n++){let c=(a*3+Math.floor(n/2))%4;o((n-4)*.109,i-.001,.483,.089,.041,fe(512+128*c,332,128,84))}}o(.257,.727,.388,.144,.052,fe(512,416,120,96)),o(-.021,.319,.395,.216,.063,fe(632,416,152,96)),o(-.21,.583,.333,.549,.237,fe(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),o(.404,.736,.39,.01,.038,fe(516,420,9,83));for(let a=0;a<9;a++){let i=.234+a*.032;t.face(e(-.581,i,-.223),e(-.581,i,.151),e(-.581,i+.013,.151),e(-.581,i+.013,-.223),2364181)}return t.finish()}function Rt(t,e,o){let a=new B({uniforms:{dawn:e,noise:{value:o}},vertexShader:`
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
      }`}),i=t(a),n=(p,h,f,u,w,M,k=1,b=1)=>{let y=p-u/2,v=p+u/2;i.face([y,h,f],[v,h,f],[v,h+w,f],[y,h+w,f],16777215,M,[0,0,k,b])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([p,h,f,u],w)=>{n(p,0,h,f,u,1,Math.ceil(f*(w%2?7:10)),Math.ceil(u*(w%2?5:6))),n(p,u,h,f+.021,.026,2),n(p-f*.18,u,h,f*.32,u*.051,2),w%3===0&&(n(p,u,h,.015,.443,2),n(p,u+.44,h,.036,.034,3))}),n(0,0,-46,78,52,0);let m=i.finish();return m.renderOrder=1,m}function Ee(t){let e=[],o=[],a=[],i=[],n=[],c=[];function m(u,w,M,k,b,y=0,v=[0,0,1,1]){let r=e.length/3,[s,l,d,g]=v,x=new L(...u),S=new L(...w).sub(x).cross(new L(...k).sub(x)).normalize();e.push(...u,...w,...M,...k);let P=new Pe(b);for(let D=0;D<4;D++)a.push(P.r,P.g,P.b),n.push(y),i.push(S.x,S.y,S.z);o.push(s,l,d,l,d,g,s,g),c.push(r,r+1,r+2,r,r+2,r+3)}function p(u,w,M,k,b,y,v,r=0){let s=u-k*.5,l=s+k,d=w-b*.5,g=d+b,x=M+y*.5,S=x-y;m([s,d,x],[l,d,x],[l,g,x],[s,g,x],v,r),m([l,d,S],[s,d,S],[s,g,S],[l,g,S],v,r),m([s,d,S],[s,d,x],[s,g,x],[s,g,S],v,r),m([l,d,x],[l,d,S],[l,g,S],[l,g,x],v,r),m([s,g,x],[l,g,x],[l,g,S],[s,g,S],v,r),m([s,d,S],[l,d,S],[l,d,x],[s,d,x],v,r)}function h(u,w,M,k,b=6,y=0){let v=new L(...u),r=new L(...w),s=r.clone().sub(v).normalize(),l=new L(Math.abs(s.y)>.9?1:0,Math.abs(s.y)>.9?0:1,0).cross(s).normalize().multiplyScalar(M),d=s.clone().cross(l),g=(x,S)=>x.clone().addScaledVector(l,Math.cos(2*Math.PI*S/b)).addScaledVector(d,Math.sin(2*Math.PI*S/b)).toArray();for(let x=0;x<b;x++)m(g(v,x),g(v,x+1),g(r,x+1),g(r,x),k,y)}function f(){let u=new ve;for(let[w,M,k]of[["position",e,3],["normal",i,3],["color",a,3],["kind",n,1],["uv",o,2]])u.setAttribute(w,new De(M,k));return u.setIndex(c),u.computeBoundingSphere(),new G(u,t)}return{box:p,rod:h,face:m,finish:f}}function $t(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C"].forEach((i,n)=>{let c=n*128,m=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620"][n],p=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08"][n];e.fillStyle=m,e.fillRect(c,0,128,512),e.fillStyle=p,e.strokeStyle=p,e.lineWidth=2,e.strokeRect(c+8,12,112,488),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let h=Math.min(138,435/i.length);[...i].forEach((f,u)=>{let w=261+(u-(i.length-1)/2)*h;f==="\u30FC"?e.fillRect(c+60,w-31,8,66):e.fillText(f,c+64,w)});for(let f of[34,478])e.fillRect(c+47,f,34,4)});let a=new Y(t);return a.colorSpace=ae,a.anisotropy=2,a}function Zt(t,e){let o=Ee(e),a=Ee(e),{box:i,face:n,rod:c}=o,m=[],p=6041635,h=4149588,f=2503478,u=16750416,w=4848381,M=(v,r,s,l)=>{let d=v;for(let g=1;g<=10;g++){let x=g*.1,S=v.map((P,D)=>P+(r[D]-P)*x-(D===1?4*s*x*(1-x):0));a.rod(d,S,l,1380629,4),d=S}};for(let v of[-1,1]){let r=v;i(r*2.7,.07,-10,.85,.14,46,5656914),i(r*2.1375,.009,-10,.275,.018,46,1251356);for(let s of[2.002,2.127,2.262])i(r*s,.024,-10,.02,.016,46,8426388);for(let s=0;s<72;s++)if(a.box(r*2.7,.146,10-s*.6,.84,.013,.585,6575185),s%7===0)for(let l=0;l<14;l++)a.box(r*2.1375,.023,10.27-s*.6-l*.042,.25,.014,.016,10661289);else a.box(r*2.1375,.021,10-s*.6,.255,.014,.583,7368555);for(let s=0;s<11;s++){let l=8-s*3.85+(r>0?.68:0),d=r*(2.88+.09*Math.sin(s*37)),g=(r>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[s],x=6.2+Math.cos(s*25.8+r)*.7,S=r<0&&s===4||r>0&&s===6;S&&Vt(o,a,r,l),i(d+r*.84,x/2,l,1.66,x,3.83,s%2?4404010:2634552),i(d-r*.03,.25,l,.15,.25,3.8,2431513);let P=l-r*1.82,D=l+r*1.82,q=d-r*.018,K=g%2*.5,H=g<2?.5:0;n([q,.31,P],[q,.31,D],[q,2.77,D],[q,2.77,P],16777215,1,[K+.009,H+.012,K+.49,H+.49]);for(let T of[-1,1])i(d-r*.07,1.66,l+T*1.84,.22,3.3,.14,p),i(d-r*.12,1.5,l+T*1.71,.085,2.72,.05,h);for(let T of[.34,2.74,3.17,x-.18])i(d-r*.12,T,l,.26,.12,3.84,p);if(g!==3){i(d-r*.11,1.01,l,.29,.085,3.52,p),i(d-r*.09,2.41,l,.13,.06,3.56,2692886);for(let T of[-1,0,1])i(d-r*.072,1.7,l+T*1.14,.085,2.06,.049,2299415);if(s<7)for(let T=0;T<18;T++){let N=l-1.6+.183*T;a.box(d-r*.145,.66,N,.085,.6,.07,3742227),g===1&&(T<3||T>14)&&a.box(d-r*.16,1.67,N,.11,1.34,.04,2626061)}}for(let T=0;T<3;T++)i(d-r*(.18+T*.242),3.12-.104*T,l,.32,.115,3.85,f);if(c([d-r*.8,2.86,l-1.92],[d-r*.8,2.86,l+1.92],.056,h),s<8){for(let T=0;T<21;T++)a.rod([d,3.25,l-1.84+T*.183],[d-r*.83,2.9,l-1.84+T*.183],.042,3491145,5);for(let T of[-1,1])a.rod([d-r*.1,2.33,l+1.63*T],[d-r*.63,2.93,l+1.63*T],.048,p,5)}i(d-r*.35,2.79,l,.065,.044,2.96,s%4===0?w:u,3),i(d-r*.028,4.35,l,.05,1.64,2.9,857372);for(let T=0;T<5;T++)i(d-r*.062,4.31,l-1.15+.57*T,.051,1.26,.5,(s+T*2+r)%7===0?16422492:1521220,(s+T*2+r)%7===0?3:0);for(let T=0;T<3;T++)i(d-r*.17,3.65+.19*T,l,.1,.041,3.3,h);if(c([d-r*.21,.19,l-1.53],[d-r*.21,x,l-1.53],.069,h),s<8){let T=r===1&&s===3?2.44:r*(1.85+.22*Math.sin(7*s)),N=r===1&&s===3||r===-1&&s===1?3.72:2.99+.47*Math.sin(12*s+r),$=l-1.12,ee=S?r<0?1:5:r<0&&s===3?4:(s*3+(r===1?3:0))%8;m.push([T,N,$+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232][ee]]),i(T,N,$,.54,1.82,.19,f),n([T-.244,N-.868,$+.097],[T+.244,N-.868,$+.097],[T+.244,N+.868,$+.097],[T-.244,N+.868,$+.097],16777215,2,[(ee+.025)/8,.01,(ee+.975)/8,.99]);for(let C of[-.61,.61])i(r*2.36,N+C,$,1.1,.05,.06,h);if(s%2===0){a.box(d-r*.32,3.76,l+.67,.54,.72,1.12,11183257),a.box(d-r*.6,3.76,l+.6,.025,.56,.81,f);for(let C=0;C<9;C++)a.box(d-r*.62,3.518+C*.06,l+.61,.03,.021,.84,9798775)}if(a.box(d-r*.23,1.58,l+1.53,.24,.41,.32,7499873),(s+r)%3===0&&!S)for(let C=0;C<(r>0?2:3);C++){let A=.32+C*.352,E=r*2.29;a.box(E,A,l+.91,.52,.33,.68,5775384);for(let Z of[-.34,.34]){for(let F=0;F<5;F++)a.box(E-.22+F*.109,A,l+.91+Z,.032,.31,.032,11025446);for(let F of[-.15,.011,.15])a.box(E,A+F,l+.91+Z,.56,.044,.035,11547167)}}else if(s%2===0){let C=r*2.28,A=S?l+1.49:l-.324,E=S?ee:(s+3+r)%8;i(C,.6,A-.18,.34,.89,.34,p),n([C-.135,.25,A],[C+.135,.25,A],[C+.135,.94,A],[C-.135,.94,A],16777215,2,[(E+.02)/8,.01,(E+.98)/8,.99]),s!==2&&m.push([C,.57,A+.05,1.3,1.38,16736530])}if(s>0&&(s+r)%3!==0&&(s+r)%4!==2){let C=r*2.38,A=l+(s%2===0?-1.31:1.18);a.rod([C,.145,A],[C,.463,A],.16,7684136,9),a.rod([C,.409,A],[C,.45,A],.178,10575928,9);for(let E=0;E<10;E++){let Z=[C+.27*Math.cos(4*E),.94+.41*Math.sin(23*E),A+.38*Math.sin(4*E)];a.rod([C,.38,A],Z,.012,3693351,3);for(let F=1;F<=5;F++){let re=17*F+4*E,X=Z[0],ie=Z[1]-.064*F,oe=Z[2],U=.226*Math.cos(re),z=.21*Math.sin(re),R=[X,ie,oe],V=[X+U,ie-.115-.043*Math.cos(E),oe+z],I=[X+U*.5-z*.084,ie+.012*Math.sin(E+F),oe+z*.5+U*.084],j=[X+U*.5+z*.084,ie+.012*Math.sin(E+F),oe+z*.5-U*.084];a.face(R,I,V,j,6526532,4),a.face(R,j,V,I,5075254,4)}}}}}for(let s=0;s<5;s++){let l=5.7-s*7.7+r*1.1;c([r*2.04,0,l],[r*2.04,7.36,l],.086,h,9);for(let d of[.44,.7,.96])a.rod([r*2.04,d,l],[r*2.04,d+.112,l],.089,16761401,10);for(let d of[3.91,5.25,6.8])i(r*2.04,d,l,1.24,.061,.084,h);i(r*1.77,4.61,l,.35,.74,.38,6451833);for(let d=0;d<4;d++){let g=r*(1.59+d*.26),x=4.05+d*.72;M([g,x,l],[g,x,l-7.7],.4+d%2*.34,.016),r>0&&M([g,x,l],[-g,x-.2,l-2.2-d*.28],.47+.12*d,.012)}}}for(let v of[-1,1])c([v*1.93,0,-18.95],[v*1.93,4.76,-18.95],.14,8660760,9),i(v*1.93,.44,-18.95,.38,.88,.38,h),a.rod([v*1.93,2.77,-18.95],[v*1.15,3.54,-18.95],.066,p);i(0,3.62,-18.95,4.48,.18,.28,9511192),i(0,4.2,-18.95,4.68,.37,.31,8987931),i(0,4.44,-18.95,4.8,.14,.49,1385777);for(let v of[-18.8,-24.4]){M([-2.36,3.76,v],[2.36,3.76,v],.41,.016);for(let r=-5;r<=5;r++){let s=r*.397,l=3.12+.41*(s/2.36)**2;c([s,l-.151,v],[s,l+.16,v],.115,r%2?16724747:16751448,8,3),a.box(s,l+.18,v,.12,.098,.12,h),a.box(s,l-.162,v,.12,.034,.12,h),m.push([s,l,v+.13,.93,1.15,r%2?16264717:16746821])}}for(let[v,r]of At)m.push([v,3.58,r+.16,2.9,1.77,6678015]),i(v,3.69,r,.7,.14,.29,h),i(v,3.595,r,.55,.06,.24,12517375,3),c([v,3.73,r],[Math.sign(v)*2.85,4.03,r],.042,h);c([1.33,4.24,-5],[2.93,4.24,-5],.049,h);let k=new O(new W(1,1),new B({transparent:!0,blending:J,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.42*exp(-6.*v)+.15*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),m.length);m.forEach(([v,r,s,l,d,g],x)=>{k.setMatrixAt(x,new _().makeScale(l,d,1).setPosition(v,r,s)),k.setColorAt(x,new Pe(g))}),t.add(k);let b=a.finish(),y=o.finish();return y.layers.enable(2),b.layers.enable(2),t.add(y,b),b}var At=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function Bt(t,e){let o=new we,[a,i]=await Promise.all(["shop-atlas","stone"].map(w=>o.loadAsync("assets/bh/"+w+".webp")));a.colorSpace=ae,a.anisotropy=4,i.wrapS=i.wrapT=de,e.initTexture(a),e.initTexture(i),await new Promise(w=>setTimeout(w,0));let n=ut(t,e),c=Ae();n.uniforms.dawn={value:0},t.add(Rt(Ee,n.uniforms.dawn,c));let m=Ct(),p=St(a,$t(),i,c,n.uniforms,m),h=Zt(t,p),f=Pt(At,i);t.add(f),t.background=new Pe(199958);let u=Dt(t,e,i,h,f,n,c,m,Lt(Ee(p)));return t.add(gt(c,n.uniforms.travel)),u}function Et(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let o=e.getContext("2d");o.scale(e.width/1536,e.height/960);let a=o.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((f,u)=>a.addColorStop(u/6,f)),o.fillStyle=a,o.fillRect(0,0,1536,960);let i=o.createRadialGradient(794,440,0,790,443,412);if(i.addColorStop(0,"#ffbe59ac"),i.addColorStop(1,"#ff280000"),o.fillStyle=i,o.fillRect(0,0,1536,960),o.fillStyle="#230907",o.textAlign="center",o.textBaseline="middle",t){o.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((f,u)=>{o.lineWidth=3,o.strokeStyle="#250905",o.fillText(f,768,302+u*176),o.strokeText(f,768,302+u*176)}),o.font="bold 34px Space,sans-serif",o.fillText("OPEN  HOURS",768,795),o.beginPath(),o.arc(768,148,42,0,Math.PI*2),o.stroke(),o.fillRect(738,126,60,8),o.fillRect(742,145,52,6);for(let f of[-1,1])o.save(),o.translate(768+f*15,132),o.rotate(-f*.12),o.fillRect(-4,0,8,39),o.restore();o.beginPath(),o.arc(768,161,5,0,Math.PI*2),o.fill()}else for(let f=0;f<1536;f+=128)o.fillStyle="#75181360",o.fillRect(f,0,4,960);for(let f=0;f<960;f+=24)o.fillStyle="#3101087f",o.fillRect(0,f,1536,3),o.fillStyle="#ffcc8466",o.fillRect(0,f+3,1536,1.8),o.fillStyle="#40000026",o.fillRect(0,f+18,1536,6);let n=147,c=document.createElement("canvas");c.width=c.height=192;let m=c.getContext("2d"),p=m.createImageData(192,192);for(let f=0;f<p.data.length;f+=4)n=Math.imul(n,1664525)+1013904223>>>0,p.data[f]=p.data[f+1]=p.data[f+2]=n>>>24,p.data[f+3]=255;m.putImageData(p,0,0),o.setTransform(1,0,0,1,0,0),o.globalAlpha=.27,o.globalCompositeOperation="soft-light",o.fillStyle=o.createPattern(c,"repeat"),o.fillRect(0,0,e.width,e.height);let h=new Y(e);return h.colorSpace=ae,h.anisotropy=4,t?new B({uniforms:{paper:{value:h}},vertexShader:`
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
    }`}):new he({map:h})}function Xt(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#ff5028"),o.addColorStop(.4,"#fe161967"),o.addColorStop(1,"#ed0b0200"),e.fillStyle=o,e.fillRect(0,0,128,128);let a=new Y(t);return a.colorSpace=ae,new at({map:a,blending:J,opacity:.66,depthWrite:!1})}function Ft(t){let e=t?120:9,o=[];for(let a=0;a<=e;a++){let i=a/e,n=.356+.235*Math.pow(Math.sin(Math.PI*i),.52)+.0045*Math.cos(i*80*Math.PI);o.push(new te(n,1.68*(i-.5)))}return new Ve(o,t?40:14,-Math.PI)}function Jt(){return new Ve([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.013,1.05],[.013,2.45]].map(([t,e])=>new te(t,e)),18)}async function Ro(t){let e=t.querySelector(".paper-lights"),o=e.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"});if(!o)return;let a=new pt({canvas:e,context:o,alpha:!0,antialias:!1}),i=new ce,n=new me(42,1,.06,68),c=new We({color:3282451,roughness:.27,metalness:.4}),m=new Ue(7471103,4),p=new Ue(16752472,4.2);m.position.set(-4,3,-2),p.position.set(3,5,3),i.add(m,p,new ft(16762790,.5)),i.fog=new ot(530974,.054);let h=await Bt(i,a);await new Promise(z=>setTimeout(z,0));let f=Ft(!0),u=Ft(!1),w=Et(!0),M=Et(!1),k=Xt(),b=Jt(),y=new Se,v=new rt(k);v.scale.set(3.35,3.8,1),v.position.z=-.12,y.add(new G(f,w),new G(b,c),v);let r=new G(u,w);r.layers.set(1),y.add(r),i.add(y);let s=new We({color:11494192,metalness:.63,roughness:.36}),l=new lt(.343,.008,8,56);for(let z of[-.905,.912]){let R=new G(l,s);R.rotation.x=Math.PI/2,R.position.y=z,y.add(R)}let d=22,g=new O(u,M,d),x=new Ve([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.019,.96],[.019,2.54]].map(([z,R])=>new te(z,R)),10),S=new O(x,new he({color:2297614}),d),P=new O(new W(1,1),new he({map:k.map,blending:J,depthWrite:!1,transparent:!0,opacity:.76}),d),D=new tt;function q(z){let R=0;for(let V=0;V<12;V++)for(let I of[-1,1]){if(I===1&&(V===4||V===5))continue;let j=8-V*2.7+I*.44;D.position.set(I*1.98,2.31+.12*Math.cos(V),j);let ne=.35+.095*Math.sin(V*9.3+I);D.scale.setScalar(ne),D.rotation.z=.112*Math.sin(13*z+j*.51+I)+.024*Math.sin(28*z+V),D.position.x+=2.54*ne*Math.sin(D.rotation.z),D.position.y+=2.54*ne*(1-Math.cos(D.rotation.z)),D.updateMatrix(),g.setMatrixAt(R,D.matrix),S.setMatrixAt(R,D.matrix),D.scale.multiplyScalar(4.4),D.position.z+=.08,D.updateMatrix(),P.setMatrixAt(R,D.matrix),R++}for(let V of[g,S,P])V.instanceMatrix.needsUpdate=!0}q(0),g.layers.enable(1),i.add(g,S,P);let K=new ve,H=[];for(let z=1;z<=740;z++){let R=2.16*Math.sin(z*717),V=5*(z*.4139%1),I=8-24*(z*.618%1);H.push(R,V,I,R,V,I)}K.setAttribute("position",new De(H,3));let T=new nt(K,new B({transparent:!0,depthWrite:!1,blending:J,uniforms:{travel:{value:0}},vertexShader:`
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
       `}));i.add(T);let N,$,ee=0,C=-1,A=!0,E=z=>(z=Math.min(1,Math.max(0,z)),z*z*(3-2*z));mt(e,n,t);let Z=wt(a,h,n,e,()=>{Number(t.dataset.walk)>=0&&(C=-1,U())}),F=0,re=0,X=!1;function ie(z,R){N=z,$=R;let V=z<=720||matchMedia("(pointer:coarse)").matches,j=Math.min(V?1.32:1.55,devicePixelRatio,Math.sqrt((V?53e4:146e4)/(z*R)))*(X?.76:1);a.setDrawingBufferSize(z,R,j),h.resize(e.width,e.height,V||X),e.dataset.quality=X?"eco":V?"compact":"full"}function oe(z,R=!1){if(ee=0,!A||document.hidden)return;let V=e.clientWidth,I=e.clientHeight,j=Number(t.dataset.travel||0)||(R?.001:0);if(!V||!I||j===0||!document.body.classList.contains("play")||((V!==N||I!==$)&&(ie(V,I),C=-1,F=0),C===j))return;let ne=z-F;ne>=90&&(re=0),!X&&ne<90&&F>0&&(re=Math.max(0,re+(ne>29?1:-.7)),re>=6&&(X=!0,ie(V,I))),C=j,F=z;let Fe=V<=720,It=V/I;n.aspect=It;let se=Number(t.dataset.walk??-1);j>1.3&&Z.prepare();let xe=se>=0?Te(se):j;if((se>=0?Me(se)%2:j<.956)&&(y.position.set(1.33,1.87,-5),y.rotation.z=.0456*Math.sin(xe*10.8),y.position.x+=Math.sin(y.rotation.z)*2.37,y.rotation.y=(Fe?-.04:-.32)+.49*(1-E(xe/.735))-E((xe-.82)/.136)*.35,T.material.uniforms.travel.value=xe,q(xe)),se>=0){let qe=Z.paint(se,Fe);e.classList.toggle("inside",se<ge[0]&&!!qe),e.classList.toggle("shop-still",!qe),e.classList.add("painted");return}e.classList.remove("shop-still");let jt=Re(n,j,Fe),Nt=h.paint(n,j,jt);e.classList.toggle("inside",!!Nt),e.classList.add("painted")}function U(){ee||(ee=requestAnimationFrame(oe))}e.addEventListener("webglcontextlost",z=>{z.preventDefault(),A=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{C=-1,A=!0,U()}),n.position.set(0,1.41,9),n.layers.enable(1),await Promise.all([a.compileAsync(i,n),h.warm(n)]),n.layers.disable(1),h.prepareBar(n).then(()=>{e.dataset.bar="ready",C=-1,U()}).catch(z=>{console.warn("Bar fallback",z)}),Number(t.dataset.travel)||(await new Promise(z=>requestAnimationFrame(z)),oe(performance.now(),!0),F=0),t.addEventListener("travel",()=>{ee||oe(performance.now())}),window.addEventListener("resize",U),document.addEventListener("visibilitychange",U),document.addEventListener("motion",()=>{C=-1,U()}),U()}export{Ro as enterAlley};
