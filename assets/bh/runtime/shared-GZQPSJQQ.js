import{G as B,N as G,e as W,g as A,i as C,n as q}from"./shared-EL74G3ZC.js";import{rc as F}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";var R=70.6,P=146.6,I=325;function H(){let s=[],u=[],w=[],x=[];function n(e,t,l,h,g,k,m,v,L,M="front",f=9){let a=(f+1)*4,y=w.length;function T(i,o,r){for(let p=0;p<4;p++){let Z=(p===0||p===3?1:-1)*(h/2-m),D=(p<=1?1:-1)*(g/2-m);for(let E=0;E<=f;E++){let V=(p+E/f)*Math.PI*.5,_=Math.cos(V),j=Math.sin(V),N=Z+_*(m-v+v*o),S=D+j*(m-v+v*o),b=M==="right"?1:M==="left"?-1:0;b?(s.push(e+b*i,t+S,l-b*N),u.push(b*r,j*o,-b*_*o)):M==="down"?(s.push(e+N,t-i,l+S),u.push(_*o,-r,j*o)):(s.push(e+N,t+S,l+i),u.push(_*o,j*o,r)),w.push(L)}}}for(let i of[-1,1])for(let o=0;o<4;o++){let r=Math.PI/6*(i>0?o:3-o);T(i*(k*.5-v+v*Math.sin(r)),Math.cos(r),i*Math.sin(r))}for(let i=0;i<a;i++){let o=y+i,r=y+(i+1)%a;i>0&&i<a-1&&x.push(y,r,o,y+7*a,o+7*a,r+7*a);for(let p=0;p<7;p++)x.push(o,r,r+a,o,r+a,o+a),o+=a,r+=a}}n(0,0,0,R,P,7.88,11.86,1.08,0,"front",18),n(0,0,3.8,69.54,145.54,.59,11.4,.28,1,"front",18),n(0,0,-3.86,69.28,145.32,.56,11.15,.25,2,"front",18),n(0,72.45,3.98,12.9,.45,.3,.22,.115,3);for(let[e,t,l]of[[-1,43,6.6],[-1,27.5,12],[-1,12.8,12],[1,17,19]]){let h=e===1?"right":"left";n(e*35.2,t,0,3.48,l+.5,.43,1.7,.18,3,h),n(e*35.5,t,0,3.03,l,.77,1.51,.3,0,h)}for(let e of[-1,1]){for(let t of[-55,54])n(35.25*e,t,0,6.1,1.24,.18,.57,.07,4,e===1?"right":"left",3);for(let t=0;t<(e>0?6:4);t++)n(e*(10+t*2.15),-73.27,0,1.34,1.34,.16,.67,.07,3,"down",3)}n(0,-73.25,0,9.3,3.35,.27,1.65,.13,3,"down"),n(0,-73.4,0,6.5,.65,.16,.31,.06,4,"down"),n(12.74,50,-5.04,38.94,40.86,2.38,9,1.17,5);let c=(e,t,l,h,g,k)=>n(e,t,-l,h*2,h*2,g,h,Math.min(g*.43,h*.45),k,"front",10);for(let[e,t]of[[21.1,59.42],[21.1,40.87],[4.92,50.08]])c(e,t,6.89,8.52,1.8,0),c(e,t,7.68,8.18,.52,1),c(e,t,7.94,7.56,.14,3),c(e,t,8.035,5.15,.18,6),c(e,t,8.15,3.37,.11,7),c(e,t,8.24,2.52,.12,6),c(e-.51,t+1.65,8.31,.45,.08,8);c(5.1,63.2,6.26,3.51,.32,0),c(5.1,63.2,6.49,3.19,.25,8),c(5.1,37.03,6.25,3.33,.33,1),c(5.1,37.03,6.5,2.98,.31,6),c(.06,40.04,6.27,.83,.31,3);let d=new C;for(let[e,t,l]of[["position",s,3],["normal",u,3],["part",w,1]])d.setAttribute(e,new A(t,l));return d.setIndex(x),new q(d,new B({vertexShader:`
    varying vec3 p,n,eye;
    varying float kind;
    attribute float part;
    void main(){
      p=position;
      n=normalMatrix*normal;
      kind=part;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec3 p,n,eye;
    varying float kind;
    float strip(float u,float width){return exp(-abs(u)*width);}
    void main(){
      vec3 N=normalize(n),V=normalize(eye),R=reflect(-V,N);
      float rim=1.-clamp(dot(N,V),0.,1.);
      float fibre=fract(sin(dot(floor(p.xy*vec2(98.,260.)),vec2(14.51,7.87)))*47.03);
      float sweep=R.x+R.y*.27-.21;
      vec3 film=vec3(.11,.092,.073);
      film+=vec3(.42,.31,.19)*strip(R.y-.35,3.8);
      film+=vec3(3.2,2.48,1.64)*strip(R.y+.41*R.x-.61,23.);
      film+=vec3(.68,1.47,1.78)*strip(R.x+R.y*.42+.59,12.);
      film+=vec3(1.,.24,.06)*strip(R.y+.57,8.);
      film+=vec3(.45,.66,.82)*strip(sweep,12.);
      vec3 metal=film*(.68+fibre*.12)+(.19+.26*rim)*vec3(.87,.75,.66);
      int k=int(kind+.5);
      vec3 col=metal;
      if(k==1)col=vec3(.004)+film*(.022+.13*rim);
      if(k==2)col=vec3(.16,.144,.137)*(.62+.36*fibre+.32*N.y)+film*.21;
      if(k==3)col=vec3(.003)+film*.009;
      if(k==4)col=metal*.34;
      if(k==5)col=metal*.42;
      if(k==6)col=vec3(.006,.013,.024)+film*vec3(.033,.13,.23)*(.35+strip(sweep-.12,22.));
      if(k==6 && abs(p.z)>7.96){
        vec2 centre=p.x<13.?vec2(4.92,50.08):vec2(21.1,p.y>50.?59.42:40.87);
        vec2 v=(p.xy-centre)/5.15;
        float d=length(v);
        float baffle=smoothstep(.35,.91,d)*(.58+.42*cos(97.*d));
        float halfLight=smoothstep(-.05,.48,v.y+.13*R.x);
        col*=.52+.48*halfLight;
        col+=vec3(.11,.22,.33)*baffle*halfLight;
        col+=vec3(.15,.55,.73)*strip(length(v-vec2(.08,.04))-.76,27.)*halfLight;
        col+=vec3(.25,.22,.63)*strip(length(v+vec2(.14,.11))-.54,21.)*(1.-halfLight);
        col*=smoothstep(.2,.48,d);
      }
      if(k==7)col=vec3(.007,.005,.024)+film*vec3(.072,.027,.161);
      if(k==8)col=vec3(.91,.814,.704)+film*.07;
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`}))}function Y(){let s=document.createElement("canvas");s.className="hs-mesh",s.setAttribute("aria-hidden","true");let u=s.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!u)return;let w=new G({canvas:s,context:u,alpha:!0,antialias:!0,powerPreference:"low-power"}),x=new W,n=H();x.add(n);let c=new F(2*Math.atan(.62*P/I)*180/Math.PI,1.56*R/(1.24*P),10,450);c.position.z=I;let d="",e=null,t=!0,l=()=>{t=!1,e?.classList.remove("hs-gl")},h=()=>{t=!0,d="",document.dispatchEvent(new Event("hs-recover"))};s.addEventListener("webglcontextlost",l),s.addEventListener("webglcontextrestored",h);function g(){e&&(e.classList.remove("hs-gl"),e.style.removeProperty("--hs-transform"),e.style.removeProperty("--hs-glint"),s.remove(),e=null,d="")}function k(m,v,L,M){if(!t)return;let f=m.offsetWidth/R;if(!f)return;e!==m&&(g(),e=m,m.prepend(s));let a=[f,v,L,M].join(":");if(a===d)return;d=a;let y=Math.min(2.4,devicePixelRatio||1.25,Math.sqrt((innerWidth>=2200?25e5:11e5)/(1.56*R*1.24*P*f*f))),T=Math.round(1.56*R*f*y),i=Math.round(1.24*P*f*y);(s.width!==T||s.height!==i)&&w.setSize(T,i,!1),n.rotation.set(L,v,M,"YXZ"),w.render(x,c);let o=n.matrix.elements.slice();for(let p of[1,4,6,9])o[p]*=-1;let r="perspective("+f*I+"px) matrix3d("+o.join(",")+") translateZ("+4.12*f+"px)";e.style.setProperty("--hs-transform",r),e.style.setProperty("--hs-glint",24+Math.sin(v)*34+"%"),e.classList.add("hs-gl")}return{paint:k,park:g}}export{Y as phoneRig};
