// Registered landmarks in millimetres. Same Y-up frame as articulate().
// Measured between the two lid margins on the five SCN1 plates. The
// torso of the second regular is compressed and mirrored in the file.
// pupil X, Y, Z, mm per U, mm per V after release, canthal tilt, lip volume
const fits = [
  [31.36, 6.05, 74.4, 277, 255, .038, .95],
  [32.06, 1.77, 75.8, 278, 299, .039, .65],
  [31.72, 1.87, 76.9, 281, 281, .012, .79],
  [31.04,-6.15, 77.8, 264, 274, .051, .85],
  [30.08,-6.09, 77.2, 257, 274, .074, 1],
];
function bell(x) {
  const y=Math.min(1,Math.abs(x));
  return (1-y)*(1-y)*(1+2*y);
}

// Sculpt shared rings once after subdivision, before the upload. No
// extra edge splits or per-frame CPU updates. The hair, open corners,
// oral seam and oral insert keep their original registered positions.
export function fitTissue(pos,normal,rig,tint,role){
  const seat=role===1;
  for(let i=0;i<rig.length/2;i++){
    if(rig[2*i+1]!==10)continue;
    const v=tint[i*4+1]*16+(tint[i*4+2]&15);
    if(v<1870||v>3040||(v>2240&&v<2630))continue;
    const u=tint[i*4]*16+(tint[i*4+2]>>4);
    const side=u<2048?-1:1;
    const d=Math.abs(u-2047.5);
    const mirror=seat && rig[2*i]>=16;
    const id=mirror?3:role;
    const fit=fits[id];
    const X=i*3+(seat?2:0),Y=i*3+1,Z=i*3+(seat?0:2);
    const sign=mirror?-1:1, scale=mirror?.93:1;
    let nx=normal[X]/127,ny=normal[Y]/127,nz=normal[Z]/127*sign;
    if(v<2240){
      // Reconstruct the cornea's convex centre instead of projecting
      // across the inward dent on the middle row of the raw scan.
      const du=(d-511.5)/4095, dv=(v-2048)/4095;
      const width=bell(Math.max(0,Math.abs(du)-.018)/.036);
      if(!width)continue;
      const x=du*fit[3], y=dv*fit[4];
      const blend=width*bell(Math.max(0,Math.abs(dv)-.01)/.016);
      const goalX=side*(fit[0]+x)*.001+(seat?(mirror?.95:.915):0);
      const goalY=.764+scale*(.744+.001*(fit[1]+fit[5]*x-.009*x*x-y));
      const goalZ=(seat?(mirror?2.255:1.353):0)+
        sign*(.099+.001*(fit[2]-.083*x-.031*x*x-.038*y*y));
      pos[X]+=blend*(goalX-pos[X]);
      pos[Y]+=blend*(goalY-pos[Y]);
      pos[Z]+=blend*(goalZ-pos[Z]);
      // Rolled upper edge, shadowed crease and lower tarsal pad.
      const upper=bell((v-1995)/(v<1995?39:20)), fold=bell((v-1948)/43);
      const lower=bell((v-2113)/(v<2113?25:44)), pad=bell((v-2170)/58);
      pos[Z]+=sign*.001*width*(.69*upper-.49*fold+.46*lower-.25*pad);
      nx+=blend*(side*(.083+.062*x)-nx);
      ny+=blend*(-.076*y-ny)+width*(.22*upper-.14*fold+.18*lower-.094*pad);
      nz+=blend*(1-nz);
    }else{
      // Two peaks in the vermilion border and paired lower cushions.
      // Stop the raised rim above and below the welded speech seam.
      const reach=bell(d/330)*fit[6];
      if(!reach||v===2866||v===2868)continue;
      const peak=bell((d-84)/85), tubercle=bell(d/90);
      const upper=bell((v-2806)/60), edge=bell((v-2777)/52);
      const low=bell((v-2918)/50), turn=bell((v-2961)/65);
      const bow=.76*peak-.32*tubercle;
      const bulge=reach*((.84+.5*peak)*upper+.52*tubercle*bell((v-2836)/30)+
                         (1.32+.34*peak)*low-.46*turn);
      pos[Y]+=.001*scale*reach*(bow*edge-.39*low);
      pos[Z]+=.001*sign*bulge;
      nx+=side*.087*bulge;
      ny+=reach*(.19*edge-.17*bell((v-2836)/30)+
                 .235*bell((v-2896)/28)-.13*turn);
    }
    const k=127/Math.sqrt(nx*nx+ny*ny+nz*nz);
    normal[X]=Math.round(k*nx);
    normal[Y]=Math.round(k*ny);
    normal[Z]=Math.round(k*nz*sign);
  }
}
