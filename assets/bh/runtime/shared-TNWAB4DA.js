import{D as d,I as h,q as v,r as u}from"./shared-3P6PQBH3.js";import{Ja as p,fa as s,kc as c,la as l,mc as m,na as f}from"./shared-66JEOQP4.js";function D(x,r,w,g){let a=new Uint8Array(131072),o=437302;for(let t=0;t<a.length;t++)o=Math.imul(o,1664525)+1013904223,a[t]=o>>>24;let e=new v(a,256,256,p);e.wrapS=e.wrapT=s,e.minFilter=f,e.magFilter=l,e.generateMipmaps=!0,e.needsUpdate=!0;let i=new u(new d(1,1),new h({uniforms:{time:x,fogMap:{value:e},tint:{value:new c(...w)},density:{value:g}},depthWrite:!1,transparent:!0,vertexShader:`
    varying vec2 st;
    varying float seed;
    void main(){
      st=uv;
      seed=11.317*float(gl_InstanceID)+.47;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 st;
    varying float seed;
    uniform sampler2D fogMap;
    uniform vec3 tint;
    uniform float density, time;
    vec2 flow(vec2 u) {return texture2D(fogMap,(u+seed)/256.).rg-.5;}
    void main(){
      float h=st.y;
      float dt=time*(.395+.044*cos(seed));
      float puff=h-dt;
      float x=st.x-.5;
      float layer=smoothstep(.04,.77,h);
      vec2 stream=flow(vec2(puff*2.7,time*.27));
      // Individual curls open up on the ascent, avoiding straight parallel stripes.
      x-=(.013+h*.126)*sin(puff*8.6+seed*.5+dt*1.63);
      x-=h*.23*stream.r;
      vec2 uv=vec2(4.3*x,4.8*puff);
      vec2 coarse=flow(uv+vec2(time*.23,0.));
      vec2 fine=flow(uv*2.67+1.23*coarse);
      float micro=flow(uv*6.37+1.27*fine).x;
      float curl=(coarse.x+.47*fine.x+.19*micro)*(.041+.229*h);
      float widen=.032+.21*layer;
      float col=(x+curl)/widen;
      float core=exp(-col*col*1.56);
      float wisp=exp(-pow(abs((x-curl*.54+.041*stream.y)/widen),2.)*.79);
      float air=.5+coarse.y+.34*fine.y+.135*micro;
      float vapor=.58*core+.28*wisp;
      vapor*=.32+smoothstep(.06,.91,air);
      vapor*=smoothstep(.02,.158,h)*(1.-smoothstep(.19,.984,h));
      vapor*=1.-smoothstep(.37,.5,abs(st.x-.5));
      gl_FragColor=vec4(tint,clamp(vapor*density,0.,.64));
    }`}),r.length);return r.forEach(([t,y,M,T,n],F)=>i.setMatrixAt(F,new m().makeScale(T,n,1).setPosition(t,y+n/2,M))),i}export{D as a};
