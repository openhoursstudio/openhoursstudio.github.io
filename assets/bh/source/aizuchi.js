// Four beats from the recorded dialogue. Times are offsets from the
// audible onset of each line, never from a scroll mark or a looping take.
import { tableLine } from "./performance";

const uniform = () => ({ value: new Float32Array(4) });
function ramp(t, a, b) {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
function beat(t, a, b, c, d) {
  return ramp(t, a, b) - ramp(t, c, d);
}

export function createReactions() {
  // listen = nod (rad), cheek lift, brow, inclination (rad)
  // sight = look at cup, glance at lips, follow cup with head, glass gesture
  // dish = two eye leads followed by the two slower head turns
  const listenA = uniform(), listenB = uniform(), sightA = uniform(),
    sightB = uniform(), dish = uniform();
  const out = [listenA.value, listenB.value, sightA.value, sightB.value, dish.value];
  const target = out.map(() => new Float32Array(4));
  const [kei, nao, k, n, plate] = target;
  let previous;
  const release = new Float32Array(2);
  return {
    uniforms: { listenA, listenB, sightA, sightB, dish },
    pose(time, cheers, body, line = tableLine) {
      const delta = time - previous;
      if (delta === 0) return;
      previous = time;
      const reset = !(delta > 0 && delta < .32);
      // If a toast cuts off a glance, the eyes lead back immediately.
      // Ease the skull through the remaining rotation, avoiding a snap
      // from a full turn to the plate into the camera-facing pose.
      if (reset || cheers < 0) release.fill(0);
      else if (cheers < delta + .0001 && cheers < .32) {
        release[0] = dish.value[2];
        release[1] = dish.value[3];
      }
      const t = line.age, id = line.id;
      const toast = beat(cheers, 0, .28, 1.68, 2.31);
      const room = 1 - toast;
      for (let i = 0; i < target.length; ++i) target[i].fill(0);
      // Shoulders and cheeks follow the slow envelope. Never use raw
      // mouth aperture to drive an acknowledging nod on each vowel.
      const a = body.exchange.value[0], b = body.exchange.value[1];
      kei[3] = .019 * b - .008 * a;
      nao[3] = .022 * a - .009 * b;
      if (id === 3) {
        // 今日も、お疲れさま。 She catches the pause after 今日も.
        kei[1] = .19 * beat(t,.12,.38,1.53,2.02);
        kei[2] = .29 * beat(t,.06,.27,.42,.72);
        k[3] = .47 * beat(t,.18,.54,.71,1.27);
        n[1] = beat(t,.17,.26,.49,.59);
        nao[2] = .32 * beat(t,.25,.45,.6,.94);
        nao[0] = .098 * beat(t,.66,.87,.915,1.22)
               - .018 * beat(t,1.2,1.32,1.4,1.6);
        nao[1] = .39 * beat(t,.81,1.33,1.7,2.14);
      } else if (id === 4) {
        // ここは落ち着くね。 A quiet exhale, then one slow assent.
        kei[2] = .18 * beat(t,.3,.54,.71,1.13);
        kei[1] = .29 * beat(t,.4,.89,1.88,2.42);
        k[3] = .78 * beat(t,.23,.65,1.07,1.86);
        n[1] = .93 * beat(t,.45,.54,.82,.97);
        nao[3] += .018 * beat(t,.4,1.12,1.44,2.16);
        nao[0] = .129 * beat(t,1.43,1.72,1.79,2.21);
        nao[2] = -.19 * beat(t,1.4,1.68,1.79,2.1);
        nao[1] = .51 * beat(t,1,1.7,2.18,2.52);
      } else if (id === 5) {
        // うん、本当にね。 Nao nods on うん. Kei reacts to 本当に.
        nao[0] = .085 * beat(t,0,.21,.25,.51);
        nao[1] = .33 * beat(t,.15,.53,1.71,1.98);
        n[3] = .48 * beat(t,.2,.53,.72,1.28);
        k[1] = .77 * beat(t,.22,.3,.52,.65);
        kei[2] = .22 * beat(t,.52,.73,.88,1.14);
        kei[0] = .088 * beat(t,.85,1.04,1.09,1.37)
               + .041 * beat(t,1.32,1.46,1.48,1.74);
        kei[1] = .36 * beat(t,.73,1.33,1.72,2.02);
      } else if (id === 6) {
        // この卵焼き、おいしいよ。 First Nao, then Kei follows her
        // eyes to the actual plate. Both return before the invitation.
        plate[1] = beat(t,.17,.29,1.12,1.31);
        plate[3] = beat(t,.25,.76,1.22,1.82);
        plate[0] = beat(t,.66,.81,1.68,1.89);
        plate[2] = beat(t,.77,1.33,1.8,2.41);
        nao[2] = .42 * beat(t,.03,.21,.39,.6);
        nao[1] = .51 * beat(t,1.16,1.75,2.23,2.59);
        kei[2] = .34 * beat(t,.49,.73,.92,1.25);
        kei[3] += .035 * beat(t,.7,1.4,1.63,2.26);
        kei[1] = .34 * beat(t,1.66,2.18,2.41,2.66);
        kei[0] = .061 * beat(t,2.04,2.21,2.25,2.52);
      } else {
        // After the last line, the conversation stays silent. Staggered
        // rest breaks replace looping speech gestures on a long dwell.
        for (let i = 0; i < 2; ++i) {
          const v = i ? n : k;
          const at = (time + (i ? 3.65 : 0)) % (i ? 11.47 : 14.73);
          v[0] = beat(at,5.45,5.59,6.46,6.61);
          v[2] = beat(at,5.58,6.02,6.61,7.01);
          v[1] = .61 * beat(at,3.1,3.22,3.52,3.63);
        }
      }
      // Filter the offset only. This follows pauses without replaying a
      // backlog of events, and eases a toast interrupt out of any pose.
      const eye = reset ? 1 : -Math.expm1(-delta * 36);
      const face = reset ? 1 : -Math.expm1(-delta * 15);
      const muscle = reset ? 1 : -Math.expm1(-delta * 9);
      for (let j = 0; j < out.length; ++j) {
        const v = out[j], targetPose = target[j];
        for (let i = 0; i < 4; ++i) {
          if (j === 4 && i >= 2 && release[i-2] && cheers >= 0 && cheers < .46) {
            v[i] = release[i-2] * (1 - ramp(cheers, .014, .46));
            continue;
          }
          const speed = j >= 2 && i < 2 ? eye : i === 1 || i === 3 ? muscle : face;
          v[i] += (room * targetPose[i] - v[i]) * speed;
        }
      }
    },
  };
}
