import * as T from "three/src/Three.js";

// Linear-light rendering in both the reflection target and the color pass.
// Fog shifts from near-black to teal, keeping an atmospheric depth cue.
const haze = `
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,34.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.003,.051,.069)*sky+vec3(.002,.047,.061)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;
export function streetMaterial(shops, signs, grain) {
  return new T.ShaderMaterial({
    uniforms: {
      shops: { value: shops },
      signs: { value: signs },
      grain: { value: grain },
    },
    vertexColors: true,
    vertexShader: `
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
    fragmentShader:
      haze +
      `
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain;
    void main(){
      vec3 p=vPos,n=normalize(vNormal);
      vec3 c;
      float lamp=pow(max(0.,cos(p.z*1.632-1.6)),4.);
      float frost=pow(max(0.,sin(p.z*.86-.8)),4.);
      if(style>2.5)c=vTint*2.1;
      else if(style>1.5)c=texture2D(signs,vUV).rgb*1.64;
      else if(style>.5){
        c=texture2D(shops,vUV).rgb*vec3(.86,.58,.47)*(.37+.72*smoothstep(.15,1.24,p.y));
        c+=vec3(.0,.034,.052)*frost;
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 v=normalize(cameraPosition-p);
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),20.);
        float ao=.21+.79*smoothstep(.03,1.3,p.y);
        vec3 light=vec3(.088,.115,.155)+vec3(.09,.48,.61)*max(0.,dot(l,n))*(.36+frost);
        light+=vec3(1.,.09,.036)*(.14+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        c=vTint*light*(.21+rough*2.5)*ao;
        c+=highlight*vec3(.07,.34,.45)*rough;
        c+=vec3(.66,.062,.025)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
      }
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`,
  });
}

// Bound the scattering to each actual lamp cone. March only the fragment's
// interval inside its bounding sphere, clipped by the street and the lamp.
// The GPU depth test occludes the shaft behind opaque props.
export function shafts(sources, grain) {
  const group = new T.Group();
  const cone = new T.ConeGeometry(1.69, 3.54, 24, 1, false);
  for (const [x, z] of sources) {
    const material = new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        source: { value: new T.Vector3(x, 3.58, z) },
        grain: { value: grain },
        compact: { value: false },
      },
      vertexShader: `
     varying vec3 endPoint;
     void main(){vec4 world=modelMatrix*vec4(position,1.);endPoint=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,
      fragmentShader: `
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
    }`,
    });
    const beam = new T.Mesh(cone, material);
    beam.position.set(x, 1.81, z);
    group.add(beam);
  }
  return group;
}

export function wetStreet(scene, renderer, stone, detail, beams) {
  const mirror = new T.PerspectiveCamera();
  mirror.layers.set(1);
  scene.traverse((o) => o.layers.enable(1));
  const target = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: true,
    generateMipmaps: false,
  });
  const project = new T.Matrix4();
  const uniforms = {
    pavement: { value: stone },
    image: { value: target.texture },
    mirrorVP: { value: project },
    travel: { value: 0 },
    compact: { value: false },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,
    fragmentShader:
      haze +
      `
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image;
   uniform float travel;
   uniform bool compact;
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float pool=smoothstep(.21,.46,texture2D(pavement,st*.28+.46).r);
     float water=texture2D(pavement,st*vec2(.53,2.4)+travel*.048).r;
     vec2 grid=ground.xz*1.7;
     vec2 cell=floor(grid);
     float phase=fract(dot(cell,vec2(.235,.797))+travel*7.);
     vec2 ripple=fract(grid)-.5;
     float r=length(ripple);
     float wave=sin(95.*(r-phase*.42))*(1.-phase)*(1.-smoothstep(.02,.09,abs(r-phase*.42)));
     vec2 bend=(slope+wave*ripple*.61)*vec2(.038,.164)*(1.-.7*pool);
     bend.y+=(water-.31)*.049;
     vec2 uv=projected.xy/projected.w*.5+.5+bend;
     vec2 offset=vec2(.001,.008+abs(water-.27)*.036);
     vec3 reflectance=texture2D(image,uv).rgb*.5;
     reflectance+=(texture2D(image,uv+offset).rgb+texture2D(image,uv-offset).rgb)*.25;
     if(!compact){
       reflectance=mix(reflectance,(texture2D(image,uv+offset*2.6).rgb+texture2D(image,uv-offset*2.6).rgb)*.5,.23);
     }
     float grazing=1.-normalize(cameraPosition-ground).y;
     float wet=(.12+grazing*.36+pool*.34)*smoothstep(.04,.24,height);
     float edge=1.-smoothstep(1.87,2.34,abs(ground.x));
     vec3 c=vec3(.022,.035,.045)*height*height+reflectance*wet;
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.17,.19)*sheen*height*height;
     float lamps=sin(.433*(ground.z-2.3)+1.57);
     float spot=pow(max(0.,lamps*lamps),5.)/(1.+3.*pow(abs(ground.x-lamps*1.24),2.));
     c+=vec3(.018,.19,.24)*spot*height*height;
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`,
  });
  const floor = new T.Mesh(new T.PlaneGeometry(6.6, 49), mat);
  floor.rotation.x = -Math.PI * 0.5;
  floor.position.z = -10;
  scene.add(floor);
  return {
    resize(w, h, compact) {
      const scale = compact ? 0.29 : 0.43;
      target.setSize(
        Math.max(96, Math.round(w * scale)),
        Math.max(128, Math.round(h * scale)),
      );
      uniforms.compact.value = compact;
      for (const beam of beams.children)
        beam.material.uniforms.compact.value = compact;
    },
    paint(camera, t) {
      // Reflected pose about y=0. All the above-ground geometry stays on the
      // visible side of this plane. Skip fine props and the water itself.
      mirror.position.copy(camera.position);
      mirror.position.y *= -1;
      mirror.rotation.set(
        -camera.rotation.x,
        camera.rotation.y,
        -camera.rotation.z,
        camera.rotation.order,
      );
      mirror.projectionMatrix.copy(camera.projectionMatrix);
      mirror.updateMatrixWorld();
      project.multiplyMatrices(
        mirror.projectionMatrix,
        mirror.matrixWorldInverse,
      );
      floor.visible = detail.visible = beams.visible = false;
      renderer.setRenderTarget(target);
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
      floor.visible = detail.visible = beams.visible = true;
      uniforms.travel.value = t;
      renderer.render(scene, camera);
    },
  };
}
