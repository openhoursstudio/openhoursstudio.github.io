import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { AnimatedCounter } from "./lib/animated-counter";
import { Separator } from "./lib/separator";
import { StatusDot } from "./lib/status-dot";

import { PhoneStatus, ActionIcon } from "./phone-chrome";
// A small woodblock print. Changing distributor moves the sun from the
// Fuji skyline to the harbour. Static paths keep it sharp at any zoom.
function Dawn({ port }: { port: boolean }) {
  return (
    <svg
      className="hs-print"
      viewBox="0 0 320 202"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="oh-shore" x1="0" x2="1" y1="0.5" y2="0.9">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".57" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="oh-mist">
          <rect width="320" height="202" fill="url(#oh-shore)" />
        </mask>
        <linearGradient id="oh-sun" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ffa568" />
          <stop offset="1" stopColor="#ed4537" />
        </linearGradient>
        <pattern
          id="oh-waves"
          width="40"
          height="17"
          patternUnits="userSpaceOnUse"
        >
          {[
            [-20, 17],
            [20, 17],
            [0, 25.5],
            [40, 25.5],
          ].map(([x, y]) => (
            <g
              key={x}
              transform={`translate(${x} ${y})`}
              fill="var(--lake)"
              stroke="#f7cc90"
              strokeWidth=".72"
            >
              {[20, 16, 12, 8, 4].map((r) => (
                <circle key={r} r={r} />
              ))}
            </g>
          ))}
        </pattern>
      </defs>
      <g mask="url(#oh-mist)">
        <rect width="320" height="202" fill="#f8b877" />
      </g>
      <g
        fill="none"
        stroke="#efcd9f"
        opacity=".63"
        strokeWidth=".8"
        strokeLinecap="round"
      >
        <path d="M213 80h68q3 0 3-3t-3-3h-23q-3 0-3-3t3-3h62M239 85h25m22-23h23m-100 33h24m50-8h37M22 171h88q3 0 3-3t-3-3H93q-3 0-3-3t3-3h40m-154 7h66m93-7h12" />
      </g>
      <g className="hs-sun">
        <circle cx="273" cy="119" r="37" fill="url(#oh-sun)" />
        <circle
          cx="273"
          cy="119"
          r="41"
          stroke="#ffcf94"
          strokeWidth=".65"
          fill="none"
        />
      </g>
      <g fill="none" stroke="#fff1bf" strokeWidth="1.2" strokeLinecap="round">
        <path d="M228 74q5-2 8 1 2-5 7-6M243 63q3-1 6 1 1-3 4-4M215 68q3-1 6 1 1-3 4-4" />
      </g>
      {port ? (
        <g>
          <path fill="#142d42" d="M173 171h60l9-10 13 1 12-2 38-2 15-9v29z" />
          <g fill="#fff2cf">
            <path d="M281 98v61h-31q21-18 31-61zm4 16v42h19zM247 162l55-3-7 9h-40z" />
            <path d="M284 96v8l12-5z" fill="#fff1ad" />
          </g>
          <path
            fill="none"
            stroke="var(--lake)"
            strokeWidth="1.6"
            d="M274 118l-17 41m44-14h-18m12-12h-11"
          />
        </g>
      ) : (
        <g>
          <path
            fill="#376e71"
            d="M90 182q89-10 133-48l23-19 12 .5 20 14 42 19v47z"
          />
          <path
            fill="#1a4546"
            d="M256 116l6 6-3 8 17 14-6-2 25 16-29-9-14-19-24 17 13-5-42 25-47 10h168v-25q-36-10-64-36Z"
          />
          <path
            fill="#fff2d4"
            d="M199 151l26-19 20-17 12 1 9 6q14 11 31 17l-28-8 12 9-25-13 1 10-8-13-18 15 6-11-19 15 6-8Z"
          />
          <path fill="#0c3236" d="M100 184q96-36 136-20l34-9 22 4 28-14v50z" />
        </g>
      )}
      <g
        fill="none"
        stroke="#ffde9d"
        strokeWidth="1.1"
        opacity=".92"
        strokeLinecap="round"
      >
        <path d="M197 155h45q3 0 3-3t-3-3h-9m-57 8h10m11 4h25m84-36h14m-116-11h24" />
      </g>
      <path
        fill="url(#oh-waves)"
        d="M0 174q48 17 90 2t82-4q27 9 61-1t49-3 38-11v45H0z"
      />
    </svg>
  );
}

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
  const caseLabel = text("ケース · " + pack + "本", "Case of " + pack);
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
        <output>
          <span key={amount}>{amount}</span>
        </output>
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
        <div className="hs-banner" data-port={!!dealer}>
          <Dawn port={!!dealer} />
          <PhoneStatus at="00:05" />
          <div className="hs-nav">
            <img src="assets/bh/torii.svg" alt="" width="22" height="22" />
            Open Hours <small>LINE</small>
          </div>
          <div className="hs-title">
            <small className="hs-store">
              PROPAGANDA <span>/ {text("デモ", "DEMO")}</span>
            </small>
            <h3>
              {showing
                ? text("卸の受注票", "Order receipt")
                : text("いつもの発注", "Regular order")}
            </h3>
          </div>
        </div>
        <div className="hs-body">
          <div
            data-port={!!dealer}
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
              <small>B350 · 350 ml</small>
            </span>
            {showing && (
              <span className="hs-seal" lang="ja" aria-hidden="true">
                受注
              </span>
            )}
          </div>
          {showing ? (
            <div className="hs-stub" role="status">
              <div>
                <b>{dealer ? "#BH–1025" : "#BH–1024"}</b>{" "}
                <span>
                  <ActionIcon name="check" />
                  {text("受注済み", "Received")}
                </span>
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
            <ActionIcon name={showing ? "edit" : "go"} />
          </button>
          <div className="receipt">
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
