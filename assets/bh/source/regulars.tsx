import { Pick } from "./shokudo";
import { useId, useRef, useEffect, useState } from "react";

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

// The close view is optional. Tapping the product brings it forward,
// while the regular's recommendation remains independently reachable.
function ShopLens({
  shop,
  l,
}: {
  shop: "bloom" | "vinyl";
  l: (ja: string, en: string) => string;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const [detail, set] = useState<boolean | "display" | null>(null);
  useEffect(() => {
    const article = button.current?.closest("article");
    if (!article) return;
    const show = (event: MouseEvent) => {
      if (
        (event.target as Element).closest(
          ".use-pick,.shop-ticket button:not([disabled])",
        )
      )
        set(true);
    };
    const reset = new MutationObserver(() => {
      if (article.hidden) set(null);
    });
    reset.observe(article, { attributes: true, attributeFilter: ["hidden"] });
    article.addEventListener("click", show);
    return () => {
      reset.disconnect();
      article.removeEventListener("click", show);
    };
  }, []);
  useEffect(() => {
    document.dispatchEvent(new Event("bh-merchandise"));
  }, [detail]);
  return (
    <div className="shop-optics">
    <button
      className="shop-lens"
      data-detail={detail == null ? "auto" : detail === "display" ? "display" : detail ? "yes" : "no"}
      ref={button}
      type="button"
      onClick={() =>
        set((v) => v === "display" || !(v ?? button.current?.dataset.close === "yes"))
      }
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      >
        {detail === true ? (
          <path d="M7 3v4H3m14 0h-4V3m0 14v-4h4M3 13h4v4" />
        ) : (
          <path d="M3 7V3h4m6 0h4v4m0 6v4h-4m-6 0H3v-4" />
        )}
        <circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
      </svg>
      <span className="back">{l("店内へ", "Shop")}</span>
      <span className="inspect">
        {shop === "bloom"
          ? l("花束", "Bouquet")
          : l("レコード", "Record")}
      </span>
    </button>
    <button className="shop-display" type="button" aria-pressed={detail === "display"}
      onClick={() => set((v) => v === "display" ? false : "display")}>
      <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {shop === "bloom" ? <path d="M5 15h12l-2 4H7l-2-4Zm6 0c0-5-3-7-6-8m5 5c1-3 4-5 7-5M9 10l1-6m4 5 1-4M2 5c3-2 5-1 5 2-2 1-4 0-5-2Zm15 2c1-3 3-3 4-2 0 2-1 3-4 2" />
          : <path d="M2 5h18v13H2ZM5 18l2-4h8l2 4M8 11a2 2 0 1 1 0-4h6a2 2 0 1 1 0 4H8Zm0 0a2 2 0 0 0 0-4m6 0a2 2 0 0 0 0 4" />}
      </svg>
      {detail === "display" ? l("店内へ", "Shop") : shop === "bloom" ? l("梅の盆栽", "Bonsai") : l("カセット", "Player")}
    </button>
    </div>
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
    <>
      {(shop === "bloom" || shop === "vinyl") && <ShopLens shop={shop} l={l} />}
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
    </>
  );
}
