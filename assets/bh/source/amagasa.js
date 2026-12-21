import * as T from "three/src/Three.js";

// A single crossing in the distance. The lane clock belongs to the shot,
// so pausing a tab never consumes the moment and scrolling can't rewind feet.
export function pedestrian(scene, raw, shared, haze) {
  if (!(raw instanceof ArrayBuffer) || raw.byteLength < 8 || !shared.footTime)
    return false;
  const d = new DataView(raw),
    count = d.getUint16(4, true),
    tris = d.getUint16(6, true);
  if (
    d.getUint32(0) !== 0x4b534131 ||
    !count ||
    !tris ||
    8 + 13 * count + 6 * tris !== raw.byteLength
  )
    return false;
  const g = new T.BufferGeometry(),
    xyz = new Float32Array(count * 3),
    norm = new Int8Array(count * 3),
    skin = new Uint8Array(count * 4);
  for (let i = 0, k = 8; i < count; i++, k += 13) {
    for (let j = 0; j < 3; j++) {
      xyz[3 * i + j] = d.getInt16(k + 2 * j, true) / 12000;
      norm[3 * i + j] = d.getInt8(k + 6 + j);
    }
    for (let j = 0; j < 4; j++) skin[4 * i + j] = d.getUint8(k + 9 + j);
  }
  const index = new Uint16Array(3 * tris);
  for (let i = 0; i < index.length; i++) {
    const v = d.getUint16(8 + count * 13 + 2 * i, true);
    if (v >= count) return false;
    index[i] = v;
  }
  g.setIndex(new T.BufferAttribute(index, 1));
  g.setAttribute("position", new T.BufferAttribute(xyz, 3));
  g.setAttribute("normal", new T.BufferAttribute(norm, 3, true));
  g.setAttribute("skin", new T.BufferAttribute(skin, 4));
  g.boundingSphere = new T.Sphere(new T.Vector3(-0.38, 1, -13.8), 8.15);
  const material = new T.ShaderMaterial({
    uniforms: shared,
    side: T.DoubleSide,
    vertexShader: `
      uniform float footTime;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      varying float canopy,fade;
      mat2 turn(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }
      void main(){
        float t=clamp(footTime,0.,13.15);
        float phase=t/1.14;
        float stepAngle=phase*6.283185;
        float swing=cos(stepAngle);
        float lift=-.019*cos(2.*stepAngle-.41);
        float lean=.027*sin(stepAngle+.37);
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        canopy=step(5.5,zone);
        coat=skin.yzw/255.;
        if(zone==2.){
          // While the sole bears weight its forward velocity is exactly zero:
          // the local ankle cancels the 1.10 m/s translation for 54% of a gait.
          float u=fract(phase+step(0.,v.x)*.5);
          float release=clamp((u-.54)/.46,0.,1.);
          float arc=sin(3.141593*release);
          float foot=(u-.27-smoothstep(0.,1.,release))*1.254;
          float ankle=arc*arc*(.105+.049*cos(release*3.141593));
          float below=1.-smoothstep(.135,.65,v.y);
          float upper=smoothstep(.125,.84,v.y);
          float knee=1.-smoothstep(.01,.35,abs(v.y-.449));
          if(v.y<.133){
            mat2 toe=turn(-.48*arc*arc*cos(3.141593*release));
            v.yz=toe*(v.yz-vec2(.07,0.))+vec2(.07,0.);
            n.yz=toe*n.yz;
          }
          v.z+=foot*(1.-upper)-knee*(.085*arc+.025*sin(u*6.283185));
          v.y+=below*ankle+upper*lift;
          v.x+=upper*lean;
        }else{
          if(zone==1.){
            float hem=1.-smoothstep(.531,.98,v.y);
            v.z+=.118*hem*sin(v.x*7.)*cos(stepAngle-.32);
            v.y+=.019*hem*sin(2.*stepAngle+v.x*4.);
          }else if(zone==3.){
            mat2 arm=turn(-.32*cos(stepAngle-.17));
            v.yz=arm*(v.yz-vec2(1.32,-.041))+vec2(1.32,-.041);
            n.yz=arm*n.yz;
          }else if(zone==4.){
            v.z+=.027*sin(stepAngle-.53);
            v.y+=.008*sin(2.*stepAngle-.68);
          }
          mat2 shoulder=turn(-.094*swing*smoothstep(.88,1.33,v.y));
          v.xz=shoulder*v.xz;
          n.xz=shoulder*n.xz;
          if(zone>=5.){
            // Pivot at the knuckles, with inertia from the shoulder.
            mat2 yaw=turn(.028*sin(stepAngle-.59)+.041*sin(t*1.21));
            mat2 tilt=turn(-.13+.023*sin(stepAngle-.5));
            v-=vec3(.16,1.23,-.22);
            v.xy=yaw*v.xy;v.yz=tilt*v.yz;
            n.xy=yaw*n.xy;n.yz=tilt*n.yz;
            v+=vec3(.16,1.23,-.22);
          }
          v.y+=lift;
          v.x+=lean;
        }
        float path=-6.6-t*1.1;
        p=v+vec3(-.38,0.,path);N=n;
        fade=smoothstep(4.,6.25,cameraPosition.z-path)*smoothstep(-21.,-18.,path);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:
      haze +
      `
      varying vec3 p,N,coat,local;
      varying float canopy,fade;
      void main(){
        // World distance controls both passes. Dither instead of alpha blending
        // so the front of the canopy never shows through the back.
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(fade<=grain)discard;
        vec3 v=normalize(cameraPosition-p),n=normalize(N);
        if(dot(v,n)<0.)n=-n;
        float rim=pow(1.-clamp(dot(v,n),0.,1.),2.25);
        vec3 key=normalize(vec3(-.72,.56,-.39));
        vec3 fill=indirect(p,n);
        float cold=.5+.5*cos((p.z+7.3)*.897);
        float edge=.25+.75*max(0.,dot(n,key));
        vec3 tint=mix(vec3(1.,.24,.072),vec3(.12,.65,.98),cold);
        vec3 c=coat*coat*(fill+vec3(.15,.19,.24)+tint*edge);
        float pleats=sin(91.*local.x+2.*sin(12.*local.y));
        c*=1.+.13*pleats*smoothstep(.98,1.2,1.9-local.y);
        c+=rim*(.018+.32*edge)*tint;
        c+=vec3(.22,.049,.014)*rim*max(0.,n.x);
        if(canopy>.5){
          vec2 uv=local.xz-vec2(.03,-.118);
          float a=atan(uv.y,uv.x)*16.;
          float fold=.5+.5*cos(a);
          float red=1.-.61*pow(fold,13.)-.42*smoothstep(.54,.563,length(uv));
          float band=1.-smoothstep(.003,.016,abs(length(uv)-.529));
          c=vec3(.68,.021,.011)*(.59+.5*edge+.27*fold+.15*band)*red;
          c+=.19*fill+.29*rim*tint;
          c+=vec3(.32,.27,.19)*pow(max(0.,dot(reflect(-v,n),key)),14.);
        }
        c*=.52+.48*smoothstep(.0,.22,p.y);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }
    `,
  });
  const walker = new T.Mesh(g, material);
  walker.layers.enable(1);
  walker.onBeforeRender = (_r, _s, eye) => {
    const t = shared.footTime.value;
    const visible = t >= 0 && t < 13.1 && eye.position.z + 6.6 + 1.1 * t > 4;
    g.setDrawRange(0, visible ? index.length : 0);
  };
  scene.add(walker);
  return true;
}
