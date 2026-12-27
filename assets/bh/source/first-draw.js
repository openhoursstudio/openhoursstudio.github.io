import { Scene, WebGLRenderTarget } from "three/src/Three.js";

// compileAsync can finish before ANGLE has actually specialized the draw or
// uploaded buffers. Prime the same linear target variant, away from the
// live canvas. Never hold a target across an await or advance scene time.
export function primeDraw(renderer, scene, camera, film, targetScene) {
  if (renderer.getContext().isContextLost()) return;
  const before = renderer.getRenderTarget();
  const scratch = new WebGLRenderTarget(16, 16, {
    type: film.texture.type,
    colorSpace: film.texture.colorSpace,
  });
  const visible = scene.visible, cull = scene.frustumCulled;
  const range = scene.geometry?.drawRange;
  const count = range?.count, start = range?.start;
  const beforeRender = scene.onBeforeRender;
  try {
    scene.visible = true;
    if (scene.isMesh) scene.frustumCulled = false;
    // A mesh can store several alternative LODs in one index buffer.
    // Upload it once, but specialize the program on just one triangle.
    // The pair chooses a fresh range inside the draw hook.
    if (range && scene.isMesh) scene.onBeforeRender = function (...args) {
      beforeRender.apply(this, args);
      if (!range.count) range.start = 0;
      range.count = 3;
    };
    renderer.setRenderTarget(scratch);
    // Match compileAsync's target. Rendering a bare mesh without the
    // street lights and fog can silently link another copy of its shader.
    if (targetScene && scene.isMesh && !scene.parent) {
      const room = new Scene();
      room.fog = targetScene.fog;
      for (const light of targetScene.children)
        if (light.isLight) room.add(light.clone());
      room.add(scene);
      try { renderer.render(room, camera); }
      finally { room.remove(scene); }
    } else renderer.render(scene, camera);
  } finally {
    if (range && scene.isMesh) {
      scene.onBeforeRender = beforeRender;
      range.start = start;
      range.count = count;
    }
    scene.frustumCulled = cull;
    scene.visible = visible;
    renderer.setRenderTarget(before);
    scratch.dispose();
  }
}
