// The root follows the animation exactly. Track two compliant tip modes
// per head in the local lateral/forward plane, then let each guide in the
// existing mesh sample a different blend of their responses. No per-fibre
// frame history, additional render targets or per-frame allocations.
export function locks() {
  const lag = new Float32Array(4), speed = new Float32Array(4);
  const output = { value: new Float32Array(4) };
  let last, x0, z0;
  // Exact damped spring solution for a linearly moving anchor over dt.
  // lag = tip - anchor, speed = d(tip)/dt. A constant anchor velocity
  // shifts the equilibrium by -2 * damping * velocity / stiffness.
  function advance(i, dt, dx, dz, damping, frequency) {
    const decay = Math.exp(-damping * dt);
    const c = decay * Math.cos(frequency * dt);
    const s = decay * Math.sin(frequency * dt) / frequency;
    const k = damping * damping + frequency * frequency;
    for (let j = i; j < i + 2; j++) {
      const rate = (j === i ? dx : dz) / dt;
      const eq = (-2 * damping * rate) / k;
      const y = lag[j] - eq, v = speed[j] - rate;
      lag[j] = eq + c * y + s * (v + damping * y);
      speed[j] = rate + c * v - s * (k * y + damping * v);
      output.value[j] = Math.tanh(3.2 * lag[j]);
    }
  }
  function pose(t, x, z) {
    if (t === last) return;
    const dt = t - last;
    if (dt > 0 && dt < .23) {
      advance(0, dt, x - x0, z - z0, 13, 19);
      advance(2, dt, x - x0, z - z0, 7.4, 12.5);
    } else {
      lag.fill(0);
      speed.fill(0);
      output.value.fill(0);
    }
    last = t;
    x0 = x;
    z0 = z;
  }
  return { pose, output };
}

export function staffLocks(body) {
  const hair = locks();
  body.uniforms.combA = body.uniforms.combB = hair.output;
  return (time, bow) => {
    const focus = body.uniforms.attention.value;
    const torso = body.uniforms.upperBody.value;
    hair.pose(time, focus[1] + torso[2] + bow.z, focus[0] + bow.y + bow.x);
  };
}
