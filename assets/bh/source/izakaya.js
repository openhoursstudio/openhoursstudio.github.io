import * as T from "three/src/Three.js";

// Blender corner normals and UV seams survive quantization. One 16-byte vertex
// plus a uint index per triangle corner, grouped by the passes in izakaya.py.
async function geometry() {
  const response = await fetch("assets/bh/yoi.bin");
  if (!response.ok) throw Error("Bar model unavailable");
  const bytes = await new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const view = new DataView(bytes);
  if (view.getUint32(0) !== 0x594f4931) throw Error("Invalid model");
  let cursor = 4;
  const batch = () => {
    const count = view.getUint32(cursor, true),
      indices = view.getUint32(cursor + 4, true);
    cursor += 8;
    const mesh = new T.BufferGeometry(),
      point = new Float32Array(count * 3),
      normal = new Int8Array(count * 3),
      uv = new Uint8Array(count * 2),
      data = new Uint8Array(count * 4);
    for (let i = 0; i < count; i++, cursor += 16) {
      for (let k = 0; k < 3; k++) {
        point[i * 3 + k] = view.getInt16(cursor + 2 * k, true) / 4000;
        normal[i * 3 + k] = view.getInt8(cursor + 6 + k);
      }
      for (let k = 0; k < 2; k++) uv[i * 2 + k] = view.getUint8(cursor + 9 + k);
      for (let k = 0; k < 4; k++)
        data[i * 4 + k] = view.getUint8(cursor + 11 + k);
    }
    mesh.setAttribute("position", new T.BufferAttribute(point, 3));
    mesh.setAttribute("normal", new T.BufferAttribute(normal, 3, true));
    mesh.setAttribute("uv", new T.BufferAttribute(uv, 2, true));
    mesh.setAttribute("ink", new T.BufferAttribute(data, 4));
    mesh.setIndex(
      new T.BufferAttribute(new Uint32Array(bytes, cursor, indices), 1),
    );
    cursor += indices * 4;
    mesh.computeBoundingSphere();
    return mesh;
  };
  const result = [batch(), batch(), batch(), batch()];
  if (cursor !== bytes.byteLength) throw Error("Bad batch lengths");
  return result;
}

import { lettering } from "./printing.js";
function labels() {
  const tex = new T.CanvasTexture(lettering());
  tex.anisotropy = 4;
  return tex;
}
const vertex = `
attribute vec4 ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`;

