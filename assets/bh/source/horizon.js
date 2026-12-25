import * as T from "three/src/Three.js";

// Forced perspective beyond the mouth of the alley. Three overlapping
// rooflines, lit windows, aerials and the rising sun share one opaque pass.
export function skyline(batch, dawn, noise, travel, railTime) {
  const material = new T.ShaderMaterial({
    uniforms: { dawn, travel, railTime, noise: { value: noise } },
    vertexShader: `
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
      }`,
    fragmentShader: `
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
      }`,
  });
  const town = batch(material);
  const plane = (x, y, z, w, h, tag, u = 1, v = 1) => {
    const a = x - w / 2,
      b = x + w / 2;
    town.face(
      [a, y, z],
      [b, y, z],
      [b, y + h, z],
      [a, y + h, z],
      0xffffff,
      tag,
      [0, 0, u, v],
    );
  };
  // Tall steps on the flanks frame a narrow notch in the centre.
  const towers = [
    [-4.56, -40, 1.66, 6.11],
    [-2.8, -42, 1.87, 8.92],
    [-1.28, -41, 1.48, 4.76],
    [-0.23, -42, 0.81, 2.46],
    [0.82, -41, 1.46, 2.09],
    [2.1, -40, 1.37, 5.25],
    [3.7, -42, 2.14, 6.73],
    [6.04, -41, 2.81, 9.33],
    [-3.23, -36, 1.95, 4.35],
    [-1.84, -35, 1.02, 3.54],
    [-0.83, -36, 1.13, 1.82],
    [0.04, -35, 0.66, 1.09],
    [0.91, -37, 1.28, 1.76],
    [1.87, -35, 0.79, 3.61],
    [2.77, -37, 1.05, 4.36],
    [-2.28, -32, 1.31, 2.86],
    [-1.44, -32.3, 0.57, 1.63],
    [-0.71, -32.4, 0.91, 1.05],
    [0.21, -33, 1.28, 0.72],
    [1.15, -32.2, 0.89, 1.38],
    [2.38, -31.9, 1.64, 2.19],
  ];
  towers.forEach(([x, z, w, h], i) => {
    plane(
      x,
      0,
      z,
      w,
      h,
      1,
      Math.ceil(w * (i % 2 ? 7 : 10)),
      Math.ceil(h * (i % 2 ? 5 : 6)),
    );
    plane(x, h, z, w + 0.021, 0.026, 2);
    plane(x - w * 0.18, h, z, w * 0.32, h * 0.051, 2);
    if (i % 3 === 0) {
      plane(x, h, z, 0.015, 0.443, 2);
      plane(x, h + 0.44, z, 0.036, 0.034, 3);
    }
  });
  // At this distance an 18m carriage spans 1.94 scenic units. Keep the
  // piers, contact wire and passengers in the existing skyline draw.
  const track = -31.59;
  plane(0, 0.915, track, 15, 0.175, 4);
  plane(0, 1.078, track + 0.01, 15, 0.022, 4);
  plane(0, 1.618, track, 15, 0.008, 4);
  for (let i = -2; i <= 2; i++) {
    const x = i * 2.88 + 0.86;
    plane(x, 0, track, 0.132, 0.915, 4);
    plane(x, 0.77, track + 0.002, 0.35, 0.14, 4);
    plane(x, 1.084, track + 0.02, 0.026, 0.66, 4);
    plane(x, 1.646, track + 0.02, 0.285, 0.024, 4);
    plane(x - 0.102, 1.617, track + 0.02, 0.021, 0.038, 4);
  }
  for (let i = 0; i < 7; i++) {
    const x = -0.98 - 1.96 * i;
    plane(x, 1.134, track - 0.035, 1.935, 0.323, 5);
    plane(x, 1.09, track - 0.049, 1.948, 0.049, 6);
    plane(x, 1.452, track - 0.05, 1.83, 0.029, 6);
    for (const side of [-1, 1])
      plane(x + side * 0.46, 1.48, track - 0.05, 0.42, 0.038, 6);
    if (i === 0 || i === 6)
      plane(
        x + (i === 0 ? 0.944 : -0.944),
        1.235,
        track - 0.02,
        0.044,
        0.036,
        i === 0 ? 7 : 8,
      );
  }
  plane(0, 0, -46, 78, 52, 0);
  const mesh = town.finish();
  mesh.renderOrder = 1; // draw only into the gap left by the existing facades
  return mesh;
}
