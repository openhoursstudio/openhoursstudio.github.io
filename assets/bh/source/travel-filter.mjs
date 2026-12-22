// Resample the camera only. Native scrolling, links and hit targets stay
// with the browser. Short coasts bridge quantized 1px touchpad reversals.
export function sampleTravel(y, previous, dt, h, coarse) {
  const delta=y-previous, distance=Math.abs(delta);
  if(previous<0 || !(h>0) || !distance || dt<=0 ||
     distance>=(coarse?.48:.117)*h)return y;
  const interval=Math.min(52,dt);
  // Decay in milliseconds, not frames. Bound the spatial lag when a
  // finger flicks quickly. A small dead band stops the animation entirely.
  const tau=coarse?56:27;
  // Let direct movement take over progressively at high velocity. A
  // fast swipe should remain under the finger through a shop threshold.
  const speed=coarse?0:Math.min(1,Math.max(0,(distance/h-.023)/.021));
  const follow=speed*speed*(3-2*speed);
  const tail=(1-follow)*Math.min(distance*Math.exp(-interval/tau),h*(coarse?.27:.031));
  return tail<(coarse?.32:.044)?y:y-Math.sign(delta)*tail;
}
