import{D as C,I as u,c as z,f as h,i as M,p as A,q as S,r as D,u as E}from"./shared-UHXUUOUN.js";import{Ja as k,fa as y,i as g,kc as b,la as w,mc as T,na as P}from"./shared-66JEOQP4.js";function B(r){let m=document.createElement("canvas");m.width=m.height=1024;let a=m.getContext("2d");a.textAlign="center",a.textBaseline="middle";let c="#292221",o="#faeac9",s="#a33220",f="#153e3d",v=r?s:f;function n(e,t,x,l,d){a.fillStyle=d,a.fillRect(e,t,x,l)}function i(e,t,x,l,d){a.fillStyle=d,a.font="bold "+l+"px 'Yu Mincho','Hiragino Mincho ProN',serif",a.fillText(e,t,x)}n(0,0,1024,384,v);for(let e of[26,35,337,344])n(0,e,1024,2,o+"8e");let p=r?["\u9EBA\u3000\u5C4B","\u307B","\u305F","\u308B"]:["\u73C8","\u7432","\u6953"];for(let e=0;e<p.length;e++){let t=(e+.5)*1024/p.length;r&&!e?(i("\u9EBA",t,141,96,o),i("\u5C4B",t,245,96,o)):i(p[e],t,198,181,o)}for(let e=0;e<4;e++){let t=256*e;n(t,384,256,448,e===2?c:o),n(t+10,394,236,428,e===2?o:v),n(t+14,398,228,420,e===2?c:o)}i("\u7D14",896,550,93,c),i("\u7C8B",896,667,93,c),i(r?"\u6E05 \u9152":"\u73C8 \u7432",896,768,39,s),n(25,411,206,113,v),i(r?"\u9903\u5B50":"\u73C8\u7432",128,473,79,o),i(r?"\u624B\u4F5C\u308A\u713C\u304D\u9903\u5B50":"\u55AB\u8336\u3068\u66AE\u3089\u3057",128,574,31,c),i(r?"HOTARU":"KAEDE",128,758,39,c);for(let e=0;e<2;e++){let t=128+e*256;a.fillStyle=s,a.beginPath(),a.ellipse(t,e?535:668,48,!r&&e?79:53,0,0,6.284),a.fill()}return a.fillStyle=f,a.beginPath(),a.moveTo(281,730),a.lineTo(376,585),a.lineTo(409,585),a.lineTo(488,730),a.fill(),i("\u6771 \u4EAC",384,773,45,c),i(r?"\u304A\u54C1\u66F8\u304D":"COFFEE",640,459,44,o),n(539,502,202,2,o),(r?["\u91A4\u6CB9\u3089\u30FC\u3081\u3093","\u5869\u3089\u30FC\u3081\u3093","\u5473\u7389","\u713C\u304D\u9903\u5B50"]:["\u30D6\u30EC\u30F3\u30C9","\u30AB\u30D5\u30A7\u30E9\u30C6","\u30C9\u30EA\u30C3\u30D7","\u30AB\u30D7\u30C1\u30FC\u30CE"]).forEach((e,t)=>i(e,640,551+t*67,31,o)),n(0,832,1024,192,v),i(r?"\u9EBA \u5C4B \u307B \u305F \u308B":"K A E D E",512,934,123,o),new E(m)}async function I(r,m){let a=await fetch(r?"assets/bh/hotaru-set.bin":"assets/bh/kaede-set.bin");if(!a.ok)throw Error("Shop fittings unavailable");let c=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=new DataView(c),s=o.getUint32(0,!0),f=o.getUint32(4,!0);if(s>65535||c.byteLength!==8+s*13+f*6)throw Error("Shop fittings mesh truncated");let v=new Float32Array(s*3),n=new Int8Array(s*3),i=new Uint8Array(s*4);for(let t=0;t<s;t++){let x=8+t*13;for(let l=0;l<3;l++)v[3*t+l]=o.getInt16(x+2*l,!0)/9200,n[3*t+l]=o.getInt8(x+6+l);for(let l=0;l<4;l++)i[4*t+l]=o.getUint8(x+9+l)}let p=new M;return p.setAttribute("position",new h(v,3)),p.setAttribute("normal",new h(n,3,!0)),p.setAttribute("finish",new h(i,4)),p.setIndex(new h(new Uint16Array(c.slice(8+s*13)),1)),new A(p,new u({side:g,uniforms:{time:m,prints:{value:B(r)},night:{value:r},palette:{value:[6633250,3678230,11694917,13867076,2496533,11387592,3303524,16772046,10301473,16772010,15320730,9711908,2180154,14336666,5511442,14395520,2694682,13203756,6981428,2311220,16772521,15719109,5449499,16773082,7811605,13011522].map(t=>new z(t).convertLinearToSRGB())}},vertexShader:`
       uniform vec3 palette[26]; uniform float time;
       attribute vec4 finish;
       varying vec3 P,N,C; varying vec4 tag;
       void main(){
        tag=finish;
        int k=int(finish.x+.5);
        C=palette[k];
        P=position;N=normal;
        if(k==11){
          float h=1.-tag.w/255.;
          float ripple=sin(time*1.93+P.x*6.37-h);
          P.z+=h*h*(.027*ripple+.016*sin(P.x*13.+.98*time));
          N.x-=.167*h*h*cos(time*1.93+P.x*6.37-h);
          P.y+=.004*ripple*ripple*h*h;
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
       }`,fragmentShader:`
       uniform sampler2D prints;
       uniform bool night;
       varying vec3 P,N,C; varying vec4 tag;
       float hash(vec2 p){
        vec3 a=fract(vec3(p.xyx)*.1031);
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
       }
       float sat(float x){return clamp(x,0.,1.);}
       void main(){
         vec3 v=normalize(cameraPosition-P);
         vec3 n=normalize(N);
         if(dot(n,v)<0.)n=-n;
         vec3 r=reflect(-v,n);
         float fres=pow(1.-sat(dot(v,n)),3.);
         float ao=tag.y/255.;
         int k=int(tag.x+.5);
         vec3 c=C;
         vec2 st=tag.zw/255.;
         vec2 q=vec2(P.x+P.z*.41,P.y+P.z*.66);
         float pixel=hash(floor(q*1170.));
         float spec=.048;
         if(k==11||k==13||k==14||k==15||k==16||k==20){
           vec2 uv=clamp(st,.007,.993);
           if(k==11)uv.y=.625+.375*uv.y;
           else if(k==14)uv.y*=.1875;
           else uv=vec2(((k==13?0.:k==15?1.:k==16?2.:3.)+uv.x)*.25,.1875+.4375*uv.y);
           c=texture2D(prints,uv).rgb;
           if(k==11){
              c*=.84+.16*smoothstep(.03,.24,st.y)+.08*cos(94.*P.x);
              c*=.927+.135*pixel;
           }
           spec=.013;
         }
         if(k<=2){
           float vein=sin(q.y*541.+1.72*sin(q.x*13.+q.y*23.))*.077;
           c*=.86+vein+.17*pixel;
           spec=.112;
         }
         if(k==10||k==12||k==21){
           vec2 filaments=sin(3010.*P.xz);
           c*=.88+.141*pixel+.075*filaments.x*filaments.y;
           if(k==10)c*=.72+.28*smoothstep(.002,.016,abs(P.x-.17));
         }
         bool metal=k==3||k==5;
         if(metal)spec=.83;
         if((k>=6&&k<=8)||k==19||k==22||k==24)spec=.49;
         if(k==18)spec=.16;
         if(k==22)c*=.71+.53*hash(floor(q*136.));
         vec3 key=normalize(night?vec3(.39,.66,.59):vec3(1.,.51,-.47));
         float lit=sat(dot(n,key));
         vec3 light=vec3(.29,.295,.33)+vec3(.29,.176,.09)*sat(n.y+.32);
         if(night){
           float pass=exp(-abs(P.y-1.42)*.96-abs(P.x-.08)*.33);
           light+=vec3(1.,.72,.45)*(.23+.91*lit)*pass;
           light+=vec3(.86,.43,.215)*exp(-abs(P.y-.76)*4.)*step(.355,P.z);
         }else{
           light+=vec3(.29,.198,.109)*sat(n.z);
           light+=vec3(.89,.68,.46)*lit;
           if(k==11)light+=vec3(.28,.225,.162);
         }
         float rail=1.-smoothstep(.049,.108,abs(r.y-.373));
         float window=smoothstep(.64,.97,r.x)*(.41+.59*smoothstep(.12,.2,fract(4.*r.z)));
         float glint=pow(sat(dot(r,key)),53.);
         vec3 reflection=vec3(1.,.85,.61)*(glint+.57*rail+.54*window+.49*fres);
         if(metal){
            light*=.58;
            reflection*=c*1.27;
            reflection+=c*.54*smoothstep(.27,.96,r.y);
         }
         // Protect the dark contact edges even on small interpolated objects.
         if(k==21){
           ao*=.52+.48*smoothstep(.90,.947,P.y);
           c*=vec3(.86,.82,.77);
         }
         if(!night){
           if(P.z<-.96&&P.y>=.01){
              float falloff=smoothstep(.026,.189,P.y);
              if(P.y<.024){
                 float grinder=length(vec2((P.x+.87)*.44,P.z+1.33));
                 float maker=length(vec2((P.x+.115)*.44,P.z+1.32));
                 float cup=length(vec2(mod(P.x-.405,.238)-.119,P.z+1.297));
                 ao*=.36+.64*smoothstep(.156,.244,min(grinder,maker));
                 if(P.x>.426&&P.x<.871)ao*=.35+.65*smoothstep(.049,.096,cup);
                 if(P.x>.918&&P.x<1.646)ao*=.38+.62*smoothstep(.029,.069,length(vec2(mod(P.x-.939,.112)-.056,P.z+1.439)));
              }else ao*=.78+.22*falloff;
           }
           if(k==12||k==10)ao*=.81+.19*smoothstep(-.49,.148,P.z);
           if(P.z>-.52&&P.y>.0){
             vec2 w=P.yz+vec2(.51,-.47)*(2.38-P.x);
             float shadow=smoothstep(.406,.442,abs(fract(w.y/.72+.22)-.5))+smoothstep(.427,.463,abs(fract(w.x/.36+.18)-.5));
             ao*=1.-.37*sat(shadow);
           }
         }
         c=(c*light+spec*reflection)*ao;
         if(k==9)c=vec3(1.,.72,.37);
         c+=(night?vec3(.019,.011,.009):vec3(.054,.031,.019))*smoothstep(.44,3.,distance(P,cameraPosition));
         gl_FragColor=vec4(c,1.);
       }`}))}function q(r,m,a,c){let o=new Uint8Array(131072),s=437302;for(let n=0;n<o.length;n++)s=Math.imul(s,1664525)+1013904223,o[n]=s>>>24;let f=new S(o,256,256,k);f.wrapS=f.wrapT=y,f.minFilter=P,f.magFilter=w,f.generateMipmaps=!0,f.needsUpdate=!0;let v=new D(new C(1,1),new u({uniforms:{time:r,fogMap:{value:f},tint:{value:new b(...a)},density:{value:c}},depthWrite:!1,transparent:!0,vertexShader:`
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
    }`}),m.length);return m.forEach(([n,i,p,e,t],x)=>v.setMatrixAt(x,new T().makeScale(e,t,1).setPosition(n,i+t/2,p))),v}export{I as a,q as b};
