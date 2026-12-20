import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { AnimatedCounter } from "./lib/animated-counter";
import { Separator } from "./lib/separator";
import { StatusDot } from "./lib/status-dot";

const root = document.getElementById("handset-demo");
const inJapanese = () => document.documentElement.lang === "ja";
const motion = () => document.body.classList.contains("play");
const money = (n: number) => "¥" + n.toLocaleString("ja-JP");
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const ease = (t: number) => t * t * (3 - 2 * t);
const fade = (x: number, a: number, b: number) =>
  ease(clamp((x - a) / (b - a)));

// The first pass demonstrates the round trip. Touching a quantity or
// toggling the receipt takes over from scroll and keeps that state on return.
function App() {
  const [ja, setJa] = useState(inJapanese);
  // B350, matching buyer-site/sample-suppliers.sql in Open Hours.
  const [dealer, select] = useState(0);
  const [baskets, update] = useState([
    { cases: 1, singles: 2 },
    { cases: 1, singles: 2 },
  ]);
  const { cases, singles } = baskets[dealer];
  const { pack, crate, unit, stock } = dealer
    ? { pack: 12, crate: 2550, unit: 230, stock: 60 }
    : { pack: 24, crate: 5600, unit: 250, stock: 96 };
  const edit = (key: "cases" | "singles", n: number) =>
    update((old) =>
      old.map((basket, i) => (i === dealer ? { ...basket, [key]: n } : basket)),
    );
  const [manual, setManual] = useState<boolean | null>(null);
  const [later, setLater] = useState(false),
    [play, setPlay] = useState(motion);
  const text = (j: string, e: string) => (ja ? j : e);
  const count = cases * pack + singles,
    amount = cases * crate + singles * unit;
  const showing = manual ?? (play && later);
  const caseLabel = text("ケース（" + pack + "本）", "Case of " + pack);
  useEffect(() => {
    const language = () => setJa(inJapanese()),
      pref = () => setPlay(motion());
    const switchView = () => setLater(root.dataset.supplier === "true");
    document.addEventListener("langchange", language);
    document.addEventListener("motion", pref);
    root.addEventListener("handset-view", switchView);
    document.dispatchEvent(new Event("orderpose"));
    return () => {
      document.removeEventListener("langchange", language);
      document.removeEventListener("motion", pref);
      root.removeEventListener("handset-view", switchView);
    };
  }, []);
  useEffect(() => {
    document.dispatchEvent(new Event("orderpose"));
  }, [showing, ja]);
  const quantity = (
    name: string,
    amount: number,
    price: number,
    set: (n: number) => void,
    min: number,
    max: number,
  ) => (
    <div className="hs-unit">
      <span>
        <b>{name}</b>
        <small>{money(price)}</small>
      </span>
      <div>
        <button
          disabled={amount <= min}
          aria-label={name + text("を減らす", " decrease")}
          onClick={() => {
            set(amount - 1);
            setManual(false);
          }}
        >
          −
        </button>
        <output>{amount}</output>
        <button
          disabled={amount >= max}
          aria-label={name + text("を増やす", " increase")}
          onClick={() => {
            set(amount + 1);
            setManual(false);
          }}
        >
          +
        </button>
      </div>
    </div>
  );
  return (
    <div className="hs-phone">
      <div className="hs-face" data-desk={showing}>
        <div className="hs-status" aria-hidden="true">
          <b>00:05</b>
          <i />
          <svg viewBox="0 0 42 13" width="41" height="13" fill="currentColor">
            <path d="M1 11V8h2v3M5 11V6h2v5M9 11V4h2v7M13 11V2h2v9" />
            <rect
              x="20"
              y="2"
              width="18"
              height="9"
              rx="3"
              fill="none"
              stroke="currentColor"
            />
            <rect x="22" y="4" width="13.5" height="5" rx="1" />
            <path d="M39 5h1.5v3H39z" />
          </svg>
        </div>
        <div className="hs-nav">
          <img src="assets/bh/torii.svg" alt="" width="22" height="22" />
          Open Hours <small>LINE</small>
        </div>
        <div className="hs-body">
          <small className="hs-store">
            PROPAGANDA <span>· {text("デモ", "DEMO")}</span>
          </small>
          <h3>
            {showing
              ? text("卸の受注画面", "Supplier inbox")
              : text("いつもの発注", "Regular order")}
          </h3>
          <div
            className="hs-dealers"
            role="group"
            aria-label={text("卸を選択", "Distributor")}
          >
            {[text("東京", "Tokyo"), text("みなと", "Minato")].map(
              (name, i) => (
                <button
                  type="button"
                  key={i}
                  aria-pressed={dealer === i}
                  onClick={() => {
                    select(i);
                    setManual(false);
                  }}
                >
                  {name}
                </button>
              ),
            )}
          </div>
          <div className="hs-item">
            <img
              loading="lazy"
              src="assets/bh/handset-beer.webp"
              width="88"
              height="88"
              alt=""
            />
            <span>
              {text("瓶ビール", "Bottled beer")}
              <small>B350　·　350 ml</small>
            </span>
          </div>
          {showing ? (
            <div className="hs-stub">
              <div>
                <b>{dealer ? "#BH–1025" : "#BH–1024"}</b>{" "}
                <span>{text("受注済み", "Received")} ✓</span>
              </div>
              <div>
                {caseLabel} × {cases}
                <b>{money(cases * crate)}</b>
              </div>
              <div>
                {text("バラ", "Singles")} × {singles}
                <b>{money(singles * unit)}</b>
              </div>
            </div>
          ) : (
            <div className="hs-edit">
              {quantity(
                caseLabel,
                cases,
                crate,
                (n) => edit("cases", n),
                singles ? 0 : 1,
                Math.floor((stock - singles) / pack),
              )}
              {quantity(
                text("バラ", "Singles"),
                singles,
                unit,
                (n) => edit("singles", n),
                cases ? 0 : 1,
                Math.min(24, stock - cases * pack),
              )}
            </div>
          )}
          <Separator decorative />
          <div className="hs-total">
            <b>
              {count}
              {text(" 本", " bottles")}
            </b>
            {play ? (
              <AnimatedCounter prefix="¥" value={amount} locale="ja-JP" />
            ) : (
              <strong>{money(amount)}</strong>
            )}
          </div>
          <button
            className="send"
            onClick={() => {
              setManual(!showing);
              document.dispatchEvent(
                new CustomEvent("shop-order", { detail: { desk: !showing } }),
              );
            }}
          >
            {showing
              ? text("数量を変更", "Edit order")
              : text("卸の画面を見る", "Preview receipt")}{" "}
            <span>{showing ? "↶" : "→"}</span>
          </button>
          <div className="receipt">
            <i className="arrival" />
            <StatusDot className="hs-dot" />
            {dealer
              ? text("みなと酒販", "Minato Spirits")
              : text("東京ドリンク", "Tokyo Drinks")}{" "}
            · {text("送信なし", "Demo only")}
          </div>
        </div>
      </div>
    </div>
  );
}
if (root) {
  createRoot(root).render(<App />);
  const stage = document.getElementById("product"),
    pin = stage.querySelector<HTMLElement>(".pin"),
    walk = document.getElementById("walk");
  let frame = 0,
    rig,
    started = false;
  function refresh() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function draw() {
    frame = 0;
    if (document.hidden) return;
    const screen = root.querySelector<HTMLElement>(".hs-phone");
    if (!screen) return;
    const y = stage.getBoundingClientRect().top,
      h = pin.offsetHeight;
    const run = Math.max(1, stage.offsetHeight - h);
    const x = -y / run,
      canMove = motion() && run > 1;
    const desk = String(canMove && x > 0.69);
    if (root.dataset.supplier !== desk) {
      root.dataset.supplier = desk;
      root.dispatchEvent(new Event("handset-view"));
    }
    const inMini = walk.getBoundingClientRect().top < innerHeight * 0.25;
    const host = inMini
      ? walk.querySelector<HTMLElement>(".demo-handset")
      : screen;
    if (!host || y > innerHeight * 1.35 || (inMini && !host.offsetWidth)) {
      rig?.park();
      return;
    }
    if (!started) {
      started = true;
      import("./handset-body")
        .then(({ phoneRig }) => {
          rig = phoneRig();
          refresh();
        })
        .catch(() => {
          /* CSS frame remains usable. */
        });
    }

    // As the face reaches the counter the camera eases into a steady hold.
    const approach = canMove ? 1 - fade(-y / h, -0.65, 0.12) : 0;
    const handoff = canMove ? fade(x, 0.4, 0.82) : 0;
    if (inMini) {
      const t = +document.querySelector<HTMLElement>(".passage").dataset.walk;
      const sweep = canMove && Number.isFinite(t) ? fade(t, -0.28, 1.52) : 0.5;
      rig?.paint(host, -0.175 + 0.26 * sweep, 0.014, 0.025 - 0.04 * sweep);
    } else {
      rig?.paint(
        screen,
        approach * 3.23 - 0.13 + 0.2 * handoff,
        -0.046 + 0.23 * approach,
        0.05 - 0.055 * handoff - 0.16 * approach,
      );
    }
  }
  const watch = new ResizeObserver(refresh);
  watch.observe(root);
  watch.observe(stage);
  watch.observe(walk);
  window.addEventListener("scroll", refresh, { passive: true });
  window.addEventListener("resize", refresh);
  document.addEventListener("motion", refresh);
  document.addEventListener("walkready", refresh);
  document.addEventListener("visibilitychange", refresh);
  document.addEventListener("hs-recover", refresh);
  document.addEventListener("orderpose", refresh);
  refresh();
}
