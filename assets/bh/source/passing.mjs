// A shallow lane change after the greeting. Parameterise by the same
// pausable, monotone foot clock as the gait. Neither scrolling back nor a
// moving camera can tow the walker sideways. Metres and seconds.
const speed=1.1, tau=Math.PI*2;
function phase(t,day){
  return Math.max(0,Math.min(1,(t-(day?.51:1.66))/(day?2.77:3.06)));
}
export function heading(t,day) {
  const u=phase(t,day);
  const slope=day?.73/2.77:-.48/3.06;
  return Math.asin(slope*(1-Math.cos(tau*u))/speed);
}
export function commuter(t, target, day=0) {
  const u=phase(t,day), delta=day?.73:-.48;
  const x=(day?.33:-.58)+delta*(u-Math.sin(tau*u)/tau);
  // Integrate the forward part of the stride. Eight-point Gaussian
  // quadrature avoids allocating a motion table or shortening a step.
  const span=day?2.77:3.06;
  const slope=delta/(span*speed);
  let loss=0;
  if(u>0){
    for(let i=0;i<8;i++){
      const dx=slope*(1-Math.cos(tau*u*abscissa[i]));
      loss+=weight[i]*(1-Math.sqrt(1-dx*dx));
    }
  }
  const z=(day?-14.05:-3.6)+speed*(t-u*span*loss);
  return target.set(x,day?1.49:1.42,z);
}
const abscissa=[.01985507175123,.10166676129319,.23723379504184,.40828267875218,
  .59171732124782,.76276620495816,.89833323870681,.98014492824877];
const weight=[.050614268145188,.111190517226687,.156853322938944,.181341891689181,
  .181341891689181,.156853322938944,.111190517226687,.050614268145188];
