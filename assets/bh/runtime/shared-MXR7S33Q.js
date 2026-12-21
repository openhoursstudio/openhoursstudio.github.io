import{G as W,L as R,O as C,a as q,q as D,s as L,t as A,y as P}from"./shared-63BJBOTS.js";import{b as z,f}from"./shared-ZYLOECWV.js";import{Ha as b,Hb as S,fa as y,i as M,l as T,la as d,oa as w,sa as F}from"./shared-4WGKZ4YV.js";function k(s,n){let r=new C(-4,4,22,-22,.1,39);r.position.set(-4.3,19,-3.8),r.up.set(0,0,-1),r.lookAt(0,0,-10),r.layers.set(2),r.updateMatrixWorld();let a=new P(1,1,F);a.minFilter=a.magFilter=d,a.compareFunction=S;let o=new q(1,1,{depthTexture:a}),t=new D({side:M,colorWrite:!1}),e=!0;return n.domElement.addEventListener("webglcontextrestored",()=>{e=!0}),{uniforms:{shadeMap:{value:a},lightVP:{value:new f().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)},lightTexel:{value:new z},travel:{value:0}},invalidate(){e=!0},bake(l){if(!e)return;let i=l?384:704,m=l?1536:2816;o.setSize(i,m),this.uniforms.lightTexel.value.set(1/i,1/m),s.overrideMaterial=t;try{n.setRenderTarget(o),n.render(s,r),e=!1}finally{n.setRenderTarget(null),s.overrideMaterial=null}}}}var U=`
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
 uniform float lampX;
 vec3 lampCentre(){
   return vec3(lampX,1.87,-5.);
 }
`;function j(){let n=new Float32Array(65536),r=127,a=(e,l,i)=>e+(l-e)*i,o=e=>e*e*(3-2*e);for(let e=4;e<=128;e*=2){let l=Float32Array.from({length:e*e},()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296-.5),i=(c,p)=>l[p%e*e+c%e],m=Math.pow(4/e,.74);for(let c=0;c<256;c++){let p=c*e/256,u=Math.floor(p),E=o(p-u);for(let h=0;h<256;h++){let x=h*e/256,v=Math.floor(x),g=o(x-v);n[c*256+h]+=m*a(a(i(v,u),i(v+1,u),g),a(i(v,u+1),i(v+1,u+1),g),E)}}}let t=new L(Uint8Array.from(n,e=>Math.min(255,Math.max(0,128+e*174))),256,256,b);return t.generateMipmaps=!0,t.minFilter=w,t.magFilter=d,t.wrapS=t.wrapT=y,t.needsUpdate=!0,t}function B(s,n){let r=[[-1.85,.89,2.4],[1.84,.85,-2.62],[2.47,1.735,.884,.42],[2.47,1.735,-18.282,.42],[-1.8,1.05,-6.8],[1.67,.88,-10.65],[-1.64,.8,-14]],a=new R({uniforms:{noise:{value:s},travel:n},transparent:!0,blending:T,depthWrite:!1,vertexShader:`
    uniform float travel;
    varying vec2 st;
    varying float side,strength;
    void main(){
      vec4 w=instanceMatrix*vec4(position,1.);
      float scale=instanceMatrix[0].x;
      vec4 mv=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
      side=sign(instanceMatrix[3].x);
      strength=smoothstep(.35,2.4,-mv.z);
      st=uv;
      float breeze=sin(uv.y*3.+travel*12.+w.z);
      mv.x+=scale*(position.x-.43*side*uv.y+.23*breeze*uv.y);
      mv.y+=scale*position.y;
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
    }`}),o=new A(new W(1.76,1.76),a,r.length);return r.forEach((t,e)=>o.setMatrixAt(e,new f().makeScale(t[3]??1,t[3]??1,1).setPosition(t[0],t[1],t[2]))),o}export{k as a,U as b,j as c,B as d};
