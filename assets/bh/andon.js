// The studio threshold owns no WebGL context. Wait for the opening shot and
// UI. Room geometry, music and the other shops keep their on-demand triggers.
(() => {
  const page = document.documentElement;
  const dialog = document.getElementById("andon");
  if (
    page.dataset.dusk !== "waiting" ||
    !dialog?.showModal ||
    location.hash ||
    scrollY > 1
  ) {
    delete page.dataset.dusk;
    dialog?.remove();
    return;
  }
  // Three planes of the city on rice paper. Draw the skyline once, then
  // refract that same plate in a narrow, low resolution strip of water.
  // Stop painting as soon as the curtains move, even on a stalled request.
  function river(air, lamp) {
    const make = (cls) => {
      const c = document.createElement("canvas");
      c.className = cls;
      air.prepend(c);
      return c;
    };
    const pool = make("andon-river"), sky = make("andon-sumida");
    const wash=pool.getContext("2d"), pen=sky.getContext("2d");
    if (!wash || !pen) return;
    const rail=document.createElement("i");
    rail.className="andon-rail";
    air.insertBefore(rail,pool);
    let seed, height, W, H, horizon, span, budget, last=0, frame;
    function light(){
      seed = (Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    }
    function line(x,y,x1,y1,color,weight=1) {
      pen.strokeStyle=color; pen.lineWidth=weight;
      pen.beginPath();pen.moveTo(x,y);pen.lineTo(x1,y1);pen.stroke();
    }
    function ember(x,y,r,col,a){
      const g = pen.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,col);g.addColorStop(.22,col+"bb");g.addColorStop(1,col+"00");
      pen.globalAlpha=a;pen.fillStyle=g;pen.fillRect(x-r,y-r,r*2,r*2);
      pen.globalAlpha=1;
    }
    function skyline() {
      const displayWidth=air.clientWidth, displayHeight=air.clientHeight;
      if(!displayWidth || !displayHeight) return;
      seed = 9842;
      const scale=Math.min(1680/displayWidth,1380/displayHeight,devicePixelRatio,1.75);
      W=sky.width=Math.round(displayWidth*scale);
      H=sky.height=Math.round(displayHeight*scale);
      budget=displayWidth<741 ? 72 : 98;
      pool.width=Math.min(900,W);pool.height=budget;
      horizon=H*.685; height=H-horizon;
      span=Math.min(W*.75,H*.84);
      // Three washes of sumi over an amber disc. Render these once at the
      // output pixel ratio. The brush marks are stable across frames.
      const moonY=H*(displayWidth>740?.41:.42), r=span*.365;
      const grad=pen.createRadialGradient(W/2,horizon,0,W/2,horizon,span*1.1);
      grad.addColorStop(0,"#ce704d");
      grad.addColorStop(.28,"#863838");
      grad.addColorStop(.55,"#194151");
      grad.addColorStop(1,"#04131a00");
      pen.fillStyle=grad;pen.fillRect(0,0,W,horizon);
      ember(W*.22,horizon-H*.13,span*.29,"#6ea7c1",.18);
      ember(W*.77,horizon-H*.12,span*.44,"#c27a5e",.18);
      pen.save();
      pen.translate(W/2,moonY);
      for (let i=0;i<3;i++){
        pen.beginPath();
        pen.arc(0,0,r*(1+.029*i),i===2?3.88:.22*i,Math.PI*(i===2?1.88:2));
        pen.strokeStyle=["#ffdb9799","#ffd79836","#ffd08e87"][i];
        pen.lineWidth=i===2?1.25:.72;pen.stroke();
      }
      pen.beginPath();pen.arc(0,0,r,0,Math.PI*2);pen.clip();
      const moon=pen.createLinearGradient(0,-r,0,r);
      moon.addColorStop(0,"#f1a173");moon.addColorStop(.42,"#d54932");
      moon.addColorStop(.81,"#8a2423");moon.addColorStop(1,"#501423");
      pen.fillStyle=moon;pen.fillRect(-r,-r,2*r,2*r);
      for(let i=0;i<440;i++){
        const y=(light()*2-1)*r, x=(light()*2-1)*r;
        line(x,y,x+(.1+light())*r,y,light()>.45?"#ffc87624":"#4e142512",.84);
      }
      // Diagonal ridges cut through the sunset like a woodblock print.
      for(let j=0;j<3;j++){
        pen.beginPath();pen.moveTo(-r,r);
        for(let i=0;i<148;i++){
          const x=(i/147*2-1);
          const y=.43+.119*j+.13*Math.sin(x*5-j*6.92)+.021*Math.sin(x*21+j)+light()*.022;
          pen.lineTo(x*r,y*r);
        }
        pen.lineTo(r,r);pen.closePath();
        pen.fillStyle=["#6f1c2a8a","#4a1323a3","#36102585"][j];pen.fill();
      }
      pen.restore();
      // Narrow bands of mist with a lit lower edge.
      for(let j=0;j<25;j++){
        const x=light()*W,y=moonY+r*(light()*1.47-.95);
        const width=r*(.25+.73*light());
        const ink=pen.createLinearGradient(x-width,y,x+width,y);
        ink.addColorStop(0,"#e9855200");ink.addColorStop(.46,"#f1ad722f");
        ink.addColorStop(1,"#cf675500");
        line(x-width,y,x+width,y,ink,.5+light()*r*.028);
      }
      for(let layer=0;layer<3;layer++){
        const unit=span*(.016+layer*.008);
        for(let x=-unit; x<W;){
          const width=Math.ceil(unit*(light()*1.34+.42));
          const edge=Math.abs(x/W-.5);
          const roof=horizon-Math.floor(unit*(.75+light()*3.8)*(.65+edge*2.7)+(2-layer)*.038*H);
          pen.fillStyle=["#184152","#0c2734","#051723"][layer];
          pen.globalAlpha=[.53,.81,1][layer];
          pen.fillRect(x,roof,width+1,horizon-roof+2);
          pen.fillRect(x+width*.24,roof-unit*.32,width*.4,unit*.34);
          if(light()<.37){
            line(x+width*.43,roof-unit*.31,x+width*.43,roof-unit*1.14,"#0d2530",1);
            ember(x+width*.43,roof-unit*1.14,1.8,"#ff6a44",.94);
          }
          for(let dx=2;dx<width-1;dx+=3+layer)
            for(let y=roof+3;y<horizon-1;y+=5+layer)
              if(light()>.74){
                pen.fillStyle=light()<.38?"#92e2ee":"#ffb571";
                pen.globalAlpha=light()*(.32+.25*layer);
                pen.fillRect(x+dx,y,1.5+layer*.35,1.55+layer*.4);
              }
          pen.globalAlpha=1;
          x+=width;
        }
      }
      // A tapered lattice tower, its viewing gallery and paired beacon.
      const X=W*(displayWidth>740?.206:.176), L=Math.min(H*.292,W*.307);
      for(const sign of [-1,1]){
        function tr(i){return X+sign*L*(.012+.155*(1-i)**3)}
        for(let i=0;i<28;i++){
          const a=i/28,b=(i+1)/28,y=horizon-a*L,v=horizon-b*L;
          line(tr(a),y,tr(b),v,"#e36942",1.3);
          line(tr(a),y,2*X-tr(b),v,"#f78a526d",.75);
        }
      }
      for(const [h,w] of [[.47,.07],[.82,.032]]){
        pen.fillStyle="#ffb57d";
        pen.fillRect(X-L*w,horizon-h*L,L*w*2,2);
        line(X,horizon-h*L,X,horizon-L*1.12,"#f29261",1.1);
      }
      ember(X,horizon-L*1.12,span*.012,"#ff5434",.98);
      // The waterline runs beneath a steel span and its lamps. Make the
      // piers and deck part of the same reflected plate as the buildings.
      const spanW=W*(displayWidth>740?.22:.32);
      const bridgeX=W*.88, deck=horizon-H*.026;
      const wave=(x)=>deck-H*.067*(1-(x/spanW)**2);
      for(let i=-22;i<22;i++){
        const x=i/22*spanW, x1=(i+1)/22*spanW;
        line(bridgeX+x,wave(x),bridgeX+x1,wave(x1),"#04131b",4.4);
        line(bridgeX+x,wave(x)-2,bridgeX+x1,wave(x1)-2,"#f8b970",1.3);
        if(i%2===0){
          line(bridgeX+x,wave(x),bridgeX+x,deck,"#030e16",1.3);
          ember(bridgeX+x,wave(x)-2,span*.008,"#fc9144",.65);
        }
        if(i%11===0)line(bridgeX+x,deck,bridgeX+x,horizon,"#030f17",span*.016);
      }
      line(bridgeX-spanW-H*.05,deck,W,deck,"#040e19",H*.01);
      line(bridgeX-spanW-H*.05,deck-H*.004,W,deck-H*.004,"#d78d4b",1);
      for(let x=bridgeX-spanW;x<W;x+=span*.027){
        const y=deck-H*.015;
        line(x,deck,x,y,"#030d17",1.5);
        ember(x,y,span*.011,"#ff9b4b",.73);
        line(x-1,y,x+1,y,"#ffe7b0",1.5);
      }
      for(let x=0;x<W;x+=2+light()*9) {
        const color=light()>.56?"#ffd096":"#93dcf7";
        ember(x,horizon-2,2+light()*4,color,.4+light()*.57);
      }
    }
    function reflect(t) {
      if(signal.aborted || dialog.classList.contains("opening"))return;
      frame=requestAnimationFrame(reflect);
      if(t-last<60 || !W || document.hidden)return;
      last=t;
      const w=pool.width,h=pool.height;
      wash.clearRect(0,0,w,h);
      const phase=t*.0022, cx=w*(.5+.014*H/W*Math.cos((t-begin)*.00116));
      const canReflect=lamp.complete && lamp.naturalWidth;
      for(let y=0;y<h;y++){
        const f=y/h, q=1/(.92+2.7*f);
        const offset=(Math.sin(y*1.95+phase)*1.6+Math.sin(y*4.29-phase*.8)+Math.sin(y*.78-phase*.71)*1.4)*(1+f*3.1);
        const src=horizon-height*f*.91+offset*.17;
        wash.globalAlpha=.83-.44*f;
        wash.drawImage(sky,0,src,W,2,offset-6,y,w+12,1);
        if(canReflect){
          const lw=Math.min(w*.6,w*H/W*.395)*(.76+f*.42);
          wash.globalAlpha=(.24+.54*q)*(.64+.33*Math.sin(y*4.68+phase));
          wash.drawImage(lamp,0,(1-f)*.82*lamp.naturalHeight,lamp.naturalWidth,3,cx-lw*.5+offset*2,y,lw,1);
        }
      }
      wash.globalAlpha=1;
    }
    skyline();
    frame=requestAnimationFrame(reflect);
    window.addEventListener("resize",skyline,{signal});
    signal.addEventListener("abort",()=>cancelAnimationFrame(frame),{once:true});
  }

  const life = new AbortController();
  const { signal } = life;
  const get = (s) => dialog.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const begin = performance.now();
  let end = false,
    finishTimer,
    counter,
    fade,
    release;
  function dismiss() {
    if (signal.aborted) return;
    life.abort();
    clearTimeout(finishTimer);
    clearTimeout(fade);
    clearTimeout(release);
    cancelAnimationFrame(counter);
    delete page.dataset.dusk;
    dialog.close();
    dialog.remove();
    document.dispatchEvent(new Event("bh:opened"));
    try {
      sessionStorage.setItem("bh-night", "seen");
    } catch {}
  }
  // Release even if a CDN stalls, a decoder is missing or a tab is restored.
  finishTimer = setTimeout(dismiss, 6500);
  try {
    const english = dialog.lang === "en";
    const line = get(".andon-label");
    const lamp = get("img");
    const air = get(".andon-air");
    const paper = get(".andon-paper");
    const bar = get(".andon-meter");
    const amount = get(".andon-count span");
    const fill = get(".andon-meter i");
    const status = [
      ["開店準備中", "Setting up"],
      ["灯りをともしています", "Lighting the street"],
      ["雨の音を待っています", "Waiting for rain"],
      ["開店しました", "Now open"],
    ];
    // Only completed work advances this count. Tween the visual readout,
    // with an independent, low-frequency announcement for assistive tech.
    let target = 0,
      shown = 0,
      phase = -1;
    const setPhase = (stage) => {
      if (stage === phase) return;
      phase = stage;
      line.textContent = status[stage][Number(english)];
    };
    setPhase(0);
    function display(n) {
      shown = n;
      setPhase(n < 38 ? 0 : n < 77 ? 1 : n < 100 ? 2 : 3);
      amount.textContent = String(n);
      fill.style.transform = "scaleX(" + n / 100 + ")";
    }
    function advance(weight) {
      if (signal.aborted || end) return;
      target += weight;
      bar.setAttribute("aria-valuenow", target);
      get(".andon-halo").style.opacity = 0.24 + target * 0.0076;
      if (lamp.hasAttribute("data-lit"))
        lamp.style.opacity = 0.58 + target * 0.0042;
      const old = shown;
      const start = performance.now();
      cancelAnimationFrame(counter);
      const count = (now) => {
        const d = Math.min(1, Math.max(0, (now - start) / (target === 100 ? 230 : 390)));
        display(Math.round(old + (target - old) * (1 - (1 - d) ** 3)));
        if (d < 1) counter = requestAnimationFrame(count);
      };
      counter = requestAnimationFrame(count);
      if (target === 100) {
        end = true;
        // The umbrella has painted and the street files are ready. Share
        // the end of the count with shader warm-up, without holding the
        // curtain for the renderer (GL may be unavailable).
        document.dispatchEvent(new Event("bh:prepared"));
        fade = setTimeout(
          () => {
            display(100);
            dialog.classList.add("opening");
            // Keep the reveal cue for a late controller or cached UI.
            document.dispatchEvent(new Event("bh:reveal"));
            release = setTimeout(() => {
              dismiss();
            }, 980);
          },
          Math.max(245, 1350 - (performance.now() - begin)),
        );
      }
    }
    dialog.addEventListener("cancel", dismiss, { signal });
    get(".andon-pass").addEventListener("click", dismiss, { signal });
    window.addEventListener("pagehide", dismiss, { signal });
    window.addEventListener("hashchange", dismiss, { signal });
    window.addEventListener(
      "scroll",
      () => {
        if (scrollY > 1) dismiss();
      },
      { signal, passive: true },
    );
    reduce.addEventListener("change", dismiss, { signal });
    if (reduce.matches) return dismiss();
    dialog.showModal();
    // Keyboard focus stays visible on Tab. Suppress only the automatic
    // focus ring from opening a modal on an otherwise untouched document.
    dialog.addEventListener(
      "keydown",
      () => {
        dialog.dataset.keys = "";
      },
      { signal, once: true },
    );
    page.dataset.dusk = "lit";
    get(".andon-time").textContent =
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()) + " JST";

    river(air,lamp);
    // Pools of distant light stay out of the central silhouette.
    for (let i = 0; i < (innerWidth < 720 ? 13 : 26); i++) {
      const mote = document.createElement("b");
      const size = 1.4 + ((i * 61) % 17) * 0.72;
      const x = ((i * 11) % 31) + (i % 2 ? 68 : 0);
      mote.style.cssText =
        "width:" +
        size +
        "px;height:" +
        size +
        "px;left:" +
        x +
        "%;top:" +
        (22 + ((i * 19) % 46)) +
        "%;opacity:" +
        (0.16 + (i % 5) * 0.08) +
        ";animation-delay:-" +
        i * 0.27 +
        "s;color:" +
        ["#e69861", "#80f1ff", "#fa4333"][i % 3];
      air.append(mote);
    }
    // Reuse the two sides of the actual maple from wagasa.bin. Bake one
    // micro canvas per pose, folded along the stem in CSS perspective. No
    // extra decoder, main-thread paint loop or WebGL context during startup.
    document.addEventListener(
      "bh:maple",
      ({ detail: attribute }) => {
        if (!paper.animate || dialog.classList.contains("opening")) return;
        const tris = attribute.array;
        const poses = [
          [16, 0.21, 33, 4900, 3.42],
          [86, 0.44, 37, 5500, 1.65],
          [72, 0.12, 19, 4560, 2.2],
          [23, 0.62, 21, 6200, 4.1],
          [64, 0.29, 10, 5900, 3.9],
          [9, 0.06, 13, 4200, 2.62],
        ];
        for (const [x, at, size, duration, spin] of poses.slice(
          0,
          innerWidth < 720 ? 4 : 6,
        )) {
          const leaflet = document.createElement("canvas");
          leaflet.width = leaflet.height = 120;
          const c = leaflet.getContext("2d");
          const a = Math.sin(spin),
            b = Math.cos(spin);
          c.translate(60, 67);
          c.lineWidth = 0.58;
          for (let k = 0; k < tris.length; k += 21) {
            const n = Math.abs(tris[k + 4] * b + tris[k + 3] * a);
            const light = Math.round(92 + 126 * n);
            c.fillStyle = c.strokeStyle =
              tris[k + 6] === 8
                ? "#ff9741"
                : "rgb(" + light + "," + Math.round(12 + 35 * n) + ",12)";
            c.beginPath();
            for (let t = k; t < k + 21; t += 7)
              c.lineTo((tris[t] * b - tris[t + 1] * a) * 65, tris[t + 2] * 62);
            c.closePath();
            c.fill();
            c.stroke();
          }
          leaflet.style.cssText =
            "position:absolute;top:-50px;left:" +
            x +
            "%;width:" +
            size +
            "px;height:" +
            size +
            "px;opacity:.82";
          air.append(leaflet);
          const dir = x < 50 ? 1 : -1;
          const frames = Array.from({ length: 31 }, (_, i) => {
            const u = i / 30;
            const yaw = 55 * Math.sin(u * 11 + spin);
            const side = 4 * dir * Math.sin(10 * u + spin) + (u - 0.5) * 8;
            return {
              transform:
                "perspective(220px) translate3d(" +
                side +
                "vw," +
                u * 115 +
                "svh," +
                22 * Math.sin(6 * u + spin) +
                "px) rotateZ(" +
                (spin * 56 + dir * u * 210) +
                "deg) rotateY(" +
                yaw +
                "deg) rotateX(" +
                (30 + 55 * Math.cos(8 * u + spin)) +
                "deg)",
            };
          });
          leaflet.animate(frames, {
            duration,
            delay: -at * duration,
            iterations: Infinity,
          });
        }
      },
      { signal, once: true },
    );
    // A small nudge, from the suspension point. The paper cannot detach
    // from the wire. Replace an unfinished impulse instead of stacking it.
    let impulse;
    function touch(e) {
      if (!paper.animate) return;
      if (e.type === "pointerenter" && e.pointerType !== "mouse") return;
      const sign = e.clientX < innerWidth / 2 ? 1 : -1;
      const current = getComputedStyle(paper).transform;
      impulse?.cancel();
      impulse = paper.animate(
        [
          current,
          "rotate(" + -4 * sign + "deg)",
          "rotate(" + 2.6 * sign + "deg)",
          "rotate(" + -1.3 * sign + "deg)",
          "rotate(0deg)",
        ].map((transform) => ({ transform, easing: "ease-in-out" })),
        { duration: 1850 },
      );
    }
    paper.addEventListener("pointerenter", touch, { signal });
    paper.addEventListener("pointerdown", touch, { signal });
    if (!lamp.hasAttribute("src")) lamp.src = "assets/bh/chouchin.webp";
    lamp.decode().then(() => {
      if (signal.aborted) return;
      lamp.dataset.lit = "true";
      advance(12);
    }, dismiss);
    const image = (name, weight) => {
      const asset = new Image();
      const file = "assets/bh/" + name + (innerWidth <= 720 ? "-mobile" : "");
      const avif = name === "plaza" && page.dataset.film === "avif";
      asset.src = file + (avif ? ".avif" : ".webp");
      asset.decode().catch((error) => {
        if (!avif || signal.aborted) throw error;
        page.dataset.film = "webp";
        asset.src = file + ".webp";
        return asset.decode();
      }).then(() => advance(weight), dismiss);
    };
    image(page.hasAttribute("data-plaza") || document.querySelector(".live-plaza") ? "plaza" : "gate", 37);
    Promise.all([
      document.fonts.load("800 16px BH"),
      document.fonts.load("12px Code"),
    ]).then(
      () => advance(9),
      () => advance(9),
    );
    // The weather renderer emits tether *after* rendering a complete frame.
    document.addEventListener("tether", () => advance(30), {
      signal,
      once: true,
      capture: true,
    });
    document.addEventListener("bh:still", dismiss, { signal });
    document.addEventListener("bh:foyer", () => advance(12), {
      signal,
      once: true,
    });
  } catch {
    dismiss();
  }
})();
