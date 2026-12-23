import { useId, useRef } from "react";

const regulars = {
  bar: [
    "ナオ",
    "Nao",
    "最初の一杯なら、生ビールがおすすめですよ。",
    "For your first round, I’d go with the draft beer.",
    "予約に生ビールを追加",
    "Add draft beer to booking",
    "#e69065",
  ],
  hotaru: [
    "ユイ",
    "Yui",
    "ここの塩ラーメン、味玉も合いますよ。",
    "The shio ramen here is great with a marinated egg.",
    "塩らーめんと味玉を選ぶ",
    "Choose shio and egg",
    "#f7ba73",
  ],
  kaede: [
    "レン",
    "Ren",
    "朝は、ここのコーヒーがいいんですよ。",
    "I always start my morning with their coffee.",
    "珈琲でスタンプを押す",
    "Stamp my coffee card",
    "#b8d5ae",
  ],
  bloom: [
    "ハル",
    "Haru",
    "今なら、季節の花束が素敵ですよ。",
    "This is the perfect time for the seasonal bouquet.",
    "季節の花束を選ぶ",
    "Choose a seasonal bouquet",
    "#f9adab",
  ],
  vinyl: [
    "リツ",
    "Ritsu",
    "この一枚、最初の曲から聴いてみてください。",
    "Start with the opening track on this one.",
    "東京の雨を選ぶ",
    "Select Tokyo Rain",
    "#8fbfc7",
  ],
};
// Original print portraits for the fictional regulars. Each uses a different
// silhouette. Only the little greeting moves, without a second 3D canvas.
function Portrait({ shop }: { shop: keyof typeof regulars }) {
  const under = shop === "hotaru" || shop === "bloom";
  const jacket =
    shop === "vinyl" ? "#9e3026" : shop === "kaede" ? "#32482e" : "#2c302f";
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle fill={regulars[shop][6]} cx="32" cy="32" r="32" />
      <g fill="#282229">
        {under && <path d="M12 43Q9 9 31 9Q54 7 52 47L56 52L10 51Z" />}
        {shop === "bloom" && <circle cx="40" cy="12" r="10" />}
        <path d="M12 54 Q19 46 32 46 Q45 46 52 54 L48 64H17Z" fill="#eee7d3" />
        <path d="M11 64 Q10 52 23 48L32 62L41 48Q54 51 54 64Z" fill={jacket} />
        <path d="M27 39H37V51L32 55L27 51Z" fill="#db8e60" />
        <ellipse cx="32" cy="31" rx="15.7" ry="17.8" fill="#ffcf9f" />
        {under ? (
          <path d="M15 35Q10 10 32 9 Q54 8 49 37 Q43 33 37 18 Q27 29 18 27L18 37Z" />
        ) : (
          <path d="M15 35Q11 28 14 20L11 19L16 17Q18 7 34 10Q54 9 49 36L45 25L40 19Q38 25 27 26L30 21Q24 26 19 25Z" />
        )}
        <g fill="none" stroke="#382324" strokeLinecap="round" strokeWidth="1.5">
          <path d="M22 33Q24 30 27 33M37 33Q39 30 42 33M32 33L31 36H33M28 40Q32 44 36 40" />
          {(shop === "kaede" || shop === "bar") && (
            <>
              <circle cx="24" cy="33" r="5.6" />
              <circle cx="40" cy="33" r="5.6" />
              <path d="M30 33H34" />
            </>
          )}
        </g>
        {shop === "vinyl" && (
          <>
            <path
              d="M12 29 C10 1 54 1 52 29"
              fill="none"
              stroke="#fcf1dd"
              strokeWidth="4"
            />
            <path d="M10 26h8v13h-8zm36 0h8v13h-8z" />
          </>
        )}
      </g>
    </svg>
  );
}

type Props = {
  shop: keyof typeof regulars;
  l: (ja: string, en: string) => string;
  apply: () => void;
};
export function Regular({ shop, l, apply }: Props) {
  const dialog = useRef<HTMLDialogElement>(null),
    id = useId();
  const [jp, en, jaLine, enLine, jaAct, enAct, accent] = regulars[shop];
  return (
    <aside
      className="regular"
      style={{ "--regular": accent } as React.CSSProperties}
    >
      <button
        className="advice"
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current.showModal();
          document.dispatchEvent(
            new CustomEvent("bh-encounter", { detail: "regular-" + shop }),
          );
        }}
      >
        <Portrait shop={shop} />
        <span>{l("常連の推し", "Regular’s pick")}</span>
      </button>
      <dialog
        role="dialog"
        ref={dialog}
        aria-labelledby={id}
        className="friend"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="regular-name">
            <Portrait shop={shop} />
            <span id={id}>
              {l("常連の" + jp + "さん", en + " · Regular")}
              <small>{l("お店のデモ", "Shop demo")}</small>
            </span>
            <button
              type="button"
              className="close-pick"
              aria-label={l("閉じる", "Close")}
              onClick={() => dialog.current.close()}
            >
              ×
            </button>
          </div>
          <blockquote>{l(jaLine, enLine)}</blockquote>
          <button
            type="button"
            className="use-pick"
            onClick={() => {
              apply();
              dialog.current.close();
            }}
          >
            {l(jaAct, enAct)}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </dialog>
    </aside>
  );
}
