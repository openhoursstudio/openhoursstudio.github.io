import { relief } from "./table.mjs";

// A scalp vertex uses all three components, body skin never uses the hair
// program. Store near-field visibility and roughness in two free lanes there.
// The comb phase stays zero. No new attribute, texture or draw call.
export function fitSurface(geometry, role) {
  const part = relief[role];
  if (!part) return;
  const {rig, guide} = geometry.attributes;
  // Face subdivision appends vertices after the body. The near mesh has
  // the same rig signature as the close mesh but no extra face vertices.
  if ((geometry.userData.focus && rig.count !== part[0]) || !guide.normalized) return;
  const field = atob(part[2]), joints = rig.array;
  let hash = 0, count = 0;
  for (let i=0; i<rig.count; i++) {
    const tag = joints[i*2+1];
    if (tag !== 1 && tag < 32) continue;
    hash = (Math.imul(hash,31)+i*257+joints[i*2]*1024+tag) >>> 0;
    count++;
  }
  if (count !== field.length || hash !== part[1]) return;
  const values = guide.array;
  let j = 0;
  for (let i=0; i<rig.count; i++) {
    const tag = joints[i*2+1];
    if (tag !== 1 && tag < 32) continue;
    const value = field.charCodeAt(j++);
    values[3*i] = Math.round((value >>> 3) * (255/31));
    values[3*i+1] = Math.round((.30+(value & 7)*.05)*255);
  }
  const meta = geometry.userData;
  meta.contactPoints = count;
  if (meta.near) meta.nearShort = closeCut(geometry, meta.end, meta.nearShort, meta.near);
  if (meta.focus) meta.focusShort = closeCut(geometry, meta.focus, meta.focusShort, meta.focusFull);
}

// The older compact range culled every cropped lock on the close male
// heads. Group only hair and nail plates ahead of optional accessories.
// Move whole triangles in-place once before upload. Distant cuts stay put.
function closeCut(geometry, first, cut, end) {
  const idx=geometry.index.array, tags=geometry.attributes.rig.array;
  let next=first+cut;
  for (let i=next; i<first+end; i+=3) {
    const tag=tags[idx[i]*2+1];
    if (tag!==13 && tag<32) continue;
    if (i!==next) for (let k=0; k<3; k++) {
      const t=idx[next+k];
      idx[next+k]=idx[i+k];
      idx[i+k]=t;
    }
    next+=3;
  }
  return next-first;
}
