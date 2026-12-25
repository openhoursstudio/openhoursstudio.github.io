// Allow a slow radio more time for detail plates, using same-origin timings.
// The static posters and order controls never wait on these optional files.
export function budget(timings) {
  let ms = 6800;
  for (const {duration, responseEnd} of timings) {
    if (responseEnd && Number.isFinite(duration))
      ms = Math.max(ms, Math.ceil(duration * 2 + 1600));
  }
  return Math.min(ms, 22000);
}

export async function fetchModel(url) {
  const traces = ["wagasa.bin", "plaza-mobile.webp", "plaza.webp", "stone.webp", "shop-atlas.webp",
    "plaza-mobile.avif", "plaza.avif", "shop-atlas.avif"]
    .flatMap(file => performance.getEntriesByName(
      new URL("assets/bh/" + file, document.baseURI).href, "resource"));
  const signal = globalThis.AbortSignal?.timeout?.(budget(traces));
  try {
    return await fetch(url, { signal });
  } catch (error) {
    // At most one transient connection retry within the original deadline.
    // HTTP errors, timeouts and invalid gzip streams keep the base material.
    if (!(error instanceof TypeError) || signal?.aborted || navigator.onLine === false)
      throw error;
    return fetch(url, { signal });
  }
}
