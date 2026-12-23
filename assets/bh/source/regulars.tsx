import { Pick } from "./shokudo";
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
// One local contact sheet, five fictional regulars and the dawn host.
function Portrait({ shop }: { shop: keyof typeof regulars }) {
  return <i className={"neighbour " + shop + "-portrait"} aria-hidden="true" />;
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
          <Pick shop={shop} l={l} />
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
