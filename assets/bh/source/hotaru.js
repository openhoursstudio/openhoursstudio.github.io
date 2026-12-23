import { dishes, yen, foodChoice } from "./omakase";
import { kitchenReturn } from "./shop-light";
import { bowlShade } from "./shop-shadow";
import { dress, grain } from "./machiya";
import { attendant } from "./chef";
import { passContact, serviceContact } from "./contact-set";
import * as T from "three/src/Three.js";

import { makeRamen } from "./ramen";
import { steamPlumes } from "./ramen-steam";
// A standing noodle shop. Metres, +Y up, the front door faces +Z.
// Three static batches and one instanced steam draw.
function tickets() {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d");
  g.textAlign = "center";
  g.textBaseline = "middle";
  const print = (s, x, y, px, color = "#28130c") => {
    g.fillStyle = color;
    g.font = "900 " + px + "px 'Yu Mincho','Hiragino Mincho ProN',serif";
    g.fillText(s, x, y);
  };
  const names = dishes.map(([name]) => name);
  const prices = dishes.map(d => d[2].toLocaleString("ja-JP"));
  for (let i = 0; i < 8; i++) {
    const x = i * 128 + 64;
    g.fillStyle = "#ffedc5";
    g.fillRect(i * 128, 0, 128, 512);
    [...names[i]].forEach((a, j) => print(a, x, 48 + 56 * j, 57));
    print(prices[i], x, 470, 39, "#a52714");
  }
  g.fillStyle = "#711708";
  g.fillRect(0, 512, 1024, 256);
  print("麺 屋　ほ た る", 512, 631, 140, "#fff4d6");
  g.fillStyle = "#fff6da";
  g.fillRect(0, 768, 1024, 256);
  // A 512 × 35 atlas lane projects onto a 272 × 66 mm key. Widen
  // the type in print space so that the characters stay square in 3D.
  g.fillStyle="#771b13"; g.fillRect(130,768,764,83);
  g.fillStyle="#e9b65c";
  for(const y of [774,842])g.fillRect(130,y,764,2);
  print("食 券 を お 求 め く だ さ い",512,808,47,"#fff1c8");
  for (let i = 0; i < dishes.length; i++) {
    const x=(i % 2)*512, y=865+Math.floor(i/2)*35;
    const accent=i<4?"#99240e":i<7?"#514c23":"#154d55";
    g.save();
    g.translate(x, y);
    g.fillStyle=i<2?"#ffe09c":i<7?"#fff1cd":"#def1ed";
    g.fillRect(0,-17,512,35);
    g.fillStyle=accent;
    g.fillRect(0,-17,56,35);
    g.fillRect(345,-11,2,22);
    g.font="bold 20px sans-serif";
    g.fillStyle="#fff6e2";
    g.fillText(String(i+1).padStart(2,"0"),28,0);
    g.fillStyle="#210d08";
    g.font="bold 22px 'Yu Gothic',sans-serif";
    g.translate(200,0); g.scale(2.2,1);
    g.fillText(names[i],0,0,124);
    g.fillStyle=accent;
    g.font="bold 21px Arial,sans-serif";
    g.fillText(yen(dishes[i][2]),103,0,68);
    g.restore();
  }
  // Reserve the unused edge of the ticket art for spice jar lettering.
  g.fillStyle = "#fff6da";
  g.fillRect(0, 768, 120, 85);
  for (let i = 0; i < 3; i++) {
    const label = ["醤油", "辣油", "七味"][i];
    print(label[0], 20 + 40 * i, 786, 33);
    print(label[1], 20 + 40 * i, 826, 33);
  }
  const a = new T.CanvasTexture(c);
  a.colorSpace = T.SRGBColorSpace;
  a.anisotropy = 4;
  return a;
}
const material = (noise, vessel, pendant) =>
  new T.ShaderMaterial({
    uniforms: { foodChoice, noiseMap: { value: noise }, paper: { value: tickets() }, vessel, pendant },
    vertexColors: true,
    side: T.DoubleSide,
    vertexShader: `
    attribute float kind;
    uniform float foodChoice;
    varying float lit;
    uniform vec2 pendant;
    varying vec3 p,n,albedo;
    varying float finish;
    varying vec2 st;
    void main(){
      p=position;
      n=normal;
      st=uv;
      albedo=color;
      finish=kind;
      lit=0.;
      if(p.z>1.675 && p.x<-.75 && p.x>-1.367 && p.y>1.045 && p.y<1.606){
        float row=floor((1.558-p.y)/.113+.5);
        float key=row*2.+step(-1.06,p.x);
        lit=mod(floor(foodChoice/exp2(key)),2.);
        p.z-=lit*.0036;
      }
      if(kind>=30.){
        // The printer cuts one line per ordered item. Align the selected
        // strips from the top of the ticket, preserving the menu order.
        float key=kind-30.;
        float present=mod(floor(foodChoice/exp2(key)),2.);
        float previous=0.;
        for(int j=0;j<10;j++) {
          if(float(j)>=key)break;
          previous+=mod(floor(foodChoice/exp2(float(j))),2.);
        }
        finish=4.;
        p.y-=previous*.023;
        p.z+=previous*.005;
        if(present<.5) p.y=-1.;
      }else if(kind>=20.){
        // The cord and shade share one pivot at the ceiling. The other
        // two lamps stay still, as do the plates directly below them.
        finish-=20.;
        mat2 swing=mat2(pendant.y,pendant.x,-pendant.x,pendant.y);
        vec2 pivot=vec2(.24,2.975);
        p.xy=pivot+swing*(p.xy-pivot);
        n.xy=swing*n.xy;
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `
    varying vec3 p,n,albedo;
    varying float finish;
    varying vec2 st;
    uniform sampler2D noiseMap,paper;
    varying float lit;
    uniform vec2 pendant;
    ${bowlShade}
    ${passContact}
    float noise(vec2 v){return texture2D(noiseMap,v/256.).r;}
    float sat(float x){return clamp(x,0.,1.);}
    float spot(vec3 x){return 1./(1.+dot(x,x));}
    ${kitchenReturn}
    float glint(vec3 dir, vec3 r, float k){return pow(sat(dot(normalize(dir),r)),k);}
    void main(){
      vec3 v=cameraPosition-p;
      float depth=length(v);
      v/=depth;
      vec3 N=normalize(n);
      if(dot(v,N)<0.) N=-N;
      vec2 s=p.xz+vec2(.31,1.)*p.y;
      float grain=noise(s*1450.);
      vec3 base=albedo;
      int k=int(finish+.5);
      float gloss=.025;
      float shininess=17.;
      float ao=1.;
      vec2 bowl=p.xz-vec2(.32,.33);
      float d=length(bowl);
      if(k==1){
        // Wet lacquer on the counter and flamed cedar on the walls.
        float knot=noise(s*vec2(4.,54.));
        float lines=noise(s*vec2(26.,840.)+2.6*knot);
        float grainSlope=(lines-.5)*.045;
        base*=.43+.75*knot+.46*lines+.13*grain;
        gloss=.069+.092*knot;
        shininess=34.+21.*lines;
        // Chamfer the hand-polished counter lip in shading. Worn lacquer
        // changes gloss sooner than it alters the underlying cedar colour.
        if(abs(p.y-.896)<.091 && p.z>.44 && p.z<.59){
          float lip=1.-smoothstep(.0,.009,length(vec2(p.y-.9,p.z-.581)));
          float wear=smoothstep(.43,.58,p.z)*(.3+.59*lines);
          base=mix(base,vec3(.702,.332,.113),wear*.263+lip*.271);
          N=normalize(mix(N,vec3(.0,.707,.707),lip));
          gloss+=lip*.23+wear*.092;
          shininess+=35.*lip;
        }
        N=normalize(N+vec3((grain-.5)*.01,0.,grainSlope));
        if(abs(p.y-.9)<.001){
          ao*=.12+.88*smoothstep(.056,.178,d);
          ao*=.33+.67*smoothstep(.08,.33,p.z);
          ao*=.15+.85*smoothstep(.022,.067,length(p.xz-vec2(.128,.385)));
          ao*=.16+.84*smoothstep(.027,.049,length(p.xz-vec2(.495,.298)));
          ao*=.28+.72*smoothstep(.007,.017,abs(p.z-.47)+max(0.,abs(p.x-.32)-.116));
        }
      }else if(k==2){
        // Brushed steel has a broad reflection across the grain and a narrow
        // anisotropic strip along the nearest lamp.
        float scratch=noise(vec2(p.x+p.z,p.y)*vec2(39.,967.));
        base*=.67+.12*grain+.23*scratch;
        gloss=.51+.26*scratch;
        shininess=18.+48.*scratch;
        N=normalize(N+vec3(.0,(scratch-.5)*.034,.0));
      }else if(k==12){
        float theta=atan(N.x,N.z);
        vec2 jar=vec2(.5+theta*1.04,(p.y-.938)/.042);
        float i=round((mod(p.x-.365+.1,.624)-.1)/.088);
        vec2 coord=vec2((i+clamp(jar.x,.025,.975))*40./1024.,.171+.081*clamp(jar.y,.02,.98));
        vec3 mark=texture2D(paper,coord).rgb;
        base*=.77+.22*grain;
        if(abs(theta)<.48)base=mix(.58*mark,vec3(.44,.004,.002),step(.46,abs(jar.y-.5)));
        gloss=.13;
      }else if(k==13){
        float a=atan(N.x,N.z);
        float loop=abs(length(vec2(fract(4.456*a)-.5,(p.y-.972)*79.))-.36);
        base=mix(base,vec3(.97,.562,.163),.59*(1.-smoothstep(.032,.086,loop)));
        if(abs(abs(p.y-.971)-.021)<.0017)base=vec3(.61,.26,.061);
        gloss=.58;
        shininess=84.;
      }else if(k==4){
        base=texture2D(paper,st).rgb*base;
      }else if(k==5){
        gloss=.43;shininess=75.;
      }else if(k==6){
        float oil=noise(s*276.);
        float rough=noise(s*812.);
        base*=.5+.72*oil+.47*rough;
        N=normalize(N+vec3(oil-.5,0.,rough-.5)*.083);
        vec2 cell=fract(p.xz*210.)-.5;
        float bead=smoothstep(.15,.16,length(cell))* (1.-smoothstep(.17,.21,length(cell)));
        base+=vec3(.39,.21,.048)*bead*smoothstep(.53,.79,oil);
        gloss=.89;shininess=165.;
      }else if(k==7){
        float marbling=noise(s*615.);
        vec2 q=st*2.-1.;
        float r=length(q);
        float stria=noise(s*vec2(1280.,4020.));
        float fat=sin(21.*r+atan(q.y,q.x)+marbling*1.5+.72*stria+noise(s*132.));
        base*=.86+.25*stria;
        N=normalize(N+.087*vec3(marbling-.5,0.,stria-.5));
        base=mix(base,vec3(1.,.75,.48),smoothstep(.55,.9,fat)*.73);
        base*=1.-.73*smoothstep(.83,1.,r);
        base*=.78+.41*marbling;
        gloss=.22;
      }else if(k==8){
        gloss=.54;shininess=116.;base*=.94+.08*grain;
        if(p.y>.973&&p.y<.987){
          float a=atan(bowl.y,bowl.x)*5.72958;
          float b=(p.y-.973)/.014;
          float band=max(abs(fract(a)-.5),abs(b-.5));
          float edge=abs(b-.5);
          float lines=min(abs(band-.31),min(abs(band-.098),abs(edge-.465)));
          base=mix(base,vec3(.69,.016,.009),1.-smoothstep(.043,.094,lines));
        }
      }else if(k==9){
        vec2 tile=p.y>.2?p.xy*vec2(5.,10.):s*vec2(4.,4.);
        tile.x+=.5*mod(floor(tile.y),2.);
        base*=.85+.22*noise(floor(tile)*91.)+.03*grain;
        tile=fract(tile);
        base+=vec3(.12,.098,.064)*(1.-smoothstep(.02,.076,tile.y));
        base*=.48+.52*smoothstep(.0,.045,min(min(tile.x,1.-tile.x),min(tile.y,1.-tile.y)));
        gloss=.21;
      }else if(k==10){
        base*=.35+grain*1.6;
        gloss=.13*grain;
        N=normalize(N+vec3(grain-.5,.2,0.)*.6);
      }
      vec3 r=reflect(-v,N);
      // Pendant, hot kitchen pass, reflected teal streetlight, red paper lantern.
      vec3 bulb=vec3(.24+1.15*pendant.x,2.975-1.15*pendant.y,.201);
      vec3 key=bulb-p;
      vec3 fill=vec3(.7,1.63,-.43)-p;
      vec3 street=vec3(-1.3,1.28,1.94)-p;
      vec3 red=vec3(1.02,1.62,.36)-p;
      float warm=spot(key*1.44);
      if(k==1&&abs(p.y-.9)<.001) warm*=cedarShade(p.xz,bulb.xz);
      float intensity=spot((p-vec3(.32,1.,.33))*vec3(5.,1.,5.));
      vec3 light=vec3(.046,.044,.058);
      light+=vec3(1.,.76,.49)*warm*(.36+1.9*sat(dot(N,normalize(key))));
      light+=vec3(1.,.86,.68)*intensity*(.38+.71*sat(dot(N,normalize(vec3(.4,.8,.55)))));
      light+=vec3(1.,.53,.21)*spot(fill*1.83)*(.15+1.45*sat(dot(N,normalize(fill))));
      light+=vec3(.23,.72,1.)*spot(street*.87)*(.1+1.4*sat(dot(N,normalize(street))));
      light+=vec3(1.,.083,.014)*spot(red*2.7)*(.34+2.5*sat(dot(N,normalize(red))));
      light+=kitchenSpill(p,N);
      vec3 c=base*light;
      vec3 shine=vec3(1.,.8,.53)*(glint(key,r,shininess)*3.2*warm+glint(fill,r,shininess)*.69);
      shine+=glint(red,r,shininess*.55)*vec3(1.,.095,.018);
      shine+=glint(street,r,shininess*.35)*vec3(.19,.62,.9);
      shine+=vec3(.85,.58,.36)*pow(1.-sat(dot(v,N)),4.)*(.24+warm);
      if(k==2||k==5||k==6){
        float lampShape=shadeSheen(key,r,k==2?.061:.015);
        shine+=vec3(.87,.642,.363)*lampShape*1.44;
      }
      c=(c+gloss*shine)*ao;
      if(k==3)c=base;
      if(k==2){
        float band=1.-smoothstep(.032,.184,abs(r.x+.374));
        float hot=1.-smoothstep(.012,.138,abs(r.y-.32));
        float edge=smoothstep(.52,.97,abs(r.x));
        c+=base*(vec3(.891,.693,.47)*band+vec3(.24,.459,.62)*edge)*gloss;
        c+=vec3(.31,.185,.092)*hot*sat(r.z+.26)*gloss;
        if(p.z<-.21){
          c+=base*vec3(.365,.311,.244)*(.28+.71*sat(N.z))*(.85+.17*grain);
          c*=.67+.33*smoothstep(.811,.953,p.y);
        }
        if(p.y<.60)c*=.58+.42*smoothstep(.036,.16,p.y);
      }
      if(k==11){
        float band=sin(353.*p.y);
        float i=1.-(.6*pow(max(0.,1.-abs(dot(N,v))),1.7)+.67*pow(abs(p.y-1.609)*4.,2.));
        float fibre=noise(s*vec2(213.,462.));
        float core=sat(1.-abs(p.y-1.61)*3.47);
        c=base*(.39+i*.59+.114*band+.104*fibre);
        c+=vec3(.526,.174,.02)*i*i*(.397+.71*core);
      }
      if(k==4){
        // Ink and the parchment diffuser are matte, uneven near the frame.
        float edge=abs(fract((p.x+1.42)/.177+.5)-.5);
        float shade=p.y>1.82?.69+.31*(1.-smoothstep(.21,.475,edge)):1.;
        c=(c+base*.408)*shade*(.958+.072*grain);
      }
      if(k==6)c*=.48+.52*smoothstep(.006,.021,.086-d);
      c=mix(c,vec3(.047,.031,.028),smoothstep(.62,5.6,depth)*.63);
      // Falloff from the downlight onto the cedar, dark slate shadows at the far seats.
      if(k!=3&&k!=4&&k!=11){
        float pool=exp(-19.*d*d);
        c*=mix(vec3(.346,.282,.289),vec3(.76,.67,.67),pool);
        // Task lights above the kitchen pass and the concealed foot rail wash.
        float pass=exp(-abs(p.z+.795)*1.12-abs(p.y-1.228)*2.1);
        if(k==9&&p.z<-.81)c*=.56+.44*smoothstep(1.07,1.66,p.y);
        c+=base*vec3(.56,.331,.17)*pass;
        c+=vec3(.295,.148,.054)*pass*gloss*smoothstep(.72,.999,abs(r.y));
        c+=base*vec3(.5,.205,.048)*exp(-abs(p.z-.47)*7.-abs(p.y-.773)*6.);
        if(p.y<.03)c*=.31+.69*smoothstep(.121,.359,length(vec2(mod(p.x-.008,.624)-.312,p.z-.959)));

        if(k==1 && p.z<.37 && p.z>-.142 && p.y>.895 && p.y<1.053){
          c*=passShade(p,vec2(-.26,-.22),.126);
          if(abs(p.y-1.0515)<.0001){
            // The little bowls follow the same stagger as their station.
            float i=clamp(round((p.x-.444)/.624),-3.,3.);
            float x=.444+.624*i+.058*sin(i*1.52);
            float foot=length(p.xz-vec2(x,-.046));
            c*=.33+.67*smoothstep(.041,.083,foot);
          }
        }
        if(k==1&&abs(p.y-.9)<.001){
          float towel=length(vec2(max(0.,abs(mod(p.x-.008,.624)-.312)-.057),p.z-.418));
          if(abs(p.x-.32)>.35)c*=.238+.762*smoothstep(.007,.039,towel);
          float plant=min(length(p.xz-vec2(1.624,.27)),length(p.xz-vec2(-1.418,.218)));
          c*=.21+.79*smoothstep(.043,.112,plant);
          float contact=length(vec2(mod(p.x-.205+.312,.624)-.312,p.z-.108));
          c*=.14+.86*smoothstep(.04,.087,contact);
          vec2 rack=vec2(mod(p.x-.453+.312,.624)-.312,p.z-.092);
          float bottle=length(vec2(rack.x-.088*clamp(round(rack.x/.088),-1.,1.),rack.y));
          c*=.13+.87*smoothstep(.029,.069,bottle);
          c*=.28+.72*smoothstep(.078,.186,d);
          c*=.58+.42*smoothstep(.012,.068,length(p.xz-vec2(.144,.407)));
          c*=.57+.43*smoothstep(.022,.061,length(p.xz-vec2(.544,.113)));
          c*=.56+.44*smoothstep(.052,.185,length(p.xz-vec2(.351,.392)));
          // Reflection stretches across the grain as we enter the room.
          float lamp=shadeSheen(key,r,.039);
          c+=vec3(.246,.112,.038)*lamp*(.24+.76*grain);
          float satin=noise(s*vec2(8.,212.));
          float pore=noise(s*vec2(37.,2810.));
          c*=.816+.437*satin+.216*pore;
          // A faint broken ring on the lacquer where a yunomi stood earlier.
          float ring=abs(length(p.xz-vec2(.108,.348))-.036+.0011*(satin-.5));
          float damp=(1.-smoothstep(.0008,.0032,ring))*smoothstep(.27,.649,pore);
          c*=1.-.142*damp;
          c+=vec3(.022,.016,.011)*damp*sat(r.y);
          // Cool porcelain and the red bowl reflected into the top clear coat.
          c+=vec3(.002,.013,.014)*spot((p-vec3(.142,.9,.42))*vec3(19.,5.,27.));
          c+=vec3(.037,.004,.001)*spot((p-vec3(.333,.9,.4))*vec3(14.,5.,24.));
          c*=.47+.53*smoothstep(.035,.117,length(p.xz-vec2(.342,.365)));
          // Anchor the actual 27 mm tea cup foot and the 45 mm ramen foot.
          float cup=length(p.xz-vec2(.128,.385));
          c*=.26+.74*smoothstep(.025,.037,cup);
          c*=.14+.86*smoothstep(.042,.078,d);
          c*=.58+.42*smoothstep(.025,.051,length(p.xz-vec2(.123,.405)));
          c*=.32+.68*smoothstep(.017,.041,length((p.xz-vec2(.488,.374))*vec2(1.,.67)));
          c*=.38+.62*smoothstep(.026,.079,length(p.xz-vec2(.453,.109)));
          c*=.41+.59*smoothstep(.006,.021,length((p.xz-vec2(.496,.332))*vec2(1.,.168)));
          c*=.43+.57*smoothstep(.007,.017,length((p.xz-vec2(.263,.469))*vec2(1.,.56)));
        }
        if(k==8||k==5)c*=.65+.35*smoothstep(.89,.99,p.y);
        if(k==5&&p.y>.899&&p.y<1.042)c*=.34+.66*smoothstep(.9,.948,p.y);
        if(k==9&&p.y<.03)c*=.42+.58*smoothstep(.49,1.09,p.z);
        if(k==5&&p.y<.70&&p.z>.706){
          float seat=length(vec2(mod(p.x-.008,.624)-.312,p.z-.959));
          c+=vec3(.228,.057,.032)*(.68+.32*grain)*(.41+.59*sat(N.y));
          c*=.77+.23*smoothstep(.0,.004,abs(seat-.137));
          c+=vec3(.18,.086,.041)*pow(sat(1.-dot(v,N)),4.);
        }
        if(k==5&&p.z<.035&&p.z>-.13&&p.y>1.05){
          float rim=fract((p.y-1.0515)*40.);
          c*=.53+.47*smoothstep(.06,.68,rim);
        }
        if(k==6&&abs(p.y-.966)<.0001){
          float egg=length(bowl-vec2(-.036,.039));
          float pork=length(bowl-vec2(.045,-.007));
          c*=.39+.61*smoothstep(.025,.056,min(egg,pork));
        }
        c=c/(1.+c*.44);
      }
      // Each illuminated key has a translucent bezel, embossed edge and
      // mirrored ceiling strip. The active LED reflects onto its surround.
      if(p.z>1.65 && p.x<-.75 && p.x>-1.367 && p.y>1.045 && p.y<1.606) {
        vec2 key=vec2(p.x-(p.x<-1.06?-1.213:-.907), mod(1.558-p.y+.0565,.113)-.0565);
        float bezel=1.-smoothstep(.0,.006,min(.137-abs(key.x),.041-abs(key.y)));
        float glimmer=1.-smoothstep(.0,.022,abs(key.x+.46*key.y-.04-.14*v.x));
        if(k==4){
          c=base*(.74+.30*sat(.5-8.*key.y))*(.96+.08*grain);
          c+=lit*vec3(.039,.145,.066)+glimmer*.063;
        }else if(k==3){
          bool strip=key.y>.034 && abs(key.x)<.027;
          vec3 warm=vec3(.98,.56,.18);
          vec3 mint=vec3(.13,1.,.51);
          c=mix(warm,mint,lit)*(strip?1.38:.75-.49*bezel);
          c+=vec3(.98,.95,.87)*(.22*glimmer+.49*smoothstep(.037,.041,-key.y));
          c*=.81+.19*N.z;
        }
      }
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
  });

// Bake static accessories into one indexed buffer. Reuse repeating shapes.
function counter() {
  const pos = [],
    nrm = [],
    uv = [],
    types = [],
    colors = [],
    index = [];
  const transform = new T.Matrix4(),
    normal = new T.Matrix3(),
    rot = new T.Quaternion(),
    euler = new T.Euler();
  const tmp = new T.Vector3(),
    scale = new T.Vector3(),
    tint = new T.Color();
  const cube = new T.BoxGeometry(),
    plane = new T.PlaneGeometry();
  const round = new T.CylinderGeometry(0.5, 0.5, 1, 16),
    sphere = new T.SphereGeometry(0.5, 18, 12);
  const zero = [0, 0, 0],
    one = [1, 1, 1];
  function add(shape, x, y, z, size, color, kind = 0, angles = zero, tile) {
    const { position, normal: ns, uv: st } = shape.attributes;
    const start = pos.length / 3;
    rot.setFromEuler(euler.set(...angles));
    transform.compose(tmp.set(x, y, z), rot, scale.set(...size));
    normal.getNormalMatrix(transform);
    tint.set(color);
    for (let i = 0; i < position.count; i++) {
      tmp.fromBufferAttribute(position, i).applyMatrix4(transform);
      pos.push(tmp.x, tmp.y, tmp.z);
      tmp.fromBufferAttribute(ns, i).applyMatrix3(normal).normalize();
      nrm.push(tmp.x, tmp.y, tmp.z);
      uv.push(
        tile ? tile[0] + tile[2] * st.getX(i) : st.getX(i),
        tile ? tile[1] + tile[3] * st.getY(i) : st.getY(i),
      );
      colors.push(tint.r, tint.g, tint.b);
      types.push(kind);
    }
    for (const i of shape.index.array) index.push(i + start);
  }
  const box = (...args) => add(cube, ...args),
    cyl = (...args) => add(round, ...args),
    orb = (...args) => add(sphere, ...args);
  const sign = (x, y, z, w, h, tile, color = 0xffffff, kind = 4) =>
    add(plane, x, y, z, [w, h, 1], color, kind, zero, tile);
  function wheel(x, y, z, profile, color, k = 0, segments = 56) {
    add(
      new T.LatheGeometry(
        profile.map((p) => new T.Vector2(...p)),
        segments,
      ),
      x,
      y,
      z,
      one,
      color,
      k,
    );
  }
  function finish() {
    const geo = new T.BufferGeometry();
    for (const [name, data, size] of [
      ["position", pos, 3],
      ["normal", nrm, 3],
      ["uv", uv, 2],
      ["color", colors, 3],
      ["kind", types, 1],
    ])
      geo.setAttribute(name, new T.Float32BufferAttribute(data, size));
    geo.setIndex(index);
    return geo;
  }
  return { add, box, cyl, orb, sign, wheel, finish };
}
function shoyu({ add, box, cyl, orb, wheel }) {
  const x = 0.32,
    y = 0.9,
    z = 0.33;
  const red = 0xa51c0c,
    ecru = 0xffecc9;
  wheel(
    x,
    y,
    z,
    [
      [0.045, 0],
      [0.045, 0.009],
      [0.055, 0.013],
      [0.07, 0.025],
      [0.085, 0.047],
      [0.105, 0.084],
      [0.111, 0.09],
      [0.114, 0.092],
      [0.114, 0.093],
    ],
    red,
    5,
    80,
  );
  wheel(
    x,
    y,
    z,
    [
      [0.114, 0.093],
      [0.113, 0.095],
      [0.11, 0.095],
      [0.109, 0.094],
      [0.096, 0.082],
      [0.075, 0.046],
    ],
    ecru,
    8,
    80,
  );
  wheel(
    x,
    y,
    z,
    [
      [0.098, 0.0808],
      [0.101, 0.0836],
    ],
    red,
    5,
    80,
  );
  wheel(
    x,
    y,
    z,
    [
      [0.046, 0.003],
      [0.046, 0.006],
    ],
    0xe3ad5c,
    5,
  );
  wheel(
    x,
    y,
    z,
    [
      [0.087, 0.066],
      [0, 0.066],
    ],
    0xaf4813,
    6,
    80,
  );
  // Real spiralling noodle strands breaching the surface of the broth.
  for (let i = 0; i < 17; i++) {
    const path = [];
    for (let j = 0; j <= 12; j++) {
      const a = i * 0.19 + j * 0.315;
      const r = 0.079 - i * 0.0024 + 0.0029 * Math.cos(4 * a + i);
      path.push(
        new T.Vector3(
          x + r * Math.cos(a),
          0.966 + 0.0028 * Math.sin(a * 4 + i * 0.5),
          z + r * Math.sin(a),
        ),
      );
    }
    const curve = new T.CatmullRomCurve3(path);
    add(
      new T.TubeGeometry(curve, 40, 0.00115, 5, false),
      0,
      0,
      0,
      oneSize,
      0xedbe6c,
      5,
    );
  }
  // Two cut halves of a marinated egg. The smaller domes are the jammy yolks.
  for (let i = 0; i < 2; i++) {
    const u = x - 0.053 + i * 0.041,
      v = z + 0.029 + 0.022 * i;
    const tilt = [0.31, i * 0.44, -0.16];
    orb(u, 0.97, v, [0.042, 0.033, 0.059], 0xae6332, 5, tilt);
    orb(u, 0.978, v + 0.003, [0.041, 0.014, 0.057], 0xffefcf, 5, tilt);
    orb(u + 0.001, 0.984, v + 0.009, [0.029, 0.01, 0.032], 0xff7a03, 6, tilt);
  }
  // Chashu spirals on the right, two curled strips of nori at the back.
  for (let i = 0; i < 2; i++) {
    const u = x + 0.051 - i * 0.015,
      v = z - 0.031 + i * 0.043;
    const tilt = [-Math.PI / 2 + 0.122, 0, 0.3 + i];
    const slice = new T.CircleGeometry(0.032, 36);
    add(slice, u, 0.976 + i * 0.005, v, [1.091, 1.076, 1], 0xcb7548, 7, tilt);
    cyl(
      u,
      0.972 + i * 0.005,
      v,
      [0.067, 0.006, 0.064],
      0x8e3f1e,
      0,
      [0.122, 0, 0],
    );
    box(
      x - 0.056 + i * 0.041,
      1.001,
      z - 0.048 - i * 0.014,
      [0.046, 0.091, 0.001],
      0x28301c,
      10,
      [-0.3, -0.17 + i * 0.4, 0.26 - i * 0.32],
    );
  }
  // Naruto, scallion rings, fresh chilli threads.
  const pink = new T.Vector3(0.288, 0.983, 0.322);
  cyl(pink.x, 0.98, pink.z, [0.034, 0.006, 0.034], ecru, 5);
  const spiral = [];
  for (let j = 0; j <= 48; j++) {
    const r = j * 0.000286,
      a = j * 0.362;
    spiral.push(
      new T.Vector3(
        pink.x + r * Math.sin(a),
        pink.y + 0.00028,
        pink.z + r * Math.cos(a),
      ),
    );
  }
  add(
    new T.TubeGeometry(new T.CatmullRomCurve3(spiral), 60, 0.00142, 5, false),
    0,
    0,
    0,
    oneSize,
    0xff6497,
  );
  const scallion = new T.TorusGeometry(0.0036, 0.00087, 4, 9);
  for (let j = 0; j < 70; j++) {
    const a = 2.4 * j,
      r = 0.0037 * Math.sqrt(j);
    add(
      scallion,
      x + r * Math.cos(a),
      0.993 - r * 0.58 + 0.003 * Math.sin(j),
      z - 0.013 + r * Math.sin(a),
      oneSize,
      j % 4 ? 0x58a122 : 0xd9e67a,
      0,
      [1.57 + 0.73 * Math.sin(j), 0.25, j],
    );
  }
  for (let i = 0; i < 8; i++) {
    box(
      x + i * 0.0007,
      0.995 + 0.001 * Math.sin(i),
      z - 0.013,
      [0.026, 0.00063, 0.00064],
      0xc31b04,
      0,
      [0.15, i * 0.37, 0.12],
    );
  }
  const stick = new T.CylinderGeometry(0.0035, 0.0017, 0.221, 8);
  for (let i = 0; i < 2; i++) {
    add(
      stick,
      0.32,
      0.908,
      0.466 + i * 0.008,
      oneSize,
      0x46100b,
      5,
      [0, 0, -1.59],
    );
    cyl(
      0.407,
      0.91,
      0.466 + i * 0.008,
      [0.0068, 0.004, 0.0068],
      0xd68725,
      2,
      [0, 0, -1.59],
    );
  }
  box(0.27, 0.903, 0.47, [0.014, 0.006, 0.034], 0xc83416, 5);
  // Lacquer soup spoon, neck and bowl.
  orb(0.492, 0.912, 0.367, [0.04, 0.021, 0.065], 0x1e0f0b, 5);
  box(0.493, 0.925, 0.282, [0.013, 0.007, 0.137], 0x1e0f0b, 5, [0.16, 0, 0]);
  orb(0.492, 0.915, 0.366, [0.037, 0.018, 0.062], 0xa62410, 5);
  wheel(
    0.128,
    0.9,
    0.385,
    [
      [0.028, 0],
      [0.029, 0.004],
      [0.035, 0.068],
      [0.034, 0.07],
      [0.032, 0.069],
      [0.026, 0.01],
      [0, 0.01],
    ],
    0x235065,
    8,
  );
  wheel(
    0.128,
    0.9,
    0.385,
    [
      [0.032, 0.056],
      [0.034, 0.061],
    ],
    ecru,
    5,
  );
}
const oneSize = [1, 1, 1];

function kitchen({ box, cyl, wheel, sign }, dish, dressed) {
  const iron = 0x202129,
    steel = 0x748185,
    cedar = 0x974422,
    night = 0x0d1523,
    straw = 0xf1c277,
    red = 0xb31307,
    clay = 0xffebc8;
  box(0, 0.852, 0.238, [4.7, 0.096, 0.686], 0xb96328, 1);
  box(0, 0.42, 0.242, [4.72, 0.826, 0.42], 0x592714, 1);
  box(0, 0.82, 0.578, [4.7, 0.024, 0.021], 0x673016, 1);
  box(0, 0.962, -0.045, [4.7, 0.125, 0.11], 0x864221, 1);
  box(0, 1.036, -0.055, [4.7, 0.031, 0.173], cedar, 1);
  box(0, 0.695, -0.89, [4.7, 0.24, 0.895], steel, 2);
  box(0, 1.5, -1.34, [4.7, 3, 0.1], 0x7f9b9d, 9);
  box(0, 1.98, -0.886, [4.7, 0.38, 0.815], 0x4a5353, 2);
  box(0, 1.775, -0.491, [3.98, 0.03, 0.046], 0xffda8d, 3);
  box(0, 2.77, 0.5, [4.71, 0.12, 6], 0x453132, 1);
  box(0, 0, 0.5, [4.71, 0.04, 6], 0x4f4747, 9);
  for (const s of [-1, 1]) {
    box(s * 2.35, 1.46, 1, [0.1, 3, 5], cedar, 1);
    box(s * 1.52, 1.46, 2.69, [1.55, 3, 0.13], 0x331814, 1);
    box(s * 0.748, 1.3, 2.69, [0.12, 2.8, 0.14], cedar, 1);
  }
  for (let i = 0; i < 16; i++) {
    box(i * 0.177 - 1.42, 2.091, -0.292, [0.163, 0.438, 0.013], cedar, 1);
    sign(i * 0.177 - 1.42, 2.091, -0.284, 0.154, 0.426, [
      0.002 + 0.125 * (i % 8),
      0.504,
      0.121,
      0.492,
    ]);
  }
  if (!dressed) sign(0.23, 1.528, -1.27, 1.52, 0.38, [0.01, 0.26, 0.98, 0.239]);
  // Pickles and small jars of tare by the noodle pass. Their metal bands
  // share the kitchen's warm reflections and lettering from the salt labels.
  for(let tier=0;tier<2;tier++){
    const y=1.058+tier*.318;
    box(1.76,y,-1.152,[.958,.036,.246],cedar,1);
    box(1.76,y+.022,-1.031,[.958,.011,.014],straw,2);
    for(let i=0;i<5;i++){
      const x=1.402+i*.179;
      const h=.143+.032*((i+tier)%3),r=.064;
      const dye=[0x4f270f,0x954020,0x305041,0xc18932,night][(i+2*tier)%5];
      wheel(x,y+.018,-1.151,[[r,0],[r,h-.019],[r-.009,h],[r-.009,h+.013]],dye,5,10);
      cyl(x,y+h+.036,-1.151,[.122,.023,.122],steel,2);
      sign(x,y+.094,-1.084,.055,.091,[(1+(i%3)*40)/1024,.172,.037,.075],clay);
    }
  }
  // Lacquered jars of preserved vegetables and dried shiitake. The labels
  // face the counter. Brass rails hold the jars clear of the boiling pots.
  for(const tier of [0,1]){
    const y=1.127+tier*.285;
    box(-1.73,y,-1.167,[1.011,.032,.224],cedar,1);
    box(-1.73,y-.019,-1.067,[.944,.008,.015],0xffc478,3);
    box(-1.73,y+.053,-1.055,[1.011,.008,.012],0xdbaa64,2);
    for(let i=0;i<6;i++){
      const x=-2.133+i*.16;
      const h=.159+.018*Math.sin(i+3*tier);
      const ink=[0x72432d,0x354734,0x472e1c,0xacc4b8][(i+tier)%4];
      wheel(x,y+.016,-1.17,[[.064,0],[.066,h*.66],[.043,h],[.043,h+.014]],ink,5,10);
      cyl(x,y+h+.036,-1.17,[.102,.024,.102],straw,1);
      box(x,y+.091,-1.103,[.051,.077,.003],clay,5);
      box(x,y+.111,-1.1,[.031,.016,.003],red,5);
      for(const dx of [-.01,0,.01])box(x+dx,y+.077,-1.1,[.005,.028,.002],night);
    }
  }
  // Steel rail, suspended ladles and stacks arranged for the different stations.
  cyl(0, 1.713, -0.53, [0.017, 4.52, 0.017], steel, 2, [0, 0, Math.PI * 0.5]);
  for (let i = 0; i < 6; i++) {
    const x = (i < 3 ? -0.63 : 1.04) + 0.114 * (i % 3);
    const length = 0.259 + 0.037 * Math.sin(1.7 * i);
    cyl(x, 1.711 - 0.5 * length, -0.528, [0.011, length, 0.011], steel, 2);
    cyl(x, 1.687, -0.528, [0.017, 0.064, 0.017], iron, 5);
    wheel(
      x,
      1.687 - length,
      -0.514,
      [
        [0.001, 0],
        [0.026, 0.007],
        [0.041, 0.026],
        [0.041, 0.032],
        [0.033, 0.031],
        [0.02, 0.016],
        [0.001, 0.008],
      ],
      steel,
      2,
      13,
    );
  }
  for (let i = -3; i <= 3; i++) {
    const u = i * 0.624 + 0.32;
    if (!dressed) box(u, 0.371, 0.594, [0.171, 0.034, 0.081], iron, 2);
    cyl(u, 0.322, 0.959, [0.075, 0.596, 0.075], steel, 2);
    cyl(u, 0.034, 0.959, [0.281, 0.04, 0.281], steel, 2);
    cyl(u, 0.64, 0.959, [0.307, 0.087, 0.307], 0x770807, 5);
    cyl(u, 0.055, 0.959, [0.22, 0.016, 0.22], iron);
    if (i > 1 || i < -1) cyl(u, 1.65, -0.908, [0.016, 0.512, 0.016], iron);
    if (i > 1 || i < -1)
      for (let i = 0; i < 6; i++)
        cyl(
          u + 0.014,
          1.474 + i * 0.032,
          -1.05,
          [0.215, 0.024, 0.215],
          iron,
          2,
        );
    cyl(u, 0.952, -0.721, [0.394, 0.284, 0.394], steel, 2);
    cyl(u, 1.094, -0.721, [0.416, 0.019, 0.416], 0xa6b8bf, 2);
    cyl(u, 1.105, -0.721, [0.388, 0.008, 0.388], 0x562b10);
    for (const sign of [-1, 1]) {
      box(u + sign * 0.214, 1.051, -0.721, [0.062, 0.018, 0.038], iron, 2);
      box(u + sign * 0.238, 1.035, -0.721, [0.016, 0.031, 0.038], steel, 2);
    }
    const plates = [4, 3, 7, 5, 4, 7, 3][i + 3];
    for (let j = 0; j < plates; j++) {
      const v =
        u + 0.124 + 0.058 * Math.sin(i * 1.52) + 0.004 * Math.sin(3.2 * j);
      wheel(
        v,
        1.0515 + 0.025 * j,
        -0.046,
        [
          [0.042, 0],
          [0.064, 0.029],
          [0.069, 0.043],
          [0.066, 0.045],
          [0.051, 0.012],
          [0.001, 0.012],
        ],
        clay,
        5,
        13,
      );
      cyl(v, 1.0945 + 0.025 * j, -0.046, [0.141, 0.003, 0.141], red, 5);
    }
    const a = u - 0.115;
    cyl(a, 0.977, 0.108, [0.092, 0.153, 0.092], 0x53221a, 13);
    for (let j = 0; j < (i === 0 ? 18 : 12); j++) {
      cyl(
        a + 0.029 * Math.cos(2.4 * j),
        1.09,
        0.108 + 0.028 * Math.sin(2.4 * j),
        [0.006, 0.155 + 0.018 * Math.sin(j), 0.006],
        straw,
        0,
        [0.1 * Math.sin(j), 0, 0.085 * Math.cos(j)],
      );
    }
    for (let j = 0; j < 3; j++) {
      if (dish && i === 0 && j < 2) continue;
      const x = u + 0.045 + j * 0.088;
      cyl(
        x,
        0.948,
        0.092,
        [0.069, 0.095, 0.069],
        j === 2 ? 0xa33009 : 0x240e08,
        5,
      );
      cyl(x, 1.005, 0.092, [0.072, 0.021, 0.072], j === 1 ? red : iron, 5);
      cyl(x, 1.022, 0.092, [0.031, 0.017, 0.031], iron, 5);
      cyl(x, 0.959, 0.092, [0.0695, 0.042, 0.0695], 0xd1ae7b, 12);
    }
  }
  for (const x of [-1.22, 0.24, 1.53]) {
    const hanging = x === 0.24 ? 20 : 0;
    cyl(x, 2.42, 0.201, [0.013, 1.11, 0.013], iron, hanging);
    wheel(
      x,
      1.82,
      0.201,
      [
        [0.174, 0],
        [0.177, 0.019],
        [0.071, 0.098],
        [0.055, 0.16],
        [0, 0.16],
      ],
      iron,
      2 + hanging,
    );
    cyl(x, 1.825, 0.201, [0.349, 0.019, 0.349], 0xffca74, 3 + hanging);
  }
  for (const x of [-1.71, 1.065]) {
    const z = 0.38;
    cyl(x, 2.24, z, [0.026, 0.86, 0.026], iron);
    for (let j = -13; j <= 13; j++) {
      const r = 0.331 - 0.105 * ((j * j) / 169);
      cyl(
        x,
        1.609 + j * 0.018,
        z,
        [r, 0.0181, r],
        j % 7 ? 0xef3004 : 0x92180a,
        11,
      );
    }
    for (const s of [-1, 1])
      cyl(x, 1.609 + s * 0.26, z, [0.226, 0.052, 0.226], iron, 5);
  }
  // Japanese meal-ticket machine beside the door.
  box(-1.06, 0.94, 1.406, [0.741, 1.84, 0.451], 0x91857c, 2);
  box(-1.06, 1.315, 1.64, [0.692, 1.036, 0.025], iron);
  sign(-1.06, 1.737, 1.66, 0.645, 0.085, [0.132, 0.171, 0.736, 0.077]);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 2; i++) {
      const x = -1.213 + i * 0.306,
        y = 1.558 - j * 0.113;
      box(x, y, 1.662, [0.295, 0.092, 0.032], steel, 2);
      box(x, y, 1.684, [0.276, 0.083, 0.01], j ? clay : 0xff5122, 3);
      sign(
        x,
        y,
        1.691,
        0.272,
        0.066,
        [i * 0.5 + .003, (1024 - 865 - j * 35 - 16) / 1024, .494, 32/1024],
        0xffffff,
      );
      box(x, y - 0.041, 1.69, [0.05, 0.006, 0.003], 0xffb03f, 3);
    }
  // Anodised perimeter rails, lock screws and metal cash return.
  for(const side of [-1,1]){
    box(-1.06+side*.336,1.317,1.661,[.008,1.01,.028],steel,2);
    box(-1.06+side*.324,1.327,1.664,[.003,.586,.005],0xc59961,2);
    for(const y of [.84,1.647,1.809]){
      const x=-1.06+side*.309;
      cyl(x,y,1.655,[.013,.009,.013],steel,2,[Math.PI/2,0,0]);
      box(x,y,1.660,[.008,.0018,.001],iron);
    }
  }
  for(const y of [1.672,1.8])box(-1.06,y,1.663,[.638,.005,.009],0xbd9149,2);
  for(let i=0;i<13;i++)box(-1.35+.013*i,.985,1.659,[.006,.025,.009],0x383633,2);
  box(-1.144, 0.899, 1.668, [0.237, 0.023, 0.02], steel, 2);
  box(-1.144, 0.882, 1.668, [0.184, 0.011, 0.02], 0x73dd4a, 3);
  cyl(-0.809, 0.898, 1.676, [0.095, 0.035, 0.095], steel, 2, [
    Math.PI / 2,
    0,
    0,
  ]);
  // One strip per key slides through the lip. The same price atlas and
  // selection mask also drive a second set of order tabs by the chef.
  for (let i=0;i<dishes.length;i++) {
    const row=Math.floor(i/2);
    const line=[(i%2)*.5+.003,(1024-865-row*35-16)/1024,.494,32/1024];
    sign(-1.144,.862,1.687,.183,.023,line,0xffffff,30+i);
    sign(.614,1.642,-.445,.181,.023,line,0xffffff,30+i);
  }
  box(.614,1.673,-.463,[.207,.034,.054],steel,2);
  box(.614,1.689,-.465,[.055,.052,.025],iron,5);
  box(.614,1.714,-.504,[.04,.018,.063],steel,2);
  box(-1.06, 0.663, 1.638, [0.313, 0.103, 0.015], iron);
  box(-1.06, 0.608, 1.654, [0.354, 0.016, 0.069], red, 5);
}
function vapour(time) {
  const jets = [
    [0.276, 0.969, 0.32, 0.16, 0.242],
    [0.313, 0.978, 0.36, 0.176, 0.216],
    [0.341, 0.974, 0.315, 0.174, 0.26],
    [0.363, 0.97, 0.347, 0.145, 0.212],
  ];
  for (let i = 0; i < 4; i++)
    jets.push([0.32 + (i - 1) * 0.624, 1.085, -0.697, 0.546, 0.65]);
  const plume = steamPlumes(time, jets, [0.994, 0.878, 0.804], 0.418);
  // Over dark nori and tiles, linear alpha blending gives the steam a much
  // brighter shoulder. Preserve its translucency through the offscreen pass.
  plume.onBeforeRender = (renderer) => {
    const offscreen = renderer.getRenderTarget();
    plume.material.uniforms.density.value = offscreen ? 0.206 : 0.418;
  };
  return plume;
}
function route(mobile) {
  const m = mobile;
  const keys = [
    [0, -0.116, 1.57, 3.54, -0.055, 1.255, 0.14, m ? 68 : 59],
    // Catch the master's bow before turning left to the ticket machine.
    [0.059, -0.166, 1.51, 2.982, 0.051, 1.429, -0.206, m ? 43 : 39],
    [0.098, -0.282, 1.437, 2.606, -0.112, 1.418, 0.232, m ? 42 : 37],
    [0.131, -0.397, 1.385, 2.444, -0.792, 1.388, 1.491, m ? 63 : 47],
    [0.16, -0.474, 1.316, 2.332, -1.06, 1.373, 1.676, m ? 76 : 51],
    [0.235, -0.386, 1.377, 1.865, -0.075, 1.226, 0.131, 55],
    [0.315, 0.012, 1.329, 1.242, 0.381, 1.021, 0.17, 51],
    [
      0.414,
      0.19,
      1.177,
      0.631,
      m ? 0.286 : 0.216,
      m ? 0.878 : 0.963,
      m ? 0.404 : 0.319,
      m ? 78 : 45,
    ],
    [
      0.54,
      0.318,
      1.175,
      0.595,
      m ? 0.32 : 0.256,
      m ? 0.9 : 0.963,
      m ? 0.401 : 0.33,
      m ? 82 : 42,
    ],
    [
      0.68,
      0.452,
      1.173,
      0.583,
      m ? 0.353 : 0.25,
      m ? 0.894 : 0.96,
      m ? 0.423 : 0.372,
      m ? 84 : 44,
    ],
    [0.748, 0.511, 1.205, 0.651, 0.296, 0.982, 0.368, m ? 74 : 45],
    [0.832, 0.552, 1.349, 1.133, m ? 0.32 : 0.613, 1.236, 0.165, m ? 62 : 53],
    [1, 0.144, 1.635, 3.453, 0.165, 1.234, 0.063, 62],
  ];
  return keys;
}
export async function hotaru(idle = () => Promise.resolve()) {
  const scene = new T.Scene(),
    batch = counter(),
    noise = grain(),
    time = { value: 0 };
  scene.background = new T.Color(0x171217);
  const greet = attendant(scene, time, noise, false);
  const caster = serviceContact(scene, "Hotaru master");
  const setPromise = dress(true, time, noise).catch(() => null);
  const dish = makeRamen(noise).catch(() => null);
  await idle();
  const [bowl, set] = await Promise.all([dish, setPromise]);
  if (set) scene.add(set);
  kitchen(batch, !!bowl, !!set);
  await idle();
  if (bowl) scene.add(bowl);
  else shoyu(batch);
  await idle();
  const pendant = { value: new T.Vector2(0, 1) };
  scene.add(new T.Mesh(batch.finish(), material(noise, caster.uniform, pendant)), vapour(time));
  const cameraPose = new Float32Array(7),
    tracks = [route(false), route(true)];
  function pose(camera, t, mobile, elapsed = 0) {
    const keys = tracks[+mobile];
    let i = 0;
    while (i < keys.length - 2 && keys[i + 1][0] < t) i++;
    const a = keys[i],
      b = keys[i + 1],
      before = keys[i - 1] || a,
      after = keys[i + 2] || b;
    const dx = b[0] - a[0],
      u = (t - a[0]) / dx;
    // Shape-preserving cubic. Stops at a change of direction, avoids
    // overshooting the close camera during the macro shot.
    const slope = (a, b) => (a * b <= 0 ? 0 : (2 * a * b) / (a + b));
    for (let j = 1; j <= 7; j++) {
      const d = (b[j] - a[j]) / dx;
      const l = i ? slope(d, (a[j] - before[j]) / (a[0] - before[0])) : d;
      const r =
        after === b ? d : slope(d, (after[j] - b[j]) / (after[0] - b[0]));
      cameraPose[j - 1] =
        a[j] +
        (b[j] - a[j]) * u * u * (3 - 2 * u) +
        dx * u * (1 - u) * ((1 - u) * l - u * r);
    }
    camera.position.fromArray(cameraPose);
    camera.lookAt(cameraPose[3], cameraPose[4], cameraPose[5]);
    camera.fov = cameraPose[6];
    camera.updateProjectionMatrix();
    time.value = elapsed;
    // Small pendulum, omega = sqrt(g / 1.15 m). The slow envelope keeps
    // its motion below 3 cm in the draught from the kitchen pass.
    const lean = (.016 + .008 * Math.sin(.62 * elapsed)) * Math.sin(2.92 * elapsed);
    pendant.value.set(Math.sin(lean), Math.cos(lean));
    greet(t);
    caster.pose();
  }
  return { scene, pose };
}
