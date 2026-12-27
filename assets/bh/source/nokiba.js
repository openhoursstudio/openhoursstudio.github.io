import { timberScan } from "./timber-scan";
import { streetWindow } from "./street-window.mjs";
import * as T from "three/src/Three.js";

// One local, mipmapped print run for menu tags, indigo curtains and andon.
function printSlips() {
  const sheet = document.createElement("canvas");
  sheet.width = 1024;
  sheet.height = 512;
  const g = sheet.getContext("2d");
  const titles = [
    "生ビール",
    "つくね",
    "ねぎま",
    "砂肝",
    "手羽先",
    "焼鳥",
    "もも",
    "皮",
    "営業中",
    "味玉",
    "塩そば",
    "焼餃子",
    "お",
    "で",
    "ん",
    "珈琲",
  ];
  titles.forEach((title, i) => {
    g.save();
    g.translate((i % 8) * 128, i < 8 ? 0 : 256);
    const blue = i >= 12 && i < 15;
    const light = i === 8 || i === 15;
    g.fillStyle = blue ? "#1d3540" : light ? "#fff7d7" : "#f8e9ca";
    g.fillRect(0, 0, 128, 256);
    const ink = blue
      ? "#fff2cf"
      : i === 0 || i === 5 || i === 8
        ? "#a3220b"
        : "#221509";
    g.fillStyle = g.strokeStyle = ink;
    if (blue) {
      g.fillRect(0, 22, 128, 3);
      g.fillRect(0, 229, 128, 3);
      g.fillRect(0, 235, 128, 2);
    } else {
      g.lineWidth = 2;
      g.strokeRect(8, 8, 112, 240);
      g.strokeStyle = "#b23915";
      g.lineWidth = 4;
      g.strokeRect(77, 205, 24, 23);
      g.beginPath();
      g.moveTo(79, 215);
      g.lineTo(100, 215);
      g.moveTo(89, 206);
      g.lineTo(89, 223);
      g.stroke();
    }
    const spacing = Math.min(97, 170 / title.length);
    g.font =
      "bold " +
      (blue ? 94 : Math.min(73, spacing)) +
      "px 'Yu Mincho','Hiragino Mincho ProN',serif";
    g.textBaseline = "middle";
    g.textAlign = "center";
    [...title].forEach((ch, j) => {
      const y = (blue ? 125 : 116) + (j - (title.length - 1) * 0.5) * spacing;
      if (ch === "ー") g.fillRect(61, y - 15, 6, 34);
      else g.fillText(ch, 64, y, 94);
    });
    g.restore();
  });
  const map = new T.CanvasTexture(sheet);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 2;
  return map;
}

