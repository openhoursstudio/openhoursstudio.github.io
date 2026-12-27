import * as T from "three/src/Three.js";

// Cast only on a completed click. Large, coplanar hit areas share the
// printed cabinet's transform, avoiding hundreds of mesh intersections.
export function shopTaps(canvas, camera, stage) {
  const point = new T.Vector3(),
    local = new T.Vector3(),
    lens = new T.Raycaster();
  const cabinet = new T.Vector3(-2.39, 0.148, 2.72);
  const normal = new T.Vector3(0.958016, 0, 0.286715);
  const front = new T.Plane().setFromNormalAndCoplanarPoint(
    normal,
    cabinet.clone().addScaledVector(normal, 0.483),
  );
  const tickets = new T.Plane(new T.Vector3(0, 0, 1), -1.691);
  const bowl = new T.Sphere(new T.Vector3(0.32, 0.969, 0.33), 0.117);
  const cup = new T.Sphere(new T.Vector3(0, 0.049, 0), 0.084);
  const send = (kind, id = 0) =>
    document.dispatchEvent(new CustomEvent("shop-" + kind, { detail: id }));
  document.addEventListener("click", (event) => {
    if (
      event.target.closest(
        "button,a,input,dialog,.shop-copy,.demo-handset,header,summary",
      ) ||
      !canvas.classList.contains("painted") ||
      !stage.closest(".night-run")
    )
      return;
    const box = canvas.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width,
      y = (event.clientY - box.top) / box.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    lens.setFromCamera({ x: x * 2 - 1, y: 1 - 2 * y }, camera);
    const ray = lens.ray;
    const t = +stage.dataset.travel,
      u = +stage.dataset.walk;
    if (t > 0.222 && t < 0.36 && ray.intersectPlane(front, point)) {
      local.copy(point).sub(cabinet);
      const i =
        Math.round((0.286715 * local.x - 0.958016 * local.z) / 0.109) + 4;
      const j = Math.floor((local.y - 0.958) / 0.291);
      if (i >= 0 && i < 9 && j >= 0 && j < 3)
        send("drink", 1 + ((j * 3 + Math.floor(i / 2)) % 4));
    } else if (u > 3.83 && u < 4.2 && ray.intersectPlane(tickets, point)) {
      const col = Math.round((point.x + 1.213) / 0.306),
        row = Math.round((1.558 - point.y) / 0.113);
      if (row >= 0 && row < 5 && col >= 0 && col < 2)
        send("dish", row * 2 + col);
    } else if (u > 4.44 && u < 5.55 && ray.intersectsSphere(bowl))
      send("queue");
    else if (u > 8.85 && u < 9.96 && ray.intersectsSphere(cup)) send("stamp");
    else if (u > 2.96 && u < 3.36 && x > 0.1 && x < 0.9) send("door", 1);
    else if (u > 7.38 && u < 7.76 && x > 0.1 && x < 0.9) send("door", 2);
    else if (u > 11.78 && u < 12.15) send("door", 3);
    else if (u > 16.12 && u < 16.51) send("door", 4);
    else if (
      u > 13.12 &&
      u < 14.26 &&
      ray.intersectsSphere(new T.Sphere(new T.Vector3(0, 0.37, 0), 0.24))
    )
      send("petal");
    else if (
      u > 17.55 &&
      u < 18.62 &&
      ray.intersectsSphere(new T.Sphere(new T.Vector3(0, 0.092, 0), 0.16))
    )
      send("play");
  });
}
