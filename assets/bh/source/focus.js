import * as T from "three/src/Three.js";
import { fade } from "./route";

// The street, bar and product close-ups never need their negatives together.
// Reuse a single mip chain and depth texture. Door frames are composited later.
export function takingLens(renderer) {
  const film = new T.WebGLRenderTarget(1, 1, {
    colorSpace: T.SRGBColorSpace,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedShortType),
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const scene = new T.Scene();
  const uniforms = {
    image: { value: film.texture },
    depth: { value: film.depthTexture },
    pixel: { value: new T.Vector2() },
    optics: { value: new T.Vector4() },
    compact: { value: false },
    economy: { value: false },
    display: { value: false },
    lane: { value: false },
  };
  const screen = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: `
      varying vec2 uv0;
      void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,
      fragmentShader: `
      varying vec2 uv0;
      uniform sampler2D image,depth;
      uniform vec2 pixel;
      uniform vec4 optics;
      uniform bool compact,display,lane,economy;
      // Linear in diopters, so a change of focus has a consistent speed
      // between the counter and the far wall. Negative on the near side.
      float defocus(vec2 st){
        return 1.-optics.z*mix(optics.x,optics.y,texture2D(depth,st).r);
      }
      // Work on display values once, after the room's authored response.
      // Keep practical whites and warm skin while dropping the grey pedestal
      // between the sign and the door. Same response on compact and eco modes.
      vec3 printLight(vec3 c){
        float l=dot(c,vec3(.2126,.7152,.0722));
        float low=1.-smoothstep(.07,.53,l);
        vec2 st=uv0-.5;
        float falloff=1.-dot(st,st)*(lane?.38:.255);
        float toe=lane?.073:.046;
        vec3 shade=mix(vec3(.64,.90,1.04),vec3(.90,.99,1.),smoothstep(.03,.19,l));
        vec3 wash=mix(vec3(1.),shade,low*.68);
        vec3 ink=(c-toe*low)*wash;
        ink=ink*(1.+.072*smoothstep(.19,.62,l))+vec3(.011,.024,.038)*low;
        return clamp(ink*mix(falloff,1.,smoothstep(.45,.97,l)),0.,1.);
      }
      void main(){
        vec3 clean=textureLod(image,uv0,0.).rgb;
        if(economy){
          vec4 base=vec4(max(clean,vec3(0.)),1.);
          gl_FragColor=vec4(printLight(display?base.rgb:sRGBTransferOETF(base).rgb),1.);
          return;
        }
        float delta=defocus(uv0);
        float radius=min(1.,max(0.,abs(delta)-.087)*1.48)*optics.w;
        // Suppress sub-pixel glints on wet edges without blurring the
        // rest of a label. Reuse the film mip chain instead of MSAA targets.
        float edge=smoothstep(.03,.24,fwidth(delta));
        float energy=fwidth(dot(clean,vec3(.2126,.7152,.0722)));
        float aa=min(.56,.41*edge+.29*smoothstep(.134,.46,energy));
        vec3 col=mix(clean,textureLod(image,uv0,1.).rgb,aa);
        if(radius>.48){
          // Use the prefiltered cone for large offsets. Reject nearer,
          // sharply focused silhouettes rather than smearing them into light.
          float level=max(0.,log2(max(radius,1.))-(compact?1.12:1.55));
          vec3 sum=textureLod(image,uv0,level).rgb;
          float norm=1.;
          for(int i=0;i<12;i++){
            if(compact && i>=5)break;
            float k=float(i)+.5;
            vec2 iris=vec2(cos(2.39996323*k),sin(2.39996323*k))*sqrt(k/(compact?5.:12.));
            vec2 st=uv0+pixel*radius*iris;
            float other=defocus(st);
            float mask=smoothstep(.04,.31,abs(other));
            float keep=delta>0.?smoothstep(.0,.22,other):mix(.15,1.,mask);
            vec3 c=textureLod(image,st,level).rgb;
            vec3 meter=min(c,vec3(1.65));
            float w=keep*(1.+dot(meter*meter,vec3(2.65,2.38,1.26)));
            sum+=c*w; norm+=w;
          }
          col=mix(col,sum/norm,smoothstep(.48,1.65,radius));
        }
        if(lane){
          // Soft spill around bright paper and tube lights from the
          // existing linear mip pyramid. No feedback across a reverse
          // scroll. Do not pick up lettering or overlay UI as a source.
          float level=log2(.019/max(pixel.x,pixel.y));
          vec3 veil=textureLod(image,uv0,max(1.,level)).rgb;
          if(!compact)veil=mix(veil,textureLod(image,uv0,level+1.38).rgb,.34);
          float hot=max(veil.r,max(veil.g,veil.b));
          float scatter=smoothstep(.16,.88,hot)*.096;
          vec3 key=min(veil,vec3(2.4))*vec3(1.12,.89,.76);
          float luma=dot(col,vec3(.213,.715,.072));
          vec2 axis=uv0-.5;
          float aperture=1.-.19*dot(axis,axis);
          // Protect wet midtones. Keep the blacks cool while rolling
          // highlights toward warm paper rather than clipping one channel.
          float toe=smoothstep(.009,.24,luma);
          col*=aperture*mix(.779,1.154,toe);
          col+=scatter*key*(1.-min(col,vec3(1.)));
          col=col/(1.+.225*max(vec3(0.),col-.36));
        }
        // Kaede has an authored display response. The other sets provide
        // linear radiance, including the wet street's secondary reflections.
        vec3 shoulder=max(vec3(0.),col-.79);
        col-=shoulder*shoulder/(.229+shoulder);
        if(!display)col=sRGBTransferOETF(vec4(max(col,vec3(0.)),1.)).rgb;
        gl_FragColor=vec4(printLight(col),1.);
      }`,
    }),
  );
  screen.frustumCulled = false;
  scene.add(screen);
  const el = renderer.domElement;
  const forward = new T.Vector3(),
    subject = new T.Vector3();
  function mark(camera, x, y, z) {
    camera.getWorldDirection(forward);
    return Math.max(
      0.09,
      subject.set(x, y, z).sub(camera.position).dot(forward),
    );
  }
  function draw(set, camera, focus, stop, display = false) {
    // Switching to the default framebuffer would relink the street's
    // materials mid-gesture. Keep the warm shaders, skip the lens taps.
    uniforms.economy.value = el.dataset.quality === "eco";
    const compact = uniforms.compact.value;
    const pixels = Math.min(
      compact ? 4.1 : 15.5,
      (compact ? 0.0058 : 0.0092) * Math.min(film.width, film.height),
    );
    uniforms.display.value = display;
    uniforms.optics.value.set(
      1 / camera.near,
      1 / camera.far,
      focus,
      stop * pixels,
    );
    try {
      renderer.setRenderTarget(film);
      renderer.render(set, camera);
    } finally {
      renderer.setRenderTarget(null);
    }
    renderer.render(scene, camera);
  }
  const rack = (d1, d2, t) => 1 / ((1 - t) / d1 + t / d2);
  return {
    film,
    warm: (camera) => renderer.compileAsync(scene, camera),
    resize(w, h, compact) {
      // Half-float protects practicals above 1.0 during the blur. The
      // compact path and devices missing renderable floats keep RGBA8.
      const hdr = !compact && w*h <= 2600000 &&
        renderer.extensions.has("EXT_color_buffer_float");
      const type = hdr ? T.HalfFloatType : T.UnsignedByteType;
      if (type !== film.texture.type) {
        film.dispose();
        film.texture.type = type;
        film.texture.colorSpace = hdr ? T.NoColorSpace : T.SRGBColorSpace;
      }
      film.setSize(w, h);
      uniforms.compact.value = compact;
      uniforms.pixel.value.set(1 / w, 1 / h);
    },
    street(set, camera, t, distance, stroll, life, feet, walker) {
      // Pull focus off the sign/reader when the passing person responds.
      // Both lanes run on wall time while the camera is driven by scroll.
      const wave = life?.greet ?? -1;
      let attention=0, face=distance;
      if(wave>0 && wave<2.45 && feet>=0 && feet<13.1){
        const {x,y,z}=walker;
        face=mark(camera,x,y+.104,z+.164);
        attention=fade(wave,0,.29)*(1-fade(wave,1.86,2.43))*
          fade(camera.position.z-z,.64,1.25)*(1-fade(face,7.,9.5));
      }
      uniforms.lane.value = true;
      if (stroll !== undefined) {
        // Keep both sides of the actual doorway sharp as it fills the view.
        const open = fade(stroll, 0.23, 0.39) * (1 - fade(stroll, 0.6, 0.736));
        draw(set, camera, rack(distance,face,attention), open * 0.43);
        return;
      }
      const vend = fade(t, 0.165, 0.265) * (1 - fade(t, 0.333, 0.425));
      const iron = fade(t, 0.36, 0.484) * (1 - fade(t, 0.505, 0.615));
      const lantern = fade(t, 0.573, 0.733) * (1 - fade(t, 0.805, 0.89));
      let focus = rack(distance, mark(camera, -1.92, 1.41, 2.76), vend);
      focus = rack(focus, mark(camera, 0.075, 0.016, 0.84), iron);
      focus = rack(focus, mark(camera, 1.33, 1.86, -4.59), lantern);
      // Hand the focus from the wet pavement to the phone, then to the
      // lantern. Only pull to the mark when its surface is actually loaded.
      const reader =
        renderer.domElement.dataset.message === "ready"
          ? fade(t, 0.547, 0.637) * (1 - fade(t, 0.664, 0.758))
          : 0;
      focus = rack(focus, mark(camera, 1.79, 1.515, -1.61), reader);
      const stop =
        (1 - 0.48 * reader) *
        fade(t, 0.075, 0.182) *
        (1 - fade(t, 0.816, 0.877)) *
        (0.29 + vend * 0.48 + iron * 0.51 + lantern * 0.74);
      draw(set, camera, rack(focus,face,attention), stop);
    },
    detail(set, camera, index, t) {
      uniforms.lane.value = false;
      const lock = fade(t, 0.17, 0.42) * (1 - fade(t, 0.672, 0.88));
      let focus, aperture;
      if (index === 2) {
        focus = mark(camera, 0.317, 0.966, 0.335);
        const ticket = fade(t, 0.055, 0.148) * (1 - fade(t, 0.175, 0.247));
        focus = rack(focus, mark(camera, -1.034, 1.32, 1.69), ticket);
        aperture = 0.83 * lock + 0.55 * ticket;
      } else if (index === 4) {
        focus = mark(camera, 0, 0.062, 0);
        aperture = lock * 0.93;
      } else if (index === 6) {
        focus = mark(camera, 0, 0.329, 0.092);
        aperture = lock;
      } else if (index === 8) {
        focus = mark(camera, 0, 0.09, 0);
        aperture = lock * 0.82;
      } else {
        // The last booth has an optical background of its own.
        renderer.render(set, camera);
        return;
      }
      const portrait=set.userData.portrait;
      if(portrait>0) {
        focus=rack(focus,mark(camera,0,.718,index===6?-.749:-.639),portrait);
        aperture+=(.57-aperture)*portrait;
      }
      const peek=set.userData.exhibit;
      if(peek>0) {
        const d=index===6?mark(camera,.291,.15,-.018):mark(camera,.347,.032,.339);
        focus=rack(focus,d,peek);
        aperture+=(.71-aperture)*peek;
      }
      draw(set, camera, focus, aperture, index === 4);
    },
  };
}
