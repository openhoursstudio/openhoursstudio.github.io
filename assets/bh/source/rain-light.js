import { makeRoom } from "./izakaya";
import { shadeFunctions } from "./weather";
import { threshold } from "./noren";
import * as T from "three/src/Three.js";

// Linear-light rendering in both the reflection target and the color pass.
// Fog shifts from near-black to teal, keeping an atmospheric depth cue.
const haze =
  shadeFunctions +
  `
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,34.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.003,.051,.069)*sky+vec3(.002,.047,.061)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;
export function streetMaterial(shops, signs, grain, noise, light) {
  return new T.ShaderMaterial({
    uniforms: {
      ...light,
      noise: { value: noise },
      shops: { value: shops },
      signs: { value: signs },
      grain: { value: grain },
    },
    vertexColors: true,
    vertexShader: `
    uniform float travel;
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      if(kind>3.5) vPos.xz+=vec2(.022,.037)*sin(vPos.z*5.+travel*19.+vPos.y)*smoothstep(.41,1.43,vPos.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,
    fragmentShader:
      haze +
      `
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise;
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
      if(style>3.5){
        float leaf=texture2D(noise,p.yz*2.).r;
        c=vTint*(.048+.34*shade+.15*lamp)*(.31+leaf)+vec3(.018,.034,.028)*rim*leaf;
      }else if(style>2.5)c=vTint*2.1;
      else if(style>1.5){
        float pulse=.95+.05*sin(17.*travel+p.z);
        vec2 edge=min(vUV,1.-vUV);
        c=texture2D(signs,vUV).rgb*(1.46*pulse+.12*shade);
        c*=.77+.23*smoothstep(.01,.12,edge.y);
      }else if(style>.5){
        float top=fract(vUV.y*2.);
        float inset=smoothstep(.0,.13,min(top,1.-top));
        vec3 shop=texture2D(shops,vUV).rgb;
        c=shop*vec3(1.,.68,.54)*(.52+1.12*smoothstep(.15,1.24,p.y))*(.48+.38*inset+.14*shade);
        c+=vec3(.002,.047,.061)*frost*rim;
        c+=vec3(.38,.048,.014)*bounce*(.11+.95*rim);
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float wood=step(vTint.b*1.41,vTint.r);
        vec2 grainUV=mix(st,st.yx,step(.6,abs(n.y)));
        float age=texture2D(noise,st*.92).r;
        float fibre=texture2D(noise,grainUV*vec2(4.3,.24)+age*.139).r;
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),mix(46.,18.,wood));
        float ao=.21+.79*smoothstep(.03,1.3,p.y);
        vec3 light=vec3(.071,.107,.144)+vec3(.11,.52,.67)*max(0.,dot(l,n))*(.32+frost);
        light+=vec3(1.,.096,.037)*(.11+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        float patina=mix(.22+rough*2.,.13+1.23*fibre+.44*age,wood);
        c=vTint*light*patina*ao*(.42+.58*shade);
        c+=highlight*vec3(.12,.43,.58)*rough*(.23+.77*shade);
        c+=vec3(.55,.06,.02)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
        c+=vec3(.058,.136,.152)*rim*(.36+.6*age)*(.3+.7*shade);
        c+=vec3(.93,.18,.045)*bounce*(.29*vTint+.038*rough);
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

export function wetStreet(
  scene,
  renderer,
  stone,
  detail,
  beams,
  shadow,
  noise,
) {
  const mirror = new T.PerspectiveCamera();
  const curtain = threshold(renderer, stone);
  let room, dimensions;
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
    ...shadow.uniforms,
    noise: { value: noise },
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
   uniform sampler2D pavement,image,noise;
   uniform bool compact;
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float pool=smoothstep(.22,.62,texture2D(noise,st*.23+.46).r*height*2.8);
     float water=texture2D(pavement,st*vec2(.53,2.4)+travel*.048).r;
     vec2 grid=ground.xz*1.7;
     vec2 cell=floor(grid);
     float phase=fract(dot(cell,vec2(.235,.797))+travel*7.);
     vec2 ripple=fract(grid)-.5+.09*sin(cell.yx*6.71+cell);
     float attenuation=1.-smoothstep(4.,12.,distance(cameraPosition,ground));
     float r=length(ripple);
     float wave=attenuation*sin(89.*(r-phase*.39))*(1.-phase)*(1.-smoothstep(.02,.09,abs(r-phase*.42)));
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
     float wet=(.14+grazing*.32+pool*.42)*smoothstep(.046,.27,height);
     float edge=1.-smoothstep(1.87,2.34,abs(ground.x));
     vec3 c=vec3(.022,.035,.045)*height*height+reflectance*wet;
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.17,.19)*sheen*height*height;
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
    warm: curtain.warm,
    async prepareBar(camera) {
      const built = await makeRoom(renderer, noise);
      await built.warm(camera.clone());
      if (dimensions) built.resize(...dimensions);
      scene.add(built.vending);
      shadow.invalidate();
      room = built;
    },
    resize(w, h, compact) {
      dimensions = [w, h, compact];
      room?.resize(...dimensions);
      const scale = compact ? 0.29 : 0.43;
      target.setSize(
        Math.max(96, Math.round(w * scale)),
        Math.max(128, Math.round(h * scale)),
      );
      uniforms.compact.value = compact;
      for (const beam of beams.children)
        beam.material.uniforms.compact.value = compact;
    },
    paint(camera, t, focus) {
      if (t >= 0.956) {
        if (room) room.paint(camera, t, focus);
        if (t <= 1.17 || !room) curtain.paint(camera, t, !room);
        return !!room;
      }
      shadow.bake(uniforms.compact.value);
      uniforms.travel.value = t;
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

      renderer.render(scene, camera);
      curtain.paint(camera, t);
    },
  };
}
