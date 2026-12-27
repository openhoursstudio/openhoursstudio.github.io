import { timberScan } from "./timber-scan";
import { streetWindow } from "./street-window.mjs";
import * as T from "three/src/Three.js";

// Twenty separate Blender houses, one GPU batch. UVs & normals are rebuilt
// from the ordered quad corners, leaving 28 bytes per quad before gzip.
export function upperFloors(scene, raw, shared, haze) {
  if (!(raw instanceof ArrayBuffer) || raw.byteLength < 84) return false;
  const data = new DataView(raw);
  if (data.getUint32(0) !== 0x55574b31) return false; // UWK1
  const bays = [];
  let offset = 4,
    count = 0,
    last = 10;
  for (let i = 0; i < 20; i++) {
    if (offset + 4 > raw.byteLength) return false;
    const z = data.getInt16(offset, true) / 960,
      size = data.getUint16(offset + 2, true);
    if (z >= last || z < -31 || !size || size > 512) return false;
    last = z;
    bays.push({ z, size, start: count * 6 });
    offset += 4 + size * 28;
    count += size;
  }
  if (offset !== raw.byteLength) return false;
  const geo = new T.BufferGeometry(),
    xyz = new Float32Array(count * 12),
    pigments = new Uint8Array(count * 16),
    uv = new Uint8Array(count * 8),
    index = new Uint16Array(count * 6);
  offset = 4;
  let q = 0;
  for (const bay of bays) {
    offset += 4;
    for (let i = 0; i < bay.size; i++, q++, offset += 28) {
      if (data.getUint8(offset + 3) > 10) return false;
      const v = q * 4;
      index.set([v, v + 1, v + 2, v, v + 2, v + 3], q * 6);
      uv.set([0, 0, 255, 0, 255, 255, 0, 255], q * 8);
      for (let j = 0; j < 4; j++) {
        const a = (v + j) * 3,
          k = offset + 4 + j * 6;
        xyz[a] = data.getInt16(k, true) / 8000;
        xyz[a + 1] = data.getInt16(k + 2, true) / 4000;
        xyz[a + 2] = data.getInt16(k + 4, true) / 960;
        for (let l = 0; l < 4; l++)
          pigments[(v + j) * 4 + l] = data.getUint8(offset + l);
      }
    }
  }
  geo.setAttribute("position", new T.BufferAttribute(xyz, 3));
  geo.setAttribute("uv", new T.BufferAttribute(uv, 2, true));
  geo.setAttribute("finish", new T.BufferAttribute(pigments, 4, true));
  geo.setIndex(new T.BufferAttribute(index, 1));
  geo.computeVertexNormals();
  const material = new T.ShaderMaterial({
    uniforms: shared,
    side: T.DoubleSide,
    vertexShader: `
      attribute vec4 finish;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      void main(){
        p=position; N=normal; st=uv; pigment=vec4(finish.rgb,floor(finish.w*255.+.5));
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:
      haze + timberScan +
      `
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
        if(type==0.)color=carvedPine(color,p,n,v,abs(n.y)<.43,.78);
        if(type==3. || type==1. || type==5.)
          color+=vec3(.067,.153,.198)*rim*(.29+sparkle)+vec3(.31,.109,.071)*sparkle*hot;
        gl_FragColor=vec4(mist(color,p),1.);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(geo, material);
  mesh.layers.enable(2);
  const visibleWindow = streetWindow(geo);
  mesh.onBeforeRender = (_r, _s, eye) => {
    const z = eye.position.z;
    const start = eye.isOrthographicCamera
      ? 0
      : (bays.find((b) => b.z < z + 5)?.start ?? index.length);
    const end = eye.isOrthographicCamera
      ? index.length
      : (bays.find((b) => b.z < z - 25)?.start ?? index.length);
    visibleWindow(eye, start, end);
  };
  scene.add(mesh);
  return true;
}
