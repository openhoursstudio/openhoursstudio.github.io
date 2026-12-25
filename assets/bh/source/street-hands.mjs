import { wave, wrap } from "./street-hands-data.mjs";

// The web at each knuckle is welded, so assign the shared vertices to
// the palm. Each finger then has six 8-point loops and a terminal point.
// The thumb starts at its saddle. The unused blue byte holds a 3-bit
// loop and the digit id. The original reflected mesh keeps its albedo.
function phalanx(i) {
  if (i >= 319) return 32 + ((i - 319) >> 3);
  if (i >= 225 || i === 0 || (i - 1) % 56 < 7) return 0;
  return (i >> 3) + Math.floor((i - 1) / 56);
}

// Bind the two welded Blender hands in existing skin slots after silhouette
// subdivision. Reflection vertices are pinned: their topology is independent.
export function streetHands(mesh, firstClose) {
  const { skin, indices, xyz, normals, near } = mesh;
  const available = [];
  const pinned = new Uint8Array(skin.length / 4);
  for (let i = near; i < firstClose; i++) pinned[indices[i]] = 1;
  const hand = (v) =>
    skin[4 * v] === 9 ||
    (skin[4 * v] === 5 && (skin[4 * v + 1] === 218 || skin[4 * v + 1] === 237));
  let count = 0;
  for (let i = 0; i < near; i += 3) if (hand(indices[i])) count += 3;
  for (let i = 0; i < pinned.length; i++)
    if (hand(i) && !pinned[i]) available.push(i);
  if (count !== 4800 || available.length < 834) return mesh;

  const replacement = new Uint16Array(count);
  let cursor = 0;
  function bind(stream, base, n, joint) {
    const raw = atob(stream);
    const word = (i) => raw.charCodeAt(i) | (raw.charCodeAt(i + 1) << 8);
    for (let i = 0; i < n; i++) {
      const slot = available[base + i];
      for (let k = 0; k < 3; k++) {
        xyz[3 * slot + k] = ((word(9 * i + 2 * k) << 16) >> 16) / 12000;
        normals[3 * slot + k] = raw.charCodeAt(9 * i + 6 + k);
      }
      const nail = i >= 406;
      skin[4 * slot] = joint;
      skin[4 * slot + 1] = nail ? 237 : 218;
      skin[4 * slot + 2] = nail ? 183 : 151;
      skin[4 * slot + 3] = joint === 9 ? phalanx(i) : nail ? 152 : 119;
    }
    for (let i = 9 * n; i < raw.length; i += 2)
      replacement[cursor++] = available[base + word(i)];
  }
  bind(wave, 0, 368, 9);
  bind(wrap, 368, 466, 5);
  function replace(start, end) {
    let out = start;
    for (let i = start; i < end; i += 3) {
      if (hand(indices[i])) continue;
      indices[out++] = indices[i];
      indices[out++] = indices[i + 1];
      indices[out++] = indices[i + 2];
    }
    indices.set(replacement, out);
    return out + replacement.length;
  }
  replace(0, near);
  const end = replace(firstClose, indices.length);
  return {
    ...mesh,
    close: end - firstClose,
    indices: indices.subarray(0, end),
  };
}

// Model-space flexion follows the authored loops. All eight vertices on
// a section take the same transform. Work from the tip back to the palm,
// so the distal joint inherits the full motion of its parent.
export const handMotion = `
void fingerTurn(inout vec2 q,inout vec2 n,vec2 origin,float a){
  float c=cos(a),s=sin(a);
  mat2 r=mat2(c,s,-s,c);
  q=r*(q-origin)+origin;
  n=r*n;
}
void walkHand(inout vec3 p,inout vec3 n,float raise,float t,
              float stride,float day,float section){
  if(section>39.){ swingDigits(p,n,raise,t); return; }
  if(section==0.)return;
  float digit=floor(section*.125),row=section-8.*digit;
  float cycle=(t-.59)*(8.6-2.32*day);
  if(digit==4.){
    // The thumb opposes across the palm, trailing the index on release.
    float fold=mix(.81+.057*sin(stride-.36),.17+.053*sin(cycle-.82),raise);
    flexDigit(p,n,vec2(.743,-.056),fold*.28*smoothstep(1.,4.,row));
    fingerTurn(p.xz,n.xz,vec2(-.21,-.062),fold*.57*smoothstep(0.,2.,row));
    fingerTurn(p.xy,n.xy,vec2(-.21,.771),-fold*.244*smoothstep(0.,2.,row));
    return;
  }
  // The pinky starts higher and curls further than the index. The
  // index opens first. Delay the other fingers by a fraction of a beat.
  float u=1.-digit/3.;
  float opening=raise-.42*u*raise*(1.-raise);
  float trail=sin(cycle-.94*u-.22);
  float gravity=.059*sin(stride-.37-.35*u+.26*day);
  float relaxed=.73+.34*u+gravity;
  float hello=.128+.095*u+.059*trail+.044*day;
  float flex=mix(relaxed,hello,opening);
  // Bind coordinates in metres from the Blender web and bone lengths.
  vec4 bone=digit<.5 ? vec4(-.2757,.751,-.069,.056)
           :digit<1.5 ? vec4(-.2579,.746,-.0725,.070)
           :digit<2.5 ? vec4(-.2401,.743,-.073,.077)
                      : vec4(-.2223,.745,-.071,.070);
  float slope=digit<.5 ? .006 : digit<1.5 ? .003 : digit<2.5 ? .001 : 0.;
  vec2 root=bone.yz;
  vec2 ray=vec2(-bone.w,slope);
  // Bring the relaxed fingers together before curling. A final, global
  // fan would leave the distal joints flared even in a closed hand.
  float fan=digit<.5 ? .263 : digit<1.5 ? .077 : digit<2.5 ? -.052 : -.199;
  float spread=mix(1.,.139+.062*day+.064*trail,opening);
  fingerTurn(p.xy,n.xy,bone.xy,fan*spread*smoothstep(0.,1.3,row));
  // Blend rotations across the pairs of rings on either side of the
  // hinge. Keep the fingertip and nail bed together at full extension.
  float pip=smoothstep(.87,4.13,row);
  float dip=smoothstep(3.02,5.,row);
  flexDigit(p,n,root+.741*ray+vec2(0.,.0014),.343*flex*dip);
  flexDigit(p,n,root+.448*ray+vec2(0.,.002),.643*flex*pip);
  flexDigit(p,n,root,.437*flex*smoothstep(0.,1.45,row));
}

void carryGrip(inout vec3 p,inout vec3 n,float bow,float stride,float day){
  // The pad contacts below 3 mm and the heel are locked. The rest of
  // the fingers absorb small changes in the load transmitted by the pole.
  float u=(p.y-1.111)/.144;
  vec2 center=vec2(.188-.025*u,-.268+.032*u);
  float gap=length(p.xz-center)-(.016+.002*u);
  if(gap<=.003||gap>=.031)return;
  float softness=smoothstep(.003,.012,gap)*(1.-smoothstep(.021,.031,gap));
  float load=.19+.68*bow+.127*sin(stride-.36+day*.45);
  p.xz-=.032*load*softness*(p.xz-center);
  fingerTurn(p.xz,n.xz,center,softness*load*.038);
}
`;
