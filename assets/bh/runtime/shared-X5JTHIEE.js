import{F as q,K as b,e as A,h as x,k as S,r as F,s as P,t as D,w as E}from"./shared-F6DYLUTA.js";import{Ha as k,Ja as T,fa as g,i as w,kc as z,la as u,mc as M,na as y}from"./shared-66JEOQP4.js";function U(a){let p=document.createElement("canvas");p.width=p.height=1024;let t=p.getContext("2d");t.textAlign="center",t.textBaseline="middle";let l="#292221",o="#faeac9",h="#a33220",n="#153e3d",m=a?h:n;function r(e,i,f,d,c){t.fillStyle=c,t.fillRect(e,i,f,d)}function s(e,i,f,d,c){t.fillStyle=c,t.font="bold "+d+"px 'Yu Mincho','Hiragino Mincho ProN',serif",t.fillText(e,i,f)}r(0,0,1024,384,m);for(let e of[26,35,337,344])r(0,e,1024,2,o+"8e");let v=a?["\u9EBA\u3000\u5C4B","\u307B","\u305F","\u308B"]:["\u73C8","\u7432","\u6953"];for(let e=0;e<v.length;e++){let i=(e+.5)*1024/v.length;a&&!e?(s("\u9EBA",i,141,96,o),s("\u5C4B",i,245,96,o)):s(v[e],i,198,181,o)}for(let e=0;e<4;e++){let i=256*e;r(i,384,256,448,e===2?l:o),r(i+10,394,236,428,e===2?o:m),r(i+14,398,228,420,e===2?l:o)}s("\u7D14",896,550,93,l),s("\u7C8B",896,667,93,l),s(a?"\u6E05 \u9152":"\u73C8 \u7432",896,768,39,h),r(25,411,206,113,m),s(a?"\u9903\u5B50":"\u73C8\u7432",128,473,79,o),s(a?"\u624B\u4F5C\u308A\u713C\u304D\u9903\u5B50":"\u55AB\u8336\u3068\u66AE\u3089\u3057",128,574,31,l),s(a?"HOTARU":"KAEDE",128,758,39,l);for(let e=0;e<2;e++){let i=128+e*256;t.fillStyle=h,t.beginPath(),t.ellipse(i,e?535:668,48,!a&&e?79:53,0,0,6.284),t.fill()}return t.fillStyle=n,t.beginPath(),t.moveTo(281,730),t.lineTo(376,585),t.lineTo(409,585),t.lineTo(488,730),t.fill(),s("\u6771 \u4EAC",384,773,45,l),s(a?"\u304A\u54C1\u66F8\u304D":"COFFEE",640,459,44,o),r(539,502,202,2,o),(a?["\u91A4\u6CB9\u3089\u30FC\u3081\u3093","\u5869\u3089\u30FC\u3081\u3093","\u5473\u7389","\u713C\u304D\u9903\u5B50"]:["\u30D6\u30EC\u30F3\u30C9","\u30AB\u30D5\u30A7\u30E9\u30C6","\u30C9\u30EA\u30C3\u30D7","\u30AB\u30D7\u30C1\u30FC\u30CE"]).forEach((e,i)=>s(e,640,551+i*67,31,o)),r(0,832,1024,192,m),s(a?"\u9EBA \u5C4B \u307B \u305F \u308B":"K A E D E",512,934,123,o),new E(p)}function B(){let a=new Uint8Array(65536),p=127;for(let l=0;l<a.length;l++)p=Math.imul(p,1664525)+1013904223,a[l]=p>>>24;let t=new P(a,256,256,k);return t.wrapS=t.wrapT=g,t.magFilter=u,t.minFilter=y,t.generateMipmaps=!0,t.needsUpdate=!0,t}async function R(a,p,t){let l=await fetch(a?"assets/bh/hotaru-set.bin":"assets/bh/kaede-set.bin");if(!l.ok)throw Error("Shop fittings unavailable");let o=await new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),h=new DataView(o),n=h.getUint32(0,!0),m=h.getUint32(4,!0);if(n>65535||o.byteLength!==8+n*13+m*6)throw Error("Shop fittings mesh truncated");let r=new Float32Array(n*3),s=new Int8Array(n*3),v=new Uint8Array(n*4);for(let f=0;f<n;f++){let d=8+f*13;for(let c=0;c<3;c++)r[3*f+c]=h.getInt16(d+2*c,!0)/9200,s[3*f+c]=h.getInt8(d+6+c);for(let c=0;c<4;c++)v[4*f+c]=h.getUint8(d+9+c)}let e=new S;return e.setAttribute("position",new x(r,3)),e.setAttribute("normal",new x(s,3,!0)),e.setAttribute("finish",new x(v,4)),e.setIndex(new x(new Uint16Array(o.slice(8+n*13)),1)),new F(e,new b({side:w,uniforms:{time:p,prints:{value:U(a)},grainMap:{value:t},night:{value:a},palette:{value:[6633250,3678230,11694917,13867076,2496533,11387592,3303524,16772046,10301473,16772010,15320730,9711908,2180154,14336666,5511442,14395520,2694682,13203756,6981428,2311220,16772521,15719109,5449499,16773082,7811605,13011522].map(f=>new A(f).convertLinearToSRGB())}},vertexShader:`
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
       uniform sampler2D prints,grainMap;
       uniform bool night;
       varying vec3 P,N,C; varying vec4 tag;
       float grain(vec2 p){return texture2D(grainMap,p/256.).r;}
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
         float pixel=grain(q*1170.);
         float hand=grain(q*vec2(32.,56.));
         float detail=1.-smoothstep(.00052,.0042,max(fwidth(q.x),fwidth(q.y)));
         float edge=min(min(st.x,st.y),min(1.-st.x,1.-st.y));
         float spec=.048;
         if(k==11||k==13||k==14||k==15||k==16||k==20){
           vec2 uv=clamp(st,.007,.993);
           if(k==11)uv.y=.625+.375*uv.y;
           else if(k==14)uv.y*=.1875;
           else uv=vec2(((k==13?0.:k==15?1.:k==16?2.:3.)+uv.x)*.25,.1875+.4375*uv.y);
           c=texture2D(prints,uv).rgb;
           if(k==11){
              c*=.84+.16*smoothstep(.03,.24,st.y)+.08*cos(94.*P.x);
              // The lower hem catches diffuse light in the weave. The upper
              // folds stay cool against the beam and dark at the stitches.
              float hem=abs(st.y-.039);
              float selvedge=abs(fract(st.x*(night?4.:3.)+.5)-.5);
              float stitch=min(hem,abs(selvedge-.027));
              c*=.924+.182*pixel+.08*(hand-.5);
              c*=.714+.286*smoothstep(.0,.122,1.-st.y);
              c*=.76+.24*smoothstep(.002,.009,stitch);
              c=mix(c,vec3(.836,.653,.403),(.093+.116*hand)*(1.-smoothstep(.0,.016,st.y)));
           }else{
              c*=.871+.079*pixel+.098*hand;
              ao*=.52+.48*smoothstep(.0,.056,edge);
           }
           spec=.013;
         }
         if(k<=2){
           float vein=sin(q.y*541.+1.72*sin(q.x*13.+q.y*23.))*.077;
           c*=.82+vein*detail+.19*pixel+.15*hand;
           float buffed=(1.-smoothstep(.004,.042,edge))*(.145+.246*hand);
           c=mix(c,vec3(.75,.426,.184),buffed*.48);
           spec=.079+.05*hand+.24*buffed;
         }
         if(k==10||k==12||k==21){
           vec2 filaments=sin(3010.*P.xz);
           c*=.86+.17*pixel+.116*filaments.x*filaments.y*detail;
           if(k==10){
             float grip=length(vec2(P.x-.174,max(.0,abs(P.z-.027)-.055)));
             float spoon=min(grip+.008,length(P.xz-vec2(.173,-.042)));
             c*=.43+.57*smoothstep(.006,.021,spoon);
           }
         }
         bool metal=k==3||k==5;
         if(metal){
           float rubbed=(1.-smoothstep(.004,.064,edge))*(.49+.51*hand);
           c*=.806+.17*pixel+.168*hand;
           if(k==3)c=mix(c,vec3(.932,.731,.441),rubbed*.47);
           spec=.641+.172*pixel+.12*hand+.126*rubbed;
         }
         if((k>=6&&k<=8)||k==19||k==22||k==24){
           float glaze=grain(q*vec2(26.,237.));
           float buffed=(1.-smoothstep(.008,.047,edge))*(.17+.28*hand);
           c*=.81+.133*pixel+.144*hand+.079*glaze;
           c=mix(c,vec3(.786,.566,.329),buffed*.42);
           spec=.335+.181*glaze+.188*buffed;
         }
         if(k==18){
           spec=.133;
           c*=.62+.51*hand+.219*pixel;
         }
         if(k==22)c*=.52+.811*grain(q*136.);
         vec3 key=normalize(night?vec3(.39,.66,.59):vec3(1.,.51,-.47));
         float lit=sat(dot(n,key));
         vec3 light=vec3(.29,.295,.33)+vec3(.29,.176,.09)*sat(n.y+.32);
         if(night){
           float pass=exp(-abs(P.y-1.42)*.96-abs(P.x-.08)*.33);
           light+=vec3(1.,.72,.45)*(.23+.91*lit)*pass;
           light+=vec3(.762,.34,.141)*exp(-abs(P.y-.76)*4.)*smoothstep(.285,.457,P.z);
           vec3 delta=vec3(min(abs(P.x-1.065),abs(P.x+1.71)),P.y-1.61,P.z-.38);
           light+=vec3(.365,.081,.013)/(1.+dot(delta,delta)*2.8);
           light+=vec3(.315,.161,.064)*sat(.419-n.y)*sat(1.-abs(P.y-1.03));
         }else{
           light+=vec3(.29,.198,.109)*sat(n.z);
           light+=vec3(.89,.68,.46)*lit;
           light+=vec3(.203,.089,.033)*sat(.49-n.y)*sat(1.-abs(P.y)*2.);
           if(k==11)light+=vec3(.28,.225,.162);
         }
         float rail=1.-smoothstep(.049,.108,abs(r.y-.373));
         float window=smoothstep(.64,.97,r.x)*(.41+.59*smoothstep(.12,.2,fract(4.*r.z)));
         float glint=pow(sat(dot(r,key)),53.);
         vec3 reflection=vec3(1.,.85,.61)*(glint+.57*rail+.54*window+.49*fres);
         if(metal){
            light*=.51;
            reflection*=c*1.27;
            reflection+=c*.48*smoothstep(.27,.96,r.y);
            reflection+=c*vec3(.61,.33,.15)*sat(-r.y);
            reflection+=c*vec3(.26,.401,.427)*pow(sat(1.-abs(r.x+.31)),14.);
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
           if(P.z>-.52&&P.y<.024&&P.y>.0&&abs(P.x)>1.1){
             float foot=length(vec2(abs(P.x)-1.38,P.z+.15));
             float cup=length(vec2(mod(abs(P.x)-1.325,.11)-.055,P.z+.15));
             if(k==12)ao*=.49+.51*smoothstep(.166,.255,foot);
             else if(foot<.168)ao*=.36+.64*smoothstep(.023,.055,cup);
           }
           if(P.z>-.52&&P.y>.0){
             vec2 w=P.yz+vec2(.51,-.47)*(2.38-P.x);
             float shadow=smoothstep(.406,.442,abs(fract(w.y/.72+.22)-.5))+smoothstep(.427,.463,abs(fract(w.x/.36+.18)-.5));
             ao*=1.-.37*sat(shadow);
           }
         }
         c=(c*light+spec*reflection)*ao;
         if(k==9)c=vec3(1.,.72,.37);
         c+=(night?vec3(.019,.011,.009):vec3(.054,.031,.019))*smoothstep(.44,3.,distance(P,cameraPosition));
         // Hotaru also renders to a linear offscreen target. The cafe stays
         // in display space, matching its existing ceramic and latte shaders.
         if(night)c=sRGBTransferEOTF(vec4(c,1.)).rgb;
         gl_FragColor=vec4(c,1.);
         if(night){
           #include <colorspace_fragment>
         }
       }`}))}function L(a,p,t,l){let o=new Uint8Array(131072),h=437302;for(let r=0;r<o.length;r++)h=Math.imul(h,1664525)+1013904223,o[r]=h>>>24;let n=new P(o,256,256,T);n.wrapS=n.wrapT=g,n.minFilter=y,n.magFilter=u,n.generateMipmaps=!0,n.needsUpdate=!0;let m=new D(new q(1,1),new b({uniforms:{time:a,fogMap:{value:n},tint:{value:new z(...t)},density:{value:l}},depthWrite:!1,transparent:!0,vertexShader:`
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
    }`}),p.length);return p.forEach(([r,s,v,e,i],f)=>m.setMatrixAt(f,new M().makeScale(e,i,1).setPosition(r,s+i/2,v))),m}export{B as a,R as b,L as c};
