// Secondary facial actions on the registered head. The jaw aperture, lip
// closure, gaze and blink each have a single owner in counter-face.js.
// Coordinates are in the unmirrored actor's local frame. Use the room clock
// only for a short attention beat and a slight left/right preference shift.
export const facialActions = `
// Shorten only the exposed cervical column. Anchor the base in the
// garment. Move the whole cranium (including hair and dental islands)
// together, independent of the audio clock and the direction of gaze.
void seatSkull(inout vec3 p,bool neck,float id,float height){
  float drop=id==0.?.020:id==1.?.018:id==2.?.020:id==3.?.007:-.003;
  float rack=neck?smoothstep(1.348,1.458,height):1.;
  if(neck){
    float bell=smoothstep(1.342,1.399,height)*(1.-smoothstep(1.41,1.46,height));
    // Ease the sides down into the collar. Keep both attachment
    // rings fixed and avoid the straight tube silhouette on the turn.
    // Taper only above the stand, so the base retains trapezius
    // volume when the torso and jaw turn in opposite directions.
    float turnIn=smoothstep(1.379,1.406,height);
    p.x*=1.+bell*(.019-(id==3.?.065:.042)*turnIn);
    p.z+=bell*(p.z-.079)*.036;
    p.y+=bell*(.0034-.006*smoothstep(.035,.132,p.z));
    p.z-=bell*.003;
  }
  p.y-=rack*drop;
}
float muscle(float x,float inner,float outer){
  return 1.-smoothstep(inner,outer,abs(x));
}
void facialAction(inout vec3 move,inout vec3 n,vec2 uv,vec4 speech,
                  vec4 mood,float id,float clockSec,float opening,vec2 look){
  float x=uv.x-.5;
  float d=abs(x);
  // The two exported lip banks are separated by two UV codes. Collapse
  // those codes onto the same coordinate as the stitched mouth perimeter.
  float v=abs(uv.y-.7)<.0006?.70:uv.y;
  if(d>.265||v<.28||v>.87)return;
  float side=sign(x);
  float bias=id<.5?.16:id<1.5?-.22:id<2.5?.11:id<3.5?.24:-.155;
  float smile=mood.w;
  float spread=speech.y*(1.-speech.w);
  float purse=speech.z*(1.-speech.w);
  float blink=mood.x;
  float favour=side*bias;

  // AU1/2: the inner brow responds to listening, the arch rises later
  // and favours one side. AU4 brings the medial ends together on a nod.
  if(v<.496){
    float beat=mod(clockSec+id*2.41,12.31);
    float cue=smoothstep(3.08,3.32,beat)*(1.-smoothstep(3.52,4.11,beat));
    float glance=smoothstep(.0012,.007,side*look.x);
    float attend=(cue*(.7+.3*side*sign(bias))+.62*glance)*(1.-blink)*(1.-opening);
    float root=muscle(d-.074,.01,.092);
    float arch=muscle(d-.151,.012,.087);
    float lift=max(0.,mood.z);
    float knit=max(0.,-mood.z)+.16*blink;
    float inner=(lift+.175*attend)*(1.-.55*favour)-knit;
    float outer=(lift*smoothstep(.0,.235,lift)+.095*attend)*(1.+1.71*favour);
    float level=.420-.011*arch;
    float height=muscle(v-level,.002,v<level?.122:.064);
    float raise=height*(.0059*root*inner+.0076*arch*outer);
    move.y+=raise;
    move.x+=side*height*(.0017*arch*outer-.0045*root*knit);
    move.z+=.00123*(root+arch)*height*(knit-.62*lift);
    // A shallow ridge travels with the muscle. No painted crease in repose.
    n.y+=raise*clamp((level-v)*1700.,-34.,34.);
    n.x+=side*.072*height*knit*root;
  }

  if(v<.495)return;
  float delight=smile*(1.+favour);
  float chin=muscle(d,.04,.155);
  // Orbicularis oculi and zygomaticus. Cheeks catch up to the mouth
  // corners as the smile settles. Ease out under a descending eyelid.
  float cheek=muscle(d-.139,.018,.111);
  float cheekLift=cheek*muscle(v-.592,.009,.077);
  float cheekDrive=delight*(.56+.44*smoothstep(.086,.64,smile))+.14*spread;
  float underEye=muscle(d-.123,.018,.071)*muscle(v-.535,.007,.032);
  float squeeze=(.78*cheekDrive+.35*mood.y)*(1.-blink);
  float turn=cheekLift*(cheekDrive-.18*opening);
  move.y+=.0052*turn+.00185*underEye*squeeze;
  move.z+=.00213*turn+.00117*underEye*squeeze;
  move.x+=side*.00112*turn;
  // The moving highlight follows the head-space slopes on both
  // sides of the cheek. Keep the lower lid edge on its calibrated arc.
  float roundness=id==1.?1.14:id==3.?1.09:.94;
  float slope=turn*roundness;
  move.z+=.00045*slope;
  n.x+=side*slope*clamp((d-.139)*2.7,-.114,.114);
  n.y+=slope*clamp((.588-v)*2.45,-.098,.098);
  n.y+=.054*squeeze*underEye*clamp((.543-v)*65.,-.5,.65);

  // Levator labii raises the alar base. The darker side of the fold
  // follows the corner of the mouth toward the cheek as it opens.
  float s=clamp((v-.59)*8.,0.,1.);
  float wing=muscle(d-.044,.006,.042)*muscle(v-.615,.009,.049);
  float levator=delight+.17*spread+.12*opening;
  move.x+=side*.00137*wing*(levator+.4*purse);
  move.y+=.0021*wing*levator;
  move.z+=.00085*wing*levator;
  float crease=d-(.054+.059*s+.009*delight);
  float bridge=muscle(v-.662,.019,.087)*muscle(crease,.001,.034);
  float fold=bridge*(.71*delight+.29*spread+.21*opening);
  move.z-=.00167*fold;
  n.x-=side*fold*clamp(crease*16.,-.22,.22);
  n.y-=.067*fold;

  // AU12/14: the dimpler pulls sideways while the stronger side smiles.
  // Keep the chin press well below both lip banks. No second jaw rotation.
  float corner=muscle(d-.085,.012,.071)*muscle(v-.70,.007,.066);
  float draw=delight*(1.-.63*purse);
  move.x+=side*.00192*corner*(draw+.24*spread);
  move.y+=.00445*corner*smile*favour;
  move.z-=.00116*corner*draw;
  float pad=chin*muscle(v-.772,.007,.05);
  float press=pad*(speech.w+.47*purse);
  move.y+=.00224*press;
  move.z+=.00273*press;
  n.y+=.085*press;
}
`;
