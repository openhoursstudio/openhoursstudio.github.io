import{a as Jt,b as Qt,c as eo,d as to,e as oo,f as ao,g as io,h as so,i as ro,j as Ke,k as Fe,l as fo,m as po,n as ho,p as xt,q as vo,r as mo,t as uo}from"./shared-ELHD4DKR.js";import{a as no,b as lo,c as ct,d as co}from"./shared-MXR7S33Q.js";import{a as Xt,c as Kt,d as Y,e as lt,f as Xe,g as $t,h as Zt}from"./shared-RQPTDG4G.js";import{a as mt,b as Vt,e as Ct,f as at,g as Bt}from"./shared-JVNIAX6Z.js";import{C as _t,F as rt,G as ye,J as Ot,L as j,M as ut,N as Ue,P as gt,Q as Ht,R as nt,S as Yt,a as Oe,c as it,d as Ge,e as It,f as Te,g as qt,h as O,i as He,j as Le,k as ce,n as Je,o as Ut,p as Ft,q as st,r as H,t as qe,u as Nt,v as jt,w as Wt,x as fe,y as Gt}from"./shared-63BJBOTS.js";import{b as Me,d as V,f as Ie,i as Et,k as Ye}from"./shared-ZYLOECWV.js";import{a as De}from"./shared-QA6ZRUG5.js";import{fa as We,h as Rt,hc as ge,i as be,l as Ee,la as At,na as Dt,sa as Lt,yb as ue}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";var Qe=new Int16Array([8,-11,124,19,-336,-337,-222,4,288,-227,3,287,4,-20,119,1,-320,-339,-195,0,153,-200,0,150,-1,-25,112,-11,-292,-334,-167,1,65,-171,1,61,-6,-24,105,-16,-256,-324,-137,2,29,-142,1,26,-11,-18,96,-13,-212,-307,-107,0,18,-112,0,15,-15,-10,83,-5,-163,-280,-79,0,12,-82,0,10,-18,-2,64,4,-110,-240,-53,1,4,-54,0,6,-20,2,40,10,-53,-184,-26,0,-8,-27,0,-3,-21,4,13,10,4,-113,0,0,-13,0,0,-13,-21,4,-16,6,61,-32,26,-1,-13,27,0,-16,-20,4,-43,-1,117,53,52,-1,-22,54,1,-21,-18,5,-67,-10,169,136,80,-1,-47,82,1,-39,-17,6,-87,-17,217,213,108,0,-70,110,2,-62,-14,6,-103,-22,258,281,136,2,-87,140,4,-81,-12,2,-114,-24,290,338,164,5,-124,170,7,-115,-8,-4,-119,-23,310,384,194,11,-192,200,13,-182,-5,-11,-120,-20,313,416,225,22,-275,230,24,-267,-1,-16,-116,-14,301,429,253,39,-390,257,40,-377,2,-16,-110,-9,275,421,268,61,-603,273,61,-574,6,-10,-103,-5,240,390,266,85,-914,273,85,-880,10,-1,-95,-5,200,337,246,110,-1188,253,111,-1176,13,9,-86,-8,161,267,215,132,-1278,221,132,-1294,16,16,-73,-13,122,187,178,144,-1179,183,143,-1200,18,19,-55,-17,81,104,136,142,-1004,139,139,-1009,20,18,-30,-17,34,24,87,125,-820,89,121,-817,20,15,2,-9,-22,-51,34,98,-613,31,93,-616,20,13,37,6,-86,-118,-25,64,-369,-32,62,-379,18,13,71,25,-155,-179,-91,33,-122,-100,35,-129,17,13,99,41,-221,-231,-158,16,101,-167,18,96,15,12,118,50,-276,-275,-213,12,290,-221,13,282,13,8,127,49,-315,-307,-241,13,406,-249,12,398,11,-1,128,37,-335,-327,-241,10,401,-248,8,397]);var Se=(t,e,i)=>{let o=Math.max(0,Math.min(1,(i-t)/(e-t)));return o*o*(3-2*o)};function Ve(t,e){let i=t*32,o=Math.floor(i),a=i-o,s=Qe[(o-1&31)*12+e],p=Qe[(o&31)*12+e],v=Qe[(o+1&31)*12+e],x=Qe[(o+2&31)*12+e];return .001*(p+.5*a*(v-s+a*(2*s-5*p+4*v-x+a*(3*(p-v)+x-s))))}function go(t,e,i,o,a,s){let p=Se(.54,.66,e)*(1-Se(.915,.99,e)),v=Ve(e,i+2),x=Se(.29,.54,e)*(1-Se(.56,.69,e))+.62*(1-Se(0,.09,e)+Se(.88,.96,e)),d=v*(v<0?.56:.83)*(a+x*(1-a)),m=d<0?-.205:.097,c=Math.sin(d),f=1-Math.cos(d),h=(e-.25-Se(.67,.86,e))*o,u=1-.66*(1-a)*(1-Se(.8,.93,e)),g=Ve(e,i)*o*u,w=h+p*(g-h)+(1-p)*(.09*c+m*f),y=m*c-.09*f,r=Ve(e,i+1)*a,l=y+p*Math.max(.012*a,r-y);return t.set(l,w,d,s),l+Math.sqrt(.754**2-(w-s)**2)-.754}function xo(t,e,i){let o=.754+i-e.x,a=e.w-e.y,s=Math.hypot(o,a),p=(s*s+.357**2-.397**2)/(2*s),v=Math.sqrt(Math.max(0,.357**2+.03**2-p*p)),x=(p*o+v*a)/s,d=(p*a-v*o)/s;t.set(x+.092+e.x,d+e.y,Math.atan2(d,x)+Math.atan2(.03,.357),Math.atan2(a-d,o-x)-Math.atan2(.03,.397))}function bo(t,e){let i=Math.max(0,.018-Math.abs(t-e));return Math.min(t,e)-i*i/.072}function yo(){let t=new De,e=new De,i=new De,o=new De,a=new De,s=new De,p=-1,v,x;return{uniforms:{torso:{value:t},sleeve:{value:e},bootR:{value:i},bootL:{value:o},kneeR:{value:a},kneeL:{value:s}},pose(d,m,c){let f=Se(.04,.4,c)-Se(1.92,2.38,c);if(d===p&&v===m&&f===x)return;p=d,v=m,x=f;let h=1-f,u=m?1.17:1.11,g=d/u+.5*m,w=g-Math.floor(g),y=Ve(w,2)*h,r=.08*Math.sin(y),l=go(i,w,6,1.1*u,h,-r),n=go(o,(w+.5)%1,9,1.1*u,h,r),b=bo(bo(l,n),(Ve(w,1)-.025)*h);xo(a,i,b),xo(s,o,b),t.set(Ve(w,0)*h+.017*f,b,Ve(w,3)*h-.58*y,y),e.set((.1+.93*Ve(w,4))*h,.64*Ve(w,5)*h,w*2*Math.PI,f)}}}function bt(t,e,i=0){return e.set(i?.33:-.58,i?1.49:1.42,(i?-14.05:-3.6)+1.1*t)}function wo(t,e,i,o){if(!(e instanceof ArrayBuffer)||e.byteLength<8||!i.footTime)return!1;let a=new DataView(e),s=a.getUint16(4,!0),p=a.getUint16(6,!0),v=Jt(e,1263747377,13,s,p);if(!v)return!1;let x=new ce,d=new Float32Array(s*3),m=new Int8Array(s*3),c=new Uint8Array(s*4);for(let r=0,l=8;r<s;r++,l+=13){for(let n=0;n<3;n++)d[3*r+n]=a.getInt16(l+2*n,!0)/12e3,m[3*r+n]=a.getInt8(l+6+n);for(let n=0;n<4;n++)c[4*r+n]=a.getUint8(l+9+n)}x.setIndex(new O(v,1)),x.setAttribute("position",new O(d,3)),x.setAttribute("normal",new O(m,3,!0)),x.setAttribute("skin",new O(c,4)),x.boundingSphere=new Le(new V(0,1,-1.6),13.76);let f=i.afterRain??{value:0},h=yo(),u=so(),g=new V,w=new j({uniforms:{...i,...h.uniforms,...u.uniforms,...Qt(),greet:i.greet??{value:-1},afterRain:f,nightLine:mt.walker,dayLine:mt.morning,chest:{value:g}},side:be,vertexShader:`
      uniform vec4 torso,sleeve,bootR,bootL,kneeR,kneeL;
      ${oo}
      ${eo}
      ${io}
      ${ro}
      uniform vec4 nightLine,dayLine;
      uniform float footTime,greet,afterRain;
      uniform vec3 chest;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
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
        float stepAngle=sleeve.z;
        float path=chest.z;
        float side=1.-2.*afterRain;
        float pause=sleeve.w;
        float regard=gesture(0.,.31,1.85,2.26);
        float face=-side*clamp(atan(cameraPosition.x-chest.x,max(.1,cameraPosition.z-path)),-.79,.79);
        float listen=gesture(.07,.51,1.73,2.18);
        float bow=gesture(.48,.909,1.01,1.49);
        if(afterRain>.5)bow=1.18*gesture(.17,.53,.68,1.19);
        float lift=torso.y+.003*pause*sin(4.*greet);
        float lean=torso.x;
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        part=zone;
        palette=patchUV(skin.yzw/255.,3.+2.*afterRain);
        if(zone==22.)zone=7.;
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
          }else if(part==7.&&coat.r<.3&&(v.z>-.179||v.y>1.583)){
            coat=vec3(.35,.341,.326);
            v.x*=1.06;
            v.y-=.074*(1.-smoothstep(1.46,1.63,v.y));
          }
        }
        streetDrape(v,n,zone);
        if(zone==2.){
          vec4 boot=v.x<0. ? bootR : bootL;
          vec4 knee=v.x<0. ? kneeR : kneeL;
          if(v.y<.108){
            pivot(v.yz,n.yz,vec2(.092,0.),boot.z);
            v.yz+=boot.xy;
          }else{
            float upper=smoothstep(.334,.564,v.y);
            mat2 hinge=turn(mix(knee.z,knee.w,upper));
            v.yz=hinge*(v.yz-vec2(.449,-.03))+knee.xy;
            n.yz=hinge*n.yz;
            v.x+=lean*smoothstep(.15,.84,position.y);
          }
        }else{
          if(zone==1.){
            // Follow the thigh beneath each side. The centre of the coat
            // bridges the two knees instead of clipping the advancing leg.
            float hem=clamp((.846-v.y)/.312,0.,1.);
            float dr=kneeR.y-bootR.w,dl=kneeL.y-bootL.w;
            float drape=mix(dr,dl,smoothstep(-.148,.148,v.x));
            float bridge=mix(min(dr,dl),max(dr,dl),smoothstep(-.064,.064,v.z));
            float centre=1.-smoothstep(0.,.175,abs(v.x));
            v.z+=hem*.8*mix(drape,bridge,centre);
          }else if(zone==3. || zone==8. || zone==9.){
            float raise=gesture(.14,.62,1.61,2.19);
            float bend=gesture(.19,.65,1.68,2.11);
            float beat=8.6-2.32*afterRain;
            float wave=gesture(.49,.68,1.44,1.78)*sin((greet-.59)*beat);
            if(afterRain>.5){
              raise=.75*gesture(.49,.97,1.47,2.01);
              bend=gesture(.55,.95,1.55,1.96);
            }
            vec3 elbow=vec3(-.253,1.075,.008);
            vec3 shoulder=vec3(-.209,1.327,-.044);
            float abduction=-.57*raise;
            float swingArm=sleeve.x+.52*raise;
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
              pivot(v.yz,n.yz,vec2(0.),swingArm+sleeve.y+2.12*bend);
              pivot(v.xy,n.xy,vec2(0.),.11*bend+.24*wave);
              elbow-=shoulder;
              elbow.xy=turn(abduction)*elbow.xy;
              elbow.yz=turn(swingArm)*elbow.yz;
              v+=elbow+shoulder;
            }
          }else if(zone==4.){
            v.z+=.027*sin(stepAngle-.53);
            v.y+=.008*sin(2.*stepAngle-.68);
          }else if(zone==7.||zone>=12.){
            float joint=zone==7.?2.:zone==12.?7.:zone==13.?3.:zone-6.;
            vec3 q=vec3(v.x,v.y-1.554,-v.z-.124),nn=vec3(n.xy,-n.z);
            vec4 line=mix(nightLine,dayLine,afterRain);
            float blink=max(blinkCycle(t,3.91*afterRain)*(1.-regard),blinkAt(greet,mix(.862,.517,afterRain)));
            float smile=.062+gesture(.09,.435,1.37,2.26)*.641;
            float brow=.091+.46*gesture(.02,.174,.39,.63)+.135*regard;
            if(joint==7.){
              q.x+=.001*glance(t)+.0021*face*gesture(.0,.118,.65,1.13);
              q.y-=.0012*bow;
            }
            vec4 mood = vec4(blink,.264*bow+.17*smile,brow,smile);
            vec3 shift = part==22. ? retarget(q,line,mood):vec3(0.);
            expression(q,nn,joint,line,mood);
            q+=shift;
            v=vec3(q.x,q.y+1.554,-q.z-.124);
            n=vec3(nn.xy,-nn.z);
            pivot(v.xz,n.xz,vec2(0.,-.085),face*(regard-.46*listen));
            pivot(v.yz,n.yz,vec2(1.447,-.085),-.115*bow+.017*regard+.013*sin(stepAngle+.25)*(1.-pause));
            pivot(v.xy,n.xy,vec2(0.,1.456),-.08*listen);
          }
          if(zone==5. || zone==6.){
            // Counter-rotate the canopy at the grip as the passer nods.
            vec3 grip=vec3(.16,1.23,-.24);
            float follow=gesture(.63,.975,1.04,1.41);
            if(afterRain>.5)follow=1.18*gesture(.21,.58,.72,1.29);
            pivot(v.xy,n.xy,grip.xy,.025*sin(stepAngle-.59)+.038*sin(t*1.21)-.058*listen);
            pivot(v.yz,n.yz,grip.yz,-.114+.023*sin(stepAngle-.5)+.084*follow);
          }
          float turnRibs=torso.z+.46*face*listen;
          float spine=zone==1.||zone==4. ? smoothstep(.88,1.33,v.y) : 1.;
          pivot(v.yz,n.yz,vec2(1.01,-.015),-.204*bow*spine);
          pivot(v.xz,n.xz,vec2(0.),mix(torso.w,turnRibs,spine));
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
`,fragmentShader:o+`
      ${ao}
      ${to}
      uniform float afterRain;
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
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
        }else if(part>11.5||(part>6.5&&part<7.5)||(part>8.5&&part<9.5)||((part<1.5||part==5.||part>7.5)&&coat.r>.82&&coat.g>.49&&coat.b>.39)){
          // Warm transmitted light under the umbrella and a bounce from
          // shop windows soften the facial shadow without lifting the hair.
          c+=coat*coat*vec3(.255,.112,.059);
          c+=.071*amber*polish+.053*rim*cyan;
          if((part>6.5&&part<7.5)||part>=12.){
            vec3 q=vec3(local.x,local.y-1.554,-local.z-.124);
            if(part==22.||(coat.r>.47&&coat.g<.85&&part!=12.&&part!=20.)){
              vec3 wrap=skinLight(p,q,n,v,key,amber,part==22.?faceInk(q):coat,amber*.74,
                 vec3(.21,.169,.15)+.49*fill+.42*cyan*cool,grain,part==22.?2.:float(part==13.||part==17.),palette.z);
              c=wrap*wrap+.068*rim*cyan;
            }else if(part==12.||part==20.){
              vec3 wet=eyeLight(coat,part==20.?14.:7.,q,n,v,key);
              c=wet*wet*.78;
            }else{
              vec3 hair=locks(coat,q,n,v,key,amber,cyan,.5);
              if(part==7.||part==14.) c=hair*hair+.067*cyan*rim;
              if(part==14.)c+=vec3(.011,.006,.003);
            }
          }
        }else{
          if(part==1.||part==3.||part==8.||part==11.) c=tailoring(c,local,n,v,key,amber);
          float weave=local.y+.4*abs(fract(local.x*51.)-.5)*.013;
          c*=1.+.053*sin(1164.*weave)*(1.-smoothstep(.001,.004,fwidth(weave)));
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
    `}),y=new H(x,w);return y.layers.enable(1),y.onBeforeRender=(r,l,n)=>{let b=i.footTime.value;bt(b,g,f.value);let T=b>=0&&b<13.1&&n.position.z-g.z>.6;T&&(h.pose(b,f.value,w.uniforms.greet.value),u.pose(b,f.value,w.uniforms.greet.value,h.uniforms));let k=v.length>p*3&&n.layers.mask===2,S=k?p*3:0;x.setDrawRange(S,T?k?v.length-S:p*3:0)},t.add(y),!0}var yt={greet:["\u624B\u3092\u632F\u308B","Wave hello","\u3053\u3093\u3070\u3093\u306F\u3002","Good evening."],pet:["\u732B\u3092\u306A\u3067\u308B","Pet the cat","\u306B\u3083\u3042\u3002","Meow."],lamp:["\u63D0\u706F\u3092\u63FA\u3089\u3059","Nudge the lantern"],splash:["\u6C34\u305F\u307E\u308A\u306B\u89E6\u308C\u308B","Touch the puddle"],cheers:["\u4E00\u7DD2\u306B\u4E7E\u676F","Join the toast","\u4E7E\u676F\uFF01","Kanpai!"],beerTap:["\u30B0\u30E9\u30B9\u3092\u9CF4\u3089\u3059","Tap the glass"]},Jo=[["\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u305B\u3002","Welcome in."],["\u304A\u597D\u304D\u306A\u5E2D\u3078\u3069\u3046\u305E\u3002","Have a seat anywhere you like."]],Ne=[[.36,2.28,"\u4ECA\u65E5\u3082\u3001\u304A\u75B2\u308C\u3055\u307E\u3002","Long day, huh?"],[2.47,4.88,"\u3084\u3063\u3071\u308A\u3001\u3053\u3053\u306F\u843D\u3061\u7740\u304F\u306D\u3002","I always feel at home here."],[7.07,8.93,"\u3046\u3093\u3001\u672C\u5F53\u306B\u306D\u3002","Yeah, me too."],[9.23,11.85,"\u3042\u3001\u3053\u306E\u5375\u713C\u304D\u3001\u304A\u3044\u3057\u3044\u3088\u3002","Oh, try this tamagoyaki. It\u2019s so good."]],Qo="a,button,header,input,textarea,select,summary,dialog,.shop-copy,.demo-handset,.shop-edit,[role=button],[role=tab]",wt={greet:2.45,pet:1.5,lamp:3.8,splash:1.5,cheers:2.5,beerTap:2.55},To=t=>ge.smoothstep(t,0,1);function ko(t,e,i,o,a,s){let p=document.createElement("button");p.type="button",p.className="bh-invite",p.hidden=!0;let v=document.createElement("span"),x=document.createElement("div");x.className="bh-whisper",x.setAttribute("role","status"),x.setAttribute("aria-atomic","true"),p.append(v);let d=document.createElement("div");d.className="bh-line",document.body.append(p,x,d);function m(z){let C=z>=Ne.length?Jo[z-Ne.length][T()]:z>=0?Ne[z][2+T()]:"";d.textContent!==C&&(d.textContent=C)}let c=new nt,f=new V,h=new Je(new V(0,1,0),0),u=new V,g=new V,w=o.splashHit=new V(0,0,-1),y=new V(-2.4,.71,.76),r=new V(1.81,1.326,.942),l=new V(.62,1.164,.226),n={},b=z=>{Vt(z,o.time),document.dispatchEvent(new CustomEvent("bh-encounter",{detail:z}))},T=()=>+(document.documentElement.lang==="en"),k=[{step:0},{step:0}],S="",B="",L=!1,P=!1,F=-1,D=0,R=!1,M,U=-1,E=0,te=-1,K=0,Z=null,I=!1,W=!1,G=t.dataset;document.addEventListener("visibilitychange",()=>{document.hidden&&at()}),document.addEventListener("motion",at);function ne(z){S=z,p.hidden=!z,p.classList.toggle("bh-dawn-hello",F===3),z?(p.dataset.act=z,v.textContent=yt[z][T()]):delete p.dataset.act}function X(z){B=z,x.textContent=z==="greet"&&o.afterRain?["\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002","Good morning."][T()]:z?yt[z][2+T()]:"",p.classList.toggle("answered",!!z)}document.addEventListener("langchange",()=>{ne(S),X(B)});let $=z=>{if(!z||!W||document.hidden||!t.classList.contains("painted")||!document.body.classList.contains("play")||!e.closest(".night-run"))return;let C=o.time;if(!(C-n[z]<(z==="lamp"?.5:z==="splash"?.16:z==="beerTap"?.64:wt[z]))){if(z==="splash"){if(!c.ray.intersectPlane(h,f)||Math.abs(f.x)>2.04||f.distanceTo(i.position)>9)return;w.set(f.x,f.z,0)}n[z]=C,z==="cheers"&&m(-1),z==="greet"&&(k[o.afterRain].waved=!0),yt[z].length>2&&z===S&&X(z),b(z==="greet"&&o.afterRain?"morning":z),s()}};function oe(z,C){c.setFromCamera({x:2*z-1,y:1-2*C},i)}function se(z,C=.93){return g.copy(z).project(i),g.z>=-1&&g.z<=1&&Math.abs(g.x)<C&&Math.abs(g.y)<.92}function we(z){if(!W||z.target.closest(Qo)||!t.classList.contains("painted"))return"";let C=t.getBoundingClientRect(),_=(z.clientX-C.left)/C.width,ae=(z.clientY-C.top)/C.height;if(_<0||_>1||ae<0||ae>1)return"";oe(_,ae);let ve=(Q,me,_e)=>{g.copy(Q).project(i);let Re=C.height*i.projectionMatrix.elements[5]/(2*i.position.distanceTo(Q));return g.z<1&&g.z>=-1&&Math.abs((_-.5-g.x*.5)*C.width)<Math.max(me*Re,24)&&Math.abs((ae-.5+g.y*.5)*C.height)<Math.max(_e*Re,24)};return I&&ve(u,.53,.87)?"greet":P&&D>.338&&D<.46&&G.neko==="ready"&&ve(y,.26,.31)?"pet":P&&D>.1&&D<.881&&ve(a.position,.56,.92)?"lamp":S==="cheers"&&ve(r,.76,.49)?"cheers":S==="beerTap"&&ve(l,.079,.14)?"beerTap":L&&ae>.49&&c.ray.intersectPlane(h,f)&&Math.abs(f.x)<1.92&&f.distanceTo(i.position)<9?"splash":""}p.addEventListener("click",()=>{S==="splash"&&oe(.5,.775),$(S)});let J=null;document.addEventListener("pointerdown",z=>{J=z.isPrimary&&z.button===0?[z.clientX,z.clientY,scrollY,S]:null},{passive:!0}),document.addEventListener("pointercancel",()=>J=null,{passive:!0}),document.addEventListener("click",z=>{let C=J;J=null,!(!C||C[3]!==S||Math.hypot(C[0]-z.clientX,C[1]-z.clientY)>10||Math.abs(scrollY-C[2])>5)&&$(we(z))});function he(z){Z!==z&&(Z=z,document.body.toggleAttribute("data-contact",!!z))}document.addEventListener("pointermove",z=>{z.pointerType==="mouse"&&he(W&&we(z)),J&&Math.hypot(z.clientX-J[0],z.clientY-J[1])>10&&(J=null)},{passive:!0});function pe(){m(-1),S&&ne(""),B&&X(""),he(""),W=I=!1}function je(z,C,_,ae){if(z<1.19&&(M=void 0),!z){at(),K=0,te=-1,delete n.greet,k[0]={step:0},k[1]={step:0},pe();return}for(let q in wt){let N=o.time-n[q];o[q]=N>=0&&N<wt[q]?N:-1}w.z=o.splash,D=z,F=_,P=C<0&&z<.956,L=P||_%2===1;let ve=+(_===3);ve!==o.afterRain&&(o.greet=-1,delete n.greet),o.afterRain=ve;let Q=k[ve];if(P&&z>.072||_===3&&C>6.74){let q=o.greet,N=1-To((q-.04)/.36)+To((q-1.92)/.46);Q.step=Math.min(14,Q.step+ae*N)}o.foot=Q.step,bt(o.foot,u,ve);let me=C<0&&z>=1.001&&z<1.308&&G.kanpai==="ready";if(me&&!R&&(o.chat=0,E=0),R=me,o.chat=(o.chat??0)+ae,R&&z>1.001)for(;E<Ne.length&&o.chat>=Ne[E][0];)o.chat-Ne[E][0]<.3&&o.cheers<0&&b("talk"+E),E++;let _e=C<0&&z>=1.308&&z<1.48&&G.bartender==="ready";_e&&M===void 0&&(M=o.time,b("host"));let Re=o.time-M;U=_e&&Re<2.55?Re<1.13?0:1:-1;let ie=_===2&&C>3.53&&C<3.97?2:_===4&&C>8.14&&C<8.54?4:0,A=(_===2||_===4)&&G[_===2?"hotaru":"kaede"]==="ready"?_:0;ie&&A===ie&&K===ie&&te!==ie&&(b(ie===2?"welcome":"coffee"),te=ie),K=A,A||(te=-1),Bt(o.time)}function Ce(z){W=!0,I=(P||F===3)&&G.amagasa==="ready"&&i.position.z-u.z>1.45&&se(u,.97);let C=k[o.afterRain],_=E-1;m(U>=0?Ne.length+U:R&&_>=0&&o.chat<Ne[_][1]&&o.cheers<0&&D<1.301&&o.idle>.29?_:-1);let ae=I&&(D>.072&&D<.221||F===3)?"greet":P&&D>.345&&D<.449&&G.neko==="ready"&&se(y)?"pet":P&&D>.45&&D<.59?"splash":P&&D>=.59&&D<.878&&se(a.position)?"lamp":R&&D>1.004&&D<1.345&&se(r)?"cheers":z<0&&D>1.542&&D<1.806&&se(l)?"beerTap":"";(ae!==S||ae&&p.classList.contains("bh-dawn-hello")!==(F===3))&&(ne(ae),he("")),B&&(ae!==B||o.time-n[B]>1.46)&&X(""),I&&S==="greet"&&!C.waved&&C.step>=(F===3?.27:1.3)&&i.position.z-u.z<9.6&&$("greet")}return{tick:je,show:Ce,off:pe}}var So=new WeakMap,Tt=(t,e,i)=>t+(e-t)*i;function ea(t){let e;return t.map(([i,o,a,s,p,v,x,d])=>{let m=p-o,c=v-a,f=x-s,h=Math.atan2(-m,-f);if(e!==void 0){let u=h-e;h=e+Math.atan2(Math.sin(u),Math.cos(u))}return e=h,[i,o,a,s,h,Math.atan2(c,Math.hypot(m,f)),Math.hypot(m,c,f),d]})}function ta(t,e,i){for(let o=0;o<3;o++){let a=t[0],s=t[768],p=i*2+1,v=a*p;e[0]=a;for(let x=1;x<768;x++){let d=x-i-1,m=x+i,c=m>768?2*s-t[2*768-m]:t[m],f=d<0?2*a-t[-d]:t[d];v+=c-f,e[x]=v/p}e[768]=s,t.set(e)}}function oa(t){let e=t[0][0],i=t.at(-1)[0]-e,o=i===1,a=ea(o?t.map(([d,m,c,...f])=>[d,m,Tt(t[0][2],t.at(-1)[2],d*d*(3-2*d)),...f]):t),s=new Float64Array(769*7),p=new Float64Array(769),v=new Float64Array(769),x=o?[27,44,25]:i<1?[14,21,15]:[9,13,11];for(let d=1;d<=7;d++){let m=0;for(let c=0;c<=768;c++){let f=e+i*c/768;for(;m<a.length-2&&f>a[m+1][0];)m++;let h=a[m],u=a[m+1],g=a[m-1]||h,w=a[m+2]||u,y=u[0]-h[0],r=(f-h[0])/y,l=(u[d]-g[d])*y/(u[0]-g[0]),n=(w[d]-h[d])*y/(w[0]-h[0]);p[c]=Tt(h[d],u[d],r*r*(3-2*r))+r*(1-r)*(l*(1-r)-n*r)}ta(p,v,x[d<4?0:d<=5?1:2]);for(let c=0;c<=768;c++)s[c*7+d-1]=p[c]}return So.set(t,s),s}function kt(t,e,i){let o=So.get(t)||oa(t),a=t[0][0],s=t.at(-1)[0]-a,p=Math.min(1,Math.max(0,(e-a)/s))*768,v=Math.min(767,Math.floor(p)),x=p-v,d=v*7,m=c=>Tt(o[d+c],o[d+c+7],x);return i.position.set(m(0),m(1),m(2)),i.rotation.set(m(4),m(3),0,"YXZ"),i.fov=m(6),i.updateProjectionMatrix(),m(5)}var zo=t=>[[0,.45,4.53,10.64,-.4,2.22,3.8,57],[.115,.16,2.25,7.88,-.34,2.16,1.39,55],[.188,.02,1.49,5.84,t?-.78:-1.32,1.37,2.14,52],[.269,-.63,1.31,3.92,-1.92,1.41,2.74,t?54:47],[.323,-.79,1.255,3.37,-1.93,1.42,2.76,t?52:42],[.389,-.49,1.13,3.11,t?-1.86:-1.66,.92,1.23,54],[.468,.09,.43,2.48,-.07,.15,-.43,54],[.538,.28,.39,1.92,.16,.48,-2.14,49],[.644,-.19,1.54,1.44,.49,1.93,-4.76,47],[.735,t?1.19:.035,t?.86:1.75,t?1.45:-.64,t?1.32:.035,t?.86:1.75,-5,43],[.815,t?1.34:.14,t?.82:1.84,t?.96:-.93,t?1.32:.14,t?.97:1.84,-5,42],[.857,t?.96:.31,t?1.23:1.72,t?-.56:-1.65,t?1.63:1.21,1.58,-4.67,47],[.882,.54,1.48,-2.31,2.1,1.63,-4.19,53],[.904,.67,1.56,-3.13,2.86,1.66,-3.84,56],[.925,1.08,1.53,-3.6,3.45,1.57,-3.75,58],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60]],Mo=t=>[[.956,1.57,1.69,3.55,2.49,1.51,.42,t?63:58],[1.073,1.49,1.566,3.26,1.86,1.365,.901,t?60:49],[1.169,1.21,1.485,2.952,1.757,1.352,.914,t?62:46],[1.248,.565,1.47,2.791,t?2.102:1.929,1.42,.682,t?60:50],[1.311,-.237,1.506,2.49,.567,1.433,-.691,t?46:39],[1.365,-.493,1.522,2.214,.38,1.469,-.903,t?31:26],[1.409,-.732,1.516,2.024,.263,1.434,-.84,t?34:29],[1.477,-.611,1.464,1.61,.22,1.236,.09,t?52:47],[1.536,-.14,1.363,.979,.266,1.151,.178,t?48:41],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38],[1.61,.182,1.277,t?1.043:.79,t?.439:.471,1.147,.197,t?56:38],[1.636,.306,1.247,t?.917:.786,t?.593:.625,1.165,.165,t?52:38],[1.661,.423,1.232,.784,t?.666:.735,1.179,.147,t?48:38],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51]],aa=[[zo(!1),Mo(!1)],[zo(!0),Mo(!0)]];function ft(t,e,i){return kt(aa[+i][+(e>=.956)],e,t)}function Po(t,e,i){let o=new V,a=new V,s=new nt,p=new V(-2.39,.148,2.72),v=new V(.958016,0,.286715),x=new Je().setFromNormalAndCoplanarPoint(v,p.clone().addScaledVector(v,.483)),d=new Je(new V(0,0,1),-1.691),m=new Le(new V(.32,.969,.33),.117),c=new Le(new V(0,.049,0),.084),f=(h,u=0)=>document.dispatchEvent(new CustomEvent("shop-"+h,{detail:u}));document.addEventListener("click",h=>{if(h.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!i.closest(".night-run"))return;let u=t.getBoundingClientRect(),g=(h.clientX-u.left)/u.width,w=(h.clientY-u.top)/u.height;if(g<0||g>1||w<0||w>1)return;s.setFromCamera({x:g*2-1,y:1-2*w},e);let y=s.ray,r=+i.dataset.travel,l=+i.dataset.walk;if(r>.222&&r<.36&&y.intersectPlane(x,o)){a.copy(o).sub(p);let n=Math.round((.286715*a.x-.958016*a.z)/.109)+4,b=Math.floor((a.y-.958)/.291);n>=0&&n<9&&b>=0&&b<3&&f("drink",1+(b*3+Math.floor(n/2))%4)}else if(l>3.83&&l<4.2&&y.intersectPlane(d,o)){let n=Math.round((o.x+1.213)/.306),b=Math.round((1.558-o.y)/.113);b>=0&&b<5&&n>=0&&n<2&&f("dish",b*2+n)}else l>4.44&&l<5.55&&y.intersectsSphere(m)?f("queue"):l>8.85&&l<9.96&&y.intersectsSphere(c)?f("stamp"):l>2.96&&l<3.36&&g>.1&&g<.9?f("door",1):l>7.38&&l<7.76&&g>.1&&g<.9?f("door",2):l>11.78&&l<12.15?f("door",3):l>16.12&&l<16.51?f("door",4):l>13.12&&l<14.26&&y.intersectsSphere(new Le(new V(0,.37,0),.24))?f("petal"):l>17.55&&l<18.62&&y.intersectsSphere(new Le(new V(0,.092,0),.16))&&f("play")})}function ia(t){let e=document.createElement("canvas");e.height=e.width=512;let i=e.getContext("2d");i.translate(256,256);for(let[o,a]of[[225,5],[208,2]])i.beginPath(),i.arc(0,0,o,0,Math.PI*2),i.strokeStyle="#fff3d4",i.lineWidth=a,i.stroke();return t?(i.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff3d4",i.fillText(t,0,9),new fe(e)):(i.scale(4.63,4.63),i.translate(-32,-29),i.fillStyle="#fff3d4",i.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),i.beginPath(),i.arc(32,41,5,0,Math.PI*2),i.fillStyle="#ff352e",i.fill(),new fe(e))}function pt(t,e,i,o=[1,1,1]){let a=new Te,s={mark:{value:ia(i)},tint:{value:new V(...o)},grain:{value:e},ratio:{value:1},t:{value:0}},p=new j({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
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
  `}),v=new ye(1,1,58,18);p.side=be;let x=new qe(v,p,2);return x.frustumCulled=!1,a.add(x),{warm(d){return t.compileAsync(a,d)},paint(d,m,c=!1){m<=.846||(s.t.value=m,s.ratio.value=d.aspect,t.autoClear=c,t.render(a,d),t.autoClear=!0)}}}async function sa(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let i=[],o=[],a=[];for(let p=0;p<e.byteLength;p+=11){for(let v=0;v<3;v++)i.push(e.getInt16(p+2*v,!0)/1e4),o.push(e.getInt8(p+6+v)/126);a.push(e.getInt8(p+9),e.getInt8(p+10))}for(let p of[0,1,2,2,1,3])i.push(p%2?.87:-.87,p>1?2.23:.19,-.034),o.push(0,0,1),a.push(4,0);let s=new ce;for(let[p,v,x]of[["position",i,3],["normal",o,3],["rail",a,2]])s.setAttribute(p,new He(v,x));return s}async function Ro(t,e){let i=await sa(),o=new Te,a=new Me,s,p={room:{value:null},noise:{value:e},pixels:{value:a},slide:{value:0},blend:{value:0},tone:{value:new Ge},stain:{value:new Ge},sun:{value:0}},v=new j({uniforms:p,side:be,transparent:!0,forceSinglePass:!0,vertexShader:`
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
    }`}),x=new H(i,v);return o.add(x),{capture(){t.getDrawingBufferSize(a),(!s||s.image.width!==a.x||s.image.height!==a.y)&&(s?.dispose(),s=new Wt(a.x,a.y),s.magFilter=s.minFilter=At,p.room.value=s),t.copyFramebufferToTexture(s)},paint(d,[m,c,f,h],u,g){x.rotation.y=-m*Math.PI/2,x.position.set(2.435*m,0,c),p.tone.value.set(f),p.stain.value.set(h).convertLinearToSRGB(),p.slide.value=Y(u,.16,.9),p.blend.value=Y(u,0,.2);let w=t.domElement,y=p.slide.value;w.dataset.slider=y.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:y,z:c}})),p.sun.value=g,t.autoClear=!1,t.clearDepth(),t.render(o,d),t.autoClear=!0}}}var $e=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function ra([t,e],i){let o=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.46,1.51,e+.015,t*3.69,1.55,e-.08,60,.002],[.264,t*.38,1.57,e-.11,t*2.71,1.73,e-.84,59,.006*t]];if(!i)return[...o,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[a,s]=i;return[...o,[.404,.094*t,1.576,e+.303*(s-e),.31*t,1.67,e+.303*(s-e)-3.37,54,.009*t],[.547,.038*t,1.536,e+.666*(s-e),a*1.89,1.77,s-1.21,54,-.003*t],[.674,-a*.046,1.57,s+.478,2.61*a,1.816,s-.165,57,-.009*t],[.775,.46*a,1.55,s+.14,2.71*a,1.74,s,59,-.006*t],[.91,1.64*a,1.5,s+.015,3.8*a,1.53,s,60,0],[1,2.28*a,1.49,s,4*a,1.49,s,60,0]]}var na=$e.map((t,e)=>ra(t,$e[e+1])),la=t=>t-.021*Math.sin(Math.PI*2*t);function Ao(t,e,i,o,a){let s=ct(),p=pt(t,s),v={},x={2:0,4:0,6:0,8:0,10:0},d=0,m=-1,c,f=i.clone();Ro(t,s).then(T=>{c=T,o.dataset.rail="ready",a()}).catch(()=>{o.dataset.rail="cloth"});let h=()=>new Promise(T=>window.requestIdleCallback?requestIdleCallback(T,{timeout:350}):setTimeout(T,30)),u={2:()=>import("./shared-QZCDTPUE.js"),4:()=>import("./shared-MFYVQMJ7.js"),6:()=>import("./shared-GPQTXVSI.js"),8:()=>import("./shared-G5PD3ZLM.js"),10:()=>import("./shared-WJHFXQKA.js")},g=!1,w=!1;async function y(T){for(let k of T){let S=Kt[k];try{let B=await u[k]();await h();let L=await B[S](h),P=i.clone();L.pose(P,.45,o.clientWidth<=720);let F=t.getRenderTarget(),D;try{t.setRenderTarget(k===10||o.dataset.quality==="eco"?null:e.optics.film),D=t.compileAsync(L.scene,P)}finally{t.setRenderTarget(F)}await D,v[k]=L,o.dataset[S]="ready",a(k)}catch(B){console.warn("Using shop still",S,B)}}}function r(T){g||(g=!0,y([2,4])),T>4&&!w&&(w=!0,y([6,8,10]))}function l(T,k,S,B){if(B.aspect=i.aspect,T===0){let D=k<0?.956:2.13-.19*Y(k,0,.62)+.19*Y(k,.62,1);return e.paint(B,D,ft(B,D,S),0,!!c)}if(!v[T])return!1;let L=Math.min(k,1-k),P=L*(1-Y(L,0,.112))*.73,F=T===2?Zt(k):T===10?k:k+(k<.5?-P:P);return v[T].pose(B,F,S,x[T]),e.optics.detail(v[T].scene,B,T,F),!0}function n(T,k,S){let B=(T-.879)/.077,L=!!c&&o.dataset.bar==="ready";L&&B>0&&B<1&&(l(0,-1,k,f),c.capture());let P=e.paint(i,T,S,0,L);return L&&B>0&&B<1&&c.paint(i,$e[0],B,0),P}function b(T,k,S,B){let L=Xe(T),P=$t(T,L);if(B&&m===L&&(x[L]+=Math.max(0,Math.min(.15,(S-d)/1e3))),d=S,m=B?L:-1,!(L%2)){let Z=l(L,P,k,i);return Z||t.clear(),!c&&L<10&&P>.91&&p.paint(i,.846+.112*Y(P,.91,1)),!c&&L>0&&P<.12&&p.paint(i,.958+.205*Y(P,0,.12)),Z}let F=(L-1)/2,D=la(P),R=kt(na[F],D,i);k&&(i.fov+=7,i.updateProjectionMatrix());let M=D<.31,U=M?1-D/.31:(D-.675)/.325,E=M?F:F+1,te=Y(T,6,24.9),K=U>0&&$e[E]&&c&&l(E*2,M?1:0,k,f);return K&&c.capture(),e.paint(i,lt(T),R,te,!0,D),K&&c.paint(i,$e[E],U,te),!c&&$e[E]&&U>.58&&p.paint(i,M?1.163-.205*Y(U,.58,1):.846+.112*Y(U,.58,1)),!0}return{prepare:r,paint:b,firstDoor:n}}function Do(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d"),i=173;function o(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}function a(c,f,h,u,g){e.fillStyle=g,e.fillRect(c,f,h,u)}function s(c,f,h,u){e.fillStyle=u,e.beginPath(),e.arc(c,f,h,0,2*Math.PI),e.fill()}function p(c,f,h,u){let g=e.createRadialGradient(c,f,0,c,f,h);g.addColorStop(0,u),g.addColorStop(1,"transparent"),s(c,f,h,g)}function v(c,f,h){e.save(),e.translate(c,f);for(let u=0;u<19;u++){e.save(),e.rotate((o()-.5)*1.48);let g=37+o()*46;a(0,-g,1,g,"#667044");for(let w=0;w<6;w++)e.fillStyle=["#758443","#3c5332","#698065","#1f443b"][u%4],e.beginPath(),e.ellipse(w%2?4:-3,-g*.41-w*4,3,8,w%2?.65:-.65,0,Math.PI*2),e.fill();if(u%3!==1)for(let w=0;w<18;w++){let y=w*2.4,r=Math.sqrt(w)*1.45;s(Math.cos(y)*r,-g+Math.sin(y)*r,1.3+2*o(),w%4===0?"#ffc786":h)}e.restore()}a(-17,-34,34,34,"#514539"),a(-15,-34,9,33,"#938170"),a(-19,-35,38,4,"#bfaa86"),a(-12,-21,24,10,"#dbc692"),a(-8,-18,16,1,"#443a30"),a(-6,-16,12,1,"#443a30"),e.restore()}let x=["#cb5746","#d9ae78","#274260","#953934","#79a799","#d5c8ab"];function d(c,f,h){e.save(),e.translate(c,f),e.rotate((o()-.5)*.064),a(-2,-1,52,51,"#130b08"),a(0,0,48,48,x[h%6]);let u=h%2?"#22283b":"#fff4ce";if(h%4===0)s(23,25,18,"#101821"),s(23,25,5,u),s(23,25,1,"#461b17");else if(h%4===1)for(let g=0;g<8;g++)a(7+g*4,12+Math.sin(g*.5)*8,2,18,u);else if(h%4===2){s(30,17,10,"#f97836");for(let g=0;g<16;g++)a(g*3,37-o()*12,3,11,"#141b30")}else for(let g=0;g<6;g++)s(11+g%3*13,16+Math.floor(g/3)*14,6,g===4?"#fff9df":u);e.font="bold 4px Georgia",e.fillStyle=u,e.fillText(["NEON","\u591C\u306E\u97F3","TOKYO","AM 04"][h%4],4,6),a(36,2,9,1,u),a(0,45,48,2,u),e.restore()}for(let c=0;c<=1;c++){e.save(),e.translate(c*512,0),e.beginPath(),e.rect(0,0,512,512),e.clip(),a(0,0,512,512,c?"#132435":"#23342a");for(let f of[132,247,362,477]){if(p(71,f-55,102,"#ba6936"),p(319,f-51,154,c?"#a25433":"#ce854c"),a(0,f-101,512,5,"#f9b371"),c){for(let h=0;h<512;h+=3)a(h,f-62-o()*9,1+o(),76,x[Math.floor(o()*6)]);for(let h=0;h<8;h++)d(7+63*h,f-48,h+Math.floor(f/115)*3)}else for(let h=0;h<7;h++)v(44+72*h,f,["#fff7d7","#ef6652","#eab590","#e99ea8"][Math.floor(o()*4)]);a(0,f,512,15,"#321814"),a(0,f,512,3,"#b96d3f")}for(let f of[56,208,374]){let h=f===208?110:75;a(f,0,2,h,"#190e0a"),p(f,h,113,"#ff9946b0"),s(f,h,11,"#ffefb4"),e.fillStyle="#241918",e.beginPath(),e.arc(f,h-3,24,Math.PI,Math.PI*2),e.fill(),a(f-24,h-4,48,3,"#d78241")}e.restore()}let m=new fe(t);return m.colorSpace=ue,m.anisotropy=2,m}function Lo(t){let e=new Oe(1,1,{colorSpace:ue,depthTexture:new Gt(1,1,Lt),generateMipmaps:!0,minFilter:Dt}),i=new Te,o={image:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new Me},optics:{value:new De},compact:{value:!1},display:{value:!1}},a=new H(new ye(2,2),new j({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}));a.frustumCulled=!1,i.add(a);let s=t.domElement,p=new V,v=new V;function x(c,f,h,u){return c.getWorldDirection(p),Math.max(.09,v.set(f,h,u).sub(c.position).dot(p))}function d(c,f,h,u,g=!1){if(s.dataset.quality==="eco"){t.render(c,f);return}let w=o.compact.value,y=Math.min(w?4.1:15.5,(w?.0058:.0092)*Math.min(e.width,e.height));o.display.value=g,o.optics.value.set(1/f.near,1/f.far,h,u*y);try{t.setRenderTarget(e),t.render(c,f)}finally{t.setRenderTarget(null)}t.render(i,f)}let m=(c,f,h)=>1/((1-h)/c+h/f);return{film:e,warm:c=>t.compileAsync(i,c),resize(c,f,h){e.setSize(c,f),o.compact.value=h,o.pixel.value.set(1/c,1/f)},street(c,f,h,u,g){if(g!==void 0){let b=Y(g,.23,.39)*(1-Y(g,.6,.736));d(c,f,u,b*.43);return}let w=Y(h,.165,.265)*(1-Y(h,.333,.425)),y=Y(h,.36,.484)*(1-Y(h,.505,.615)),r=Y(h,.573,.733)*(1-Y(h,.805,.89)),l=m(u,x(f,-1.92,1.41,2.76),w);l=m(l,x(f,.075,.016,.84),y),l=m(l,x(f,1.33,1.86,-4.59),r);let n=Y(h,.075,.182)*(1-Y(h,.816,.877))*(.29+w*.48+y*.51+r*.74);d(c,f,l,n)},detail(c,f,h,u){let g=Y(u,.17,.42)*(1-Y(u,.672,.88)),w,y;if(h===2){w=x(f,.317,.966,.335);let r=Y(u,.055,.148)*(1-Y(u,.175,.247));w=m(w,x(f,-1.034,1.32,1.69),r),y=.83*g+.55*r}else if(h===4)w=x(f,0,.062,0),y=g*.93;else if(h===6)w=x(f,0,.329,.092),y=g;else if(h===8)w=x(f,0,.09,0),y=g*.82;else{t.render(c,f);return}d(c,f,w,y,h===4)}}}var Vo=`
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
`;function Co(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),i=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((a,s)=>{e.save(),e.translate(s%4*256,Math.floor(s/4)*256),e.fillStyle=i[s]||(s===12?"#a50009":s===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let v=[1,2,4,5,12,13].includes(s)?"#fff4d8":"#210f0e";if(e.fillStyle=v,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=s===0?"#ab6814":v,e.lineWidth=2,e.strokeRect(7,7,242,242),s>=4&&s<8){let x=s-4,d=["KISSATEN","MIDNIGHT","RAMUNE","SENCHA"][x],m=["#301810","#bc4831","#187590","#398052"][x],c=e.createLinearGradient(0,0,0,245);c.addColorStop(0,"#fff4cf33"),c.addColorStop(.52,"#fff4cf00"),c.addColorStop(1,"#000d273f"),e.fillStyle=c,e.fillRect(0,0,256,256),e.save(),e.globalAlpha=.37,e.lineWidth=2,e.strokeStyle=m;for(let f=0;f<252;f+=24)for(let h=0;h<300;h+=48)for(let u=5;u<=23;u+=6)e.beginPath(),e.arc(h+(f%48?24:0),f,u,Math.PI,2*Math.PI),e.stroke();e.restore(),e.fillStyle=m,e.fillRect(0,10,256,24),e.fillStyle="#fff6e3",e.font="bold 17px Georgia",e.fillText(d,128,22),e.fillStyle=i[s],e.fillRect(82,39,92,155),e.strokeStyle=v,e.lineWidth=1.5,e.strokeRect(82,39,92,155),e.fillStyle=v,e.font="900 "+Math.min(82,Math.floor(128/a.length))+'px "Yu Mincho",serif',Array.from(a).forEach((f,h)=>e.fillText(f,128,115+(h-(a.length-1)*.5)*(130/a.length))),e.fillStyle=m,e.beginPath(),e.arc(180,177,20,0,2*Math.PI),e.fill(),e.fillStyle="#fff0de",e.font="bold 22px serif",e.fillText("\u5BB5",180,176),e.fillStyle=m,e.fillRect(0,207,256,31),e.fillStyle="#ffecc6",e.font="bold 17px serif",e.fillText("\u6771\u4EAC  \u2022  "+["\u6DF1\u714E\u308A","\u7121\u7CD6","\u70AD\u9178","\u56FD\u7523\u8336\u8449"][x],128,223)}else if(s>=12)e.font=s===12?"bold 25px serif":"bold 22px sans-serif",e.scale(1,s===12?2.1:5),e.fillText(a,128,s===12?62:26);else if(s===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(a,128,79),e.fillStyle=v,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let x=a.length;e.scale(s>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/x))+'px "Yu Mincho",serif',[...a].forEach((d,m)=>e.fillText(d,s>7?68:128,107+(m-(x-1)/2)*(176/x))),e.font="bold 16px serif",e.fillText(s>7?"\u30FB":"\u6771 \u4EAC",s>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let a of[94,105])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}var Eo=new qt(new V(-2,1,.5),new V(2.5,1.83,3.9));function ca(t,e){let{position:i,ink:o}=t.attributes,a=t.index.array,s=new V,p=new V,v=new V,{min:x,max:d}=Eo,m=e;for(let c=e-3;c>=0;c-=3){let f=a[c],h=o.getX(f);if(h!==5&&h!==6&&h!==15&&h!==16){s.fromBufferAttribute(i,f),p.fromBufferAttribute(i,a[c+1]).sub(s),v.fromBufferAttribute(i,a[c+2]).sub(s);let u=p.cross(v);if(v.set(u.x>0?d.x:x.x,u.y>0?d.y:x.y,u.z>0?d.z:x.z),u.dot(v.sub(s))<-.01*u.length())continue}if(m-=3,m!==c)for(let u=0;u<3;u++){let g=a[m+u];a[m+u]=a[c+u],a[c+u]=g}}return m}async function fa(){let t=Fe("bounce"),e=await fetch("assets/bh/yoi.bin");if(!e.ok)throw Error("Bar model unavailable");let i=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=new DataView(i);if(o.getUint32(0)!==1498368305)throw Error("Invalid model");let a=4,s=0,p=(c=1)=>{let f=0,h=0;for(let n=0,b=a;n<c;n++){let T=o.getUint32(b,!0),k=o.getUint32(b+4,!0);if(b+=8+T*16+k*4,b>i.byteLength)throw Error("Truncated Yoi batch");f+=T,h+=k}let u=f<65536?new Uint16Array(h):new Uint32Array(h),g=new ce,w=new Float32Array(f*3),y=new Int8Array(f*3),r=new Uint8Array(f*2),l=new Uint8Array(f*4);for(let n=0,b=0,T=0;n<c;n++){let k=o.getUint32(a,!0),S=o.getUint32(a+4,!0);a+=8,n===1&&(s=T);for(let L=b;L<b+k;L++,a+=16){for(let P=0;P<3;P++)w[L*3+P]=o.getInt16(a+2*P,!0)/4e3,y[L*3+P]=o.getInt8(a+6+P);for(let P=0;P<2;P++)r[L*2+P]=o.getUint8(a+9+P);for(let P=0;P<4;P++)l[L*4+P]=o.getUint8(a+11+P)}let B=new Uint32Array(i,a,S);if(b===0)u.set(B);else for(let L=0;L<S;L++)u[T+L]=B[L]+b;a+=S*4,T+=S,b+=k}return g.setAttribute("position",new O(w,3)),g.setAttribute("normal",new O(y,3,!0)),g.setAttribute("uv",new O(r,2,!0)),g.setAttribute("ink",new O(l,4)),g.setIndex(new O(u,1)),g.computeBoundingSphere(),g},v=[p(),p(),p(2),s];if(a!==i.byteLength)throw Error("Bad batch lengths");let x=await t,d=x?.byteLength>=16&&new DataView(x).getUint32(0,!0)===i.byteLength&&x.byteLength===16+3*(v[0].attributes.position.count+v[1].attributes.position.count+v[2].attributes.position.count),m=4;for(let c of v.slice(0,3)){let f=c.attributes.position.count,h=d?new Uint8Array(x,m,3*f):new Uint8Array(f*3);if(!d)for(let u=0;u<h.length;u+=3)h[u]=255;c.setAttribute("visibilityField",new O(h,3,!0)),m+=f*3}return v}function pa(){let t=new fe(Co());return t.anisotropy=4,t}var Bo=`
attribute vec4 ink;
attribute vec3 visibilityField;
uniform float beerTap;
varying vec3 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 // Hand-cut dashimaki. Each slice leans slightly differently, with a
 // scalloped upper edge. Carry its garnish through the same deformation.
 if(kind==15. || kind==16.){
   float up=smoothstep(1.049,1.084,p.y);
   float plateX=p.x<0.?-1.37:(p.x<1.?.255:1.454);
   float slice=floor((p.x-plateX-.13*(p.y-1.067))/.049+.5);
   float salt=5.6*plateX+1.9*slice;
   float local=p.x-plateX-slice*.049;
   p.y+=up*(.0016*sin(salt)+.0011*sin(local*157.+salt)+.0007*cos(p.z*241.+salt));
   p.z+=.0035*cos(salt)+local*.144*sin(salt);
   p.x+=up*.0016*sin(p.z*166.+salt);
   if(kind==16.)p.y+=.0021*sin(201.*p.x+161.*p.z)+.0007;
 }
 // The rising head tips against the lip, restoring under gravity. Keep the
 // walls fixed, with the foam and lager bonded at their shared interface.
 if(beerTap>=0. && beerTap<2.5 && (kind==5. || kind==6.)){
   float amount=smoothstep(1.19,1.23,p.y)*(1.-.59*smoothstep(1.24,1.26,p.y));
   float tilt=.12*sin(beerTap*16.)*exp(-2.35*beerTap);
   p.y+=amount*(tilt*(p.x-.62)+.0029*sin(1.257*beerTap));
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,da=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec3 ambient;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${Vo}
${xt}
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
   vec2 centre=cut+vec2(.11*sin(113.*p.x),.136*sin(37.*p.z));
   float spiral=length(centre*vec2(.88,1.19));
   float curve=mix(spiral,r,smoothstep(.27,.97,r));
   float layer=curve*34.8+3.51*crinkle+1.24*sin(10.*cut.x+61.*p.z)+atan(centre.y,centre.x+.0001);
   float foldLine=pow(.5+.5*cos(layer),2.16)*(.37+.56*pores);
   float sear=texture2D(noise,p.xz*11.5).r*.69+.21*fleck+.17*pores;
   float skin=1.-smoothstep(.64,.99,abs(N.z));
   vec3 fold=mix(vec3(1.14,.881,.355),vec3(.941,.515,.12),foldLine);
   fold+=vec3(.03,.19,.119)*smoothstep(.6,.8,pores);
   vec3 toast=mix(vec3(.509,.113,.026),vec3(1.026,.732,.155),smoothstep(.29,.53,sear));
   float turn=smoothstep(.51,.99,abs(cut.x));
   c=mix(fold,toast,skin)*(.64+.28*key+.27*max(0.,N.y)+.141*crinkle);
   c*=1.-.22*turn*(1.-smoothstep(1.065,1.089,p.y));
   c*=.43+.57*smoothstep(1.047,1.064,p.y);
   c*=.84+.27*pores;
   // Through-light on the thin edge, dark occlusion under the scallions.
   c+=vec3(.93,.54,.16)*turn*(.21+.17*edge);
   c+=vec3(1.,.86,.58)*skin*smoothstep(.51,.77,pores)*(.19+.5*sheen+.19*edge);
   c*=1.-.21*disk(cut*vec2(.75,1.)-vec2(0.,.96),6.4);
 }else if(kind==16.){
   c=mix(vec3(.146,.31,.035),vec3(.752,.923,.361),smoothstep(.06,.97,abs(N.y)));
   c*=.69+.36*max(N.y,0.)+.21*key+.15*edge;
   c+=.44*reflection+vec3(.21,.305,.079)*strip(p.y-1.089,.0008);
 }else if(kind==17.){
   vec2 d=vec2(p.x-(p.x<0.?-1.37:(p.x<1.?.255:1.454)),p.z-.21);
   float r=length(d);
   float glaze=texture2D(noise,p.xz*27.).r;
   float wheel=sin(876.*r+2.8*glaze);
   vec2 polar=vec2(atan(d.x,d.y+.0001),r);
   float bloom=smoothstep(.43,.8,texture2D(noise,d*4.).r);
   float indent=1.-smoothstep(.002,.005,abs(r-.088-.004*sin(polar.x*3.)));
   float petals=indent*pow(.5+.5*sin(polar.x*30.),2.);
   c=mix(base*.36,vec3(.081,.432,.365),.15+.54*bloom+.23*glaze);
   c+=vec3(.312,.302,.16)*petals+vec3(.043,.067,.046)*wheel;
   c+=.29*reflection;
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
}`,ha=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap,sumi;
uniform sampler2D urushi;
uniform float grainMix;
${xt}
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
 // One sample of Poly Haven's Wood Table. Only the across-grain
 // normal is needed for the broad anisotropic reflection.
 vec3 scan=texture2D(urushi,p.xz*vec2(.852,-.81)+vec2(.23,.71)).rgb;
 float slope=(scan.r-.502)*grainMix;
 float rough=(scan.b-.502)*grainMix;
 float stain=1.+clamp((scan.g-.387)*2.21,-.54,.57)*grainMix;
 line=mix(line,scan.g,grainMix*.43);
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
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026)+vec2(.002,.028)*slope;
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.003+ripple*1.4+.0047*gloss+.01*use)*clamp(1.+2.08*rough,.44,1.69);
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
 wood*=(.64+.77*cedar)*stain;
 wood=mix(wood,vec3(.49,.233,.132),use*.36);
 image*=(1.-.43*use)*clamp(1.-1.4*rough,.44,1.42);
 wood*=.69+.31*smoothstep(.0,.011,min(board,1.-board));
 vec3 c=wood*(baked*baked*1.18)+image*(.165+.46*fresnel)*(.28+.72*baked.r);
 c+=vec3(1.,.56,.16)*(cusp*.86+spot*.18)*(.32+.76*line)*smoothstep(.08,.098,caustic.y);
 c+=vec3(.97,.63,.36)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-d.x,1.09,-p.z-.43)))),48.)*(.18+.32*cedar)*baked;
 if(car.y>0.)c+=shaft(p)*(.41+.41*fibre)*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 gl_FragColor=vec4(c,1.);
}`,va=`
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
}`;async function Io(t,e,i,o){let a=Fe("kanpai"),[[s,p,v,x],d,m]=await Promise.all([fa(),new Ue().loadAsync("assets/bh/counter-light.webp"),new Ue().loadAsync("assets/bh/counter-shadow.webp")]);d.wrapS=We;let c={panorama:{value:d},sumi:i,compact:{value:!1},noise:{value:e},printMap:{value:pa()},car:{value:new V(0,0,1)},time:{value:0},mirror:{value:!1},guestTime:{value:0},cheers:{value:-1},beerTap:{value:-1}};function f(R){return new j({uniforms:{...c,outside:{value:R}},vertexShader:Bo,fragmentShader:da})}let h=new H(s,f(!0));h.layers.enable(1),h.layers.enable(2);let u=new Te,g=new Te,w=new Oe(1,1),y=Array.from({length:5},()=>new V),r=new Ye;r.layers.set(1);let l=new Ie,n=new V,b=f(!1),T=ca(v,x),k=new H(v,b);k.layers.enable(1);let S=new H(p,new j({uniforms:{noise:{value:e},reflected:{value:w.texture},lightMap:{value:m},urushi:{value:e},grainMix:{value:0},sumi:i,car:c.car,reflectionVP:{value:l}},vertexShader:Bo,fragmentShader:ha})),B=vo(c);new Ue().loadAsync("assets/bh/urushi.webp").then(R=>{R.wrapS=R.wrapT=We,R.anisotropy=2,S.material.uniforms.urushi.value=R,S.material.uniforms.grainMix.value=1}).catch(()=>{}),u.add(k,S,B);let L=uo(u,c,t.domElement),P;a.then(R=>{let M=u.children.length;mo(u,R,c)?(P=u.children[M],t.domElement.dataset.kanpai="ready"):t.domElement.dataset.kanpai="base"}).catch(()=>{t.domElement.dataset.kanpai="base"});let F={lamps:{value:y},plate:{value:o.texture},zBuffer:{value:o.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new Me},compact:{value:!1}},D=new H(new ye(2,2),new j({uniforms:F,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:va}));return D.frustumCulled=!1,g.add(D),{vending:h,warm(R){return Promise.all([t.compileAsync(u,R),t.compileAsync(g,R)])},resize(R,M,U){let E=U?.29:.42;w.setSize(Math.ceil(R*E),Math.ceil(M*E)),F.compact.value=c.compact.value=U,F.pixel.value.set(1/R,1/M)},paint(R,M,U,E){c.guestTime.value=E?.chat??0,L(M,E),c.cheers.value=E?.cheers??-1,c.beerTap.value=E?.beerTap??-1,c.time.value=M+(E?.time??0)*.053,B.count=c.compact.value?10:15;let te=(M-1.248)*62;c.car.value.set(te,ge.smoothstep(M,1.172,1.232)*(1-ge.smoothstep(M,1.291,1.365)),1),E&&(c.car.value.y*=1-ge.smoothstep(E.idle,.12,.76)),E&&E.power>c.car.value.y&&c.car.value.set(E.car,E.power,E.direction);let K=ge.smoothstep(M,1.539,1.649),Z=ge.smoothstep(M,1.408,1.54)*(1-ge.smoothstep(M,1.75,1.834));R.getWorldDirection(n);let I=ge.smoothstep(M,1.285,1.338)*(1-ge.smoothstep(M,1.415,1.468));if(I>0&&t.domElement.dataset.bartender==="ready"){let $=(.38-R.position.x)*n.x+(1.56-R.position.y)*n.y+(-.92-R.position.z)*n.z;U=ge.lerp(U,Math.max(.25,$),I)}let W=(.62-R.position.x)*n.x+(1.166-R.position.y)*n.y+(.26-R.position.z)*n.z,G=(.255-R.position.x)*n.x+(1.095-R.position.y)*n.y+(.21-R.position.z)*n.z,ne=ge.lerp(G,W,K);F.focus.value=1/((1-Z)/U+Z/Math.max(.15,ne)),F.near.value=R.near,F.far.value=R.far,R.updateMatrixWorld();for(let $=0;$<y.length;$++){let oe=y[$].set(($-2)*1.32,2.11+$%2*.095,-.43),se=oe.distanceTo(R.position);oe.project(R),oe.z>1?oe.set(-4,-4,30):oe.set(oe.x*.5+.5,oe.y*.5+.5,2.3*se/R.projectionMatrix.elements[5])}r.position.copy(R.position),r.position.y=2.06-R.position.y,R.getWorldDirection(n),n.y*=-1,r.lookAt(n.add(r.position)),r.projectionMatrix.copy(R.projectionMatrix),r.updateMatrixWorld(),l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),P&&(P.visible=!1),c.mirror.value=!0,t.setRenderTarget(w),v.setDrawRange(x,v.index.count-x),t.render(u,r);let X=Eo.containsPoint(R.position)?T:0;v.setDrawRange(X,v.index.count-X),P&&(P.visible=M<1.51||M>1.894,P.userData.background=M>1.23&&M<1.932),c.mirror.value=!1,t.setRenderTarget(o),t.render(u,R),t.setRenderTarget(null),t.render(g,R)}}}var et=lo+`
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
`;function qo(t,e,i,o,a,s){return new j({uniforms:{...a,noise:{value:o},shops:{value:t},displayPaper:{value:Do()},signs:{value:e},grain:{value:i},decals:{value:s}},vertexColors:!0,vertexShader:`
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
    }`,fragmentShader:et+`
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
    }`})}function Uo(t,e){let i=new it,o=new _t(1.69,3.54,24,1,!1);for(let[a,s]of t){let p=new j({transparent:!0,blending:Ee,side:Rt,depthWrite:!1,uniforms:{source:{value:new V(a,3.58,s)},grain:{value:e},compact:{value:!1}},vertexShader:`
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
    }`}),v=new H(o,p);v.position.set(a,1.81,s),i.add(v)}return i}function Fo(t,e,i,o,a,s,p,v,x){let d=new Ye,m=pt(e,i),c=Lo(e),f,h;d.layers.set(1),t.traverse(l=>l.layers.enable(1));let u=new Oe(1,1,{depthBuffer:!0,generateMipmaps:!1}),g=new Ie,w={pavement:{value:i},roadScan:{value:i},roadWeight:{value:0},iron:{value:v},image:{value:u.texture},mirrorVP:{value:g},...s.uniforms,noise:{value:p},compact:{value:!1}};new Ue().loadAsync("assets/bh/asphalt.webp").then(l=>{l.wrapS=l.wrapT=We,l.anisotropy=2,w.roadScan.value=l,w.roadWeight.value=1}).catch(()=>{});let y=new j({uniforms:w,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:et+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron,sumi,roadScan;
   uniform float footTime,afterRain,roadWeight;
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
     // Poly Haven Asphalt 01, photographed over 2.1 m. Read its tangent
     // XY normal and the variation around 196/255 dry roughness. The
     // aggregate disappears underwater and never crosses onto iron.
     vec3 grain=texture2D(roadScan,ground.xz/2.1).rgb-vec3(.502,.498,.502);
     float film=roadWeight*close*(1.-ironwork);
     float exposed=film*(1.-.91*pool);
     float slopeVariance=dot(grain.xy,grain.xy);
     float tooth=clamp(2.25*grain.b+2.1*slopeVariance,-.32,.46);
     roughWet=clamp(roughWet+tooth*exposed,.03,.89);
     vec2 tilt=grain.xy*1.84*exposed;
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
     bend+=tilt*vec2(.088,.177);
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
     vec3 V=normalize(cameraPosition-ground);
     vec3 N=normalize(vec3(tilt.x,1.,tilt.y));
     float grazing=1.-clamp(dot(N,V),0.,1.);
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
     // Broken glitter under the high cool key. Mip-filtered normals and
     // a bounded microfacet peak keep the puddle edge stable on phones.
     vec3 skyDir=normalize(vec3(.38,.92,-2.1));
     float alignment=clamp(dot(N,normalize(V+skyDir)),0.,1.);
     float spread=.069+.26*roughWet;
     float spec=spread*spread/max(.001,1.-alignment*alignment+spread*spread);
     float scatter=spec*spec*exposed*(.17+.83*shade);
     c*=1.-exposed*clamp(tooth*.72+.071,-.22,.39);
     c+=vec3(.042,.139,.179)*scatter*(.47+.53*spot);
     // A narrow damp seam catches light around the manhole casting.
     float radius=dist-.362+.0028*grain.x;
     float seam=(1.-smoothstep(.002,.012,abs(radius)))*film;
     c*=1.-.69*seam;
     c+=reflectance*film*.56*(1.-smoothstep(.001,.005,abs(radius-.011)));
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
   }`}),r=new H(new ye(6.6,49),y);return r.rotation.x=-Math.PI*.5,r.position.z=-10,t.add(r),{optics:c,warm(l){return Promise.all([m.warm(l),c.warm(l)])},async prepareBar(l){let n=await Io(e,p,s.uniforms.sumi,c.film);await n.warm(l.clone()),h&&n.resize(...h),t.add(n.vending,x),s.invalidate(),f=n},resize(l,n,b){h=[l,n,b],c.resize(...h),f?.resize(...h);let T=b?.29:.43;u.setSize(Math.max(96,Math.round(l*T)),Math.max(128,Math.round(n*T))),w.compact.value=b;for(let k of a.children)k.material.uniforms.compact.value=b},paint(l,n,b,T=0,k=!1,S){if(n>=.956)return f&&f.paint(l,n,b,this.living),(!k&&n<=1.17||!f)&&m.paint(l,n,!f),!!f;s.bake(w.compact.value),w.travel.value=(this.living?.time??0)*.24,w.dawn.value=T,w.railTime.value=this.living?.rail??0,w.afterRain.value=this.living?.afterRain??0,w.greet.value=this.living?.greet??-1,w.pet.value=this.living?.pet??-1,w.lampX.value=this.living?.lampX??1.33,this.living?.splashHit&&w.splashHit.value.copy(this.living.splashHit),w.footTime.value=(S==null||w.afterRain.value>0)&&e.domElement.dataset.amagasa==="ready"?this.living?.foot??0:-1,d.position.copy(l.position),d.position.y*=-1,d.rotation.set(-l.rotation.x,l.rotation.y,-l.rotation.z,l.rotation.order),d.projectionMatrix.copy(l.projectionMatrix),d.updateMatrixWorld(),g.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),r.visible=o.visible=a.visible=!1,e.setRenderTarget(u),e.render(t,d),e.setRenderTarget(null),r.visible=o.visible=a.visible=!0,c.street(t,l,n,b,S),k||m.paint(l,n)}}}function ma(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(i,o,a)=>{t.strokeStyle=a,t.lineWidth=o,t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let i=0;i<30;i++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",i%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),i%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let i of[-190,190])t.fillStyle="#151515",t.fillRect(i-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(i-13,-3,26,6);t.restore()}function No(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),ma(e),e.textAlign="center",e.textBaseline="middle";for(let o of[!1,!0]){let a=o?96:0;e.fillStyle=o?"#083637":"#b01009",e.fillRect(512,a,512,96),e.strokeStyle=e.fillStyle=o?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,a+7,496,82),e.font=o?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(o?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,a+50,440);let s=o?768:512;e.fillStyle=o?"#09373c":"#97211c",e.fillRect(s,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...o?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((p,v)=>e.fillText(p,s+(o?96:32)+64*v,261,53));for(let p of[207,316])e.fillRect(s,p,256,2)}for(let o=0;o<4;o++){let a=512+128*o;e.fillStyle=o===0?"#cb1905":"#0048aa",e.fillRect(a,332,128,84),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(o===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",a+64,350),e.font="bold 46px sans-serif",e.fillText(["\xA5140","\xA5130","\xA5160","\xA5150"][o],a+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.fillText("\xA5 0",572,467),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[o,a,s,p]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let v=o===3?914:512+o*134;e.fillStyle=s,e.fillRect(0,v,1024,134),e.strokeStyle=e.fillStyle=p,e.lineWidth=2,e.strokeRect(12,v+7,1e3,120),e.font=o===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(a,512,v+(o===3?55:68),940)}let i=new fe(t);return i.colorSpace=ue,i.anisotropy=2,i}var Pe=(t,e,i,o)=>[(t+1)/1024,1-(e+o-1)/1024,(t+i-1)/1024,1-(e+1)/1024];function Mt(t,e,i,o){let a=i>0,s=(v,x,d,m,c,f)=>{let h=i*d,u=o+i*(v-m*.5),g=u+i*m;t.face([h,x,u],[h,x,g],[h,x+c,g],[h,x+c,u],16777215,5,f)},p=a?6833718:5513499;t.box(i*2.67,2.48,o,.15,.46,2.48,p),s(0,2.271,2.588,2.378,.415,o<-25?Pe(0,914,1024,110):o<-16?Pe(0,a?646:512,1024,134):o>-6?Pe(0,780,1024,134):Pe(512,a?96:0,512,96)),t.box(i*2.664,.18,o,.68,.06,1.91,8484723);for(let v of[-1,1]){t.box(i*2.64,1.21,o+v*.862,.136,2.1,.097,p),e.box(i*2.675,.44,o+v*.4,.145,.48,.809,p);for(let x=0;x<5;x++)e.box(i*2.666,1.46,o+v*(.063+x*.16),.066,1.55,.023,p);e.rod([i*2.559,.886,o+v*.108],[i*2.559,1.241,o+v*.108],.017,15448425)}if(!(o<-16||o>-6)){t.rod([i*2.491,2.202,o-1.026],[i*2.491,2.202,o+1.026],.027,p);for(let v=0;v<4;v++)s((v-1.5)*.417,1.593+.015*Math.cos(v*4),2.489-.012*v,.404,.622,Pe((a?768:512)+v*64,192,64,140))}}function jo(t){let e=(o,a,s)=>[-2.39+.286715*o+.958016*s,.148+a,2.72-.958016*o+.286715*s],i=(o,a,s,p,v,x)=>{let d=o-p*.5,m=o+p*.5;t.face(e(d,a,s),e(m,a,s),e(m,a+v,s),e(d,a+v,s),16777215,6,x)};for(let o=0;o<3;o++){let a=1.008+o*.291;for(let s=0;s<9;s++){let p=(o*3+Math.floor(s/2))%4;i((s-4)*.109,a-.001,.483,.089,.041,Pe(512+128*p,332,128,84))}}i(.257,.727,.388,.144,.052,Pe(512,416,120,96)),i(-.021,.319,.395,.216,.063,Pe(632,416,152,96)),i(-.21,.583,.333,.549,.237,Pe(784,416,240,96)),t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),i(.404,.736,.39,.01,.038,Pe(516,420,9,83));for(let o=0;o<9;o++){let a=.234+o*.032;t.face(e(-.581,a,-.223),e(-.581,a,.151),e(-.581,a+.013,.151),e(-.581,a+.013,-.223),2364181)}return t.finish()}function Wo(t,e,i,o,a){let s=new j({uniforms:{dawn:e,travel:o,railTime:a,noise:{value:i}},vertexShader:`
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
      }`}),p=t(s),v=(c,f,h,u,g,w,y=1,r=1)=>{let l=c-u/2,n=c+u/2;p.face([l,f,h],[n,f,h],[n,f+g,h],[l,f+g,h],16777215,w,[0,0,y,r])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([c,f,h,u],g)=>{v(c,0,f,h,u,1,Math.ceil(h*(g%2?7:10)),Math.ceil(u*(g%2?5:6))),v(c,u,f,h+.021,.026,2),v(c-h*.18,u,f,h*.32,u*.051,2),g%3===0&&(v(c,u,f,.015,.443,2),v(c,u+.44,f,.036,.034,3))});let d=-31.59;v(0,.915,d,15,.175,4),v(0,1.078,d+.01,15,.022,4),v(0,1.618,d,15,.008,4);for(let c=-2;c<=2;c++){let f=c*2.88+.86;v(f,0,d,.132,.915,4),v(f,.77,d+.002,.35,.14,4),v(f,1.084,d+.02,.026,.66,4),v(f,1.646,d+.02,.285,.024,4),v(f-.102,1.617,d+.02,.021,.038,4)}for(let c=0;c<7;c++){let f=-.98-1.96*c;v(f,1.134,d-.035,1.935,.323,5),v(f,1.09,d-.049,1.948,.049,6),v(f,1.452,d-.05,1.83,.029,6);for(let h of[-1,1])v(f+h*.46,1.48,d-.05,.42,.038,6);(c===0||c===6)&&v(f+(c===0?.944:-.944),1.235,d-.02,.044,.036,c===0?7:8)}v(0,0,-46,78,52,0);let m=p.finish();return m.renderOrder=1,m}function Go(t,e,i,o){if(!(e instanceof ArrayBuffer)||e.byteLength<84)return!1;let a=new DataView(e);if(a.getUint32(0)!==1431784241)return!1;let s=[],p=4,v=0,x=10;for(let r=0;r<20;r++){if(p+4>e.byteLength)return!1;let l=a.getInt16(p,!0)/960,n=a.getUint16(p+2,!0);if(l>=x||l<-31||!n||n>512)return!1;x=l,s.push({z:l,size:n,start:v*6}),p+=4+n*28,v+=n}if(p!==e.byteLength)return!1;let d=new ce,m=new Float32Array(v*12),c=new Uint8Array(v*16),f=new Uint8Array(v*8),h=new Uint16Array(v*6);p=4;let u=0;for(let r of s){p+=4;for(let l=0;l<r.size;l++,u++,p+=28){if(a.getUint8(p+3)>10)return!1;let n=u*4;h.set([n,n+1,n+2,n,n+2,n+3],u*6),f.set([0,0,1,0,1,1,0,1],u*8);for(let b=0;b<4;b++){let T=(n+b)*3,k=p+4+b*6;m[T]=a.getInt16(k,!0)/8e3,m[T+1]=a.getInt16(k+2,!0)/4e3,m[T+2]=a.getInt16(k+4,!0)/960;for(let S=0;S<4;S++)c[(n+b)*4+S]=a.getUint8(p+S)}}}d.setAttribute("position",new O(m,3)),d.setAttribute("uv",new O(f,2)),d.setAttribute("finish",new O(c,4)),d.setIndex(new O(h,1)),d.computeVertexNormals();let g=new j({uniforms:i,side:be,vertexShader:`
      attribute vec4 finish;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      void main(){
        p=position; N=normal; st=uv; pigment=vec4(finish.rgb/255.,finish.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:o+`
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
      }`}),w=new H(d,g);w.layers.enable(2);let y=Ke(d);return w.onBeforeRender=(r,l,n)=>{let b=n.position.z,T=n.isOrthographicCamera?0:s.find(S=>S.z<b+5)?.start??h.length,k=n.isOrthographicCamera?h.length:s.find(S=>S.z<b-25)?.start??h.length;y(n,T,k)},t.add(w),!0}function ua(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");["\u751F\u30D3\u30FC\u30EB","\u3064\u304F\u306D","\u306D\u304E\u307E","\u7802\u809D","\u624B\u7FBD\u5148","\u713C\u9CE5","\u3082\u3082","\u76AE","\u55B6\u696D\u4E2D","\u5473\u7389","\u5869\u305D\u3070","\u713C\u9903\u5B50","\u304A","\u3067","\u3093","\u73C8\u7432"].forEach((a,s)=>{e.save(),e.translate(s%8*128,s<8?0:256);let p=s>=12&&s<15,v=s===8||s===15;e.fillStyle=p?"#1d3540":v?"#fff7d7":"#f8e9ca",e.fillRect(0,0,128,256);let x=p?"#fff2cf":s===0||s===5||s===8?"#a3220b":"#221509";e.fillStyle=e.strokeStyle=x,p?(e.fillRect(0,22,128,3),e.fillRect(0,229,128,3),e.fillRect(0,235,128,2)):(e.lineWidth=2,e.strokeRect(8,8,112,240),e.strokeStyle="#b23915",e.lineWidth=4,e.strokeRect(77,205,24,23),e.beginPath(),e.moveTo(79,215),e.lineTo(100,215),e.moveTo(89,206),e.lineTo(89,223),e.stroke());let d=Math.min(97,170/a.length);e.font="bold "+(p?94:Math.min(73,d))+"px 'Yu Mincho','Hiragino Mincho ProN',serif",e.textBaseline="middle",e.textAlign="center",[...a].forEach((m,c)=>{let f=(p?125:116)+(c-(a.length-1)*.5)*d;m==="\u30FC"?e.fillRect(61,f-15,6,34):e.fillText(m,64,f,94)}),e.restore()});let o=new fe(t);return o.colorSpace=ue,o.anisotropy=2,o}function _o(t,e,i,o){if(!(e instanceof ArrayBuffer)||e.byteLength<12)return!1;let a=new DataView(e),s=a.getUint32(4,!0),p=a.getUint32(8,!0),v=12+s*12;if(a.getUint32(0,!0)!==826428238||!s||s>65535||!p||p>16384||e.byteLength!==v+p*6)return!1;let x=new Uint16Array(e,v);for(let r of x)if(r>=s)return!1;let d=new Float32Array(s*3),m=new Uint8Array(s*4),c=new Uint8Array(s*2);for(let r=0,l=12;r<s;r++,l+=12){d[3*r]=a.getInt16(l,!0)/8e3,d[3*r+1]=a.getInt16(l+2,!0)/8e3,d[3*r+2]=a.getInt16(l+4,!0)/1e3;for(let n=0;n<4;n++)m[4*r+n]=a.getUint8(l+6+n);c[2*r]=a.getUint8(l+10),c[2*r+1]=a.getUint8(l+11)}let f=new ce;f.setAttribute("position",new O(d,3)),f.setAttribute("finish",new O(m,4)),f.setAttribute("uv",new O(c,2,!0)),f.setIndex(new O(x,1));let h=new j({uniforms:{...i,slips:{value:ua()}},side:be,vertexShader:`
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
      }`,fragmentShader:o+`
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
      }`}),u=new H(f,h);u.layers.enable(2);let g=0,w=Array.from({length:40},(r,l)=>{for(;g<x.length&&d[x[g]*3+2]+d[x[g+1]*3+2]+d[x[g+2]*3+2]>3*(8-l);)g+=3;return g}),y=Ke(f);return u.onBeforeRender=(r,l,n)=>{let b=n.isOrthographicCamera?0:w[Math.max(0,Math.min(39,Math.floor(3-n.position.z)))],T=n.isOrthographicCamera?x.length:w[Math.min(39,Math.ceil(33-n.position.z))];y(n,b,T)},t.add(u),!0}function Oo(t,e,i,o){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let a=new DataView(e),s=a.getUint16(4,!0),p=a.getUint16(6,!0);if(a.getUint32(0)!==1128354865||!s||!p||e.byteLength!==8+14*s+6*p)return!1;let v=new ce,x=new Float32Array(s*3),d=new Int8Array(s*3),m=new Uint8Array(s*4),c=new Uint8Array(s);for(let g=0,w=8;g<s;g++,w+=14){for(let y=0;y<3;y++)x[3*g+y]=a.getInt16(w+y*2,!0)/6e4,d[3*g+y]=a.getInt8(w+6+y);c[g]=a.getUint8(w+9);for(let y=0;y<4;y++)m[4*g+y]=a.getUint8(w+10+y)}let f=new Uint16Array(e,8+14*s);if(f.some(g=>g>=s))return!1;v.setIndex(new O(f,1)),v.setAttribute("position",new O(x,3)),v.setAttribute("normal",new O(d,3,!0)),v.setAttribute("zone",new O(c,1)),v.setAttribute("tint",new O(m,4,!0));let h=new j({uniforms:i,side:be,vertexShader:`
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
    }`,fragmentShader:o+`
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
    }`}),u=new H(v,h);return u.position.set(-2.412,.458,.761),u.rotation.y=Math.PI/2,t.add(u),!0}function dt(t){let e=[],i=[],o=[],a=[],s=[],p=[];function v(c,f,h,u,g,w=0,y=[0,0,1,1]){let r=e.length/3,[l,n,b,T]=y,k=new V(...c),S=new V(...f).sub(k).cross(new V(...u).sub(k)).normalize();e.push(...c,...f,...h,...u);let B=new Ge(g);for(let L=0;L<4;L++)o.push(B.r,B.g,B.b),s.push(w),a.push(S.x,S.y,S.z);i.push(l,n,b,n,b,T,l,T),p.push(r,r+1,r+2,r,r+2,r+3)}function x(c,f,h,u,g,w,y,r=0){let l=c-u*.5,n=l+u,b=f-g*.5,T=b+g,k=h+w*.5,S=k-w;v([l,b,k],[n,b,k],[n,T,k],[l,T,k],y,r),v([n,b,S],[l,b,S],[l,T,S],[n,T,S],y,r),v([l,b,S],[l,b,k],[l,T,k],[l,T,S],y,r),v([n,b,k],[n,b,S],[n,T,S],[n,T,k],y,r),v([l,T,k],[n,T,k],[n,T,S],[l,T,S],y,r),v([l,b,S],[n,b,S],[n,b,k],[l,b,k],y,r)}function d(c,f,h,u,g=6,w=0){let y=new V(...c),r=new V(...f),l=r.clone().sub(y).normalize(),n=new V(Math.abs(l.y)>.9?1:0,Math.abs(l.y)>.9?0:1,0).cross(l).normalize().multiplyScalar(h),b=l.clone().cross(n),T=(k,S)=>k.clone().addScaledVector(n,Math.cos(2*Math.PI*S/g)).addScaledVector(b,Math.sin(2*Math.PI*S/g)).toArray();for(let k=0;k<g;k++)v(T(y,k),T(y,k+1),T(r,k+1),T(r,k),u,w)}function m(c=!1){let f=new ce;for(let[u,g,w]of[["position",e,3],["normal",a,3],["color",o,3],["kind",s,1],["uv",i,2]])f.setAttribute(u,new He(g,w));f.setIndex(p),f.computeBoundingSphere();let h=new H(f,t);if(c){let u=Array.from({length:46},()=>[]);for(let r=0;r<p.length;r+=6){let l=p[r]*3,n=(e[l+2]+e[l+5]+e[l+8]+e[l+11])*.25,b=Math.min(45,Math.max(0,Math.floor(11-n)));for(let T=r;T<r+6;T++)u[b].push(p[T])}let g=0,w=u.map(r=>{let l=g;return f.index.array.set(r,g),g+=r.length,l});w.push(g);let y=Ke(f);h.onBeforeRender=(r,l,n)=>{let b=n.position.z,T=n.isOrthographicCamera?0:w[Math.max(0,Math.min(46,Math.floor(5-b)))],k=n.isOrthographicCamera?g:w[Math.min(46,Math.ceil(31-b))];y(n,T,k)}}return h}return{box:x,rod:d,face:v,finish:m}}function ga(){let t=document.createElement("canvas");t.width=2048,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C","\u82B1\u65E5\u548C","\u97F3\u76E4","\u6D0B\u9152","\u7D14\u55AB\u8336","\u304A\u3067\u3093","\u7ACB\u5451\u307F","\u5BFF\u53F8","\u5C0F\u6599\u7406"].forEach((a,s)=>{let p=s*128,v=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620","#3f4e42","#131d3c","#231118","#4b332a","#203346","#fff2c3","#254452","#95352e"][s],x=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08","#ffddcf","#ffcb88","#f94927","#fff4d2","#f8e3ac","#231912","#f8f8df","#ffe6c5"][s];if(e.fillStyle=v,e.fillRect(p,0,128,512),e.fillStyle=x,e.strokeStyle=x,e.lineWidth=s===2||s===4?3:2,s!==3&&s!==7&&e.strokeRect(p+8,12,112,488),s===8||s===9||s===10){if(e.lineWidth=3,e.beginPath(),e.arc(p+64,81,34,0,Math.PI*2),e.stroke(),s===8)for(let c=0;c<5;c++){let f=c*Math.PI*.4;e.beginPath(),e.arc(p+64+Math.sin(f)*13,81-Math.cos(f)*13,9,0,Math.PI*2),e.fill()}if(s===9)for(let c of[27,13,6])e.beginPath(),e.arc(p+64,81,c,0,Math.PI*2),e.stroke();s===10&&(e.font="bold 18px Georgia,serif",e.fillText("BAR",p+64,81))}(s===3||s===5)&&(e.beginPath(),e.arc(p+64,s===3?261:91,s===3?56:27,0,Math.PI*2),e.stroke(),s===5&&e.fillRect(p+51,84,26,14)),(s===2||s===4)&&(e.shadowColor=x,e.shadowBlur=8),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let d=s>=8&&s<=10,m=Math.min(138,(d?321:435)/a.length);if([...a].forEach((c,f)=>{let h=(d?296:261)+(f-(a.length-1)/2)*m;c==="\u30FC"?e.fillRect(p+60,h-31,8,66):e.fillText(c,p+64,h)}),e.shadowBlur=0,s===7||s===3)for(let c of[1,-1])e.fillRect(p+8,256+c*178,112,7),e.fillRect(p+8,256+c*191,112,2);else for(let c of[34,478])e.fillRect(p+47,c,34,4)});let o=new fe(t);return o.colorSpace=ue,o.anisotropy=2,o}var tt=[];for(let t=0;t<12;t++)for(let e of[-1,1]){if(e===1&&(t===4||t===5))continue;let i=2.31+.12*Math.cos(t),o=.35+.095*Math.sin(t*9.3+e);tt.push({i:t,side:e,x:e*1.98,y:i,z:8-t*2.7+e*.44,scale:o,hook:i+2.54*o})}function xa(t,e){let i=dt(e),o=dt(e),{box:a,face:s,rod:p}=i,v=[],x=6041635,d=4149588,m=2503478,c=16750416,f=4848381,h=(y,r,l,n)=>{let b=y;for(let T=1;T<=10;T++){let k=T*.1,S=y.map((B,L)=>B+(r[L]-B)*k-(L===1?4*l*k*(1-k):0));o.rod(b,S,n,1380629,5,8),b=S}};for(let y of[-1,1]){let r=y;a(r*2.7,.07,-10,.85,.14,46,5656914),a(r*2.1375,.009,-10,.275,.018,46,1251356);for(let l of[2.002,2.127,2.262])a(r*l,.024,-10,.02,.016,46,8426388);for(let l=0;l<72;l++)if(o.box(r*2.7,.146,10-l*.6,.84,.013,.585,6575185),l%7===0)for(let n=0;n<14;n++)o.box(r*2.1375,.023,10.27-l*.6-n*.042,.25,.014,.016,10661289);else o.box(r*2.1375,.021,10-l*.6,.255,.014,.583,7368555);for(let l=0;l<11;l++){let n=8-l*3.85+(r>0?.68:0),b=r*(2.88+.09*Math.sin(l*37)),T=(r>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[l],k=6.2+Math.cos(l*25.8+r)*.7,S=r<0&&(l===4||l===7||l===9)||r>0&&(l===6||l===8);S&&Mt(i,o,r,n),r===1&&l===3&&Mt(i,o,r,-3.75),a(b+r*.84,k/2,n,1.66,k,3.83,l%2?4404010:2634552),a(b-r*.03,.25,n,.15,.25,3.8,2431513);let B=n-r*1.82,L=n+r*1.82,P=b-r*.018,F=r<0&&l===7?9:r>0&&l===8?10:0,D=T%2*.5,R=T<2?.5:0;s([P,.31,B],[P,.31,L],[P,2.77,L],[P,2.77,B],16777215,F||1,F?[0,0,1,1]:[D+.009,R+.012,D+.49,R+.49]);for(let M of[-1,1])a(b-r*.07,1.66,n+M*1.84,.22,3.3,.14,x),a(b-r*.12,1.5,n+M*1.71,.085,2.72,.05,d);for(let M of[.34,2.74,3.17,k-.18])a(b-r*.12,M,n,.26,.12,3.84,x);if(F)for(let M of[-1,1])a(b-r*.106,1.61,n+M*1.41,.079,2.19,.032,7753781),a(b-r*.137,.69,n+M*1.24,.18,.079,.954,6897961);if(T!==3){a(b-r*.11,1.01,n,.29,.085,3.52,x),a(b-r*.09,2.41,n,.13,.06,3.56,2692886);for(let M of[-1,0,1])a(b-r*.072,1.7,n+M*1.14,.085,2.06,.049,2299415);if(l<7)for(let M=0;M<18;M++){let U=n-1.6+.183*M;o.box(b-r*.145,.66,U,.085,.6,.07,3742227),T===1&&(M<3||M>14)&&o.box(b-r*.16,1.67,U,.11,1.34,.04,2626061)}}for(let M=0;M<3;M++)a(b-r*(.18+M*.242),3.12-.104*M,n,.32,.115,3.85,m);if(p([b-r*.8,2.86,n-1.92],[b-r*.8,2.86,n+1.92],.056,d),l<8){for(let M=0;M<21;M++)o.rod([b,3.25,n-1.84+M*.183],[b-r*.83,2.9,n-1.84+M*.183],.042,3491145,5);for(let M of[-1,1])o.rod([b-r*.1,2.33,n+1.63*M],[b-r*.63,2.93,n+1.63*M],.048,x,5)}a(b-r*.35,2.79,n,.065,.044,2.96,l%4===0?f:c,3),a(b-r*.028,4.35,n,.05,1.64,2.9,857372);for(let M=0;M<5;M++)a(b-r*.062,4.31,n-1.15+.57*M,.051,1.26,.5,(l+M*2+r)%7===0?16422492:1521220,(l+M*2+r)%7===0?3:0);for(let M=0;M<3;M++)a(b-r*.17,3.65+.19*M,n,.1,.041,3.3,d);if(p([b-r*.21,.19,n-1.53],[b-r*.21,k,n-1.53],.069,d),l<8||S){let M=r===1&&l===3?2.44:r*(1.85+.22*Math.sin(7*l)),U=r===1&&l===3||r===-1&&l===1?3.72:2.99+.47*Math.sin(12*l+r),E=n-1.12,te=(r<0?[0,3,4,13,1,7,2,8,15,11]:[3,2,12,10,14,0,5,12,9])[l];v.push([M,U,E+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232,16748402,8165375,16725025,16756054,14840626,16760406,6741247,16730147][te]]);let K=[.252,.264,.211,.324,.232,.288,.292,.208,.232,.27,.22,.24,.215,.205,.21,.235][te],Z=[.79,.88,.733,.578,.782,.761,.856,.644,.87,.75,.74,.78,.686,.716,.63,.82][te];a(M,U,E,K*2+.045,Z*2+.061,.19,m);for(let I of[-1,1])o.box(M,U+I*(Z+.018),E,K*2+.06,.027,.225,4345941),o.box(M+I*(K+.009),U,E+.095,.019,Z*2,.025,7488821);s([M-K,U-Z,E+.097],[M+K,U-Z,E+.097],[M+K,U+Z,E+.097],[M-K,U+Z,E+.097],16777215,2,[(te+.025)/16,.01,(te+.975)/16,.99]);for(let I of[-Z*.73,Z*.73])a(r*2.36,U+I,E,1.1,.05,.06,d);if(l%2===0&&l<8){o.box(b-r*.32,3.76,n+.67,.54,.72,1.12,11183257),o.box(b-r*.6,3.76,n+.6,.025,.56,.81,m);for(let I=0;I<9;I++)o.box(b-r*.62,3.518+I*.06,n+.61,.03,.021,.84,9798775)}if(o.box(b-r*.23,1.58,n+1.53,.24,.41,.32,7499873),(l+r)%3===0&&!S)for(let I=0;I<(r>0?2:3);I++){let W=.32+I*.352,G=r*2.29;o.box(G,W,n+.91,.52,.33,.68,5775384);for(let ne of[-.34,.34]){for(let X=0;X<5;X++)o.box(G-.22+X*.109,W,n+.91+ne,.032,.31,.032,11025446);for(let X of[-.15,.011,.15])o.box(G,W+X,n+.91+ne,.56,.044,.035,11547167)}}else if(l%2===0){let I=r*2.28,W=S?n+1.49:n-.324,G=te;a(I,.6,W-.18,.34,.89,.34,x),s([I-.135,.25,W],[I+.135,.25,W],[I+.135,.94,W],[I-.135,.94,W],16777215,2,[(G+.02)/16,.01,(G+.98)/16,.99]),l!==2&&v.push([I,.57,W+.05,1.3,1.38,16736530])}if(l>0&&(l+r)%3!==0&&(l+r)%4!==2){let I=r*2.38,W=n+(l%2===0?-1.31:1.18);o.rod([I,.145,W],[I,.463,W],.16,7684136,9),o.rod([I,.409,W],[I,.45,W],.178,10575928,9);for(let G=0;G<10;G++){let ne=[I+.27*Math.cos(4*G),.94+.41*Math.sin(23*G),W+.38*Math.sin(4*G)];o.rod([I,.38,W],ne,.012,3693351,3);for(let X=1;X<=5;X++){let $=17*X+4*G,oe=ne[0],se=ne[1]-.064*X,we=ne[2],J=.226*Math.cos($),he=.21*Math.sin($),pe=[oe,se,we],je=[oe+J,se-.115-.043*Math.cos(G),we+he],Ce=[oe+J*.5-he*.084,se+.012*Math.sin(G+X),we+he*.5+J*.084],z=[oe+J*.5+he*.084,se+.012*Math.sin(G+X),we+he*.5-J*.084];o.face(pe,Ce,je,z,6526532,4),o.face(pe,z,je,Ce,5075254,4)}}}}}for(let{side:l,x:n,hook:b,z:T}of tt)l===r&&(o.rod([n,b,T],[r*2.86,b,T],.021,d,5,8),o.rod([n,b-.054,T],[n,b+.021,T],.029,10121279,6));for(let l=0;l<5;l++){let n=5.7-l*7.7+r*1.1+(r<0&&l>=3?1.87:0);p([r*2.04,0,n],[r*2.04,7.36,n],.086,d,9);for(let b of[.44,.7,.96])o.rod([r*2.04,b,n],[r*2.04,b+.112,n],.089,16761401,10);for(let b of[3.91,5.25,6.8])a(r*2.04,b,n,1.24,.061,.084,d);a(r*1.77,4.61,n,.35,.74,.38,6451833);for(let b=0;b<4;b++){let T=r*(1.59+b*.26),k=[4.04,5.38,6.93,4.04][b];o.rod([T,k-.142,n],[T,k+.028,n],.036,8881269,5,8),o.rod([T,k-.079,n],[T,k-.049,n],.058,6447720,5),l<4&&h([T,k,n],[T,k,n-7.7+(r<0&&l===2?1.87:0)],.4+b%2*.34,.016),r>0&&h([T,k,n],[-T,k,n-2.2+(l>=3?1.87:0)],.47+.12*b,.012)}}}for(let y of[-1,1])p([y*1.93,0,-29.61],[y*1.93,4.76,-29.61],.14,8660760,9),a(y*1.93,.44,-29.61,.38,.88,.38,d),o.rod([y*1.93,2.77,-29.61],[y*1.15,3.54,-29.61],.066,x);a(0,3.62,-29.61,4.48,.18,.28,9511192),a(0,4.2,-29.61,4.68,.37,.31,8987931),a(0,4.44,-29.61,4.8,.14,.49,1385777);for(let y of[-1,1]){for(let r of[.91,2.73,3.78,4.015])o.rod([y*1.93,r,-29.61],[y*1.93,r+.044,-29.61],.16,10448441,10);for(let r of[3.62,4.2]){o.box(y*1.93,r,-29.432,.255,.122,.061,4205348);for(let l of[-.072,.072])o.rod([y*1.93+l,r,-29.411],[y*1.93+l,r,-29.377],.027,12219187,8)}}for(let y=-11;y<=11;y++){let r=y*.204;o.box(r,4.346,-29.571,.092,.092,.562,6763042),o.rod([r,4.494,-29.86],[r,4.494,-29.319],.067,3621708,7),o.rod([r,4.494,-29.316],[r,4.494,-29.29],.036,10782294,7)}for(let y of[-26.5,-30.4]){h([-2.36,3.76,y],[2.36,3.76,y],.41,.016);for(let r=-5;r<=5;r++){let l=r*.397,n=3.12+.41*(l/2.36)**2;o.rod([l,n+.162,y],[l,n+.241,y],.01,d,4,8),p([l,n-.151,y],[l,n+.16,y],.124,r%2?16724747:16751448,12,7),o.box(l,n+.18,y,.12,.098,.12,d),o.box(l,n-.162,y,.12,.034,.12,d),v.push([l,n,y+.13,.93,1.15,r%2?16264717:16746821])}}for(let[y,r]of Ho)v.push([y,3.58,r+.16,2.9,1.77,6678015]),a(y,3.69,r,.7,.14,.29,d),a(y,3.595,r,.55,.06,.24,12517375,3),p([y,3.73,r],[Math.sign(y)*2.85,4.03,r],.042,d);p([1.33,4.24,-5],[2.93,4.24,-5],.049,d),p([1.4,4.24,-5],[2.75,3.73,-5],.033,d),p([1.33,4.16,-5],[1.33,4.32,-5],.065,9925456,8);let u=new qe(new ye(1,1),new j({transparent:!0,blending:Ee,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.239*exp(-6.*v)+.113*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),v.length);v.forEach(([y,r,l,n,b,T],k)=>{u.setMatrixAt(k,new Ie().makeScale(n,b,1).setPosition(y,r,l)),u.setColorAt(k,new Ge(T))}),t.add(u);let g=o.finish(!0),w=i.finish();return w.layers.enable(2),g.layers.enable(2),t.add(w,g),g}var Ho=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]];async function Yo(t,e){let i=new Ue,[o,a,s,p,v]=await Promise.all([i.loadAsync("assets/bh/shop-atlas.webp"),i.loadAsync("assets/bh/stone.webp"),Fe("sumi"),Fe("roji"),Fe("spill")]),x=[["uwakai",Go],["nokiba",_o],["neko",Oo],["amagasa",wo]].map(([w,y])=>[w,y,Fe(w)]);o.colorSpace=ue,o.anisotropy=4,a.wrapS=a.wrapT=We,e.initTexture(o),e.initTexture(a),await new Promise(w=>setTimeout(w,0));let d=no(t,e),m=ct();d.uniforms.dawn={value:0},d.uniforms.spillLight={value:fo(v)},e.domElement.dataset.bounce=v?.byteLength===45396?"baked":"base",d.uniforms.sumi={value:po(s)},d.uniforms.afterRain={value:0},d.uniforms.greet={value:-1},d.uniforms.pet={value:-1},d.uniforms.lampX={value:1.33},d.uniforms.splashHit={value:new V(0,0,-1)},d.uniforms.footTime={value:0},d.uniforms.railTime={value:0},t.add(Wo(dt,d.uniforms.dawn,m,d.uniforms.travel,d.uniforms.railTime));let c=No(),f=qo(o,ga(),a,m,d.uniforms,c),h=xa(t,f),u=Uo(Ho,a);t.add(u),t.background=new Ge(199958);let g=Fo(t,e,a,h,u,d,m,c,jo(dt(f)));ho(t,p,d.uniforms,et)&&(e.domElement.dataset.craft=s?"ready":"base"),t.add(co(m,d.uniforms.travel));for(let[w,y,r]of x)r.then(l=>{let n=y(t,l,d.uniforms,et);e.domElement.dataset[w]=n?"ready":"base",n&&(w==="uwakai"||w==="nokiba")&&d.invalidate()}).catch(l=>{e.domElement.dataset[w]="base",console.warn("Optional street kit",w,l)});return g}function Xo(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let i=e.getContext("2d");i.scale(e.width/1536,e.height/960);let o=i.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((m,c)=>o.addColorStop(c/6,m)),i.fillStyle=o,i.fillRect(0,0,1536,960);let a=i.createRadialGradient(794,440,0,790,443,412);if(a.addColorStop(0,"#ffbe59ac"),a.addColorStop(1,"#ff280000"),i.fillStyle=a,i.fillRect(0,0,1536,960),i.fillStyle="#230907",i.textAlign="center",i.textBaseline="middle",t){i.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((m,c)=>{i.lineWidth=3,i.strokeStyle="#250905",i.fillText(m,768,302+c*176),i.strokeText(m,768,302+c*176)}),i.font="bold 34px Space,sans-serif",i.fillText("OPEN  HOURS",768,795),i.beginPath(),i.arc(768,148,42,0,Math.PI*2),i.stroke(),i.fillRect(738,126,60,8),i.fillRect(742,145,52,6);for(let m of[-1,1])i.save(),i.translate(768+m*15,132),i.rotate(-m*.12),i.fillRect(-4,0,8,39),i.restore();i.beginPath(),i.arc(768,161,5,0,Math.PI*2),i.fill()}else for(let m=0;m<1536;m+=128)i.fillStyle="#75181360",i.fillRect(m,0,4,960);for(let m=0;m<38;m++){let c=m*117.3%1536;i.fillStyle="rgba(68,12,4,"+(.022+.021*Math.cos(m*7))+")",i.fillRect(c,21,21+27*Math.sin(m),916)}for(let m=0;m<960;m+=24)i.fillStyle="#3101087f",i.fillRect(0,m,1536,3),i.fillStyle="#ffcc8466",i.fillRect(0,m+3,1536,1.8),i.fillStyle="#40000026",i.fillRect(0,m+18,1536,6);let s=147,p=document.createElement("canvas");p.width=p.height=192;let v=p.getContext("2d"),x=v.createImageData(192,192);for(let m=0;m<x.data.length;m+=4)s=Math.imul(s,1664525)+1013904223>>>0,x.data[m]=x.data[m+1]=x.data[m+2]=s>>>24,x.data[m+3]=255;v.putImageData(x,0,0),i.setTransform(1,0,0,1,0,0),i.globalAlpha=.27,i.globalCompositeOperation="soft-light",i.fillStyle=i.createPattern(p,"repeat"),i.fillRect(0,0,e.width,e.height);let d=new fe(e);return d.colorSpace=ue,d.anisotropy=4,t?new j({uniforms:{paper:{value:d}},vertexShader:`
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
    }`}):new st({map:d})}function ba(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,3,64,64,64);i.addColorStop(0,"#ff5028"),i.addColorStop(.4,"#fe161967"),i.addColorStop(1,"#ed0b0200"),e.fillStyle=i,e.fillRect(0,0,128,128);let o=new fe(t);return o.colorSpace=ue,new Ut({map:o,blending:Ee,opacity:.48,depthWrite:!1})}function St(t,e=t?120:9){let i=[];for(let o=0;o<=e;o++){let a=o/e,s=.356+.235*Math.pow(Math.sin(Math.PI*a),.52)+(e===120?.0045*Math.cos(a*80*Math.PI):0);i.push(new Me(s,1.68*(a-.5)))}return new rt(i,t?40:14,-Math.PI)}function ya(){return new rt([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.021,1.05],[.021,2.4]].map(([t,e])=>new Me(t,e)),18)}async function Ii(t){let e=t.querySelector(".paper-lights"),i=innerWidth*innerHeight*devicePixelRatio**2<34e5,o=e.getContext("webgl2",{alpha:!0,antialias:i,powerPreference:"low-power"});if(!o)return;let a=new Yt({canvas:e,context:o,alpha:!0,antialias:i}),s=new Te,p=new Ye(42,1,.06,68),v=new ut({color:3282451,roughness:.27,metalness:.4}),x=new gt(7471103,4),d=new gt(16752472,4.2);x.position.set(-4,3,-2),d.position.set(3,5,3),s.add(x,d,new Ht(16762790,.5)),s.fog=new It(530974,.054);let m=await Yo(s,a);await new Promise(A=>setTimeout(A,0));let c=St(!0),f=St(!0,24),h=St(!1),u=Xo(!0),g=Xo(!1),w=ba(),y=ya(),r=new it,l=new Ft(w);l.scale.set(3.35,3.8,1),l.position.z=-.12;let n=new H(c,u);r.add(n,new H(y,v),l);let b=new H(h,u);b.layers.set(1),r.add(b),s.add(r);let T=new ut({color:11494192,metalness:.63,roughness:.36}),k=new Ot(.343,.008,8,56);for(let A of[-.905,.912]){let q=new H(k,T);q.rotation.x=Math.PI/2,q.position.y=A,r.add(q)}let S=tt.length,B=new qe(h,g,S),L=new rt([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.03,.96],[.03,2.54]].map(([A,q])=>new Me(A,q)),10),P=new qe(L,new st({color:2297614}),S),F=new qe(new ye(1,1),new st({map:w.map,blending:Ee,depthWrite:!1,transparent:!0,opacity:.55}),S),D=new Et,R=new Le(new V,1),M=new Nt,U=new Ie;function E(A,q=!1){q&&(p.updateMatrixWorld(),M.setFromProjectionMatrix(U.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)));let N=0;for(let{i:re,side:le,x:ee,y:xe,z:Ae,scale:ke}of tt)q&&(R.center.set(ee,xe,Ae),R.radius=ke*3.3,!M.intersectsSphere(R)&&(R.center.y=-xe,!M.intersectsSphere(R)))||(D.position.set(ee,xe,Ae),D.scale.setScalar(ke),D.rotation.z=.112*Math.sin(13*A+Ae*.51+le)+.024*Math.sin(28*A+re),D.position.x+=2.54*ke*Math.sin(D.rotation.z),D.position.y+=2.54*ke*(1-Math.cos(D.rotation.z)),D.updateMatrix(),B.setMatrixAt(N,D.matrix),P.setMatrixAt(N,D.matrix),D.scale.multiplyScalar(4.4),D.position.z+=.08,D.updateMatrix(),F.setMatrixAt(N,D.matrix),N++);for(let re of[B,P,F])re.frustumCulled=!1,re.count=N,re.instanceMatrix.needsUpdate=!0}E(0),B.layers.enable(1),s.add(B,P,F);let te=new ce,K=[];for(let A=1;A<=1150;A++){let q=2.16*Math.sin(A*717),N=5*(A*.4139%1),re=9-41*(A*.618%1);K.push(q,N,re,q,N,re)}let Z=K.length,I=12;for(let A=0;A<1150;A+=4)for(let q=0;q<I*2;q++)K.push(K[A*6],K[A*6+1],K[A*6+2]);te.setAttribute("position",new He(K,3));let W=new jt(te,new j({transparent:!0,depthWrite:!1,blending:Ee,uniforms:{travel:{value:0}},vertexShader:`
       varying float alpha;
       uniform float travel;
       void main(){
         float tail=mod(float(gl_VertexID),2.);
         vec3 p=position;
         float seed=fract(position.z*14.);
         float speed=6.4+seed*3.2;
         float gust=.23*sin(travel*1.6+.3*position.z)+.06*sin(4.*travel+seed*6.);
         float phase=mod(travel*speed-position.y,5.);
         float age=phase/speed;
         float breeze=.16+gust;
         vec2 point=position.xz + vec2(.17*sin(1.6*(travel-age)+.31*position.z),0.);
         float weight=1.;
         if(gl_VertexID<${Z/3}){
           p.y=max(.018,5.-phase-tail*(.057+.088*seed));
           p.x+=.17*sin(1.6*(travel+ p.y/speed)+.31*position.z)-.23*p.y*breeze;
         }else{
           float segment=mod(floor(float(gl_VertexID-${Z/3})*.5),${I}.);
           bool ring=segment<9.;
           float t=age+tail*.017;
           float angle=6.283185*(seed+(ring?(segment+tail)/9.:segment*.382));
           float range=ring?.003+.315*age:t*(.18+.23*seed);
           p.xz=point+vec2(cos(angle),sin(angle))*range;
           p.y=ring?.012:.012+max(0.,t*(.52+seed*.42-4.905*t));
           weight=ring?.59*(1.-smoothstep(.016,.242,age)):1.56*smoothstep(.012,.026,p.y);
           if(age>.245){gl_Position=vec4(2.,2.,2.,1.);alpha=0.;return;}
           tail=ring?.39:tail*.7;
         }
         vec4 mv=viewMatrix*vec4(p,1.);
         float bright=.28+.64*pow(max(0.,cos(p.z*.86+.15)),5.);
         alpha=weight*bright*smoothstep(.48,2.4,-mv.z)*(1.-smoothstep(3.,16.,-mv.z))*(.41-.34*tail);
         gl_Position=projectionMatrix*mv;
       }`,fragmentShader:`
        varying float alpha;
        void main(){gl_FragColor=vec4(.71,.91,1.,alpha);}
       `}));s.add(W);let G,ne,X=0,$=-1,oe=!0,se=A=>(A=Math.min(1,Math.max(0,A)),A*A*(3-2*A));Po(e,p,t);let we=Ao(a,m,p,e,A=>{let q=Number(t.dataset.walk??-1);A!==void 0&&(q<0||Math.abs(Xe(q)-A)>1)||Number(t.dataset.travel)>.8&&($=-1,ie())}),J=0,he=0,pe=!1;function je(A,q){G=A,ne=q;let N=A<=720||matchMedia("(pointer:coarse)").matches,re=!N&&A*devicePixelRatio>=1920&&!pe,le=N?pe?53e4:81e4:re?3840*2160:146e4,ee=Math.min(N?1.58:re?2:1.55,devicePixelRatio,Math.sqrt(le/(A*q)))*(pe?.76:1);a.setDrawingBufferSize(A,q,ee),m.resize(e.width,e.height,N||pe),e.dataset.quality=pe?"eco":N?"compact":"full"}let Ce=0,z=0,C=0,_=null,ae=0,ve=!1,Q={time:0,car:0,power:0,foot:0,rail:0};m.living=Q;let me=ko(e,t,p,Q,r,ie);new IntersectionObserver(([A])=>{ve=A.isIntersecting,ve?(z=0,ie()):(clearTimeout(Ce),me.off())}).observe(e);function _e(){$=-1,ie()}document.addEventListener("vinyl-state",_e);function Re(A,q=!1){if(clearTimeout(Ce),X=0,!oe||document.hidden)return;let N=e.clientWidth,re=e.clientHeight,le=Number(t.dataset.travel||0)||(q?.001:0);if(!N||!re||le===0||!document.body.classList.contains("play")){le?me.off():me.tick(0,-1,0,0);return}(N!==G||re!==ne)&&(je(N,re),$=-1,J=0);let ee=Number(t.dataset.walk??-1),xe=Xe(ee),Ae=$===le,ke=ee<0?le<.956:xe%2===1,Pt=!ke&&xe===0,Be=ve&&ee<24.9-.45&&(ke||Pt||xe===2||xe===4||xe===10||xe===8&&document.body.dataset.sound==="on");if(Ae&&!Be)return;Be&&(Ce=setTimeout(ie,Ae?Ct()?pe?32:N<=720?21:12:pe?58:N<=720?42:33:205));let ht=z?Math.min(.22,Math.max(0,(A-z)/1e3)):0;if(z=A,C+=ht,Q.time=C,me.tick(le,ee,xe,Be&&!q?ht:0),Be&&ke&&!q&&(Q.rail+=ht),xe===8&&(Q.rail=0),Q.idle=Ae?Math.max(0,(A-J)/1e3):0,Pt&&Be){if(ae||(ae=C+1.6+Math.random()*1.1),C>=ae){let ze=2.3+Math.random()*1.75;_={start:C,duration:ze,direction:Math.random()<.72?1:-1},ae=C+ze+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:_}))}if(_){let ze=(C-_.start)/_.duration;Q.direction=_.direction,Q.car=_.direction===1?-5.4+13.4*ze:6.4-13.4*ze,Q.power=se(ze/.15)*(1-se((ze-.77)/.23))}}else Q.power=ae=0,_=null;e.dataset.slider&&(e.dataset.slider="");let vt=A-J;vt>=90&&(he=0),!Ae&&!pe&&vt<90&&J>0&&(he=Math.max(0,he+(vt>29?1:-.7)),he>=6&&(pe=!0,je(N,re))),$=le,Ae||(J=A);let ot=N<=720,Ko=N/re;p.aspect=Ko,le>1.3&&we.prepare(ee);let Ze=ee>=0?lt(ee):le;if((ee>=0?Xe(ee)%2:le<.956)&&(n.geometry=ee<0&&le>.532?c:f,r.position.set(1.33,1.87,-5),r.rotation.z=.0456*Math.sin(Ze*10.8+C*.93),Q.lamp>0&&(r.rotation.z+=.169*Math.sin(Q.lamp*6.03)*Math.exp(-1.13*Q.lamp)),r.position.x+=Math.sin(r.rotation.z)*2.37,r.position.y+=2.37*(1-Math.cos(r.rotation.z)),Q.lampX=r.position.x,r.rotation.y=(ot?-.04:-.32)+.49*(1-se(Ze/.735))-se((Ze-.82)/.136)*.35,W.material.uniforms.travel.value=C*.91,ee>=0&&E(Ze+C*.049)),ee>=0){let ze=we.paint(ee,ot,A,Be);e.classList.toggle("inside",ee<Xt[0]&&!!ze),e.classList.toggle("shop-still",!ze),e.classList.add("painted"),Be&&ke?me.show(ee):me.off();return}e.classList.remove("shop-still");let $o=ft(p,le,ot);ke&&E(Ze+C*.049,!0);let Zo=we.firstDoor(le,ot,$o);e.classList.toggle("inside",!!Zo),e.classList.add("painted"),Be&&!q?me.show(ee):me.off()}function ie(){X||(X=requestAnimationFrame(Re))}e.addEventListener("webglcontextlost",A=>{A.preventDefault(),me.off(),oe=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{$=-1,oe=!0,ie()}),p.position.set(0,1.41,9),p.layers.enable(1),await Promise.all([a.compileAsync(s,p),m.warm(p)]),p.layers.disable(1),m.prepareBar(p).then(()=>{e.dataset.bar="ready",$=-1,ie()}).catch(A=>{console.warn("Bar fallback",A)}),Number(t.dataset.travel)||(await new Promise(A=>requestAnimationFrame(A)),Re(performance.now(),!0),J=0),t.addEventListener("travel",()=>{X||Re(performance.now())}),window.addEventListener("resize",ie),document.addEventListener("visibilitychange",ie),document.addEventListener("motion",()=>{$=-1,ie()}),ie()}export{Ii as enterAlley};
