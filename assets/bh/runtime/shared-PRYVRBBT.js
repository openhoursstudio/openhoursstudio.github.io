import{a as Ie,b as Ht,c as Yt,d as Kt,e as pt,f as Xt,h as Zt}from"./shared-XSIOKNHU.js";import{a as _t,b as Wt,c as at,d as Ot}from"./shared-ILZEP2X2.js";import{a as Nt,c as qt,d as G,e as ot,f as He,g as jt,h as Gt}from"./shared-RQPTDG4G.js";import{C as Et,F as et,G as ue,J as It,L as N,M as ct,N as Oe,P as ft,Q as Ut,R as tt,S as Ft,a as St,b as Ne,d as Je,e as Ue,f as At,g as be,h as q,i as qe,j as Ce,k as le,n as We,o as Rt,p as Dt,q as Qe,r as j,t as Ee,u as Ct,v as Vt,w as Lt,x as ce,y as Bt}from"./shared-CCCX2CER.js";import{fa as $e,h as Tt,hc as Se,i as me,ic as Pe,kc as V,l as Le,la as kt,mc as Be,na as zt,pc as Pt,rc as je,sa as Mt,yb as de}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";function dt(t,e,o=0){return e.set(o?.33:-.58,o?1.49:1.42,(o?-14.05:-3.6)+1.1*t)}function $t(t,e,o,a){if(!(e instanceof ArrayBuffer)||e.byteLength<8||!o.footTime)return!1;let i=new DataView(e),n=i.getUint16(4,!0),f=i.getUint16(6,!0);if(i.getUint32(0)!==1263747377||!n||!f||8+13*n+6*f!==e.byteLength)return!1;let v=new le,w=new Float32Array(n*3),u=new Int8Array(n*3),g=new Uint8Array(n*4);for(let b=0,h=8;b<n;b++,h+=13){for(let s=0;s<3;s++)w[3*b+s]=i.getInt16(h+2*s,!0)/12e3,u[3*b+s]=i.getInt8(h+6+s);for(let s=0;s<4;s++)g[4*b+s]=i.getUint8(h+9+s)}let c=new Uint16Array(3*f);for(let b=0;b<c.length;b++){let h=i.getUint16(8+n*13+2*b,!0);if(h>=n)return!1;c[b]=h}v.setIndex(new q(c,1)),v.setAttribute("position",new q(w,3)),v.setAttribute("normal",new q(u,3,!0)),v.setAttribute("skin",new q(g,4)),v.boundingSphere=new Ce(new V(0,1,-1.6),13.76);let l=o.afterRain??{value:0},d=new V,x=new N({uniforms:{...o,greet:o.greet??{value:-1},afterRain:l,chest:{value:d}},side:me,vertexShader:`
      uniform float footTime,greet,afterRain;
      uniform vec3 chest;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      varying float part,fade;
      mat2 turn(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }

      // The wrist turns before the elbow unbends. The umbrella is carried
      // through the torso bend, then settles with the weight of the canopy.
      float gesture(float start,float ready,float release,float end){
        return smoothstep(start,ready,greet)*(1.-smoothstep(release,end,greet));
      }
      void pivot(inout vec2 p,inout vec2 n,vec2 centre,float angle){
        mat2 m=turn(angle);
        p=m*(p-centre)+centre;
        n=m*n;
      }
      void main(){
        float t=clamp(footTime,0.,13.15);
        float phase=t/1.14+.5*afterRain;
        float stepAngle=phase*6.283185;
        float path=chest.z;
        float side=1.-2.*afterRain;
        float pause=gesture(.04,.4,1.92,2.38);
        float regard=gesture(0.,.31,1.85,2.26);
        float face=-side*clamp(atan(cameraPosition.x-chest.x,max(.1,cameraPosition.z-path)),-.79,.79);
        float listen=gesture(.07,.51,1.73,2.18);
        float bow=gesture(.61,.94,.98,1.37);
        if(afterRain>.5)bow=1.18*gesture(.17,.53,.68,1.19);
        float swing=cos(stepAngle)*(1.-pause);
        float lift=-.019*cos(2.*stepAngle-.41)*(1.-pause)+.003*pause*sin(4.*greet);
        float lean=.027*sin(stepAngle+.37)*(1.-pause)+.017*pause;
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        part=zone;
        coat=skin.yzw/255.;
        if(afterRain>.5){
          // A second cut of the same articulated figure. Short honey trench,
          // dark indigo scarf, pale grey bob and opposite umbrella hand.
          if(zone==1.||zone==3.||zone==8.){
            if(zone==1.){
              float cut=1.-smoothstep(.54,.98,v.y);
              v.y+=.171*cut;
              v.z*=1.+.11*cut;
            }
            if(coat.b>coat.r)coat*=vec3(1.92,1.27,.69);
            else if(coat.r>.61&&coat.g<.27)coat=vec3(.098,.24,.37);
          }else if(zone==11.){
            coat=coat.g>.38 ? vec3(.78,.77,.59) : vec3(.109,.27,.39);
          }else if(zone==7.&&coat.r<.3&&(v.z>-.179||v.y>1.583)){
            coat=vec3(.35,.341,.326);
            v.x*=1.06;
            v.y-=.074*(1.-smoothstep(1.46,1.63,v.y));
          }
        }
        if(zone==2.){
          // While the sole bears weight its forward velocity is exactly zero.
          // A mid-step greeting settles the released foot, never the planted one.
          float u=fract(phase+step(0.,v.x)*.5);
          float release=clamp((u-.54)/.46,0.,1.);
          float arc=sin(3.141593*release)*(1.-pause);
          float foot=(u-.27-smoothstep(0.,1.,release))*1.254;
          float ankle=arc*arc*(.105+.049*cos(release*3.141593));
          float below=1.-smoothstep(.135,.65,v.y);
          float upper=smoothstep(.125,.84-.097*afterRain,v.y);
          float knee=1.-smoothstep(.01,.35,abs(v.y-.449));
          if(v.y<.133){
            pivot(v.yz,n.yz,vec2(.07,0.),-.48*arc*arc*cos(3.141593*release));
          }
          v.z+=foot*(1.-upper)-knee*(.085*arc+.025*sin(u*6.283185));
          v.y+=below*ankle+upper*lift;
          v.x+=upper*lean;
        }else{
          if(zone==1.){
            float hem=1.-smoothstep(.531+.171*afterRain,.98,v.y);
            v.z+=(.118-.086*afterRain)*hem*sin(v.x*7.)*cos(stepAngle-.32);
            v.y+=.019*hem*sin(2.*stepAngle+v.x*4.);
          }else if(zone==3. || zone==8. || zone==9.){
            float raise=gesture(.14,.62,1.61,2.19);
            float bend=gesture(.19,.65,1.68,2.11);
            float beat=11.4-4.45*afterRain;
            float wave=gesture(.49,.68,1.44,1.78)*sin((greet-.59)*beat);
            if(afterRain>.5){
              raise=.75*gesture(.49,.97,1.47,2.01);
              bend=gesture(.55,.95,1.55,1.96);
            }
            vec3 elbow=vec3(-.253,1.075,.008);
            vec3 shoulder=vec3(-.209,1.327,-.044);
            float abduction=-.57*raise;
            float swingArm=-.32*cos(stepAngle-.17)*(1.-pause)+.52*raise;
            if(zone==3.){
              pivot(v.xy,n.xy,shoulder.xy,abduction);
              pivot(v.yz,n.yz,shoulder.yz,swingArm);
            }else{
              // Two joint chain: preserve the elbow's position under the
              // upper arm transform, rotate the forearm independently.
              if(zone==9.){
                // Fingers relax into a lightly curled hand between waves.
                float past=sin((greet-.67)*beat);
                float rest=1.-bend;
                v.x+=(-.249-v.x)*rest*.28*(1.-smoothstep(.72,.765,v.y));
                pivot(v.yz,n.yz,vec2(.754,-.076),.44*rest*(1.-smoothstep(.72,.765,v.y)));
                pivot(v.xz,n.xz,vec2(-.249,-.066),1.07*rest);
                pivot(v.xy,n.xy,vec2(-.249,.808),(.15*past-.07)*bend);
              }
              v-=elbow;
              pivot(v.yz,n.yz,vec2(0.),swingArm+2.12*bend);
              pivot(v.xy,n.xy,vec2(0.),.11*bend+.24*wave);
              elbow-=shoulder;
              elbow.xy=turn(abduction)*elbow.xy;
              elbow.yz=turn(swingArm)*elbow.yz;
              v+=elbow+shoulder;
            }
          }else if(zone==4.){
            v.z+=.027*sin(stepAngle-.53);
            v.y+=.008*sin(2.*stepAngle-.68);
          }else if(zone==7.){
            // The glance leads the shoulders. Mirror and eye agree in xz.
            if(v.z<-.177&&v.y<1.505&&v.y>1.472){
              v.y+=.004*regard*smoothstep(.006,.022,abs(v.x));
            }
            pivot(v.xz,n.xz,vec2(0.,-.085),face*(regard-.46*listen));
            pivot(v.yz,n.yz,vec2(1.447,-.085),-.188*bow+.046*regard);
            pivot(v.xy,n.xy,vec2(0.,1.456),-.08*listen);
          }else if(zone==11.){
            v.z-=.014*sin(13.*v.y+stepAngle)*smoothstep(0.,.3,1.36-v.y);
          }
          if(zone==5. || zone==6.){
            // Counter-rotate the canopy at the grip as the passer nods.
            vec3 grip=vec3(.16,1.23,-.24);
            float follow=gesture(.63,.975,1.04,1.41);
            if(afterRain>.5)follow=1.18*gesture(.21,.58,.72,1.29);
            pivot(v.xy,n.xy,grip.xy,.025*sin(stepAngle-.59)+.038*sin(t*1.21)-.058*listen);
            pivot(v.yz,n.yz,grip.yz,-.114+.023*sin(stepAngle-.5)+.084*follow);
          }
          float turnRibs=-.094*swing+.46*face*listen;
          float spine=zone==1.||zone==4. ? smoothstep(.88,1.33,v.y) : 1.;
          pivot(v.yz,n.yz,vec2(1.01,-.015),-.155*bow*spine);
          pivot(v.xz,n.xz,vec2(0.),turnRibs*spine);
          v.y+=lift;
          v.x+=lean;
        }
        // Author facing down the lane, then approach the oncoming visitor.
        v.xz*=vec2(-side,-1.);
        n.xz*=vec2(-side,-1.);
        v.y*=chest.y/1.42;
        p=v+vec3(chest.x,0.,path);N=n;
        fade=smoothstep(.6,1.95,cameraPosition.z-path);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
`,fragmentShader:a+`
      uniform float afterRain;
      varying vec3 p,N,coat,local;
      varying float part,fade;
      void main(){
        // World distance controls both passes. Dither instead of alpha blending
        // so the front of the canopy never shows through the back.
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(fade<=grain)discard;
        vec3 v=normalize(cameraPosition-p),n=normalize(N);
        if(dot(v,n)<0.)n=-n;

        float rim=pow(1.-clamp(dot(v,n),0.,1.),2.25);
        vec3 key=normalize(vec3(-.82,.37,.47));
        vec3 cold=normalize(vec3(.71,.4,-.59));
        vec3 fill=indirect(p,n);
        float vending=exp(-.32*(p.z-2.89)*(p.z-2.89));
        float edge=max(0.,dot(n,key));
        float cool=max(0.,dot(n,cold));
        vec3 gold=vec3(1.,.4,.169);
        vec3 cyan=vec3(.11,.52,.74);
        vec3 amber=mix(gold,vec3(.61,.87,1.),vending*.8);
        vec3 light=vec3(.24,.23,.217)+fill+.78*amber*edge+cyan*cool;
        vec3 c=coat*coat*light;
        float polish=pow(max(0.,dot(reflect(-v,n),key)),19.);
        if(part>5.5&&part<6.5){
          // Inked radial seams and double gold keyline on lacquered washi.
          vec2 uv=local.xz-vec2(.03,-.118);
          float a=atan(uv.y,uv.x)*16.;
          float fold=.5+.5*cos(a);
          float radius=length(uv)+.008*(1.-fold);
          float seams=pow(fold,13.);
          float band=1.-smoothstep(.002,.008,abs(abs(radius-.529)-.01));
          float red=1.-.5*seams-.48*smoothstep(.54,.564,radius);
          c=vec3(.74,.021,.011)*(.56+.48*edge+.31*fold)*red;
          c+=vec3(.33,.105,.026)*band;
          float lit=smoothstep(.19,.53,radius)*max(0.,-n.y);
          c+=vec3(.41,.018,.008)*lit;
          if(afterRain>.5){
            // Ivory scales on the turquoise parasol, overlaid on both
            // sides of the canopy and visible from the low wet mirror.
            float petal=smoothstep(.38,.41,radius+.037*fold)
                       *(1.-smoothstep(.451,.468,radius+.037*fold));
            c=mix(vec3(.015,.29,.32),vec3(.94,.79,.52),max(petal,.94*band));
            c*=red*(.59+.43*edge+.37*fold+.44*lit);
          }
          c+=.12*fill+.29*rim*cyan+.46*polish*amber;
        }else if((part>6.5&&part<7.5)||(part>8.5&&part<9.5)||((part<1.5||part>7.5)&&coat.r>.82&&coat.g>.49&&coat.b>.39)){
          // Warm transmitted light under the umbrella and a bounce from
          // shop windows soften the facial shadow without lifting the hair.
          c+=coat*coat*vec3(.255,.112,.059);
          c+=.071*amber*polish+.053*rim*cyan;
          if(part>6.5&&part<7.5){
            float front=1.-smoothstep(-.191,-.151,local.z);
            vec2 cheeks=vec2(abs(local.x)-.044,local.y-1.523);
            float blush=front*exp(-1210.*dot(cheeks,cheeks));
            float brow=front*exp(-15200.*pow(abs(local.y-1.549),2.));
            float fringe=front*smoothstep(1.559,1.619,local.y);
            c*=vec3(1.,1.-.23*blush,1.-.27*blush)*(1.-.56*fringe-.38*brow);
            c*=.55+.45*smoothstep(1.438,1.489,local.y);
          }
        }else{
          float pleats=sin(91.*local.x+2.*sin(12.*local.y));
          c*=1.+.13*pleats*smoothstep(.98,1.2,1.9-local.y);
          // Occlusion under high collar and under the coat hem.
          if(part<1.5){
            vec2 scarf=(local.xy-vec2(-.065,1.241))*vec2(9.,4.);
            c*=1.-.61*exp(-dot(scarf,scarf))*(1.-smoothstep(-.145,.0,local.z));
            float fold=sin(92.*local.y+21.*local.x+19.*local.z);
            c*=1.+.075*fold*smoothstep(.164,.24,abs(local.x));
          }
          if(part>1.5&&part<2.5)c*=1.-.78*smoothstep(.34,.586,local.y-.171*afterRain);
          if(part>10.5)c*=.84+.15*sin(92.*local.x+6.*sin(11.*local.y));
          c+=rim*(.036+.32*cool)*cyan+.143*polish*amber;
          c+=vec3(.22,.049,.014)*rim*max(0.,-n.x);
        }
        c*=.52+.48*smoothstep(.0,.22,p.y);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }
    `}),m=new j(v,x);return m.layers.enable(1),m.onBeforeRender=(b,h,s)=>{let r=o.footTime.value;dt(r,d,l.value);let p=r>=0&&r<13.1&&s.position.z-d.z>.6;v.setDrawRange(0,p?c.length:0)},t.add(m),!0}var ht={greet:["\u624B\u3092\u632F\u308B","Wave hello","\u3053\u3093\u3070\u3093\u306F\u3002","Good evening."],pet:["\u732B\u3092\u306A\u3067\u308B","Pet the cat","\u306B\u3083\u3042\u3002","Meow."],lamp:["\u63D0\u706F\u3092\u63FA\u3089\u3059","Nudge the lantern"],splash:["\u6C34\u305F\u307E\u308A\u306B\u89E6\u308C\u308B","Touch the puddle"],cheers:["\u4E00\u7DD2\u306B\u4E7E\u676F","Join the toast","\u4E7E\u676F\uFF01","Kanpai!"],beerTap:["\u30B0\u30E9\u30B9\u3092\u9CF4\u3089\u3059","Tap the glass"]},Ye=[[.36,1.99,"\u4ECA\u65E5\u3082\u3001\u304A\u75B2\u308C\u3055\u307E\u3002","Long day, huh?"],[2.47,4.88,"\u3084\u3063\u3071\u308A\u3001\u3053\u3053\u306F\u843D\u3061\u7740\u304F\u306D\u3002","I always feel at home here."],[7.07,8.76,"\u3046\u3093\u3001\u672C\u5F53\u306B\u306D\u3002","Yeah, me too."],[9.23,11.85,"\u3042\u3001\u3053\u306E\u5375\u713C\u304D\u3001\u304A\u3044\u3057\u3044\u3088\u3002","Oh, try this tamagoyaki. It\u2019s so good."]],Ao="a,button,header,input,textarea,select,summary,dialog,.shop-copy,.demo-handset,.shop-edit,[role=button],[role=tab]",vt={greet:2.45,pet:1.5,lamp:3.8,splash:1.5,cheers:2.5,beerTap:2.55},Jt=t=>Se.smoothstep(t,0,1);function Qt(t,e,o,a,i,n){let f=document.createElement("button");f.type="button",f.className="bh-invite",f.hidden=!0;let v=document.createElement("span"),w=document.createElement("div");w.className="bh-whisper",w.setAttribute("role","status"),w.setAttribute("aria-atomic","true"),f.append(v);let u=document.createElement("div");u.className="bh-line",document.body.append(f,w,u);function g(M){let L=M>=0?Ye[M][2+T()]:"";u.textContent!==L&&(u.textContent=L)}let c=new tt,l=new V,d=new We(new V(0,1,0),0),x=new V,m=new V,b=a.splashHit=new V(0,0,-1),h=new V(-2.4,.71,.76),s=new V(1.81,1.326,.942),r=new V(.62,1.164,.226),p={},y=M=>document.dispatchEvent(new CustomEvent("bh-encounter",{detail:M})),T=()=>+(document.documentElement.lang==="en"),k=[{step:0},{step:0}],S="",C="",A=!1,R=!1,D=-1,P=0,X=!1,z=0,_=-1,O=null,Z=!1,$=!1,H=t.dataset;function E(M){S=M,f.hidden=!M,f.classList.toggle("bh-dawn-hello",D===3),M?(f.dataset.act=M,v.textContent=ht[M][T()]):delete f.dataset.act}function F(M){C=M,w.textContent=M==="greet"&&a.afterRain?["\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002","Good morning."][T()]:M?ht[M][2+T()]:"",f.classList.toggle("answered",!!M)}document.addEventListener("langchange",()=>{E(S),F(C)});let I=M=>{if(!M||!$||document.hidden||!t.classList.contains("painted")||!document.body.classList.contains("play")||!e.closest(".night-run"))return;let L=a.time;if(!(L-p[M]<(M==="lamp"?.5:M==="splash"?.16:M==="beerTap"?.64:vt[M]))){if(M==="splash"){if(!c.ray.intersectPlane(d,l)||Math.abs(l.x)>2.04||l.distanceTo(o.position)>9)return;b.set(l.x,l.z,0)}p[M]=L,M==="cheers"&&g(-1),M==="greet"&&(k[a.afterRain].waved=!0),ht[M].length>2&&M===S&&F(M),y(M==="greet"&&a.afterRain?"morning":M),n()}};function J(M,L){c.setFromCamera({x:2*M-1,y:1-2*L},o)}function Y(M,L=.93){return m.copy(M).project(o),m.z>=-1&&m.z<=1&&Math.abs(m.x)<L&&Math.abs(m.y)<.92}function we(M){if(!$||M.target.closest(Ao)||!t.classList.contains("painted"))return"";let L=t.getBoundingClientRect(),U=(M.clientX-L.left)/L.width,W=(M.clientY-L.top)/L.height;if(U<0||U>1||W<0||W>1)return"";J(U,W);let re=(ke,te,ae)=>{m.copy(ke).project(o);let ge=L.height*o.projectionMatrix.elements[5]/(2*o.position.distanceTo(ke));return m.z<1&&m.z>=-1&&Math.abs((U-.5-m.x*.5)*L.width)<Math.max(te*ge,24)&&Math.abs((W-.5+m.y*.5)*L.height)<Math.max(ae*ge,24)};return Z&&re(x,.53,.87)?"greet":R&&P>.338&&P<.46&&H.neko==="ready"&&re(h,.26,.31)?"pet":R&&P>.1&&P<.881&&re(i.position,.56,.92)?"lamp":S==="cheers"&&re(s,.76,.49)?"cheers":S==="beerTap"&&re(r,.079,.14)?"beerTap":A&&W>.49&&c.ray.intersectPlane(d,l)&&Math.abs(l.x)<1.92&&l.distanceTo(o.position)<9?"splash":""}f.addEventListener("click",()=>{S==="splash"&&J(.5,.775),I(S)});let oe=null;document.addEventListener("pointerdown",M=>{oe=M.isPrimary&&M.button===0?[M.clientX,M.clientY,scrollY,S]:null},{passive:!0}),document.addEventListener("pointercancel",()=>oe=null,{passive:!0}),document.addEventListener("click",M=>{let L=oe;oe=null,!(!L||L[3]!==S||Math.hypot(L[0]-M.clientX,L[1]-M.clientY)>10||Math.abs(scrollY-L[2])>5)&&I(we(M))});function pe(M){O!==M&&(O=M,document.body.toggleAttribute("data-contact",!!M))}document.addEventListener("pointermove",M=>{M.pointerType==="mouse"&&pe($&&we(M)),oe&&Math.hypot(M.clientX-oe[0],M.clientY-oe[1])>10&&(oe=null)},{passive:!0});function he(){g(-1),S&&E(""),C&&F(""),pe(""),$=Z=!1}function se(M,L,U,W){if(!M){delete p.greet,k[0]={step:0},k[1]={step:0},he();return}for(let ge in vt){let Re=a.time-p[ge];a[ge]=Re>=0&&Re<vt[ge]?Re:-1}b.z=a.splash,P=M,D=U,R=L<0&&M<.956,A=R||U%2===1;let re=+(U===3);re!==a.afterRain&&(a.greet=-1,delete p.greet),a.afterRain=re;let ke=k[re];if(R&&M>.072||U===3&&L>6.74){let ge=a.greet,Re=1-Jt((ge-.04)/.36)+Jt((ge-1.92)/.46);ke.step=Math.min(14,ke.step+W*Re)}a.foot=ke.step,dt(a.foot,x,re);let te=L<0&&M>=1.001&&M<1.357&&H.kanpai==="ready";if(te&&!X&&(a.chat=0,z=0),X=te,a.chat=(a.chat??0)+W,X&&M>1.001)for(;z<Ye.length&&a.chat>=Ye[z][0];)a.chat-Ye[z][0]<.3&&a.cheers<0&&y("talk"+z),z++;let ae=U===2&&L>3.53&&L<3.97?2:U===4&&L>8.14&&L<8.54?4:0;ae&&H[ae===2?"hotaru":"kaede"]==="ready"&&_!==ae&&(y(ae===2?"welcome":"coffee"),_=ae),U!==2&&U!==4&&(_=-1)}function Te(M){$=!0,Z=(R||D===3)&&H.amagasa==="ready"&&o.position.z-x.z>1.45&&Y(x,.97);let L=k[a.afterRain],U=z-1;g(X&&U>=0&&a.chat<Ye[U][1]&&a.cheers<0&&P<1.301&&a.idle>.29?U:-1);let W=Z&&(P>.072&&P<.221||D===3)?"greet":R&&P>.345&&P<.449&&H.neko==="ready"&&Y(h)?"pet":R&&P>.45&&P<.59?"splash":R&&P>=.59&&P<.878&&Y(i.position)?"lamp":X&&P>1.004&&P<1.345&&Y(s)?"cheers":M<0&&P>1.542&&P<1.806&&Y(r)?"beerTap":"";(W!==S||W&&f.classList.contains("bh-dawn-hello")!==(D===3))&&(E(W),pe("")),C&&(W!==C||a.time-p[C]>1.46)&&F(""),Z&&S==="greet"&&!L.waved&&L.step>=(D===3?.27:1.3)&&o.position.z-x.z<9.6&&I("greet")}return{tick:se,show:Te,off:he}}var Fe=new V,mt=new V,Ro=new V(0,1,0),Do=[20,15,6,1],ye=480,oo=new WeakMap,ut=(t,e,o)=>t+(e-t)*o;function Co(t){let e=new Float64Array((ye+1)*8),o=new Float32Array((ye+1)*9),a=t[0][0],i=t.at(-1)[0]-a,n=i===1,f=0;for(let w=0;w<=ye;w++){let u=a+i*w/ye;for(;f<t.length-2&&u>t[f+1][0];)f++;let g=t[f],c=t[f+1],l=t[f-1]||g,d=t[f+2]||c,x=c[0]-g[0],m=(u-g[0])/x;for(let b=1;b<=8;b++){let h=(c[b]-l[b])*x/(c[0]-l[0]),s=(d[b]-g[b])*x/(d[0]-g[0]);e[w*8+b-1]=ut(g[b],c[b],m*m*(3-2*m))+m*(1-m)*(h*(1-m)-s*m)}}let v=0;for(let w=0;w<=ye;w++){let u=Math.min(1,w/30,(ye-w)/30),g=(n?33:i<1?10:8)*u,c=9*w;for(let l=0;l<8;l++){let d=l>=3&&l<6,x=w+(d?n?4:1.45:0)*u,m=g*(d?1.27:1),b=0;for(let h=-3;h<=3;h++){let s=Math.max(0,Math.min(ye,x+m*h/3)),r=Math.min(ye-1,Math.floor(s)),p=Do[Math.abs(h)]/64;b+=p*ut(e[r*8+l],e[r*8+l+8],s-r)}o[c+l]=b}w&&(v+=Math.hypot(o[c]-o[c-9],o[c+2]-o[c-7])),o[c+8]=v}return oo.set(t,o),o}function gt(t,e,o){let a=oo.get(t)||Co(t),i=t[0][0],n=t.at(-1)[0]-i,f=Math.min(1,Math.max(0,(e-i)/n)),v=Math.min(ye-1,Math.floor(f*ye)),w=f*ye-v,u=v*9,g=s=>ut(a[u+s],a[u+s+9],w);o.position.set(g(0),g(1),g(2)),Fe.set(g(3),g(4),g(5));let c=g(8),l=o.position.distanceTo(Fe),d=c*(Math.PI/.717)+.21*Math.sin(c*1.93),x=Math.min(1,f*8,(1-f)*8),m=x*x*(3-2*x)*Math.min(1,l*.45)*Math.min(1,o.position.y*.86)*(i===0?1:.49),b=(.018*Math.sin(d)+.0045*Math.sin(.63*c))*m,h=(.009*Math.cos(2*d-.54)+.0027*Math.sin(d+.49))*m;return mt.subVectors(Fe,o.position).cross(Ro).normalize(),o.position.addScaledVector(mt,b),o.position.y+=h,Fe.addScaledVector(mt,.58*b),Fe.y+=.61*h,o.lookAt(Fe),o.rotateZ(g(7)*.78+.0032*m*Math.sin(d-.56)),o.fov=g(6),o.updateProjectionMatrix(),o.position.distanceTo(Fe)}var eo=t=>[[0,.45,4.53,10.64,-.4,2.22,3.8,57,-.11],[.115,.16,2.25,7.88,-.34,2.16,1.39,55,-.043],[.188,.02,1.49,5.84,t?-.78:-1.32,1.37,2.14,52,.024],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47,.04],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42,.017],[.389,-.49,1.13,3.11,t?-1.86:-1.66,.92,1.23,54,-.036],[.468,.09,.43,2.48,-.07,.15,-.43,54,-.058],[.538,.28,.39,1.92,.16,.48,-2.14,49,-.034],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47,.015],[.735,t?1.19:.035,t?.86:1.75,t?1.45:-.64,t?1.32:.035,t?.86:1.75,-5,43,0],[.815,t?1.34:.14,t?.82:1.84,t?.96:-.93,t?1.32:.14,t?.97:1.84,-5,42,0],[.857,t?.96:.31,t?1.23:1.72,t?-.56:-1.65,t?1.63:1.21,1.58,-4.67,47,-.017],[.882,.54,1.48,-2.31,2.1,1.63,-4.19,53,-.009],[.904,.67,1.56,-3.13,2.86,1.66,-3.84,56,.005],[.925,1.08,1.53,-3.6,3.45,1.57,-3.75,58,.003],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60,0]],to=t=>[[.956,1.57,1.69,3.55,2.49,1.51,.42,t?63:58,.003],[1.073,1.49,1.566,3.26,1.86,1.365,.901,t?60:49,-.013],[1.169,1.21,1.485,2.952,1.757,1.352,.914,t?62:46,-.008],[1.248,.565,1.47,2.791,t?2.39:1.947,1.42,.682,t?60:50,.004],[1.341,-.594,1.512,2.43,.72,1.38,-.225,t?55:52,.014],[1.408,-.952,1.533,2.2,.08,1.33,-.294,t?54:51,.008],[1.477,-.611,1.464,1.61,.22,1.236,.09,t?52:47,-.004],[1.536,-.14,1.363,.979,.266,1.151,.178,t?48:41,-.012],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38,-.008],[1.61,.182,1.277,t?1.043:.79,t?.439:.471,1.147,.197,t?56:38,.001],[1.636,.306,1.247,t?.917:.786,t?.593:.625,1.165,.165,t?52:38,.005],[1.661,.423,1.232,.784,t?.666:.735,1.179,.147,t?48:38,.006],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37,0],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42,-.006],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49,0],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51,0]],Vo=[[eo(!1),to(!1)],[eo(!0),to(!0)]];function it(t,e,o){return gt(Vo[+o][+(e>=.956)],e,t)}function ao(t,e,o){let a=new V,i=new V,n=new tt,f=new V(-2.39,.148,2.72),v=new V(.958016,0,.286715),w=new We().setFromNormalAndCoplanarPoint(v,f.clone().addScaledVector(v,.483)),u=new We(new V(0,0,1),-1.691),g=new Ce(new V(.32,.969,.33),.117),c=new Ce(new V(0,.049,0),.084),l=(d,x=0)=>document.dispatchEvent(new CustomEvent("shop-"+d,{detail:x}));document.addEventListener("click",d=>{if(d.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!o.closest(".night-run"))return;let x=t.getBoundingClientRect(),m=(d.clientX-x.left)/x.width,b=(d.clientY-x.top)/x.height;if(m<0||m>1||b<0||b>1)return;n.setFromCamera({x:m*2-1,y:1-2*b},e);let h=n.ray,s=+o.dataset.travel,r=+o.dataset.walk;if(s>.222&&s<.36&&h.intersectPlane(w,a)){i.copy(a).sub(f);let p=Math.round((.286715*i.x-.958016*i.z)/.109)+4,y=Math.floor((i.y-.958)/.291);p>=0&&p<9&&y>=0&&y<3&&l("drink",1+(y*3+Math.floor(p/2))%4)}else if(r>3.83&&r<4.2&&h.intersectPlane(u,a)){let p=Math.round((a.x+1.213)/.306),y=Math.round((1.558-a.y)/.113);y>=0&&y<5&&p>=0&&p<2&&l("dish",y*2+p)}else r>4.44&&r<5.55&&h.intersectsSphere(g)?l("queue"):r>8.85&&r<9.96&&h.intersectsSphere(c)?l("stamp"):r>2.96&&r<3.36&&m>.1&&m<.9?l("door",1):r>7.38&&r<7.76&&m>.1&&m<.9?l("door",2):r>11.78&&r<12.15?l("door",3):r>16.12&&r<16.51?l("door",4):r>13.12&&r<14.26&&h.intersectsSphere(new Ce(new V(0,.37,0),.24))?l("petal"):r>17.55&&r<18.62&&h.intersectsSphere(new Ce(new V(0,.092,0),.16))&&l("play")})}function Lo(t){let e=document.createElement("canvas");e.height=e.width=512;let o=e.getContext("2d");o.translate(256,256);for(let[a,i]of[[225,5],[208,2]])o.beginPath(),o.arc(0,0,a,0,Math.PI*2),o.strokeStyle="#fff3d4",o.lineWidth=i,o.stroke();return t?(o.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff3d4",o.fillText(t,0,9),new ce(e)):(o.scale(4.63,4.63),o.translate(-32,-29),o.fillStyle="#fff3d4",o.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),o.beginPath(),o.arc(32,41,5,0,Math.PI*2),o.fillStyle="#ff352e",o.fill(),new ce(e))}function st(t,e,o,a=[1,1,1]){let i=new be,n={mark:{value:Lo(o)},tint:{value:new V(...a)},grain:{value:e},ratio:{value:1},t:{value:0}},f=new N({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:`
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
  `}),v=new ue(1,1,58,18);f.side=me;let w=new Ee(v,f,2);return w.frustumCulled=!1,i.add(w),{warm(u){return t.compileAsync(i,u)},paint(u,g,c=!1){g<=.846||(n.t.value=g,n.ratio.value=u.aspect,t.autoClear=c,t.render(i,u),t.autoClear=!0)}}}async function Bo(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let o=[],a=[],i=[];for(let f=0;f<e.byteLength;f+=11){for(let v=0;v<3;v++)o.push(e.getInt16(f+2*v,!0)/1e4),a.push(e.getInt8(f+6+v)/126);i.push(e.getInt8(f+9),e.getInt8(f+10))}for(let f of[0,1,2,2,1,3])o.push(f%2?.87:-.87,f>1?2.23:.19,-.034),a.push(0,0,1),i.push(4,0);let n=new le;for(let[f,v,w]of[["position",o,3],["normal",a,3],["rail",i,2]])n.setAttribute(f,new qe(v,w));return n}async function io(t,e){let o=await Bo(),a=new be,i=new Pe,n,f={room:{value:null},noise:{value:e},pixels:{value:i},slide:{value:0},blend:{value:0},tone:{value:new Ue},stain:{value:new Ue},sun:{value:0}},v=new N({uniforms:f,side:me,transparent:!0,forceSinglePass:!0,vertexShader:`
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
    }`}),w=new j(o,v);return a.add(w),{capture(){t.getDrawingBufferSize(i),(!n||n.image.width!==i.x||n.image.height!==i.y)&&(n?.dispose(),n=new Lt(i.x,i.y),n.magFilter=n.minFilter=kt,f.room.value=n),t.copyFramebufferToTexture(n)},paint(u,[g,c,l,d],x,m){w.rotation.y=-g*Math.PI/2,w.position.set(2.435*g,0,c),f.tone.value.set(l),f.stain.value.set(d).convertLinearToSRGB(),f.slide.value=G(x,.16,.9),f.blend.value=G(x,0,.2);let b=t.domElement,h=f.slide.value;b.dataset.slider=h.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:h,z:c}})),f.sun.value=m,t.autoClear=!1,t.clearDepth(),t.render(a,u),t.autoClear=!0}}}var Ge=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function Eo([t,e],o){let a=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.46,1.51,e+.015,t*3.69,1.55,e-.08,60,.002],[.264,t*.38,1.57,e-.11,t*2.71,1.73,e-.84,59,.006*t]];if(!o)return[...a,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[i,n]=o;return[...a,[.404,.094*t,1.576,e+.303*(n-e),.31*t,1.67,e+.303*(n-e)-3.37,54,.009*t],[.547,.038*t,1.536,e+.666*(n-e),i*1.89,1.77,n-1.21,54,-.003*t],[.674,-i*.046,1.57,n+.478,2.61*i,1.816,n-.165,57,-.009*t],[.775,.46*i,1.55,n+.14,2.71*i,1.74,n,59,-.006*t],[.91,1.64*i,1.5,n+.015,3.8*i,1.53,n,60,0],[1,2.28*i,1.49,n,4*i,1.49,n,60,0]]}var Io=Ge.map((t,e)=>Eo(t,Ge[e+1])),Uo=t=>t-.021*Math.sin(Math.PI*2*t);function so(t,e,o,a,i){let n=at(),f=st(t,n),v={},w={2:0,4:0,6:0,8:0,10:0},u=0,g=-1,c,l=o.clone();io(t,n).then(T=>{c=T,a.dataset.rail="ready",i()}).catch(()=>{a.dataset.rail="cloth"});let d=()=>new Promise(T=>window.requestIdleCallback?requestIdleCallback(T,{timeout:350}):setTimeout(T,30)),x={2:()=>import("./shared-KPHHYN2F.js"),4:()=>import("./shared-YFXW24SV.js"),6:()=>import("./shared-DH7U3QUG.js"),8:()=>import("./shared-SOSUXNBC.js"),10:()=>import("./shared-THCGCMIN.js")},m=!1,b=!1;async function h(T){for(let k of T){let S=qt[k];try{let C=await x[k]();await d();let A=await C[S](d),R=o.clone();A.pose(R,.45,a.clientWidth<=720),await t.compileAsync(A.scene,R),v[k]=A,a.dataset[S]="ready",i()}catch(C){console.warn("Using shop still",S,C)}}}function s(T){m||(m=!0,h([2,4])),T>4&&!b&&(b=!0,h([6,8,10]))}function r(T,k,S,C){if(C.aspect=o.aspect,T===0){let P=k<0?.956:2.13-.19*G(k,0,.62)+.19*G(k,.62,1);return e.paint(C,P,it(C,P,S),0,!!c)}if(!v[T])return!1;let A=Math.min(k,1-k),R=A*(1-G(A,0,.112))*.73,D=T===2?Gt(k):T===10?k:k+(k<.5?-R:R);return v[T].pose(C,D,S,w[T]),e.optics.detail(v[T].scene,C,T,D),!0}function p(T,k,S){let C=(T-.879)/.077,A=!!c&&a.dataset.bar==="ready";A&&C>0&&C<1&&(r(0,-1,k,l),c.capture());let R=e.paint(o,T,S,0,A);return A&&C>0&&C<1&&c.paint(o,Ge[0],C,0),R}function y(T,k,S,C){let A=He(T),R=jt(T,A);if(C&&g===A&&(w[A]+=Math.max(0,Math.min(.15,(S-u)/1e3))),u=S,g=C?A:-1,!(A%2)){let H=r(A,R,k,o);return H||t.clear(),!c&&A<10&&R>.91&&f.paint(o,.846+.112*G(R,.91,1)),!c&&A>0&&R<.12&&f.paint(o,.958+.205*G(R,0,.12)),H}let D=(A-1)/2,P=Uo(R),X=gt(Io[D],P,o);k&&(o.fov+=7,o.updateProjectionMatrix());let z=P<.31,_=z?1-P/.31:(P-.675)/.325,O=z?D:D+1,Z=G(T,6,24.9),$=_>0&&Ge[O]&&c&&r(O*2,z?1:0,k,l);return $&&c.capture(),e.paint(o,ot(T),X,Z,!0,P),$&&c.paint(o,Ge[O],_,Z),!c&&Ge[O]&&_>.58&&f.paint(o,z?1.163-.205*G(_,.58,1):.846+.112*G(_,.58,1)),!0}return{prepare:s,paint:y,firstDoor:p}}function ro(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d"),o=173;function a(){return o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296}function i(c,l,d,x,m){e.fillStyle=m,e.fillRect(c,l,d,x)}function n(c,l,d,x){e.fillStyle=x,e.beginPath(),e.arc(c,l,d,0,2*Math.PI),e.fill()}function f(c,l,d,x){let m=e.createRadialGradient(c,l,0,c,l,d);m.addColorStop(0,x),m.addColorStop(1,"transparent"),n(c,l,d,m)}function v(c,l,d){e.save(),e.translate(c,l);for(let x=0;x<19;x++){e.save(),e.rotate((a()-.5)*1.48);let m=37+a()*46;i(0,-m,1,m,"#667044");for(let b=0;b<6;b++)e.fillStyle=["#758443","#3c5332","#698065","#1f443b"][x%4],e.beginPath(),e.ellipse(b%2?4:-3,-m*.41-b*4,3,8,b%2?.65:-.65,0,Math.PI*2),e.fill();if(x%3!==1)for(let b=0;b<18;b++){let h=b*2.4,s=Math.sqrt(b)*1.45;n(Math.cos(h)*s,-m+Math.sin(h)*s,1.3+2*a(),b%4===0?"#ffc786":d)}e.restore()}i(-17,-34,34,34,"#514539"),i(-15,-34,9,33,"#938170"),i(-19,-35,38,4,"#bfaa86"),i(-12,-21,24,10,"#dbc692"),i(-8,-18,16,1,"#443a30"),i(-6,-16,12,1,"#443a30"),e.restore()}let w=["#cb5746","#d9ae78","#274260","#953934","#79a799","#d5c8ab"];function u(c,l,d){e.save(),e.translate(c,l),e.rotate((a()-.5)*.064),i(-2,-1,52,51,"#130b08"),i(0,0,48,48,w[d%6]);let x=d%2?"#22283b":"#fff4ce";if(d%4===0)n(23,25,18,"#101821"),n(23,25,5,x),n(23,25,1,"#461b17");else if(d%4===1)for(let m=0;m<8;m++)i(7+m*4,12+Math.sin(m*.5)*8,2,18,x);else if(d%4===2){n(30,17,10,"#f97836");for(let m=0;m<16;m++)i(m*3,37-a()*12,3,11,"#141b30")}else for(let m=0;m<6;m++)n(11+m%3*13,16+Math.floor(m/3)*14,6,m===4?"#fff9df":x);e.font="bold 4px Georgia",e.fillStyle=x,e.fillText(["NEON","\u591C\u306E\u97F3","TOKYO","AM 04"][d%4],4,6),i(36,2,9,1,x),i(0,45,48,2,x),e.restore()}for(let c=0;c<=1;c++){e.save(),e.translate(c*512,0),e.beginPath(),e.rect(0,0,512,512),e.clip(),i(0,0,512,512,c?"#132435":"#23342a");for(let l of[132,247,362,477]){if(f(71,l-55,102,"#ba6936"),f(319,l-51,154,c?"#a25433":"#ce854c"),i(0,l-101,512,5,"#f9b371"),c){for(let d=0;d<512;d+=3)i(d,l-62-a()*9,1+a(),76,w[Math.floor(a()*6)]);for(let d=0;d<8;d++)u(7+63*d,l-48,d+Math.floor(l/115)*3)}else for(let d=0;d<7;d++)v(44+72*d,l,["#fff7d7","#ef6652","#eab590","#e99ea8"][Math.floor(a()*4)]);i(0,l,512,15,"#321814"),i(0,l,512,3,"#b96d3f")}for(let l of[56,208,374]){let d=l===208?110:75;i(l,0,2,d,"#190e0a"),f(l,d,113,"#ff9946b0"),n(l,d,11,"#ffefb4"),e.fillStyle="#241918",e.beginPath(),e.arc(l,d-3,24,Math.PI,Math.PI*2),e.fill(),i(l-24,d-4,48,3,"#d78241")}e.restore()}let g=new ce(t);return g.colorSpace=de,g.anisotropy=2,g}function no(t){let e=new Ne(1,1,{colorSpace:de,depthTexture:new Bt(1,1,Mt),generateMipmaps:!0,minFilter:zt}),o=new be,a={image:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new Pe},optics:{value:new St},compact:{value:!1},display:{value:!1}},i=new j(new ue(2,2),new N({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}));i.frustumCulled=!1,o.add(i);let n=t.domElement,f=new V,v=new V;function w(c,l,d,x){return c.getWorldDirection(f),Math.max(.09,v.set(l,d,x).sub(c.position).dot(f))}function u(c,l,d,x,m=!1){if(n.dataset.quality==="eco"){t.render(c,l);return}let b=a.compact.value,h=Math.min(b?4.1:15.5,(b?.0058:.0092)*Math.min(e.width,e.height));a.display.value=m,a.optics.value.set(1/l.near,1/l.far,d,x*h);try{t.setRenderTarget(e),t.render(c,l)}finally{t.setRenderTarget(null)}t.render(o,l)}let g=(c,l,d)=>1/((1-d)/c+d/l);return{film:e,warm:c=>t.compileAsync(o,c),resize(c,l,d){e.setSize(c,l),a.compact.value=d,a.pixel.value.set(1/c,1/l)},street(c,l,d,x,m){if(m!==void 0){let y=G(m,.23,.39)*(1-G(m,.6,.736));u(c,l,x,y*.43);return}let b=G(d,.165,.265)*(1-G(d,.333,.425)),h=G(d,.36,.484)*(1-G(d,.505,.615)),s=G(d,.573,.733)*(1-G(d,.805,.89)),r=g(x,w(l,-1.92,1.41,2.76),b);r=g(r,w(l,.075,.016,.84),h),r=g(r,w(l,1.33,1.86,-4.59),s);let p=G(d,.075,.182)*(1-G(d,.816,.877))*(.29+b*.48+h*.51+s*.74);u(c,l,r,p)},detail(c,l,d,x){let m=G(x,.17,.42)*(1-G(x,.672,.88)),b,h;if(d===2){b=w(l,.317,.966,.335);let s=G(x,.055,.148)*(1-G(x,.175,.247));b=g(b,w(l,-1.034,1.32,1.69),s),h=.83*m+.55*s}else if(d===4)b=w(l,0,.062,0),h=m*.93;else if(d===6)b=w(l,0,.329,.092),h=m;else if(d===8)b=w(l,0,.09,0),h=m*.82;else{t.render(c,l);return}u(c,l,b,h,d===4)}}}var lo=`