export function shopEaves(scene, raw, shared, haze) {
  if (!(raw instanceof ArrayBuffer) || raw.byteLength < 12) return false;
  const header = new DataView(raw);
  const count = header.getUint32(4, true);
  const tris = header.getUint32(8, true);
  const offset = 12 + count * 12;
  if (
    header.getUint32(0, true) !== 0x31424b4e ||
    !count ||
    count > 65535 ||
    !tris ||
    tris > 16384 ||
    raw.byteLength !== offset + tris * 6
  )
    return false;
  const indices = new Uint16Array(raw, offset);
  for (const v of indices) if (v >= count) return false;
  const coords = new Float32Array(count * 3);
  const pigment = new Uint8Array(count * 4);
  const ink = new Uint8Array(count * 2);
  for (let i = 0, k = 12; i < count; i++, k += 12) {
    coords[3 * i] = header.getInt16(k, true) / 8000;
    coords[3 * i + 1] = header.getInt16(k + 2, true) / 8000;
    coords[3 * i + 2] = header.getInt16(k + 4, true) / 1000;
    for (let j = 0; j < 4; j++) pigment[4 * i + j] = header.getUint8(k + 6 + j);
    ink[2 * i] = header.getUint8(k + 10);
    ink[2 * i + 1] = header.getUint8(k + 11);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(coords, 3));
  geo.setAttribute("finish", new T.BufferAttribute(pigment, 4, true));
  geo.setAttribute("uv", new T.BufferAttribute(ink, 2, true));
  geo.setIndex(new T.BufferAttribute(indices, 1));
  const mat = new T.ShaderMaterial({
    uniforms: { ...shared, slips: { value: printSlips() } },
    side: T.DoubleSide,
    vertexShader: `
      uniform float travel;
      attribute vec4 finish;
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      void main(){
        p=position;
        base=finish.rgb;
        base*=base;
        kind=floor(finish.w*255.+.5);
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
      }`,
    fragmentShader:
      haze + timberScan +
      `
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      uniform sampler2D sumi,slips;
      void main(){
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        vec3 v=normalize(cameraPosition-p);
        vec2 st=vec2(p.z+.83*p.x,p.y);
        // Sumi's long-grain layer runs along U. Turn it up the stiles
        // and along the rails. Use the same sample's roughness for the
        // wet zone, tapering up from the exposed ends of the cedar.
        float rail=min(min(abs(p.y-.361),abs(p.y-1.027)),abs(p.y-2.171));
        bool upright=kind==0. && abs(p.x)>2.5 && rail>.033 && p.y<2.155;
        vec2 grainUV=upright?st.yx*vec2(.59,2.23):st*vec2(.69,1.99);
        vec4 patina=texture2D(sumi,kind==0.?grainUV:st*vec2(1.7,.63));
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
        }else if(kind<.5){
          float wet=1.-smoothstep(.27,.84,p.y+.22*(patina.b-.41));
          pigment*=(.45+1.01*patina.a)*(1.-.34*wet);
          // Shop light on the exposed faces, cooler returns to the sides.
          float inset=smoothstep(2.51,2.71,abs(p.x));
          glow+=pigment*vec3(.61,.24,.068)*inset*abs(n.x)*(1.-.64*dawn);
        }else{
          // Dull green oxide breaks up brass on sheltered, rough facets.
          float oxide=smoothstep(.38,.82,patina.b)*max(0.,1.-n.y);
          pigment=mix(pigment,vec3(.115,.174,.139),.23*oxide);
        }
        float key=max(dot(n,normalize(vec3(-sign(p.x),1.3,.52))),.0);
        vec3 light=vec3(.096,.15,.205)+vec3(.57,.31,.117)*(.43+key)+
          vec3(.23,.46,.68)*(.09+sky)*key+vec3(.27,.14,.071)*dawn;
        vec3 c=glow+pigment*light+(.021+.63*pigment)*indirect(p,n);
        c*=.77+.28*patina.r+.13*patina.g;
        if(kind<.5 && abs(p.x)>2.51 && abs(p.x)<2.76){
          // The recessed sides receive less skylight, strongest at
          // the mortise. Thin highlights mark the exposed rail lips.
          float inset=smoothstep(2.53,2.705,abs(p.x));
          float joint=1.-smoothstep(.02,.122,rail);
          float lip=1.-smoothstep(.001,.009,abs(rail-.026));
          c*=1.-.49*inset-.17*joint*(1.-abs(n.y));
          c+=vec3(.076,.039,.019)*lip*(1.-inset);
        }
        float strip=exp(-21.*abs(reflection.y-.21));
        float sheen=(1.-smoothstep(.0,.46,abs(kind-1.)))*(1.-.74*patina.b);
        c+=vec3(.21,.46,.57)*edge*(.054+.21*sheen);
        c+=vec3(1.,.47,.11)*strip*(.019+.26*sheen);
        if(kind<.5)c=carvedPine(c,p,n,v,upright,sky);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.layers.enable(2);
  // Sorted by descending metre band. Preserve the whole occluder set
  // in the one-time sun bake, discard complete bands behind the tracking eye.
  let index = 0;
  const bands = Array.from({ length: 40 }, (_, i) => {
    while (
      index < indices.length &&
      coords[indices[index] * 3 + 2] +
        coords[indices[index + 1] * 3 + 2] +
        coords[indices[index + 2] * 3 + 2] >
        3 * (8 - i)
    )
      index += 3;
    return index;
  });
  const visibleWindow = streetWindow(geo);
  mesh.onBeforeRender = (_r, _s, eye) => {
    const start = eye.isOrthographicCamera
      ? 0
      : bands[Math.max(0, Math.min(39, Math.floor(3 - eye.position.z)))];
    const end = eye.isOrthographicCamera
      ? indices.length
      : bands[Math.min(39, Math.ceil(33 - eye.position.z))];
    visibleWindow(eye, start, end);
  };
  scene.add(mesh);
  return true;
}
