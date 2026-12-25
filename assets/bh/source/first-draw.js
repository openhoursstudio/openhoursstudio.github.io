import { WebGLRenderTarget } from "three/src/Three.js";

// compileAsync can finish before ANGLE has actually specialized the draw or
// uploaded buffers. Prime the same linear target variant, away from the
// live canvas. Never hold a target across an await or advance scene time.
export function primeDraw(renderer, scene, camera, film) {
  if (renderer.getContext().isContextLost()) return;
  const before = renderer.getRenderTarget();
  const scratch = new WebGLRenderTarget(16, 16, {
    type: film.texture.type,
    colorSpace: film.texture.colorSpace,
  });
  const visible = scene.visible, cull = scene.frustumCulled;
  const range = scene.geometry?.drawRange;
  const count = range?.count;
  try {
    scene.visible = true;
    if (scene.isMesh) scene.frustumCulled = false;
    if (count === 0) range.count = 3;
    renderer.setRenderTarget(scratch);
    renderer.render(scene, camera);
  } finally {
    if (range) range.count = count;
    scene.frustumCulled = cull;
    scene.visible = visible;
    renderer.setRenderTarget(before);
    scratch.dispose();
  }
}
