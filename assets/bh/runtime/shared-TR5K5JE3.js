import{M as S,e as k,i as v,l as w,s as T,t as z,y as A}from"./shared-6TABCL2V.js";import{Ha as y,fa as u,i as g,la as P,na as b}from"./shared-66JEOQP4.js";function M(a){let f=document.createElement("canvas");f.width=f.height=1024;let t=f.getContext("2d");t.textAlign="center",t.textBaseline="middle";let l="#292221",i="#faeac9",p="#a33220",h="#153e3d",m=a?p:h;function c(e,s,r,d,n){t.fillStyle=n,t.fillRect(e,s,r,d)}function o(e,s,r,d,n){t.fillStyle=n,t.font="bold "+d+"px 'Yu Mincho','Hiragino Mincho ProN',serif",t.fillText(e,s,r)}c(0,0,1024,384,m);for(let e of[26,35,337,344])c(0,e,1024,2,i+"8e");let x=a?["\u9EBA\u3000\u5C4B","\u307B","\u305F","\u308B"]:["\u73C8","\u7432","\u6953"];for(let e=0;e<x.length;e++){let s=(e+.5)*1024/x.length;a&&!e?(o("\u9EBA",s,141,96,i),o("\u5C4B",s,245,96,i)):o(x[e],s,198,181,i)}for(let e=0;e<4;e++){let s=256*e;c(s,384,256,448,e===2?l:i),c(s+10,394,236,428,e===2?i:m),c(s+14,398,228,420,e===2?l:i)}o("\u7D14",896,550,93,l),o("\u7C8B",896,667,93,l),o(a?"\u6E05 \u9152":"\u73C8 \u7432",896,768,39,p),c(25,411,206,113,m),o(a?"\u9903\u5B50":"\u73C8\u7432",128,473,79,i),o(a?"\u624B\u4F5C\u308A\u713C\u304D\u9903\u5B50":"\u55AB\u8336\u3068\u66AE\u3089\u3057",128,574,31,l),o(a?"HOTARU":"KAEDE",128,758,39,l);for(let e=0;e<2;e++){let s=128+e*256;t.fillStyle=p,t.beginPath(),t.ellipse(s,e?535:668,48,!a&&e?79:53,0,0,6.284),t.fill()}return t.fillStyle=h,t.beginPath(),t.moveTo(281,730),t.lineTo(376,585),t.lineTo(409,585),t.lineTo(488,730),t.fill(),o("\u6771 \u4EAC",384,773,45,l),o(a?"\u304A\u54C1\u66F8\u304D":"COFFEE",640,459,44,i),c(539,502,202,2,i),(a?["\u91A4\u6CB9\u3089\u30FC\u3081\u3093","\u5869\u3089\u30FC\u3081\u3093","\u5473\u7389","\u713C\u304D\u9903\u5B50"]:["\u30D6\u30EC\u30F3\u30C9","\u30AB\u30D5\u30A7\u30E9\u30C6","\u30C9\u30EA\u30C3\u30D7","\u30AB\u30D7\u30C1\u30FC\u30CE"]).forEach((e,s)=>o(e,640,551+s*67,31,i)),c(0,832,1024,192,m),o(a?"\u9EBA \u5C4B \u307B \u305F \u308B":"K A E D E",512,934,123,i),new A(f)}function q(){let a=new Uint8Array(65536),f=127;for(let l=0;l<a.length;l++)f=Math.imul(f,1664525)+1013904223,a[l]=f>>>24;let t=new z(a,256,256,y);return t.wrapS=t.wrapT=u,t.magFilter=P,t.minFilter=b,t.generateMipmaps=!0,t.needsUpdate=!0,t}async function F(a,f,t){let l=await fetch(a?"assets/bh/hotaru-set.bin":"assets/bh/kaede-set.bin");if(!l.ok)throw Error("Shop fittings unavailable");let i=await new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),p=new DataView(i),h=p.getUint32(0,!0),m=p.getUint32(4,!0);if(h>65535||i.byteLength!==8+h*13+m*6)throw Error("Shop fittings mesh truncated");let c=new Float32Array(h*3),o=new Int8Array(h*3),x=new Uint8Array(h*4);for(let r=0;r<h;r++){let d=8+r*13;for(let n=0;n<3;n++)c[3*r+n]=p.getInt16(d+2*n,!0)/9200,o[3*r+n]=p.getInt8(d+6+n);for(let n=0;n<4;n++)x[4*r+n]=p.getUint8(d+9+n)}let e=new w;return e.setAttribute("position",new v(c,3)),e.setAttribute("normal",new v(o,3,!0)),e.setAttribute("finish",new v(x,4)),e.setIndex(new v(new Uint16Array(i.slice(8+h*13)),1)),new T(e,new S({side:g,uniforms:{time:f,prints:{value:M(a)},grainMap:{value:t},night:{value:a},palette:{value:[6633250,3678230,11694917,13867076,2496533,11387592,3303524,16772046,10301473,16772010,15320730,9711908,2180154,14336666,5511442,14395520,2694682,13203756,6981428,2311220,16772521,15719109,5449499,16773082,7811605,13011522].map(r=>new k(r).convertLinearToSRGB())}},vertexShader:`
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
       }`}))}export{q as a,F as b};
