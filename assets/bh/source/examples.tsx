import { Bowl, Side, Jacket, Firmness, noodleTypes } from "./shokudo";
import { Regular } from "./regulars";
import {
  drinks,
  dishes,
  yen,
  toggleDish,
  printDrink,
  foodChoice,
  canChoice,
  brothChoice,
  seasonChoice,
} from "./omakase";
import { createRoot } from "react-dom/client";
import { useState, useRef, useEffect } from "react";
import { ActionIcon, PhoneStatus } from "./phone-chrome";
import { last, stops } from "./route";

function useText() {
  const [en, set] = useState(document.documentElement.lang === "en");
  useEffect(() => {
    const update = () => set(document.documentElement.lang === "en");
    document.addEventListener("langchange", update);
    update();
    return () => document.removeEventListener("langchange", update);
  }, []);
  return (ja: string, enText: string) => (en ? enText : ja);
}
let trip: AbortController | undefined;
function go(i: number) {
  trip?.abort();
  const film = document.querySelector<HTMLElement>(".walk");
  const frame = film?.querySelector<HTMLElement>(".walk-frame");
  if (!film || !frame || !Number.isInteger(i) || stops[i] === undefined) return;
  const destination = () =>
    film.offsetTop +
    ((film.offsetHeight - frame.offsetHeight) * stops[i]) / last;
  const from = window.scrollY,
    distance = Math.abs(destination() - from);
  if (!document.body.classList.contains("play") || distance < 2) {
    window.scrollTo({ top: destination(), behavior: "instant" });
    return;
  }
  // An image or font finishing mid-journey can make ScrollTrigger refresh
  // its measurements and cancel a native smooth scroll. Keep just the
  // selected trip alive. Any new gesture immediately returns control.
  const current = (trip = new AbortController());
  film.dataset.destination = String(i);
  const cancel = () => current.abort();
  current.signal.addEventListener(
    "abort",
    () => {
      delete film.dataset.destination;
    },
    { once: true },
  );
  const options = { passive: true, signal: current.signal };
  for (const event of [
    "pointerdown",
    "wheel",
    "touchstart",
    "keydown",
    "hashchange",
    "pagehide",
  ])
    window.addEventListener(event, cancel, options);
  document.addEventListener("motion", cancel, options);
  document.addEventListener("visibilitychange", cancel, options);
  const duration = Math.min(
    1630,
    345 + 367 * Math.log1p(distance / Math.max(1, frame.offsetHeight)),
  );
  const start = performance.now();
  function move(now: number) {
    if (current.signal.aborted) return;
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const progress = t * t * (6 + t * (3 * t - 8));
    window.scrollTo({
      top: from + (destination() - from) * progress,
      behavior: "instant",
    });
    if (t < 1) requestAnimationFrame(move);
    else cancel();
  }
  requestAnimationFrame(move);
}
function useTap(kind: string, fn: (index: number) => void) {
  useEffect(() => {
    function act(e: CustomEvent) {
      fn(e.detail);
    }
    document.addEventListener("shop-" + kind, act);
    return () => document.removeEventListener("shop-" + kind, act);
  }, [fn, kind]);
}
function Tin({ id }: { id: number }) {
  const front = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = front.current.getContext("2d");
    g.clearRect(0, 0, 256, 256);
    printDrink(g, id);
  }, [id]);
  return (
    <i className="tin">
      <canvas width="256" height="256" ref={front} />
    </i>
  );
}
function Vend() {
  const l = useText();
  const [item, select] = useState(0);
  const tasting = [
    l("深煎り・ほろ苦い余韻", "Deep roast · Bittersweet"),
    l("無糖・キレのある後味", "Black coffee · Unsweetened"),
    l("ラムネ・弾ける炭酸", "Ramune · Sparkling soda"),
    l("国産煎茶・すっきり", "Japanese sencha · Crisp"),
  ];
  useTap("drink", select);
  useEffect(() => {
    if (canChoice.value === item) return;
    canChoice.value = item;
    document.dispatchEvent(new Event("bh-merchandise"));
  }, [item]);
  return (
    <div className="vend-machine" data-picked={item}>
      <div className="vend-display">
        <b aria-hidden="true">
          宵 <i>YOI</i>
        </b>
        <small aria-live="polite">
          {item
            ? l(drinks[item - 1][0], drinks[item - 1][1]) +
              " · " +
              yen(drinks[item - 1][2])
            : l("缶をタップして選ぶ", "Tap a can to try it")}
        </small>
        <span aria-hidden="true">
          {item ? (item === 1 ? "HOT" : "COLD") : "24H"}
        </span>
      </div>
      <div className="flavours">
        {drinks.map(([ja, en, price], i) => (
          <button
            type="button"
            key={i}
            aria-pressed={item === i + 1}
            aria-label={l(ja, en) + " · " + yen(price)}
            onClick={() => select(item === i + 1 ? 0 : i + 1)}
          >
            <Tin id={i} />
            <span>
              {l(ja, en)}
              <em>{yen(price)}</em>
            </span>
          </button>
        ))}
      </div>
      {item > 0 && (
        <button
          type="button"
          className="drink"
          key={item}
          data-drink={item}
          aria-label={tasting[item - 1] + " · " + l("戻す", "Put back")}
          onClick={() => select(0)}
        >
          <Tin id={item - 1} />
          <span>
            {tasting[item - 1]} <i aria-hidden="true">×</i>
          </span>
        </button>
      )}
    </div>
  );
}
const palettes = [
  ["#913229", "朱色", "Vermilion"],
  ["#15594f", "深緑", "Jade"],
  ["#303967", "藍色", "Indigo"],
];
function Mini() {
  const l = useText();
  const [beer, addBeer] = useState(false);
  const [name, rename] = useState("PROPAGANDA"),
    [color, pick] = useState(0),
    [slot, choose] = useState("19:30"),
    [reserved, book] = useState(false);
  const [logo, saveLogo] = useState(""),
    [draft, setDraft] = useState("");
  const [badLogo, fail] = useState(false),
    [pending, processing] = useState(false);
  const token = useRef(0);
  async function preview(file: File) {
    const n = ++token.current;
    fail(false);
    processing(true);
    try {
      if (
        !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
        file.size > 3000000
      )
        throw Error();
      const bmp = await createImageBitmap(file, { resizeQuality: "high" });
      const canvas = document.createElement("canvas");
      const size = Math.max(bmp.width, bmp.height);
      canvas.width = canvas.height = 192;
      const scale = 172 / size;
      canvas
        .getContext("2d")
        .drawImage(
          bmp,
          96 - bmp.width * scale * 0.5,
          96 - bmp.height * scale * 0.5,
          bmp.width * scale,
          bmp.height * scale,
        );
      bmp.close();
      if (n === token.current) setDraft(canvas.toDataURL());
    } catch {
      if (n === token.current) fail(true);
    } finally {
      if (n === token.current) processing(false);
    }
  }
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const colors = palettes[color];
  return (
    <article
      data-example="bar"
      style={{ "--dye": colors[0] } as React.CSSProperties}
    >
      <div className="shop-copy">
        <small>01　/　LINE MINI APP　·　{l("デモ", "DEMO")}</small>
        <h2>
          {l("お店の名前で、", "Your brand,")}
          <br />
          {l("LINEに予約席を。", "inside LINE.")}
        </h2>
        <p>
          {l(
            "店名・ロゴ・色を変えて、あなたのお店専用のLINEミニアプリで予約を体験。",
            "Try a LINE Mini App with your name, logo and colours. Pick a time to see how a guest books.",
          )}
        </p>
        <div className="palette">
          <button
            className="rename"
            onClick={() => {
              input.current.value = name;
              setDraft(logo);
              fail(false);
              processing(false);
              dialog.current.showModal();
              input.current.select();
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M3 21l5-1 13-13-4-4L4 16zM14 6l4 4" />
            </svg>
            {l("店名とロゴ", "Name & logo")}
          </button>
          {palettes.map(([ink, ja, en], i) => (
            <button
              key={i}
              className="swatch"
              aria-label={l(ja, en)}
              aria-pressed={color === i}
              onClick={() => pick(i)}
            >
              <i style={{ background: ink }}>{color === i ? "✓" : ""}</i>
            </button>
          ))}
        </div>
      </div>
      <Regular
        shop="bar"
        l={l}
        apply={() => {
          addBeer(true);
          book(false);
        }}
      />
      <div className="demo-handset">
        <div className="mini-screen">
          <PhoneStatus at="00:15" />
          <div className="mini-top">
            <i /> LINE MINI APP <b>•••</b>
          </div>
          <button
            type="button"
            className="mini-cover"
            aria-label={l("次のテーマカラー", "Next brand colour")}
            onClick={() => pick((color + 1) % 3)}
          >
            <span className="mini-crest" aria-hidden="true">
              {logo ? (
                <img alt="" src={logo} />
              ) : name === "PROPAGANDA" ? (
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <circle cx="32" cy="32" r="29" strokeWidth="1" />
                  <path d="M15 24h34L32 40zM32 40v10m-8 0h16M20 28h24" />
                  <path
                    d="M22 20a10 10 0 0 1 20 0z"
                    fill="currentColor"
                    stroke="none"
                  />
                  <path d="M27 32h10l-5 6z" fill="currentColor" />
                </svg>
              ) : (
                Array.from(name)[0]
              )}
            </span>
            <strong dir="auto">{name}</strong>
            <span className="mini-address" aria-hidden="true">
              TOKYO
            </span>
          </button>
          <div className="mini-choices" data-reserved={reserved}>
            {beer ? (
              <button
                type="button"
                className="first-round"
                onClick={() => {
                  addBeer(false);
                  book(false);
                }}
              >
                {l("生ビール 2杯 ・ 外す", "2 draft beers · Remove")} ×
              </button>
            ) : (
              <small className="mini-info">
                <span>
                  <ActionIcon name="calendar" />
                  {l("明日", "Tomorrow")}
                </span>
                <span>
                  <ActionIcon name="seats" />
                  {l("カウンター 2名", "Counter · 2")}
                </span>
              </small>
            )}
            <div
              className="times"
              role="group"
              aria-label={l("予約時間", "Booking time")}
            >
              {["18:00", "19:30", "21:00"].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => {
                    choose(s);
                    book(false);
                  }}
                  aria-pressed={slot === s}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              className="book"
              type="button"
              aria-live="polite"
              onClick={() => book(!reserved)}
            >
              {reserved ? (
                <>
                  <ActionIcon name="check" />
                  {slot + l(" 予約済み ・ 戻す", " booked · Undo")}
                </>
              ) : (
                <>
                  {l("この時間で予約する", "Book for two")}
                  <ActionIcon name="go" />
                </>
              )}
            </button>
            <small>
              {l(
                "デモです。予約は送信されません。",
                "Demo only. No booking is sent.",
              )}
            </small>
          </div>
        </div>
      </div>
      <dialog
        className="shop-edit"
        ref={dialog}
        aria-labelledby="edit-caption"
        onClose={() => {
          token.current++;
        }}
      >
        <form
          method="dialog"
          onSubmit={(e) => {
            if ((e.nativeEvent as SubmitEvent).submitter?.value === "apply") {
              rename(input.current.value.trim() || "PROPAGANDA");
              saveLogo(draft);
              book(false);
            }
          }}
        >
          <label id="edit-caption" htmlFor="edit-name">
            {l("お店の名前", "Your shop name")}
          </label>
          <input
            ref={input}
            id="edit-name"
            maxLength={20}
            autoComplete="off"
            dir="auto"
          />
          <div className="logo-tools">
            <label>
              {draft ? (
                <img src={draft} width="42" height="42" alt="" />
              ) : (
                <span aria-hidden="true">＋</span>
              )}
              {l("ロゴを選ぶ", "Choose logo")}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) preview(file);
                  e.target.value = "";
                }}
              />
            </label>
            {draft && (
              <button
                type="button"
                onClick={() => {
                  token.current++;
                  setDraft("");
                  processing(false);
                  fail(false);
                }}
              >
                {l("削除", "Remove")}
              </button>
            )}
          </div>
          <p className="privacy-note">
            {l(
              "この端末でのみ表示。画像は送信されません。",
              "Only visible here. Your image stays on this device.",
            )}
          </p>
          {badLogo && (
            <p role="alert">
              {l(
                "3MB以下のPNG、JPEG、WebPを選んでください。",
                "Choose a valid PNG, JPEG or WebP up to 3 MB.",
              )}
            </p>
          )}
          <div>
            <button value="apply" disabled={pending}>
              {l("プレビューに反映", "Apply to preview")}
            </button>
            <button value="cancel">{l("キャンセル", "Cancel")}</button>
          </div>
        </form>
      </dialog>
    </article>
  );
}
function Noodles() {
  const l = useText();
  const [joined, set] = useState(false),
    [mask, choose] = useState(0);
  const [firmness, setFirmness] = useState(1);
  const menu = useRef<HTMLDialogElement>(null);
  useTap("queue", () => set(true));
  useTap("dish", (i) => choose((m) => toggleDish(m, i)));
  const selected = dishes.filter((_, i) => mask & (1 << i));
  const price = yen(selected.reduce((n, d) => n + d[2], 0));
  const main = selected.length ? l(selected[0][0], selected[0][1]) : "";
  const ticket =
    main + (selected.length > 1 ? " +" + (selected.length - 1) : "");
  useEffect(() => {
    if (foodChoice.value === mask) return;
    foodChoice.value = mask;
    brothChoice.value = dishes.slice(0, 4).findIndex((_, i) => mask & (1 << i));
    document.dispatchEvent(new Event("bh-merchandise"));
  }, [mask]);
  return (
    <>
      <div id="menu-slip" aria-live="polite">
        <button
          type="button"
          onClick={() => {
            go(1);
          }}
        >
          {mask
            ? ticket + " · " + price
            : l("食券をタップ ・ デモ", "Tap a ticket · Demo")}
          <span>→</span>
        </button>
      </div>
      <article data-example="hotaru">
        <Regular
          shop="hotaru"
          l={l}
          apply={() => choose((m) => (m & ~15) | 17)}
        />
        <div className="shop-copy">
          <small>
            02　/　{l("麺屋ほたる　·　デモ", "MENYA HOTARU　·　DEMO")}
          </small>
          <h2>
            {l("並ばずに、", "Take a number.")}
            <br />
            {l("順番待ち。", "Keep exploring.")}
          </h2>
          <p>
            {l(
              "食券を選んで、LINEで順番待ち。",
              "Pick your meal and join the queue in LINE.",
            )}
          </p>
          <button
            className="show-dishes"
            type="button"
            aria-haspopup="dialog"
            onClick={() => menu.current.showModal()}
          >
            <span>{mask ? ticket : l("お品書き", "Choose your meal")}</span>
            <b>
              {mask ? price : l("全10品", "10 items")}
              <ActionIcon name="go" />
            </b>
          </button>
          <div className="stub" data-joined={joined}>
            <div aria-live="polite">
              <small>
                {joined
                  ? l("受付番号", "TICKET")
                  : l("ただいま", "NOW SERVING")}
              </small>
              <strong key={String(joined)}>{joined ? "042" : "039"}</strong>
            </div>
            <div>
              <b>
                {joined && mask & 15
                  ? l(noodleTypes[firmness][0], noodleTypes[firmness][1]) +
                    " · " +
                    price
                  : l("あと2組", "2 parties ahead")}
              </b>
              <button type="button" onClick={() => set(!joined)}>
                {joined
                  ? l("受付を取り消す", "Leave queue")
                  : l("受付を試す", "Join demo queue")}{" "}
                <ActionIcon name={joined ? "close" : "go"} />
              </button>
            </div>
          </div>
          <a className="shop-link" href="works/hotaru/index.html">
            {l("お店のサイトを見る", "Visit the ramen website")} ↗
          </a>
        </div>
        <dialog
          ref={menu}
          className="kippu"
          aria-labelledby="ramen-name"
          onClick={(e) => {
            if (e.target === menu.current) menu.current.close();
          }}
        >
          <div>
            <div className="menu-head">
              <span>
                <small>
                  {l("麺屋ほたる　／　デモ", "MENYA HOTARU　／　DEMO")}
                </small>
                <b id="ramen-name">{l("お品書き", "Build your meal")}</b>
              </span>
              <button
                className="close-pick"
                type="button"
                aria-label={l("閉じる", "Close")}
                onClick={() => menu.current.close()}
              >
                ×
              </button>
            </div>
            <div className="meal-list">
              {[0, 4].map((begin) => (
                <fieldset key={begin}>
                  <legend>
                    {begin
                      ? l("お好みで追加", "Add sides & drinks")
                      : l("らーめんを1つ選べます", "Choose one ramen")}
                  </legend>
                  <div>
                    {dishes
                      .slice(begin, begin ? 10 : 4)
                      .map(([ja, en, y], offset) => {
                        const i = begin + offset;
                        return (
                          <button
                            type="button"
                            key={i}
                            aria-pressed={!!(mask & (1 << i))}
                            onClick={() => choose((m) => toggleDish(m, i))}
                          >
                            {i < 4 ? (
                              <Bowl index={i} l={l} />
                            ) : (
                              <Side index={i} />
                            )}
                            <span>{l(ja, en)}</span>
                            <b>
                              {yen(y)}
                              <i aria-hidden="true">
                                {mask & (1 << i) ? "✓" : "＋"}
                              </i>
                            </b>
                          </button>
                        );
                      })}
                  </div>
                </fieldset>
              ))}
            </div>
            {!!(mask & 15) && (
              <Firmness l={l} choice={firmness} change={setFirmness} />
            )}
            <button
              type="button"
              className="meal-total"
              onClick={() => menu.current.close()}
            >
              <span aria-live="polite">
                {selected.length + l("品", " selected")}　{price}
              </span>
              <b>{l("席に戻る", "Back to counter")} →</b>
            </button>
          </div>
        </dialog>
      </article>
    </>
  );
}
function Cafe() {
  const l = useText();
  const [cups, set] = useState(3);
  useTap("stamp", () => set((c) => Math.min(5, c + 1)));
  return (
    <article data-example="kaede">
      <Regular
        shop="kaede"
        l={l}
        apply={() => set((c) => Math.min(5, c + 1))}
      />
      <div className="shop-copy">
        <small>03　/　KAEDE &amp; KETTLE　·　{l("デモ", "DEMO")}</small>
        <h2>
          {l("次の一杯が、", "The next cup")}
          <br />
          {l("楽しみになる。", "is on us.")}
        </h2>
        <p>
          {l(
            "お店のロゴをあしらったLINE会員証。スタンプが5つ貯まると、ドリンクを1杯プレゼント。",
            "A loyalty card in LINE, stamped with your logo. Five visits earn a free drink.",
          )}
        </p>
        <div className="member" data-reward={cups === 5}>
          <div className="stamps" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((i) => (
              <i key={i}>
                {cups >= i ? (
                  <svg viewBox="0 0 40 40">
                    <path
                      fill="currentColor"
                      d="M20 2l4 11 8-5-3 10 8-1-8 9 2 4-10-2v9h-2v-9L9 30l2-4-8-9 8 1-3-10 8 5z"
                    />
                  </svg>
                ) : (
                  i
                )}
              </i>
            ))}
          </div>
          <div>
            <span aria-live="polite">
              {cups === 5 ? l("1杯無料", "Free cup!") : cups + " / 5"}
            </span>
            <button
              type="button"
              onClick={() => set(cups === 5 ? 0 : cups + 1)}
            >
              {cups === 5
                ? l("特典を使う", "Redeem")
                : l("スタンプを押す", "Add stamp")}{" "}
              <ActionIcon name={cups === 5 ? "check" : "go"} />
            </button>
          </div>
        </div>
        <a className="shop-link" href="works/kaede-kettle/index.html">
          {l("喫茶店のサイトを見る", "Visit the café website")} ↗
        </a>
      </div>
    </article>
  );
}
function Bloom() {
  const l = useText();
  const [season, suggest] = useState(false);
  useEffect(() => {
    if (!!seasonChoice.value === season) return;
    seasonChoice.value = season ? 1 : 0;
    document.dispatchEvent(new Event("bh-merchandise"));
  }, [season]);
  const [slot, pick] = useState(0),
    [held, hold] = useState(false);
  const times = ["11:30", "15:00", "18:00"];
  useTap("petal", () => {
    if (!held) pick((i) => (i + 1) % 3);
  });
  return (
    <article data-example="bloom">
      <Regular
        shop="bloom"
        l={l}
        apply={() => {
          if (!held) suggest(true);
        }}
      />
      <div className="shop-copy">
        <small>04　/　HANABIYORI　·　{l("デモ", "DEMO")}</small>
        <h2>
          {l("花束を、", "Fresh flowers,")}
          <br />
          {l("帰り道に。", "on your way.")}
        </h2>
        <p>
          {l(
            "LINEで花束を予約。受け取りの時間に合わせて、お店に注文票が届きます。",
            "Choose a pickup time in LINE. The florist gets a ticket for your bouquet.",
          )}
        </p>
        <div className="shop-ticket">
          <div role="group" aria-label={l("受取時間", "Pickup time")}>
            {times.map((s, i) => (
              <button
                type="button"
                key={s}
                onClick={() => pick(i)}
                disabled={held}
                aria-pressed={i === slot}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            className="bouquet-ink"
            type="button"
            disabled={held}
            onClick={() => suggest(!season)}
            aria-pressed={season}
          >
            <span>
              <i aria-hidden="true" />
              {season ? l("ライラック色", "Lilac") : l("珊瑚色", "Coral")}
            </span>
            <b>{l("色を変える", "Change hue")} ↻</b>
          </button>
          <button type="button" className="hold" onClick={() => hold(!held)}>
            <span aria-live="polite">
              <ActionIcon name={held ? "check" : "flower"} />
              {held
                ? "№ 08　/　" + times[slot]
                : season
                  ? l("季節の花束 ✓", "Seasonal bouquet ✓")
                  : l("花束", "Bouquet")}
            </span>
            <b>
              {held
                ? l("予約を取り消す", "Cancel pickup")
                : l("予約を試す", "Try pickup")}{" "}
              <ActionIcon name={held ? "close" : "go"} />
            </b>
          </button>
        </div>
      </div>
    </article>
  );
}
function Vinyl() {
  const l = useText();
  const [{ playing, track }, set] = useState({
    playing: document.body.dataset.sound === "on",
    track: Number(document.body.dataset.track || 0),
  });
  const toggle = () => document.dispatchEvent(new CustomEvent("vinyl-play"));
  useTap("play", toggle);
  useEffect(() => {
    const read = (e: CustomEvent) => set(e.detail);
    document.addEventListener("vinyl-state", read);
    return () => document.removeEventListener("vinyl-state", read);
  }, []);
  return (
    <article data-example="vinyl">
      <Regular
        shop="vinyl"
        l={l}
        apply={() =>
          document.dispatchEvent(new CustomEvent("vinyl-track", { detail: 0 }))
        }
      />
      <div className="shop-copy">
        <small>05　/　ONKEI RECORDS　·　{l("デモ", "DEMO")}</small>
        <h2>
          {l("音で選ぶ、", "Find your")}
          <br />
          {l("今日の一枚。", "next record.")}
        </h2>
        <p>
          {l(
            "試聴できるオンラインストア。気になる曲を選ぶと、この街の音楽も変わります。",
            "A listening booth for an online record shop. Pick a track to change the music on this street.",
          )}
        </p>
        <div className="shop-ticket">
          <div role="group" aria-label={l("曲を選ぶ", "Select a track")}>
            {["Tokyo Rain", "Paper Moon", "First Train"].map((s, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === track}
                onClick={() =>
                  document.dispatchEvent(
                    new CustomEvent("vinyl-track", { detail: i }),
                  )
                }
              >
                <Jacket index={i} />
                <span>{s}</span>
              </button>
            ))}
          </div>
          <button
            className="spin"
            type="button"
            onClick={toggle}
            aria-pressed={playing}
          >
            <span>
              <ActionIcon name="record" /> ONK – 00{1 + track}
            </span>
            <b>
              {playing ? l("一時停止", "Pause") : l("試聴する", "Play track")}{" "}
              <ActionIcon name={playing ? "pause" : "play"} />
            </b>
          </button>
        </div>
      </div>
    </article>
  );
}
function Walk() {
  useTap("door", go);
  const l = useText();
  useEffect(() => {
    document.dispatchEvent(new Event("walkready"));
  }, []);
  const names = [
    l("酒場", "Bar"),
    l("ラーメン", "Ramen"),
    l("喫茶", "Café"),
    l("花屋", "Florist"),
    l("音盤", "Vinyl"),
  ];
  return (
    <>
      <Mini />
      <Noodles />
      <Cafe />
      <Bloom />
      <Vinyl />
      <div className="walk-next" aria-hidden="true">
        <span>00:40　/　麺屋ほたる</span>
        <span>05:50　/　KAEDE &amp; KETTLE</span>
        <span>06:10　/　花日和</span>
        <span>06:40　/　ONKEI RECORDS</span>
        <span>07:00　/　{l("純喫茶　朝霧", "ASAGIRI COFFEE")}</span>
      </div>
      <div
        className="walk-route"
        role="group"
        aria-label={l("お店のデモ", "Shop demos")}
      >
        {names.map((s, i) => (
          <button key={i} type="button" onClick={() => go(i)}>
            <i />
            {s}
          </button>
        ))}
        <a href="#work" aria-label={l("制作実績へ", "Skip to work")}>
          ↓
        </a>
      </div>
    </>
  );
}
createRoot(document.getElementById("shop-demos")).render(<Walk />);
createRoot(document.getElementById("vend")).render(<Vend />);