// Work in display-referred colour here. Mirror and lens targets are untagged.
const fragment = `
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap;
uniform float time;
uniform bool mirror,outside;
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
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
   c+=.07*reflection;
 }else if(kind==1.){
   vec2 grain=mix(wood,wood.yx,step(.6,abs(N.y)));
   float fibre=texture2D(noise,grain*vec2(.8,13.)+rot*.21).r;
   c*=.53+.67*fibre+.16*grit;
   c+=glow*.19*sheen*(.51+rot)+edge*.085*teal;
 }else if(kind==3.){
   c=albedo*(.14*irradiance+reflection*1.36+vec3(.17)*edge+.11*rot);
   if(distance(p.xz,vec2(.62,.226))<.055)c+=vec3(.93,.52,.21)*(.22+.39*edge+.27*sin(p.y*443.));
 }else if(kind==4.){
   c=albedo*(.27+1.14*edge+.41*key)+reflection*.84;
   c+=vec3(.23,.66,.85)*edge*.42;
   c+=vec3(.95,.83,.62)*strip(R.x-.61,.054)*.52*smoothstep(-.4,.15,R.z)*(1.-smoothstep(.2,.69,abs(R.y)));
   c+=vec3(.96,.43,.06)*smoothstep(.78,.97,R.y)*.43;
 }else if(kind==5. || kind==6.){
   vec2 v=vec2(atan(N.x,N.z)*.052,p.y);
   float ice=texture2D(noise,p.xy*43.+p.z*13.).r;
   if(kind==5.){
     vec2 grid=v*155.;
     vec2 id=floor(grid);
     vec2 seed=fract(sin(vec2(dot(id,vec2(57.,113.)),dot(id,vec2(167.,19.))))*1473.4);
     vec2 bead=fract(grid)-.23-.54*seed;
     float r=length(bead);
     float mask=(1.-smoothstep(.17,.24,r))*smoothstep(.25,.9,seed.x);
     float glint=disk(bead+vec2(.06,.08),178.);
     float bubbles=smoothstep(.78,.97,texture2D(noise,(v-vec2(0.,time*.022))*52.).r);
     float gold=smoothstep(1.055,1.228,p.y);
     c=mix(vec3(.29,.048,.009),vec3(1.,.51,.03),.17+.59*gold+.18*key);
     c*=.43+.58*smoothstep(.04,.77,dot(N,V));
     c+=.11*glow*ice+reflection*.75+edge*vec3(.86,.64,.41)+bubbles*.49;
     c+=mask*(vec3(glint+.15)-c*.43);
     c+=glow*.27*exp(-abs(p.y-1.066)*89.);
   }else c=base*(.81+.23*ice)+reflection*.17;
 }else if(kind==7. || kind==8.){
   c+=reflection*(kind==7.?.54:.19)+edge*.09;
   c*=.81+.38*grit;
 }else if(kind==9. || (kind==11. && p.z>-.95 && abs(p.x)<3.)){
   float ribs=.8+.2*sin(p.y*277.);
   float flame=1.-smoothstep(.0,.32,abs(p.y-(kind==9.?2.11:2.205)));
   c=mix(base*.56,base*1.26+glow*.26,flame)*ribs*(.91+.2*grit);
 }else if(kind==10.){
   c=albedo*1.24;
 }else if(kind==11.){
   c=base*(shelf>.5?(.19+.68*hot):.44);
   // Silhouettes in the soft reflection stand in for the back row of bottles.
   if(mirror && shelf>.5){
     float bay=mod(p.x+.33,.66)-.33;
     float bottle=abs(mod(bay,.143)-.0715);
     float shape=.044-.025*smoothstep(.53,.69,shelfBand);
     c*=1.-.86*strip(bottle,shape)*(1.-smoothstep(.74,.82,shelfBand))*step(abs(bay),.28);
   }
 }
 if(!outside){
   if(p.y<.03){
     vec2 foot=vec2(mod(p.x,.902)-.451,p.z-.957);
     c+=vec3(.18,.059,.013)*disk(vec2(lane,p.z-.53),2.6);
     c*=1.-.86*disk(foot,12.);
   }
   if(p.z>.47 && p.z<.64)c+=glow*.34*exp(-abs(p.y-.863)*11.)*(.66+.34*rot);
   c*=1.-.38*shelf*exp(-abs(shelfBand-.14)*12.);
   float fade=1.-smoothstep(2.7,4.0,abs(p.x))*.64;
   c*=fade*(.76+.24*smoothstep(.02,.85,p.y));
   c+=vec3(.77,.084,.013)*disk(vec2(p.x-3.,p.y-1.6),.66)*.22;
   c+=vec3(.015,.057,.069)*min(1.,distanceToEye*.2);
 } else c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 gl_FragColor=vec4(c,1.);
}`;

const lacquer = `
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected;
float pool(vec2 v,float k){return exp(-dot(v,v)*k);}
void main(){
 vec3 V=normalize(cameraPosition-p);
 float fresnel=pow(1.-clamp(dot(V,n),0.,1.),2.);
 float age=texture2D(noise,p.xz*vec2(.45,1.3)).r;
 float line=texture2D(noise,p.xz*vec2(.54,18.)+.31*age).r;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.0006,.0021)*(line-.5);
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.0007,.0034);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.52,.177,.054)*(.31+line*.51+.22*age);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 float shade=1.-.94*pool(p.xz-vec2(.62,.226),95.)-.89*pool(vec2((p.x-.99)*.46,p.z-.061),105.);
 wood*=max(.15,shade);
 vec3 c=wood+image*(.23+.46*fresnel)*(.54+.46*shade);
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 gl_FragColor=vec4(c,1.);
}`;

// Focus follows the measured distance along the optical axis. Keep the
// mobile aperture small, especially across a sharp foreground silhouette.
const lensFragment = `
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
 float radius=mix(.55,compact?4.8:9.,coc)*smoothstep(.0,.85,1.4/focus);
 float level=max(0.,log2(max(radius,1.))-.77);
 vec3 c=textureLod(plate,v,level).rgb;
 float weight=1.;
 for(int i=0;i<10;i++){
   if(compact && i>=6)break;
   float x=float(i)+.5;
   vec2 axis=vec2(cos(2.4*x),sin(2.4*x))*sqrt(x/(compact?6.:10.));
   vec3 col=textureLod(plate,v+axis*pixel*radius,level).rgb;
   float w=1.+col.r*col.r*2.;
   light+=max(vec3(0.),col-.64);
   c+=col*w;weight+=w;
 }
 c=c/weight+light*(compact?.069:.042);
 float mist=0.;
 for(int i=0;i<5;i++){
   vec2 d=(v-lamps[i].xy)*vec2(pixel.y/pixel.x,1.)*lamps[i].z;
   float f=1./(1.+6.*dot(d,d));
   mist+=f*f;
 }
 c+=vec3(1.,.23,.035)*.224*mist;
 vec2 q=v-.5;
 float shadow=1.-smoothstep(.072,.55,dot(q,q))*.56;
 c=pow(max(c,vec3(.0)),vec3(1.09,1.08,1.04))*shadow;
 gl_FragColor=vec4(c,1.);
}`;