uniform sampler2D panorama;
uniform bool compact;
uniform float beerTap;
uniform float guestTime;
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

// The clink releases streams of CO2 at the bottom of the glass. Follow
// their fronts through the drink rather than brightening the entire image.
float cascade(vec2 uv, float t){
  float h=uv.y-1.058;
  float lane=floor(uv.x*114.);
  vec3 seed=hashCell(vec2(lane,1.8));
  float front=t*(.107+.058*seed.x);
  float plume=smoothstep(-.016,.013,front-h)*(1.-smoothstep(.02,.11,front-h));
  vec2 offset=vec2(uv.x+.0016*sin(h*95.+lane+3.*t),h-front);
  float fizz=sparkle(offset*vec2(114.,157.));
  return plume*(.08+.17*seed.z+1.38*fizz);
}

vec3 coldGlass(vec3 N,vec3 V,float dist) {
  vec2 local=p.xz-vec2(.62,.226);
  vec2 radial=local/max(length(local),.0001);
  float a=atan(local.x,local.y+1.e-6);
  vec2 uv=vec2(a*.053,p.y);
  float fine=1.-smoothstep(.68,1.91,dist);
  float pulse=0.;
  if(beerTap>=0. && beerTap<2.5)
    pulse=sin(beerTap*16.)*exp(-2.35*beerTap);
  vec3 bead=vec3(0.);
  if(fine>.001 && kind==5.) {
    bead=moisture(uv,85.,V.x);
    if(!compact)bead+=moisture(uv+vec2(.71,.2),206.,V.x)*.59;
    // A trickle pulls water from the capillary film, briefly clearing its
    // track. Phase varies per meridian. The reset is hidden below the heel.
    float id=floor(uv.x*39.);
    vec3 seed=hashCell(vec2(id,4.17));
    float phase=fract(guestTime*(.116+.036*seed.y)+seed.x);
    float below=p.y-1.236+.203*phase*phase;
    float x=fract(uv.x*39.)-.28-.44*seed.z+.036*sin(p.y*143.+id);
    float path=strip(x,.071)*smoothstep(-.002,.009,below)*(1.-smoothstep(.012,.059,below));
    vec2 drop=vec2(x*8.21,below*208.);
    float mask=(1.-smoothstep(.69,1.15,dot(drop,drop)))*smoothstep(1.059,1.07,p.y)*smoothstep(.1,.23,phase);
    float lit=disk(drop-vec2(.12,.47),15.)+.5*disk(drop+vec2(.12,.56),9.);
    bead=bead*(1.-.94*path)+vec3(lit-.38,drop)*mask;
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
    float wave=pulse*sin(a*3.+beerTap*2.)*.38;
    vec3 ivory=mix(vec3(.87,.65,.41),vec3(1.,.96,.84),smoothstep(1.23,1.254,p.y));
    float micro=smoothstep(.22,.62,texture2D(noise,coord*128.).r);
    float skin=.71+.17*pores+.14*froth+.1*normal.y-.23*border+.13*micro;
    if(fine>.001)skin+=.28*fine*sparkle(coord*219.);
    colour=ivory*(skin+wave*.28)+shine*.22;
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
    float foot=strip(p.y-1.052,.0016)+.61*strip(p.y-1.043,.0007);
    colour=baseGlass+.62*shine+.17*reflection+groove*vec3(.27,.2,.1)+vec3(.04,.04,.05);
    colour+=vec3(.54,.25,.042)*foot*(.22+.78*sin(8.*a+V.x)*sin(8.*a+V.x));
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
    // Use the same clock as the regulars, even as the viewer steps back.
    vec2 stream=uv*vec2(101.,88.);
    stream.y-=guestTime*(3.71+1.08*sin(floor(stream.x)*8.));
    float bubbles=sparkle(stream);
    if(!compact)bubbles+=.54*sparkle((uv-vec2(0.,guestTime*.021))*182.);
    c+=vec3(1.,.88,.55)*fine*bubbles*.49;
    if(beerTap>=0. && beerTap<2.5){
      float clink=cascade(uv,beerTap);
      if(!compact)clink+=.54*cascade(uv+vec2(.052,0.),beerTap*1.233);
      c+=vec3(1.,.79,.34)*clink*fine;
    }
    c+=bead.x*vec3(.92,.9,.82);
  }
  float cap=p.y-1.232+texture2D(noise,uv*34.).r*.006-.006*pulse*sin(a);
  float collar=smoothstep(-.009,.001,cap);
  c=mix(c,vec3(.84,.61,.28),collar*.87);
  c+=vec3(.25,.19,.08)*strip(cap+.005,.0011)*(.56+.41*sin(46.*a));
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
  // Backlit glass gets warm at its shoulder and again at the thick punt.
  float stripe=strip(N.x-.72,.055)+.33*strip(N.x+.53,.136);
  c+=base*vec3(1.07,.89,.41)*(.25+.75*thin)*(.55+.47*stripe);
  c+=vec3(.52,.26,.069)*stripe*(.24+.77*abs(N.y));
  c+=vec3(.81,.31,.062)*strip(p.y-1.045,.004)*(.24+.76*stripe);
  return c+vec3(.12,.19,.19)*F;
}
`;function co(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),o=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((i,n)=>{e.save(),e.translate(n%4*256,Math.floor(n/4)*256),e.fillStyle=o[n]||(n===12?"#a50009":n===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let v=[1,2,4,5,12,13].includes(n)?"#fff4d8":"#210f0e";if(e.fillStyle=v,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=n===0?"#ab6814":v,e.lineWidth=2,e.strokeRect(7,7,242,242),n>=4&&n<8){let w=n-4,u=["KISSATEN","MIDNIGHT","RAMUNE","SENCHA"][w],g=["#301810","#bc4831","#187590","#398052"][w],c=e.createLinearGradient(0,0,0,245);c.addColorStop(0,"#fff4cf33"),c.addColorStop(.52,"#fff4cf00"),c.addColorStop(1,"#000d273f"),e.fillStyle=c,e.fillRect(0,0,256,256),e.save(),e.globalAlpha=.37,e.lineWidth=2,e.strokeStyle=g;for(let l=0;l<252;l+=24)for(let d=0;d<300;d+=48)for(let x=5;x<=23;x+=6)e.beginPath(),e.arc(d+(l%48?24:0),l,x,Math.PI,2*Math.PI),e.stroke();e.restore(),e.fillStyle=g,e.fillRect(0,10,256,24),e.fillStyle="#fff6e3",e.font="bold 17px Georgia",e.fillText(u,128,22),e.fillStyle=o[n],e.fillRect(82,39,92,155),e.strokeStyle=v,e.lineWidth=1.5,e.strokeRect(82,39,92,155),e.fillStyle=v,e.font="900 "+Math.min(82,Math.floor(128/i.length))+'px "Yu Mincho",serif',Array.from(i).forEach((l,d)=>e.fillText(l,128,115+(d-(i.length-1)*.5)*(130/i.length))),e.fillStyle=g,e.beginPath(),e.arc(180,177,20,0,2*Math.PI),e.fill(),e.fillStyle="#fff0de",e.font="bold 22px serif",e.fillText("\u5BB5",180,176),e.fillStyle=g,e.fillRect(0,207,256,31),e.fillStyle="#ffecc6",e.font="bold 17px serif",e.fillText("\u6771\u4EAC  \u2022  "+["\u6DF1\u714E\u308A","\u7121\u7CD6","\u70AD\u9178","\u56FD\u7523\u8336\u8449"][w],128,223)}else if(n>=12)e.font=n===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,n===12?2.1:5),e.fillText(i,128,n===12?62:26);else if(n===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(i,128,79),e.fillStyle=v,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let w=i.length;e.scale(n>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/w))+'px "Yu Mincho",serif',[...i].forEach((u,g)=>e.fillText(u,n>7?68:128,107+(g-(w-1)/2)*(176/w))),e.font="bold 16px serif",e.fillText(n>7?"\u30FB":"\u6771 \u4EAC",n>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let i of[94,105])e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}async function Fo(){let t=Ie("bounce"),e=await fetch("assets/bh/yoi.bin");if(!e.ok)throw Error("Bar model unavailable");let o=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),a=new DataView(o);if(a.getUint32(0)!==1498368305)throw Error("Invalid model");let i=4,n=0,f=(c=1)=>{let l=0,d=0;for(let p=0,y=i;p<c;p++){let T=a.getUint32(y,!0),k=a.getUint32(y+4,!0);if(y+=8+T*16+k*4,y>o.byteLength)throw Error("Truncated Yoi batch");l+=T,d+=k}let x=new Uint32Array(d),m=new le,b=new Float32Array(l*3),h=new Int8Array(l*3),s=new Uint8Array(l*2),r=new Uint8Array(l*4);for(let p=0,y=0,T=0;p<c;p++){let k=a.getUint32(i,!0),S=a.getUint32(i+4,!0);i+=8,p===1&&(n=T);for(let A=y;A<y+k;A++,i+=16){for(let R=0;R<3;R++)b[A*3+R]=a.getInt16(i+2*R,!0)/4e3,h[A*3+R]=a.getInt8(i+6+R);for(let R=0;R<2;R++)s[A*2+R]=a.getUint8(i+9+R);for(let R=0;R<4;R++)r[A*4+R]=a.getUint8(i+11+R)}let C=new Uint32Array(o,i,S);if(y===0)x.set(C);else for(let A=0;A<S;A++)x[T+A]=C[A]+y;i+=S*4,T+=S,y+=k}return m.setAttribute("position",new q(b,3)),m.setAttribute("normal",new q(h,3,!0)),m.setAttribute("uv",new q(s,2,!0)),m.setAttribute("ink",new q(r,4)),m.setIndex(new q(x,1)),m.computeBoundingSphere(),m},v=[f(),f(),f(2),n];if(i!==o.byteLength)throw Error("Bad batch lengths");let w=await t,u=w?.byteLength>=16&&new DataView(w).getUint32(0,!0)===o.byteLength&&w.byteLength===16+3*(v[0].attributes.position.count+v[1].attributes.position.count+v[2].attributes.position.count),g=4;for(let c of v.slice(0,3)){let l=c.attributes.position.count,d=u?new Uint8Array(w,g,3*l):new Uint8Array(l*3);if(!u)for(let x=0;x<d.length;x+=3)d[x]=255;c.setAttribute("visibilityField",new q(d,3,!0)),g+=l*3}return v}function No(){let t=new ce(co());return t.anisotropy=4,t}var fo=`
attribute vec4 ink;
attribute vec3 visibilityField;
uniform float beerTap;
varying vec3 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 // The rising head tips against the lip, restoring under gravity. Keep the
 // walls fixed, with the foam and lager bonded at their shared interface.
 if(beerTap>=0. && beerTap<2.5 && (kind==5. || kind==6.)){
   float amount=smoothstep(1.19,1.23,p.y)*(1.-.59*smoothstep(1.24,1.26,p.y));
   float tilt=.12*sin(beerTap*16.)*exp(-2.35*beerTap);
   p.y+=amount*(tilt*(p.x-.62)+.0029*sin(1.257*beerTap));
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,qo=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec3 ambient;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${lo}
${pt}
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
   if(i<4.){
     // Light follows the bottle shoulder. The paper at the seam picks up
     // a copper grazing edge from the bar, never a glass-like highlight.
     float curl=smoothstep(.0,.51,abs(st.x-.5));
     float roll=.78+.28*max(0.,dot(V,N))-.32*curl;
     c*=roll;
     c+=paper*vec3(.33,.167,.05)*(.52+.48*curl)*(.35+.65*hot);
     c+=vec3(.152,.081,.033)*strip(min(st.y,1.-st.y),.012)*grit;
   }
   c+=.07*reflection;
 }else if(kind==1.){
   vec2 grain=mix(wood,wood.yx,step(.6,abs(N.y)));
   float fibre=texture2D(sumi,grain*vec2(.59,2.1)+rot*.034).a;
   c*=.28+1.01*fibre+.18*grit;
   c+=glow*.052*strip(R.y-.27,.026)*fibre;
   c+=glow*.19*sheen*(.51+rot)+edge*.085*teal;
   if(shelf>.5){
     float trim=strip(p.z+1.78,.009)*strip(shelfBand-.035,.006);
     c+=vec3(.53,.31,.071)*trim*(.57+.43*rot);
   }
   // Thin speckled cork over a dark brass coaster. The glass sits inside
   // the darker wet ring. Its heel focuses a small crescent of amber light.
   if(p.y>1.03 && p.y<1.036 && abs(p.x-.62)<.086 && abs(p.z-.226)<.086){
     vec2 at=p.xz-vec2(.62,.226);
     float r=length(at);
     float dry=texture2D(noise,p.xz*21.86).r;
     float wet=smoothstep(.050,.056,r)*(1.-smoothstep(.058,.066,r+.002*dry));
     c=vec3(.201,.072,.029)*(.41+.8*dry+.22*fibre)*(1.-.47*wet);
     c+=vec3(.43,.26,.131)*strip(r-.079,.00057)*(.71+.31*grit);
     c+=vec3(.66,.294,.045)*strip(r-.056,.0034)*smoothstep(.017,.05,at.y)*dry;
     c+=wet*reflection*.37;
   }
 }else if(kind==3.){
   c=albedo*(.14*irradiance+reflection*1.36+vec3(.17)*edge+.11*rot);
   if(!outside && p.z>-.74 && p.y>1.) c+=albedo*roomLight(R,2.6)*.64;
 }else if(kind==4.){
   if(shelf<.1 && !outside && !mirror)c=bottleGlass(N,V,distanceToEye);
   else {
     // Inexpensive image of the top strip and the next bay on each of
     // the 108 back-bar bottles. Only near bottles sample the panorama.
     float shoulder=max(0.,N.y);
     float lip=strip(N.x-.59,.055)+strip(N.x+.78,.030);
     float backLit=(.19+.79*hot+.26*shoulder);
     c=albedo*(.26+.77*edge+.43*key)+reflection*.62;
     c+=vec3(.87,.56,.23)*(lip*.4+.54*shoulder)*backLit;
     c+=vec3(.09,.33,.38)*edge*max(0.,-N.x);
   }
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
   float pores=texture2D(noise,(p.xz+p.yz)*61.).r;
   float roll=.5+.5*cos(r*32.+crinkle*4.8+.65*sin(17.*cut.x)+atan(cut.y,cut.x+.0001));
   float skin=1.-smoothstep(.64,.99,abs(N.z));
   vec3 fold=mix(vec3(.91,.42,.071),vec3(1.,.83,.34),.51+.49*roll);
   vec3 toast=mix(vec3(.72,.22,.036),vec3(1.09,.71,.143),smoothstep(.19,.62,fleck));
   c=mix(fold,toast,skin)*(.52+.28*key+.31*max(0.,N.y)+.169*crinkle);
   c*=.43+.57*smoothstep(1.047,1.064,p.y);
   c*=.81+.21*smoothstep(.86,.99,1.-abs(cut.x)*.17);
   c*=.84+.27*pores;
   c+=vec3(.84,.432,.09)*(.156+.119*crinkle)*(1.-skin);
   c+=vec3(1.,.72,.28)*skin*smoothstep(.57,.83,pores)*(.28+.42*sheen);
   c+=vec3(.92,.6,.15)*skin*.22*smoothstep(.49,.85,abs(cut.x));
 }else if(kind==16.){
   c=base*(.36+.44*max(N.y,0.)+.28*key+.22*edge)+.48*reflection;
 }else if(kind==17.){
   vec2 d=vec2(p.x-(p.x<0.?-1.37:(p.x<1.?.255:1.454)),p.z-.21);
   float r=length(d);
   float glaze=texture2D(noise,p.xz*27.).r;
   c=base*(.41+glaze*.53)+.37*reflection;
   c+=vec3(.69,.41,.13)*strip(r-.113,.0016);
   c+=vec3(.74,.67,.42)*smoothstep(.77,.85,glaze);
   c+=vec3(.108,.379,.34)*strip(r-.105,.00064);
   c+=vec3(.67,.38,.127)*strip(r-.11,.00052);
   c+=vec3(.23,.47,.42)*strip(r-.116,.0031)*glaze;
   if(!compact && distanceToEye<1.27)c+=roomLight(R,2.81)*(.21+.23*glaze);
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
   c=base*(shelf>.5?(.15+.87*hot):.44);
   if(shelf>.5 && p.z< -2.1){
     // The frosted backing loses light behind each bottle and toward the
     // corners of each bay. Align the falloff with the real Blender grid.
     float bay=mod(p.x+.33,.66)-.33;
     float shadow=strip(mod(bay,.143)-.0715,.046)*step(abs(bay),.288);
     c*=1.-.39*shadow*(1.-smoothstep(.41,.83,shelfBand));
     c+=vec3(.62,.3,.088)*exp(-abs(shelfBand-.89)*17.)*(.68+.44*rot);
   }
   if(p.x>3.55){
     vec2 glass=p.zy+vec2(R.z,R.y)*.035;
     float mist=texture2D(sumi,glass*vec2(.63,.26)).b;
     float water=moisture(glass,26.,V.z).x;
     c=vec3(.084,.46,.58)*(.15+.65*rot+.26*mist)*(.51+.49*wash);
     c+=vec3(.04,.148,.19)*water;
     vec2 reflection=vec2(p.z+.43,p.y-2.06)-vec2(V.z,V.y)*.8;
     c+=vec3(.49,.12,.02)*disk(reflection,4.)*(.46+.39*mist);
     // Defocused street lamps behind the wet shoji. Parallax is measured
     // against the pane, so moving sideways changes what each sash reveals.
     vec2 street=p.zy-V.zy*.84;
     vec2 lane=street-vec2(-.56,1.64);
     float hanging=mod(street.x+.195,.39)-.195;
     float run=texture2D(noise,p.zy*vec2(12.7,.69)).r;
     float diffusion=.54+.26*mist+.24*run;
     float lamps=disk(vec2(hanging,lane.y+.095*sin(street.x*9.)),28.);
     c+=vec3(.92,.22,.06)*lamps*exp(-abs(lane.x)*1.4)*diffusion;
     c+=vec3(.14,.36,.47)*disk((lane-vec2(1.8,-.24))*vec2(1.82,.66),3.)*diffusion;
     c+=vec3(.085,.191,.24)*smoothstep(.62,.81,run)*mist;
     c+=vec3(.41,.123,.043)*disk(reflection-vec2(.43,-.29),8.);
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
   // The LED strip runs behind each can. Round off their lithographed
   // labels and put specular bands on the clear lacquer above the print.
   float width=dot(side,d);
   float slot=mod(width+.0545,.109)-.0545;
   float row=mod(d.y-1.008+.082,.291)-.082;
   if(kind>=24. && kind<28.){
     float limb=smoothstep(.3,.99,abs(slot)*25.64);
     float top=smoothstep(.02,.183,row);
     float lobe=dot(V,side)*.016;
     float foil=strip(slot-.021-lobe,.0022)+strip(slot+.029-lobe,.0009);
     c*=vec3(.91,.96,1.)*(.72+.42*top-.46*limb);
     c+=vec3(.48,.72,.85)*limb*.28+vec3(.9,.98,1.)*foil*(.08+.22*top);
     c+=vec3(.84,1.,1.)*strip(row-.177,.0015)*.45;
     c*=.69+.31*smoothstep(.019,.038,row);
   }
   if(kind==10. && dot(front,d)>.36 && d.y>.91 && abs(width)<.509){
     if(dot(front,d)<.39){
       float grille=strip(mod(d.y,.011)-.0055,.00062);
       float shadow=(1.-smoothstep(.01,.085,abs(slot)))*smoothstep(-.04,.09,row);
       c=mix(vec3(.148,.3,.37),vec3(.76,1.16,1.19),smoothstep(-.045,.179,row));
       c*=1.-.31*shadow-.071*grille;
       c*=.48+.52*smoothstep(.0,.085,.513-abs(width));
     } else if(row>-.047 && row<.002){
       c=mix(vec3(.91,.34,.029),vec3(1.41,1.12,.57),strip(row+.019,.004));
     }
   }
   if(abs(pane.x)<.505 && abs(pane.y)<.446 && dot(V,front)>.05 && dot(front,d)>.3){
     vec2 ray=vec2(dot(V,side),V.y);
     float streak=pane.x-.34*pane.y+ray.x*1.6;
     float rain=0.;
     if(distanceToEye<2.8){
       vec3 dew=moisture(pane,47.,ray.x);
       rain=dew.x*(1.-smoothstep(2.1,2.8,distanceToEye));
       streak+=.063*dew.y;
     }
     float fog=texture2D(noise,pane*.64).r;
     vec3 coolGlass=vec3(.45,.87,1.);
     c*=.81+.12*dot(N,V)+.08*fog;
     c+=coolGlass*(.04+strip(streak-.2,.071)*.091+strip(streak-.09,.009)*.31+.041*fog);
     c+=vec3(.93,.18,.07)*disk(vec2(streak+.41,pane.y*1.38-.12),11.)*.22;
     // Neighboring lanterns and narrow timber verticals reflected in the
     // cover glass slide across labels with parallax as the camera passes.
     vec2 back=pane+ray*1.13;
     float timber=strip(mod(back.x,.113)-.0565,.012);
     float flare=disk((back-vec2(-.29,.01))*vec2(1.21,.56),36.);
     c+=vec3(1.,.51,.17)*flare*(.33-.19*timber);
     c+=coolGlass*strip(streak+.29,.04)*(.12+.19*rain);
     c+=coolGlass*.59*rain;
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
}`,jo=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap,sumi;
${pt}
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
 vec2 caustic=p.xz-vec2(.62,.226);
 float tear=caustic.x-.16*caustic.y+.013*(fibre-.47);
 float spot=pool((caustic-vec2(.003,.138))*vec2(1.85,.94),82.);
 float arc=caustic.y-.191;
 float fold=abs(tear)-6.2*arc*arc-.003;
 float cusp=exp(-88.*abs(fold))*spot;
 wood+=vec3(1.,.34,.055)*spot*(.25+.64*fibre);
 wood*=.64+.77*cedar;
 wood=mix(wood,vec3(.49,.233,.132),use*.36);
 image*=1.-.43*use;
 wood*=.69+.31*smoothstep(.0,.011,min(board,1.-board));
 vec3 c=wood*(baked*baked*1.18)+image*(.165+.46*fresnel)*(.28+.72*baked.r);
 c+=vec3(1.,.56,.16)*(cusp*.86+spot*.18)*(.32+.76*line)*smoothstep(.08,.098,caustic.y);
 c+=vec3(.97,.63,.36)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-d.x,1.09,-p.z-.43)))),48.)*(.18+.32*cedar)*baked;
 if(car.y>0.)c+=shaft(p)*(.41+.41*fibre)*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 gl_FragColor=vec4(c,1.);
}`,Go=`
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
}`;async function po(t,e,o,a){let i=Ie("kanpai"),[[n,f,v,w],u,g]=await Promise.all([Fo(),new Oe().loadAsync("assets/bh/counter-light.webp"),new Oe().loadAsync("assets/bh/counter-shadow.webp")]);u.wrapS=$e;let c={panorama:{value:u},sumi:o,compact:{value:!1},noise:{value:e},printMap:{value:No()},car:{value:new V(0,0,1)},time:{value:0},mirror:{value:!1},guestTime:{value:0},cheers:{value:-1},beerTap:{value:-1}};function l(D){return new N({uniforms:{...c,outside:{value:D}},vertexShader:fo,fragmentShader:qo})}let d=new j(n,l(!0));d.layers.enable(1),d.layers.enable(2);let x=new be,m=new be,b=new Ne(1,1),h=Array.from({length:5},()=>new V),s=new je;s.layers.set(1);let r=new Be,p=new V,y=l(!1),T=new j(v,y);T.layers.enable(1);let k=new j(f,new N({uniforms:{noise:{value:e},reflected:{value:b.texture},lightMap:{value:g},sumi:o,car:c.car,reflectionVP:{value:r}},vertexShader:fo,fragmentShader:jo})),S=Xt(c);x.add(T,k,S);let C;i.then(D=>{let P=x.children.length;Zt(x,D,c)?(C=x.children[P],t.domElement.dataset.kanpai="ready"):t.domElement.dataset.kanpai="base"}).catch(()=>{t.domElement.dataset.kanpai="base"});let A={lamps:{value:h},plate:{value:a.texture},zBuffer:{value:a.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new Pe},compact:{value:!1}},R=new j(new ue(2,2),new N({uniforms:A,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Go}));return R.frustumCulled=!1,m.add(R),{vending:d,warm(D){return Promise.all([t.compileAsync(x,D),t.compileAsync(m,D)])},resize(D,P,X){let z=X?.29:.42;b.setSize(Math.ceil(D*z),Math.ceil(P*z)),A.compact.value=c.compact.value=X,A.pixel.value.set(1/D,1/P)},paint(D,P,X,z){c.guestTime.value=z?.chat??0,c.cheers.value=z?.cheers??-1,c.beerTap.value=z?.beerTap??-1,c.time.value=P+(z?.time??0)*.053,S.count=c.compact.value?10:15;let _=(P-1.248)*62;c.car.value.set(_,Se.smoothstep(P,1.172,1.232)*(1-Se.smoothstep(P,1.291,1.365)),1),z&&(c.car.value.y*=1-Se.smoothstep(z.idle,.12,.76)),z&&z.power>c.car.value.y&&c.car.value.set(z.car,z.power,z.direction);let O=Se.smoothstep(P,1.539,1.649),Z=Se.smoothstep(P,1.408,1.54)*(1-Se.smoothstep(P,1.75,1.834));D.getWorldDirection(p);let $=(.62-D.position.x)*p.x+(1.166-D.position.y)*p.y+(.26-D.position.z)*p.z,H=(.255-D.position.x)*p.x+(1.095-D.position.y)*p.y+(.21-D.position.z)*p.z,E=Se.lerp(H,$,O);A.focus.value=1/((1-Z)/X+Z/Math.max(.15,E)),A.near.value=D.near,A.far.value=D.far,D.updateMatrixWorld();for(let F=0;F<h.length;F++){let I=h[F].set((F-2)*1.32,2.11+F%2*.095,-.43),J=I.distanceTo(D.position);I.project(D),I.z>1?I.set(-4,-4,30):I.set(I.x*.5+.5,I.y*.5+.5,2.3*J/D.projectionMatrix.elements[5])}s.position.copy(D.position),s.position.y=2.06-D.position.y,D.getWorldDirection(p),p.y*=-1,s.lookAt(p.add(s.position)),s.projectionMatrix.copy(D.projectionMatrix),s.updateMatrixWorld(),r.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),C&&(C.visible=!1),c.mirror.value=!0,t.setRenderTarget(b),v.setDrawRange(w,v.index.count-w),t.render(x,s),v.setDrawRange(0,v.index.count),C&&(C.visible=P<1.51||P>1.894),c.mirror.value=!1,t.setRenderTarget(a),t.render(x,D),t.setRenderTarget(null),t.render(m,D)}}}var Ke=Wt+`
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
`;function ho(t,e,o,a,i,n){return new N({uniforms:{...i,noise:{value:a},shops:{value:t},displayPaper:{value:ro()},signs:{value:e},grain:{value:o},decals:{value:n}},vertexColors:!0,vertexShader:`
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
    }`,fragmentShader:Ke+`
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
    }`})}function vo(t,e){let o=new Je,a=new Et(1.69,3.54,24,1,!1);for(let[i,n]of t){let f=new N({transparent:!0,blending:Le,side:Tt,depthWrite:!1,uniforms:{source:{value:new V(i,3.58,n)},grain:{value:e},compact:{value:!1}},vertexShader:`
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
    }`}),v=new j(a,f);v.position.set(i,1.81,n),o.add(v)}return o}function mo(t,e,o,a,i,n,f,v,w){let u=new je,g=st(e,o),c=no(e),l,d;u.layers.set(1),t.traverse(r=>r.layers.enable(1));let x=new Ne(1,1,{depthBuffer:!0,generateMipmaps:!1}),m=new Be,b={pavement:{value:o},iron:{value:v},image:{value:x.texture},mirrorVP:{value:m},...n.uniforms,noise:{value:f},compact:{value:!1}},h=new N({uniforms:b,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:Ke+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron,sumi;
   uniform float footTime,afterRain;
   uniform vec3 splashHit;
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
     float glint=0.;
     if(splashHit.z>=0. && splashHit.z<1.5){
       // The crest travels in street metres. The reflected image bends in
       // opposite directions on either side of the impact.
       vec2 d=ground.xz-splashHit.xy;
       float rad=length(d),age=splashHit.z;
       float front=rad-.87*age;
       float train=1.-smoothstep(.025,.24,abs(front+.053));
       float force=train*(1.-smoothstep(.12,1.5,age))*(.48+.72*pool);
       float a=force*sin(front*64.+.72*aggregate);
       bend+=a*d/(rad+.03)*vec2(.042,.099);
       glint=max(a,0.)*max(a,0.)*(.45+.68*pebble.b);
     }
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
       float path=mix(-3.6,-14.05,afterRain)+1.1*footTime;
       vec2 offset=ground.xz-vec2(mix(-.58,.33,afterRain),path);
       float visibility=smoothstep(.6,1.95,cameraPosition.z-path);
       // Soft occlusion in the pool of light below the moving umbrella.
       c*=1.-visibility*(.44*exp(-4.*dot(offset,offset))+.27*exp(-dot(offset*vec2(21.,6.),offset)));
     }
     c+=glint*vec3(.112,.176,.206);
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`}),s=new j(new ue(6.6,49),h);return s.rotation.x=-Math.PI*.5,s.position.z=-10,t.add(s),{optics:c,warm(r){return Promise.all([g.warm(r),c.warm(r)])},async prepareBar(r){let p=await po(e,f,n.uniforms.sumi,c.film);await p.warm(r.clone()),d&&p.resize(...d),t.add(p.vending,w),n.invalidate(),l=p},resize(r,p,y){d=[r,p,y],c.resize(...d),l?.resize(...d);let T=y?.29:.43;x.setSize(Math.max(96,Math.round(r*T)),Math.max(128,Math.round(p*T))),b.compact.value=y;for(let k of i.children)k.material.uniforms.compact.value=y},paint(r,p,y,T=0,k=!1,S){if(p>=.956)return l&&l.paint(r,p,y,this.living),(!k&&p<=1.17||!l)&&g.paint(r,p,!l),!!l;n.bake(b.compact.value),b.travel.value=(this.living?.time??0)*.24,b.dawn.value=T,b.railTime.value=this.living?.rail??0,b.afterRain.value=this.living?.afterRain??0,b.greet.value=this.living?.greet??-1,b.pet.value=this.living?.pet??-1,b.lampX.value=this.living?.lampX??1.33,this.living?.splashHit&&b.splashHit.value.copy(this.living.splashHit),b.footTime.value=(S==null||b.afterRain.value>0)&&e.domElement.dataset.amagasa==="ready"?this.living?.foot??0:-1,u.position.copy(r.position),u.position.y*=-1,u.rotation.set(-r.rotation.x,r.rotation.y,-r.rotation.z,r.rotation.order),u.projectionMatrix.copy(r.projectionMatrix),u.updateMatrixWorld(),m.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s.visible=a.visible=i.visible=!1,e.setRenderTarget(x),e.render(t,u),e.setRenderTarget(null),s.visible=a.visible=i.visible=!0,c.street(t,r,p,y,S),k||g.paint(r,p)}}}function _o(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(o,a,i)=>{t.strokeStyle=i,t.lineWidth=a,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let o=0;o<30;o++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",o%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),o%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let o of[-190,190])t.fillStyle="#151515",t.fillRect(o-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(o-13,-3,26,6);t.restore()}function uo(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),_o(e),e.textAlign="center",e.textBaseline="middle";for(let a of[!1,!0]){let i=a?96:0;e.fillStyle=a?"#083637":"#b01009",e.fillRect(512,i,512,96),e.strokeStyle=e.fillStyle=a?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,i+7,496,82),e.font=a?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(a?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,i+50,440);let n=a?768:512;e.fillStyle=a?"#09373c":"#97211c",e.fillRect(n,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...a?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((f,v)=>e.fillText(f,n+(a?96:32)+64*v,261,53));for(let f of[207,316])e.fillRect(n,f,256,2)}for(let a=0;a<4;a++){let i=512+128*a;e.fillStyle=a===0?"#cb1905":"#0048aa",e.fillRect(i,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(a===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",i+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][a],i+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[a,i,n,f]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let v=a===3?914:512+a*134;e.fillStyle=n,e.fillRect(0,v,1024,134),e.strokeStyle=e.fillStyle=f,e.lineWidth=2,e.strokeRect(12,v+7,1e3,120),e.font=a===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(i,512,v+(a===3?55:68),940)}let o=new ce(t);return o.colorSpace=de,o.anisotropy=2,o}var Ae=(t,e,o,a)=>[(t+1)/1024,1-(e+a-1)/1024,(t+o-1)/1024,1-(e+1)/1024];function bt(t,e,o,a){let i=o>0,n=(v,w,u,g,c,l)=>{let d=o*u,x=a+o*(v-g*.5),m=x+o*g;t.face([d,w,x],[d,w,m],[d,w+c,m],[d,w+c,x],16777215,5,l)},f=i?6833718:5513499;t.box(o*2.67,2.48,a,.15,.46,2.48,f),n(0,2.271,2.588,2.378,.415,a<-25?Ae(0,914,1024,110):a<-16?Ae(0,i?646:512,1024,134):a>-6?Ae(0,780,1024,134):Ae(512,i?96:0,512,96)),t.box(o*2.664,.18,a,.68,.06,1.91,8484723);for(let v of[-1,1]){t.box(o*2.64,1.21,a+v*.862,.136,2.1,.097,f),e.box(o*2.675,.44,a+v*.4,.145,.48,.809,f);for(let w=0;w<5;w++)e.box(o*2.666,1.46,a+v*(.063+w*.16),.066,1.55,.023,f);e.rod([o*2.559,.886,a+v*.108],[o*2.559,1.241,a+v*.108],.017,15448425)}if(!(a<-16||a>-6)){t.rod([o*2.491,2.202,a-1.026],[o*2.491,2.202,a+1.026],.027,f);for(let v=0;v<4;v++)n((v-1.5)*.417,1.593+.015*Math.cos(v*4),2.489-.012*v,.404,.622,Ae((i?768:512)+v*64,192,64,140))}}function go(t){let e=(a,i,n)=>[-2.39+.286715*a+.958016*n,.148+i,2.72-.958016*a+.286715*n],o=(a,i,n,f,v,w)=>{let u=a-f*.5,g=a+f*.5;t.face(e(u,i,n),e(g,i,n),e(g,i+v,n),e(u,i+v,n),16777215,6,w)};for(let a=0;a<3;a++){let i=1.008+a*.291;for(let n=0;n<9;n++){let f=(a*3+Math.floor(n/2))%4;o((n-4)*.109,i-.001,.483,.089,.041,Ae(512+128*f,332,128,84))}}o(.257,.727,.388,.144,.052,Ae(512,416,120,96)),o(-.021,.319,.395,.216,.063,Ae(632,416,152,96)),o(-.21,.583,.333,.549,.237,Ae(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),o(.404,.736,.39,.01,.038,Ae(516,420,9,83));for(let a=0;a<9;a++){let i=.234+a*.032;t.face(e(-.581,i,-.223),e(-.581,i,.151),e(-.581,i+.013,.151),e(-.581,i+.013,-.223),2364181)}return t.finish()}function xo(t,e,o,a,i){let n=new N({uniforms:{dawn:e,travel:a,railTime:i,noise:{value:o}},vertexShader:`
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
      }`}),f=t(n),v=(c,l,d,x,m,b,h=1,s=1)=>{let r=c-x/2,p=c+x/2;f.face([r,l,d],[p,l,d],[p,l+m,d],[r,l+m,d],16777215,b,[0,0,h,s])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([c,l,d,x],m)=>{v(c,0,l,d,x,1,Math.ceil(d*(m%2?7:10)),Math.ceil(x*(m%2?5:6))),v(c,x,l,d+.021,.026,2),v(c-d*.18,x,l,d*.32,x*.051,2),m%3===0&&(v(c,x,l,.015,.443,2),v(c,x+.44,l,.036,.034,3))});let u=-31.59;v(0,.915,u,15,.175,4),v(0,1.078,u+.01,15,.022,4),v(0,1.618,u,15,.008,4);for(let c=-2;c<=2;c++){let l=c*2.88+.86;v(l,0,u,.132,.915,4),v(l,.77,u+.002,.35,.14,4),v(l,1.084,u+.02,.026,.66,4),v(l,1.646,u+.02,.285,.024,4),v(l-.102,1.617,u+.02,.021,.038,4)}for(let c=0;c<7;c++){let l=-.98-1.96*c;v(l,1.134,u-.035,1.935,.323,5),v(l,1.09,u-.049,1.948,.049,6),v(l,1.452,u-.05,1.83,.029,6);for(let d of[-1,1])v(l+d*.46,1.48,u-.05,.42,.038,6);(c===0||c===6)&&v(l+(c===0?.944:-.944),1.235,u-.02,.044,.036,c===0?7:8)}v(0,0,-46,78,52,0);let g=f.finish();return g.renderOrder=1,g}function bo(t,e,o,a){if(!(e instanceof ArrayBuffer)||e.byteLength<84)return!1;let i=new DataView(e);if(i.getUint32(0)!==1431784241)return!1;let n=[],f=4,v=0,w=10;for(let h=0;h<20;h++){if(f+4>e.byteLength)return!1;let s=i.getInt16(f,!0)/960,r=i.getUint16(f+2,!0);if(s>=w||s<-31||!r||r>512)return!1;w=s,n.push({z:s,size:r,start:v*6}),f+=4+r*28,v+=r}if(f!==e.byteLength)return!1;let u=new le,g=new Float32Array(v*12),c=new Uint8Array(v*16),l=new Uint8Array(v*8),d=new Uint16Array(v*6);f=4;let x=0;for(let h of n){f+=4;for(let s=0;s<h.size;s++,x++,f+=28){if(i.getUint8(f+3)>10)return!1;let r=x*4;d.set([r,r+1,r+2,r,r+2,r+3],x*6),l.set([0,0,1,0,1,1,0,1],x*8);for(let p=0;p<4;p++){let y=(r+p)*3,T=f+4+p*6;g[y]=i.getInt16(T,!0)/8e3,g[y+1]=i.getInt16(T+2,!0)/4e3,g[y+2]=i.getInt16(T+4,!0)/960;for(let k=0;k<4;k++)c[(r+p)*4+k]=i.getUint8(f+k)}}}u.setAttribute("position",new q(g,3)),u.setAttribute("uv",new q(l,2)),u.setAttribute("finish",new q(c,4)),u.setIndex(new q(d,1)),u.computeVertexNormals();let m=new N({uniforms:o,side:me,vertexShader:`
      attribute vec4 finish;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      void main(){
        p=position; N=normal; st=uv; pigment=vec4(finish.rgb/255.,finish.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:a+`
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
      }`}),b=new j(u,m);return b.layers.enable(2),b.onBeforeRender=(h,s,r)=>{let p=r.position.z,y=r.isOrthographicCamera?0:n.find(k=>k.z<p+5)?.start??d.length,T=r.isOrthographicCamera?d.length:n.find(k=>k.z<p-25)?.start??d.length;u.setDrawRange(y,T-y)},t.add(b),!0}function Wo(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");["\u751F\u30D3\u30FC\u30EB","\u3064\u304F\u306D","\u306D\u304E\u307E","\u7802\u809D","\u624B\u7FBD\u5148","\u713C\u9CE5","\u3082\u3082","\u76AE","\u55B6\u696D\u4E2D","\u5473\u7389","\u5869\u305D\u3070","\u713C\u9903\u5B50","\u304A","\u3067","\u3093","\u73C8\u7432"].forEach((i,n)=>{e.save(),e.translate(n%8*128,n<8?0:256);let f=n>=12&&n<15,v=n===8||n===15;e.fillStyle=f?"#1d3540":v?"#fff7d7":"#f8e9ca",e.fillRect(0,0,128,256);let w=f?"#fff2cf":n===0||n===5||n===8?"#a3220b":"#221509";e.fillStyle=e.strokeStyle=w,f?(e.fillRect(0,22,128,3),e.fillRect(0,229,128,3),e.fillRect(0,235,128,2)):(e.lineWidth=2,e.strokeRect(8,8,112,240),e.strokeStyle="#b23915",e.lineWidth=4,e.strokeRect(77,205,24,23),e.beginPath(),e.moveTo(79,215),e.lineTo(100,215),e.moveTo(89,206),e.lineTo(89,223),e.stroke());let u=Math.min(97,170/i.length);e.font="bold "+(f?94:Math.min(73,u))+"px 'Yu Mincho','Hiragino Mincho ProN',serif",e.textBaseline="middle",e.textAlign="center",[...i].forEach((g,c)=>{let l=(f?125:116)+(c-(i.length-1)*.5)*u;g==="\u30FC"?e.fillRect(61,l-15,6,34):e.fillText(g,64,l,94)}),e.restore()});let a=new ce(t);return a.colorSpace=de,a.anisotropy=2,a}function yo(t,e,o,a){if(!(e instanceof ArrayBuffer)||e.byteLength<12)return!1;let i=new DataView(e),n=i.getUint32(4,!0),f=i.getUint32(8,!0),v=12+n*12;if(i.getUint32(0,!0)!==826428238||!n||n>65535||!f||f>16384||e.byteLength!==v+f*6)return!1;let w=new Uint16Array(e,v);for(let h of w)if(h>=n)return!1;let u=new Float32Array(n*3),g=new Uint8Array(n*4),c=new Uint8Array(n*2);for(let h=0,s=12;h<n;h++,s+=12){u[3*h]=i.getInt16(s,!0)/8e3,u[3*h+1]=i.getInt16(s+2,!0)/8e3,u[3*h+2]=i.getInt16(s+4,!0)/1e3;for(let r=0;r<4;r++)g[4*h+r]=i.getUint8(s+6+r);c[2*h]=i.getUint8(s+10),c[2*h+1]=i.getUint8(s+11)}let l=new le;l.setAttribute("position",new q(u,3)),l.setAttribute("finish",new q(g,4)),l.setAttribute("uv",new q(c,2,!0)),l.setIndex(new q(w,1));let d=new N({uniforms:{...o,slips:{value:Wo()}},side:me,vertexShader:`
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
      }`,fragmentShader:a+`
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
      }`}),x=new j(l,d);x.layers.enable(2);let m=0,b=Array.from({length:40},(h,s)=>{for(;m<w.length&&u[w[m]*3+2]+u[w[m+1]*3+2]+u[w[m+2]*3+2]>3*(8-s);)m+=3;return m});return x.onBeforeRender=(h,s,r)=>{let p=r.isOrthographicCamera?0:b[Math.max(0,Math.min(39,Math.floor(3-r.position.z)))],y=r.isOrthographicCamera?w.length:b[Math.min(39,Math.ceil(33-r.position.z))];l.setDrawRange(p,y-p)},t.add(x),!0}function wo(t,e,o,a){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let i=new DataView(e),n=i.getUint16(4,!0),f=i.getUint16(6,!0);if(i.getUint32(0)!==1128354865||!n||!f||e.byteLength!==8+14*n+6*f)return!1;let v=new le,w=new Float32Array(n*3),u=new Int8Array(n*3),g=new Uint8Array(n*4),c=new Uint8Array(n);for(let m=0,b=8;m<n;m++,b+=14){for(let h=0;h<3;h++)w[3*m+h]=i.getInt16(b+h*2,!0)/6e4,u[3*m+h]=i.getInt8(b+6+h);c[m]=i.getUint8(b+9);for(let h=0;h<4;h++)g[4*m+h]=i.getUint8(b+10+h)}let l=new Uint16Array(e,8+14*n);if(l.some(m=>m>=n))return!1;v.setIndex(new q(l,1)),v.setAttribute("position",new q(w,3)),v.setAttribute("normal",new q(u,3,!0)),v.setAttribute("zone",new q(c,1)),v.setAttribute("tint",new q(g,4,!0));let d=new N({uniforms:o,side:me,vertexShader:`
    uniform float travel,pet;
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
      float nuzzle=pulse(pet,0.,.32,.88,1.48);
      look=mix(look,1.,nuzzle);
      flick=max(flick,pulse(pet,.044,.17,.246,.44));
      float breath=sin(t*2.52+.19*sin(.82*t));
      if(zone==1.){
        float chest=smoothstep(.1,.25,v.y);
        v.x*=1.+chest*.021*breath;
        v.y+=chest*.0028*breath;
      }else if(zone>=2.&&zone<=4.){
        if(zone==3.) v.x+=sign(v.x)*max(0.,v.y-.343)*.37*(v.x<0.?flick:pulse(phase,5.2,5.29,5.32,5.55));
        if(zone==4.) v.y=mix(v.y,.32,.97*max(pulse(mod(t,4.82),1.13,1.23,1.28,1.52),pulse(pet,.23,.39,.76,.91)));
        mat2 yaw=turn(.65-.49*look+.043*sin(t*1.81));
        mat2 pitch=turn(.046-.21*nuzzle-.21*look+.049*sin(t*1.52));
        vec3 hinge=vec3(0.,.296,.06);
        v-=hinge;
        v.yz=pitch*v.yz;
        n.yz=pitch*n.yz;
        v.xz=yaw*v.xz;
        n.xz=yaw*n.xz;
        mat2 tilt=turn(nuzzle*.33);
        v.xy=tilt*v.xy;n.xy=tilt*n.xy;
        v+=hinge;
        v.y+=.018*nuzzle;
        v.y+=.0028*breath;
      }else if(zone==5.){
        float weight=smoothstep(.0,.194,-v.y);
        mat2 sway=turn(weight*(.15*sin(t*2.8-weight)+.74*nuzzle*sin(pet*5.-weight)+.36*pulse(phase,2.79,3.43,3.51,4.17)));
        v.xy=sway*(v.xy+vec2(.1,0.))-vec2(.1,0.);
        n.xy=sway*n.xy;
      }
      N=mat3(modelMatrix)*n;
      p=(modelMatrix*vec4(v,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:a+`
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
    }`}),x=new j(v,d);return x.position.set(-2.412,.458,.761),x.rotation.y=Math.PI/2,t.add(x),!0}function rt(t){let e=[],o=[],a=[],i=[],n=[],f=[];function v(c,l,d,x,m,b=0,h=[0,0,1,1]){let s=e.length/3,[r,p,y,T]=h,k=new V(...c),S=new V(...l).sub(k).cross(new V(...x).sub(k)).normalize();e.push(...c,...l,...d,...x);let C=new Ue(m);for(let A=0;A<4;A++)a.push(C.r,C.g,C.b),n.push(b),i.push(S.x,S.y,S.z);o.push(r,p,y,p,y,T,r,T),f.push(s,s+1,s+2,s,s+2,s+3)}function w(c,l,d,x,m,b,h,s=0){let r=c-x*.5,p=r+x,y=l-m*.5,T=y+m,k=d+b*.5,S=k-b;v([r,y,k],[p,y,k],[p,T,k],[r,T,k],h,s),v([p,y,S],[r,y,S],[r,T,S],[p,T,S],h,s),v([r,y,S],[r,y,k],[r,T,k],[r,T,S],h,s),v([p,y,k],[p,y,S],[p,T,S],[p,T,k],h,s),v([r,T,k],[p,T,k],[p,T,S],[r,T,S],h,s),v([r,y,S],[p,y,S],[p,y,k],[r,y,k],h,s)}function u(c,l,d,x,m=6,b=0){let h=new V(...c),s=new V(...l),r=s.clone().sub(h).normalize(),p=new V(Math.abs(r.y)>.9?1:0,Math.abs(r.y)>.9?0:1,0).cross(r).normalize().multiplyScalar(d),y=r.clone().cross(p),T=(k,S)=>k.clone().addScaledVector(p,Math.cos(2*Math.PI*S/m)).addScaledVector(y,Math.sin(2*Math.PI*S/m)).toArray();for(let k=0;k<m;k++)v(T(h,k),T(h,k+1),T(s,k+1),T(s,k),x,b)}function g(c=!1){let l=new le;for(let[x,m,b]of[["position",e,3],["normal",i,3],["color",a,3],["kind",n,1],["uv",o,2]])l.setAttribute(x,new qe(m,b));l.setIndex(f),l.computeBoundingSphere();let d=new j(l,t);if(c){let x=Array.from({length:46},()=>[]);for(let h=0;h<f.length;h+=6){let s=f[h]*3,r=(e[s+2]+e[s+5]+e[s+8]+e[s+11])*.25,p=Math.min(45,Math.max(0,Math.floor(11-r)));for(let y=h;y<h+6;y++)x[p].push(f[y])}let m=0,b=x.map(h=>{let s=m;return l.index.array.set(h,m),m+=h.length,s});b.push(m),d.onBeforeRender=(h,s,r)=>{let p=r.position.z,y=r.isOrthographicCamera?0:b[Math.max(0,Math.min(46,Math.floor(5-p)))],T=r.isOrthographicCamera?m:b[Math.min(46,Math.ceil(31-p))];l.setDrawRange(y,T-y)}}return d}return{box:w,rod:u,face:v,finish:g}}function Oo(){let t=document.createElement("canvas");t.width=2048,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C","\u82B1\u65E5\u548C","\u97F3\u76E4","\u6D0B\u9152","\u7D14\u55AB\u8336","\u304A\u3067\u3093","\u7ACB\u5451\u307F","\u5BFF\u53F8","\u5C0F\u6599\u7406"].forEach((i,n)=>{let f=n*128,v=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620","#3f4e42","#131d3c","#231118","#4b332a","#203346","#fff2c3","#254452","#95352e"][n],w=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08","#ffddcf","#ffcb88","#f94927","#fff4d2","#f8e3ac","#231912","#f8f8df","#ffe6c5"][n];if(e.fillStyle=v,e.fillRect(f,0,128,512),e.fillStyle=w,e.strokeStyle=w,e.lineWidth=n===2||n===4?3:2,n!==3&&n!==7&&e.strokeRect(f+8,12,112,488),n===8||n===9||n===10){if(e.lineWidth=3,e.beginPath(),e.arc(f+64,81,34,0,Math.PI*2),e.stroke(),n===8)for(let c=0;c<5;c++){let l=c*Math.PI*.4;e.beginPath(),e.arc(f+64+Math.sin(l)*13,81-Math.cos(l)*13,9,0,Math.PI*2),e.fill()}if(n===9)for(let c of[27,13,6])e.beginPath(),e.arc(f+64,81,c,0,Math.PI*2),e.stroke();n===10&&(e.font="bold 18px Georgia,serif",e.fillText("BAR",f+64,81))}(n===3||n===5)&&(e.beginPath(),e.arc(f+64,n===3?261:91,n===3?56:27,0,Math.PI*2),e.stroke(),n===5&&e.fillRect(f+51,84,26,14)),(n===2||n===4)&&(e.shadowColor=w,e.shadowBlur=8),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let u=n>=8&&n<=10,g=Math.min(138,(u?321:435)/i.length);if([...i].forEach((c,l)=>{let d=(u?296:261)+(l-(i.length-1)/2)*g;c==="\u30FC"?e.fillRect(f+60,d-31,8,66):e.fillText(c,f+64,d)}),e.shadowBlur=0,n===7||n===3)for(let c of[1,-1])e.fillRect(f+8,256+c*178,112,7),e.fillRect(f+8,256+c*191,112,2);else for(let c of[34,478])e.fillRect(f+47,c,34,4)});let a=new ce(t);return a.colorSpace=de,a.anisotropy=2,a}var Xe=[];for(let t=0;t<12;t++)for(let e of[-1,1]){if(e===1&&(t===4||t===5))continue;let o=2.31+.12*Math.cos(t),a=.35+.095*Math.sin(t*9.3+e);Xe.push({i:t,side:e,x:e*1.98,y:o,z:8-t*2.7+e*.44,scale:a,hook:o+2.54*a})}function Ho(t,e){let o=rt(e),a=rt(e),{box:i,face:n,rod:f}=o,v=[],w=6041635,u=4149588,g=2503478,c=16750416,l=4848381,d=(h,s,r,p)=>{let y=h;for(let T=1;T<=10;T++){let k=T*.1,S=h.map((C,A)=>C+(s[A]-C)*k-(A===1?4*r*k*(1-k):0));a.rod(y,S,p,1380629,5,8),y=S}};for(let h of[-1,1]){let s=h;i(s*2.7,.07,-10,.85,.14,46,5656914),i(s*2.1375,.009,-10,.275,.018,46,1251356);for(let r of[2.002,2.127,2.262])i(s*r,.024,-10,.02,.016,46,8426388);for(let r=0;r<72;r++)if(a.box(s*2.7,.146,10-r*.6,.84,.013,.585,6575185),r%7===0)for(let p=0;p<14;p++)a.box(s*2.1375,.023,10.27-r*.6-p*.042,.25,.014,.016,10661289);else a.box(s*2.1375,.021,10-r*.6,.255,.014,.583,7368555);for(let r=0;r<11;r++){let p=8-r*3.85+(s>0?.68:0),y=s*(2.88+.09*Math.sin(r*37)),T=(s>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[r],k=6.2+Math.cos(r*25.8+s)*.7,S=s<0&&(r===4||r===7||r===9)||s>0&&(r===6||r===8);S&&bt(o,a,s,p),s===1&&r===3&&bt(o,a,s,-3.75),i(y+s*.84,k/2,p,1.66,k,3.83,r%2?4404010:2634552),i(y-s*.03,.25,p,.15,.25,3.8,2431513);let C=p-s*1.82,A=p+s*1.82,R=y-s*.018,D=s<0&&r===7?9:s>0&&r===8?10:0,P=T%2*.5,X=T<2?.5:0;n([R,.31,C],[R,.31,A],[R,2.77,A],[R,2.77,C],16777215,D||1,D?[0,0,1,1]:[P+.009,X+.012,P+.49,X+.49]);for(let z of[-1,1])i(y-s*.07,1.66,p+z*1.84,.22,3.3,.14,w),i(y-s*.12,1.5,p+z*1.71,.085,2.72,.05,u);for(let z of[.34,2.74,3.17,k-.18])i(y-s*.12,z,p,.26,.12,3.84,w);if(D)for(let z of[-1,1])i(y-s*.106,1.61,p+z*1.41,.079,2.19,.032,7753781),i(y-s*.137,.69,p+z*1.24,.18,.079,.954,6897961);if(T!==3){i(y-s*.11,1.01,p,.29,.085,3.52,w),i(y-s*.09,2.41,p,.13,.06,3.56,2692886);for(let z of[-1,0,1])i(y-s*.072,1.7,p+z*1.14,.085,2.06,.049,2299415);if(r<7)for(let z=0;z<18;z++){let _=p-1.6+.183*z;a.box(y-s*.145,.66,_,.085,.6,.07,3742227),T===1&&(z<3||z>14)&&a.box(y-s*.16,1.67,_,.11,1.34,.04,2626061)}}for(let z=0;z<3;z++)i(y-s*(.18+z*.242),3.12-.104*z,p,.32,.115,3.85,g);if(f([y-s*.8,2.86,p-1.92],[y-s*.8,2.86,p+1.92],.056,u),r<8){for(let z=0;z<21;z++)a.rod([y,3.25,p-1.84+z*.183],[y-s*.83,2.9,p-1.84+z*.183],.042,3491145,5);for(let z of[-1,1])a.rod([y-s*.1,2.33,p+1.63*z],[y-s*.63,2.93,p+1.63*z],.048,w,5)}i(y-s*.35,2.79,p,.065,.044,2.96,r%4===0?l:c,3),i(y-s*.028,4.35,p,.05,1.64,2.9,857372);for(let z=0;z<5;z++)i(y-s*.062,4.31,p-1.15+.57*z,.051,1.26,.5,(r+z*2+s)%7===0?16422492:1521220,(r+z*2+s)%7===0?3:0);for(let z=0;z<3;z++)i(y-s*.17,3.65+.19*z,p,.1,.041,3.3,u);if(f([y-s*.21,.19,p-1.53],[y-s*.21,k,p-1.53],.069,u),r<8||S){let z=s===1&&r===3?2.44:s*(1.85+.22*Math.sin(7*r)),_=s===1&&r===3||s===-1&&r===1?3.72:2.99+.47*Math.sin(12*r+s),O=p-1.12,Z=(s<0?[0,3,4,13,1,7,2,8,15,11]:[3,2,12,10,14,0,5,12,9])[r];v.push([z,_,O+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232,16748402,8165375,16725025,16756054,14840626,16760406,6741247,16730147][Z]]);let $=[.252,.264,.211,.324,.232,.288,.292,.208,.232,.27,.22,.24,.215,.205,.21,.235][Z],H=[.79,.88,.733,.578,.782,.761,.856,.644,.87,.75,.74,.78,.686,.716,.63,.82][Z];i(z,_,O,$*2+.045,H*2+.061,.19,g);for(let E of[-1,1])a.box(z,_+E*(H+.018),O,$*2+.06,.027,.225,4345941),a.box(z+E*($+.009),_,O+.095,.019,H*2,.025,7488821);n([z-$,_-H,O+.097],[z+$,_-H,O+.097],[z+$,_+H,O+.097],[z-$,_+H,O+.097],16777215,2,[(Z+.025)/16,.01,(Z+.975)/16,.99]);for(let E of[-H*.73,H*.73])i(s*2.36,_+E,O,1.1,.05,.06,u);if(r%2===0&&r<8){a.box(y-s*.32,3.76,p+.67,.54,.72,1.12,11183257),a.box(y-s*.6,3.76,p+.6,.025,.56,.81,g);for(let E=0;E<9;E++)a.box(y-s*.62,3.518+E*.06,p+.61,.03,.021,.84,9798775)}if(a.box(y-s*.23,1.58,p+1.53,.24,.41,.32,7499873),(r+s)%3===0&&!S)for(let E=0;E<(s>0?2:3);E++){let F=.32+E*.352,I=s*2.29;a.box(I,F,p+.91,.52,.33,.68,5775384);for(let J of[-.34,.34]){for(let Y=0;Y<5;Y++)a.box(I-.22+Y*.109,F,p+.91+J,.032,.31,.032,11025446);for(let Y of[-.15,.011,.15])a.box(I,F+Y,p+.91+J,.56,.044,.035,11547167)}}else if(r%2===0){let E=s*2.28,F=S?p+1.49:p-.324,I=Z;i(E,.6,F-.18,.34,.89,.34,w),n([E-.135,.25,F],[E+.135,.25,F],[E+.135,.94,F],[E-.135,.94,F],16777215,2,[(I+.02)/16,.01,(I+.98)/16,.99]),r!==2&&v.push([E,.57,F+.05,1.3,1.38,16736530])}if(r>0&&(r+s)%3!==0&&(r+s)%4!==2){let E=s*2.38,F=p+(r%2===0?-1.31:1.18);a.rod([E,.145,F],[E,.463,F],.16,7684136,9),a.rod([E,.409,F],[E,.45,F],.178,10575928,9);for(let I=0;I<10;I++){let J=[E+.27*Math.cos(4*I),.94+.41*Math.sin(23*I),F+.38*Math.sin(4*I)];a.rod([E,.38,F],J,.012,3693351,3);for(let Y=1;Y<=5;Y++){let we=17*Y+4*I,oe=J[0],pe=J[1]-.064*Y,he=J[2],se=.226*Math.cos(we),Te=.21*Math.sin(we),M=[oe,pe,he],L=[oe+se,pe-.115-.043*Math.cos(I),he+Te],U=[oe+se*.5-Te*.084,pe+.012*Math.sin(I+Y),he+Te*.5+se*.084],W=[oe+se*.5+Te*.084,pe+.012*Math.sin(I+Y),he+Te*.5-se*.084];a.face(M,U,L,W,6526532,4),a.face(M,W,L,U,5075254,4)}}}}}for(let{side:r,x:p,hook:y,z:T}of Xe)r===s&&(a.rod([p,y,T],[s*2.86,y,T],.021,u,5,8),a.rod([p,y-.054,T],[p,y+.021,T],.029,10121279,6));for(let r=0;r<5;r++){let p=5.7-r*7.7+s*1.1+(s<0&&r>=3?1.87:0);f([s*2.04,0,p],[s*2.04,7.36,p],.086,u,9);for(let y of[.44,.7,.96])a.rod([s*2.04,y,p],[s*2.04,y+.112,p],.089,16761401,10);for(let y of[3.91,5.25,6.8])i(s*2.04,y,p,1.24,.061,.084,u);i(s*1.77,4.61,p,.35,.74,.38,6451833);for(let y=0;y<4;y++){let T=s*(1.59+y*.26),k=[4.04,5.38,6.93,4.04][y];a.rod([T,k-.142,p],[T,k+.028,p],.036,8881269,5,8),a.rod([T,k-.079,p],[T,k-.049,p],.058,6447720,5),r<4&&d([T,k,p],[T,k,p-7.7+(s<0&&r===2?1.87:0)],.4+y%2*.34,.016),s>0&&d([T,k,p],[-T,k,p-2.2+(r>=3?1.87:0)],.47+.12*y,.012)}}}for(let h of[-1,1])f([h*1.93,0,-29.61],[h*1.93,4.76,-29.61],.14,8660760,9),i(h*1.93,.44,-29.61,.38,.88,.38,u),a.rod([h*1.93,2.77,-29.61],[h*1.15,3.54,-29.61],.066,w);i(0,3.62,-29.61,4.48,.18,.28,9511192),i(0,4.2,-29.61,4.68,.37,.31,8987931),i(0,4.44,-29.61,4.8,.14,.49,1385777);for(let h of[-1,1]){for(let s of[.91,2.73,3.78,4.015])a.rod([h*1.93,s,-29.61],[h*1.93,s+.044,-29.61],.16,10448441,10);for(let s of[3.62,4.2]){a.box(h*1.93,s,-29.432,.255,.122,.061,4205348);for(let r of[-.072,.072])a.rod([h*1.93+r,s,-29.411],[h*1.93+r,s,-29.377],.027,12219187,8)}}for(let h=-11;h<=11;h++){let s=h*.204;a.box(s,4.346,-29.571,.092,.092,.562,6763042),a.rod([s,4.494,-29.86],[s,4.494,-29.319],.067,3621708,7),a.rod([s,4.494,-29.316],[s,4.494,-29.29],.036,10782294,7)}for(let h of[-26.5,-30.4]){d([-2.36,3.76,h],[2.36,3.76,h],.41,.016);for(let s=-5;s<=5;s++){let r=s*.397,p=3.12+.41*(r/2.36)**2;a.rod([r,p+.162,h],[r,p+.241,h],.01,u,4,8),f([r,p-.151,h],[r,p+.16,h],.124,s%2?16724747:16751448,12,7),a.box(r,p+.18,h,.12,.098,.12,u),a.box(r,p-.162,h,.12,.034,.12,u),v.push([r,p,h+.13,.93,1.15,s%2?16264717:16746821])}}for(let[h,s]of To)v.push([h,3.58,s+.16,2.9,1.77,6678015]),i(h,3.69,s,.7,.14,.29,u),i(h,3.595,s,.55,.06,.24,12517375,3),f([h,3.73,s],[Math.sign(h)*2.85,4.03,s],.042,u);f([1.33,4.24,-5],[2.93,4.24,-5],.049,u),f([1.4,4.24,-5],[2.75,3.73,-5],.033,u),f([1.33,4.16,-5],[1.33,4.32,-5],.065,9925456,8);let x=new Ee(new ue(1,1),new N({transparent:!0,blending:Le,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.239*exp(-6.*v)+.113*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),v.length);v.forEach(([h,s,r,p,y,T],k)=>{x.setMatrixAt(k,new Be().makeScale(p,y,1).setPosition(h,s,r)),x.setColorAt(k,new Ue(T))}),t.add(x);let m=a.finish(!0),b=o.finish();return b.layers.enable(2),m.layers.enable(2),t.add(b,m),m}var To=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function ko(t,e){let o=new Oe,[a,i,n,f,v]=await Promise.all([o.loadAsync("assets/bh/shop-atlas.webp"),o.loadAsync("assets/bh/stone.webp"),Ie("sumi"),Ie("roji"),Ie("spill")]),w=[["uwakai",bo],["nokiba",yo],["neko",wo],["amagasa",$t]].map(([b,h])=>[b,h,Ie(b)]);a.colorSpace=de,a.anisotropy=4,i.wrapS=i.wrapT=$e,e.initTexture(a),e.initTexture(i),await new Promise(b=>setTimeout(b,0));let u=_t(t,e),g=at();u.uniforms.dawn={value:0},u.uniforms.spillLight={value:Ht(v)},e.domElement.dataset.bounce=v?.byteLength===45396?"baked":"base",u.uniforms.sumi={value:Yt(n)},u.uniforms.afterRain={value:0},u.uniforms.greet={value:-1},u.uniforms.pet={value:-1},u.uniforms.lampX={value:1.33},u.uniforms.splashHit={value:new V(0,0,-1)},u.uniforms.footTime={value:0},u.uniforms.railTime={value:0},t.add(xo(rt,u.uniforms.dawn,g,u.uniforms.travel,u.uniforms.railTime));let c=uo(),l=ho(a,Oo(),i,g,u.uniforms,c),d=Ho(t,l),x=vo(To,i);t.add(x),t.background=new Ue(199958);let m=mo(t,e,i,d,x,u,g,c,go(rt(l)));Kt(t,f,u.uniforms,Ke)&&(e.domElement.dataset.craft=n?"ready":"base"),t.add(Ot(g,u.uniforms.travel));for(let[b,h,s]of w)s.then(r=>{let p=h(t,r,u.uniforms,Ke);e.domElement.dataset[b]=p?"ready":"base",p&&(b==="uwakai"||b==="nokiba")&&u.invalidate()}).catch(r=>{e.domElement.dataset[b]="base",console.warn("Optional street kit",b,r)});return m}function zo(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let o=e.getContext("2d");o.scale(e.width/1536,e.height/960);let a=o.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((g,c)=>a.addColorStop(c/6,g)),o.fillStyle=a,o.fillRect(0,0,1536,960);let i=o.createRadialGradient(794,440,0,790,443,412);if(i.addColorStop(0,"#ffbe59ac"),i.addColorStop(1,"#ff280000"),o.fillStyle=i,o.fillRect(0,0,1536,960),o.fillStyle="#230907",o.textAlign="center",o.textBaseline="middle",t){o.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((g,c)=>{o.lineWidth=3,o.strokeStyle="#250905",o.fillText(g,768,302+c*176),o.strokeText(g,768,302+c*176)}),o.font="bold 34px Space,sans-serif",o.fillText("OPEN  HOURS",768,795),o.beginPath(),o.arc(768,148,42,0,Math.PI*2),o.stroke(),o.fillRect(738,126,60,8),o.fillRect(742,145,52,6);for(let g of[-1,1])o.save(),o.translate(768+g*15,132),o.rotate(-g*.12),o.fillRect(-4,0,8,39),o.restore();o.beginPath(),o.arc(768,161,5,0,Math.PI*2),o.fill()}else for(let g=0;g<1536;g+=128)o.fillStyle="#75181360",o.fillRect(g,0,4,960);for(let g=0;g<38;g++){let c=g*117.3%1536;o.fillStyle="rgba(68,12,4,"+(.022+.021*Math.cos(g*7))+")",o.fillRect(c,21,21+27*Math.sin(g),916)}for(let g=0;g<960;g+=24)o.fillStyle="#3101087f",o.fillRect(0,g,1536,3),o.fillStyle="#ffcc8466",o.fillRect(0,g+3,1536,1.8),o.fillStyle="#40000026",o.fillRect(0,g+18,1536,6);let n=147,f=document.createElement("canvas");f.width=f.height=192;let v=f.getContext("2d"),w=v.createImageData(192,192);for(let g=0;g<w.data.length;g+=4)n=Math.imul(n,1664525)+1013904223>>>0,w.data[g]=w.data[g+1]=w.data[g+2]=n>>>24,w.data[g+3]=255;v.putImageData(w,0,0),o.setTransform(1,0,0,1,0,0),o.globalAlpha=.27,o.globalCompositeOperation="soft-light",o.fillStyle=o.createPattern(f,"repeat"),o.fillRect(0,0,e.width,e.height);let u=new ce(e);return u.colorSpace=de,u.anisotropy=4,t?new N({uniforms:{paper:{value:u}},vertexShader:`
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
    }`}):new Qe({map:u})}function Yo(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#ff5028"),o.addColorStop(.4,"#fe161967"),o.addColorStop(1,"#ed0b0200"),e.fillStyle=o,e.fillRect(0,0,128,128);let a=new ce(t);return a.colorSpace=de,new Rt({map:a,blending:Le,opacity:.48,depthWrite:!1})}function yt(t,e=t?120:9){let o=[];for(let a=0;a<=e;a++){let i=a/e,n=.356+.235*Math.pow(Math.sin(Math.PI*i),.52)+(e===120?.0045*Math.cos(i*80*Math.PI):0);o.push(new Pe(n,1.68*(i-.5)))}return new et(o,t?40:14,-Math.PI)}function Ko(){return new et([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.021,1.05],[.021,2.4]].map(([t,e])=>new Pe(t,e)),18)}async function Ka(t){let e=t.querySelector(".paper-lights"),o=innerWidth*innerHeight*devicePixelRatio**2<34e5,a=e.getContext("webgl2",{alpha:!0,antialias:o,powerPreference:"low-power"});if(!a)return;let i=new Ft({canvas:e,context:a,alpha:!0,antialias:o}),n=new be,f=new je(42,1,.06,68),v=new ct({color:3282451,roughness:.27,metalness:.4}),w=new ft(7471103,4),u=new ft(16752472,4.2);w.position.set(-4,3,-2),u.position.set(3,5,3),n.add(w,u,new Ut(16762790,.5)),n.fog=new At(530974,.054);let g=await ko(n,i);await new Promise(B=>setTimeout(B,0));let c=yt(!0),l=yt(!0,24),d=yt(!1),x=zo(!0),m=zo(!1),b=Yo(),h=Ko(),s=new Je,r=new Dt(b);r.scale.set(3.35,3.8,1),r.position.z=-.12;let p=new j(c,x);s.add(p,new j(h,v),r);let y=new j(d,x);y.layers.set(1),s.add(y),n.add(s);let T=new ct({color:11494192,metalness:.63,roughness:.36}),k=new It(.343,.008,8,56);for(let B of[-.905,.912]){let ee=new j(k,T);ee.rotation.x=Math.PI/2,ee.position.y=B,s.add(ee)}let S=Xe.length,C=new Ee(d,m,S),A=new et([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.03,.96],[.03,2.54]].map(([B,ee])=>new Pe(B,ee)),10),R=new Ee(A,new Qe({color:2297614}),S),D=new Ee(new ue(1,1),new Qe({map:b.map,blending:Le,depthWrite:!1,transparent:!0,opacity:.55}),S),P=new Pt,X=new Ce(new V,1),z=new Ct,_=new Be;function O(B,ee=!1){ee&&(f.updateMatrixWorld(),z.setFromProjectionMatrix(_.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)));let K=0;for(let{i:ie,side:ne,x:Q,y:ve,z:De,scale:ze}of Xe)ee&&(X.center.set(Q,ve,De),X.radius=ze*3.3,!z.intersectsSphere(X)&&(X.center.y=-ve,!z.intersectsSphere(X)))||(P.position.set(Q,ve,De),P.scale.setScalar(ze),P.rotation.z=.112*Math.sin(13*B+De*.51+ne)+.024*Math.sin(28*B+ie),P.position.x+=2.54*ze*Math.sin(P.rotation.z),P.position.y+=2.54*ze*(1-Math.cos(P.rotation.z)),P.updateMatrix(),C.setMatrixAt(K,P.matrix),R.setMatrixAt(K,P.matrix),P.scale.multiplyScalar(4.4),P.position.z+=.08,P.updateMatrix(),D.setMatrixAt(K,P.matrix),K++);for(let ie of[C,R,D])ie.frustumCulled=!1,ie.count=K,ie.instanceMatrix.needsUpdate=!0}O(0),C.layers.enable(1),n.add(C,R,D);let Z=new le,$=[];for(let B=1;B<=1150;B++){let ee=2.16*Math.sin(B*717),K=5*(B*.4139%1),ie=9-41*(B*.618%1);$.push(ee,K,ie,ee,K,ie)}Z.setAttribute("position",new qe($,3));let H=new Vt(Z,new N({transparent:!0,depthWrite:!1,blending:Le,uniforms:{travel:{value:0}},vertexShader:`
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
       `}));n.add(H);let E,F,I=0,J=-1,Y=!0,we=B=>(B=Math.min(1,Math.max(0,B)),B*B*(3-2*B));ao(e,f,t);let oe=so(i,g,f,e,()=>{Number(t.dataset.travel)>.8&&(J=-1,xe())}),pe=0,he=0,se=!1;function Te(B,ee){E=B,F=ee;let K=B<=720||matchMedia("(pointer:coarse)").matches,ie=!K&&B*devicePixelRatio>=1920&&!se,ne=K?se?53e4:81e4:ie?3840*2160:146e4,Q=Math.min(K?1.58:ie?2:1.55,devicePixelRatio,Math.sqrt(ne/(B*ee)))*(se?.76:1);i.setDrawingBufferSize(B,ee,Q),g.resize(e.width,e.height,K||se),e.dataset.quality=se?"eco":K?"compact":"full"}let M=0,L=0,U=0,W=null,re=0,ke=!1,te={time:0,car:0,power:0,foot:0,rail:0};g.living=te;let ae=Qt(e,t,f,te,s,xe);new IntersectionObserver(([B])=>{ke=B.isIntersecting,ke?(L=0,xe()):(clearTimeout(M),ae.off())}).observe(e);function ge(){J=-1,xe()}document.addEventListener("vinyl-state",ge);function Re(B,ee=!1){if(clearTimeout(M),I=0,!Y||document.hidden)return;let K=e.clientWidth,ie=e.clientHeight,ne=Number(t.dataset.travel||0)||(ee?.001:0);if(!K||!ie||ne===0||!document.body.classList.contains("play")){ne?ae.off():ae.tick(0,-1,0,0);return}(K!==E||ie!==F)&&(Te(K,ie),J=-1,pe=0);let Q=Number(t.dataset.walk??-1),ve=He(Q),De=J===ne,ze=Q<0?ne<.956:ve%2===1,wt=!ze&&ve===0,Ve=ke&&Q<24.9-.45&&(ze||wt||ve===2||ve===4||ve===10||ve===8&&document.body.dataset.sound==="on");if(De&&!Ve)return;Ve&&(M=setTimeout(xe,De?se?58:K<=720?42:33:205));let nt=L?Math.min(.22,Math.max(0,(B-L)/1e3)):0;if(L=B,U+=nt,te.time=U,ae.tick(ne,Q,ve,Ve&&!ee?nt:0),Ve&&ze&&!ee&&(te.rail+=nt),ve===8&&(te.rail=0),te.idle=De?Math.max(0,(B-pe)/1e3):0,wt&&Ve){if(re||(re=U+1.6+Math.random()*1.1),U>=re){let Me=2.3+Math.random()*1.75;W={start:U,duration:Me,direction:Math.random()<.72?1:-1},re=U+Me+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:W}))}if(W){let Me=(U-W.start)/W.duration;te.direction=W.direction,te.car=W.direction===1?-5.4+13.4*Me:6.4-13.4*Me,te.power=we(Me/.15)*(1-we((Me-.77)/.23))}}else te.power=re=0,W=null;e.dataset.slider&&(e.dataset.slider="");let lt=B-pe;lt>=90&&(he=0),!De&&!se&&lt<90&&pe>0&&(he=Math.max(0,he+(lt>29?1:-.7)),he>=6&&(se=!0,Te(K,ie))),J=ne,De||(pe=B);let Ze=K<=720,Mo=K/ie;f.aspect=Mo,ne>1.3&&oe.prepare(Q);let _e=Q>=0?ot(Q):ne;if((Q>=0?He(Q)%2:ne<.956)&&(p.geometry=Q<0&&ne>.532?c:l,s.position.set(1.33,1.87,-5),s.rotation.z=.0456*Math.sin(_e*10.8+U*.93),te.lamp>0&&(s.rotation.z+=.169*Math.sin(te.lamp*6.03)*Math.exp(-1.13*te.lamp)),s.position.x+=Math.sin(s.rotation.z)*2.37,s.position.y+=2.37*(1-Math.cos(s.rotation.z)),te.lampX=s.position.x,s.rotation.y=(Ze?-.04:-.32)+.49*(1-we(_e/.735))-we((_e-.82)/.136)*.35,H.material.uniforms.travel.value=U*.91,Q>=0&&O(_e+U*.049)),Q>=0){let Me=oe.paint(Q,Ze,B,Ve);e.classList.toggle("inside",Q<Nt[0]&&!!Me),e.classList.toggle("shop-still",!Me),e.classList.add("painted"),Ve&&ze?ae.show(Q):ae.off();return}e.classList.remove("shop-still");let So=it(f,ne,Ze);ze&&O(_e+U*.049,!0);let Po=oe.firstDoor(ne,Ze,So);e.classList.toggle("inside",!!Po),e.classList.add("painted"),Ve&&!ee?ae.show(Q):ae.off()}function xe(){I||(I=requestAnimationFrame(Re))}e.addEventListener("webglcontextlost",B=>{B.preventDefault(),ae.off(),Y=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{J=-1,Y=!0,xe()}),f.position.set(0,1.41,9),f.layers.enable(1),await Promise.all([i.compileAsync(n,f),g.warm(f)]),f.layers.disable(1),g.prepareBar(f).then(()=>{e.dataset.bar="ready",J=-1,xe()}).catch(B=>{console.warn("Bar fallback",B)}),Number(t.dataset.travel)||(await new Promise(B=>requestAnimationFrame(B)),Re(performance.now(),!0),pe=0),t.addEventListener("travel",()=>{I||Re(performance.now())}),window.addEventListener("resize",xe),document.addEventListener("visibilitychange",xe),document.addEventListener("motion",()=>{J=-1,xe()}),xe()}export{Ka as enterAlley};
