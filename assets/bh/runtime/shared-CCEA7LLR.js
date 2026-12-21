import{F as P,K as R,N as C,b as q,q as D,s as L,t as A,x as W}from"./shared-F6DYLUTA.js";import{Ha as b,Hb as S,fa as y,i as T,ic as z,l as M,la as d,mc as f,oa as w,sa as F}from"./shared-66JEOQP4.js";function k(s,n){let t=new C(-4,4,22,-22,.1,39);t.position.set(-4.3,19,-3.8),t.up.set(0,0,-1),t.lookAt(0,0,-10),t.layers.set(2),t.updateMatrixWorld();let r=new W(1,1,F);r.minFilter=r.magFilter=d,r.compareFunction=S;let o=new q(1,1,{depthTexture:r}),a=new D({side:T,colorWrite:!1}),e=!0;return n.domElement.addEventListener("webglcontextrestored",()=>{e=!0}),{uniforms:{shadeMap:{value:r},lightVP:{value:new f().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)},lightTexel:{value:new z},travel:{value:0}},invalidate(){e=!0},bake(l){if(!e)return;let i=l?384:704,p=l?1536:2816;o.setSize(i,p),this.uniforms.lightTexel.value.set(1/i,1/p),s.overrideMaterial=a;try{n.setRenderTarget(o),n.render(s,t),e=!1}finally{n.setRenderTarget(null),s.overrideMaterial=null}}}}var U=`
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
`;function j(){let n=new Float32Array(65536),t=127,r=(e,l,i)=>e+(l-e)*i,o=e=>e*e*(3-2*e);for(let e=4;e<=128;e*=2){let l=Float32Array.from({length:e*e},()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5),i=(u,m)=>l[m%e*e+u%e],p=Math.pow(4/e,.74);for(let u=0;u<256;u++){let m=u*e/256,v=Math.floor(m),E=o(m-v);for(let h=0;h<256;h++){let x=h*e/256,c=Math.floor(x),g=o(x-c);n[u*256+h]+=p*r(r(i(c,v),i(c+1,v),g),r(i(c,v+1),i(c+1,v+1),g),E)}}}let a=new L(Uint8Array.from(n,e=>Math.min(255,Math.max(0,128+e*174))),256,256,b);return a.generateMipmaps=!0,a.minFilter=w,a.magFilter=d,a.wrapS=a.wrapT=y,a.needsUpdate=!0,a}function B(s,n){let t=[[-1.85,.89,2.4],[1.84,.85,-2.62],[-1.8,1.05,-6.8],[1.67,.88,-10.65],[-1.64,.8,-14]],r=new R({uniforms:{noise:{value:s},travel:n},transparent:!0,blending:M,depthWrite:!1,vertexShader:`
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
     gl_FragColor=vec4(side>0.?vec3(.99,.52,.32):vec3(.54,.87,1.),density*.196);
    }`}),o=new A(new P(1.76,1.76),r,t.length);return t.forEach((a,e)=>o.setMatrixAt(e,new f().makeTranslation(...a))),o}export{k as a,U as b,j as c,B as d};