export async function makeRoom(renderer, noise) {
  const [machine, board, low, high] = await geometry();
  const props = {
    noise: { value: noise },
    printMap: { value: labels() },
    time: { value: 0 },
    mirror: { value: false },
  };
  function surface(outside) {
    return new T.ShaderMaterial({
      uniforms: { ...props, outside: { value: outside } },
      vertexShader: vertex,
      fragmentShader: fragment,
    });
  }
  const vending = new T.Mesh(machine, surface(true));
  vending.layers.enable(1);
  vending.layers.enable(2);
  const room = new T.Scene(),
    lens = new T.Scene();
  const reflected = new T.WebGLRenderTarget(1, 1);
  const plate = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedShortType),
  });
  plate.texture.generateMipmaps = true;
  plate.texture.minFilter = T.LinearMipmapLinearFilter;
  const lamps = Array.from({ length: 5 }, () => new T.Vector3());
  const second = new T.PerspectiveCamera();
  second.layers.set(1);
  const vp = new T.Matrix4(),
    look = new T.Vector3();
  const material = surface(false);
  const upper = new T.Mesh(high, material);
  upper.layers.enable(1);
  const bar = new T.Mesh(
    board,
    new T.ShaderMaterial({
      uniforms: {
        noise: { value: noise },
        reflected: { value: reflected.texture },
        reflectionVP: { value: vp },
      },
      vertexShader: vertex,
      fragmentShader: lacquer,
    }),
  );
  room.add(upper, new T.Mesh(low, material), bar);
  const uniforms = {
    lamps: { value: lamps },
    plate: { value: plate.texture },
    zBuffer: { value: plate.depthTexture },
    focus: { value: 3 },
    near: { value: 0.06 },
    far: { value: 68 },
    pixel: { value: new T.Vector2() },
    compact: { value: false },
  };
  const screen = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: lensFragment,
    }),
  );
  screen.frustumCulled = false;
  lens.add(screen);
  return {
    vending,
    warm(camera) {
      return Promise.all([
        renderer.compileAsync(room, camera),
        renderer.compileAsync(lens, camera),
      ]);
    },
    resize(w, h, compact) {
      const scale = compact ? 0.29 : 0.42;
      reflected.setSize(Math.ceil(w * scale), Math.ceil(h * scale));
      plate.setSize(w, h);
      uniforms.compact.value = compact;
      uniforms.pixel.value.set(1 / w, 1 / h);
    },
    paint(camera, t, focus) {
      props.time.value = t;
      uniforms.focus.value = focus;
      uniforms.near.value = camera.near;
      uniforms.far.value = camera.far;
      camera.updateMatrixWorld();
      for (let i = 0; i < lamps.length; i++) {
        const point = lamps[i].set(
          (i - 2) * 1.32,
          2.11 + (i % 2) * 0.095,
          -0.43,
        );
        const distance = point.distanceTo(camera.position);
        point.project(camera);
        if (point.z > 1) point.set(-4, -4, 30);
        else
          point.set(
            point.x * 0.5 + 0.5,
            point.y * 0.5 + 0.5,
            (2.3 * distance) / camera.projectionMatrix.elements[5],
          );
      }
      second.position.copy(camera.position);
      second.position.y = 2.06 - camera.position.y;
      camera.getWorldDirection(look);
      look.y *= -1;
      second.lookAt(look.add(second.position));
      second.projectionMatrix.copy(camera.projectionMatrix);
      second.updateMatrixWorld();
      vp.multiplyMatrices(second.projectionMatrix, second.matrixWorldInverse);
      props.mirror.value = true;
      renderer.setRenderTarget(reflected);
      renderer.render(room, second);
      props.mirror.value = false;
      renderer.setRenderTarget(plate);
      renderer.render(room, camera);
      renderer.setRenderTarget(null);
      renderer.render(lens, camera);
    },
  };
}
