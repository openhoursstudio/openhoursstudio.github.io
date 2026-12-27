import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Separator } from "./lib/separator";
import { useSpring } from "./lib/bencho";
import { BorderBeam } from "border-beam";
import { ExpandingArrowButton } from "./lib/expanding-arrow-button";
import { AnimatedCounter } from "./lib/animated-counter";
import { EvilBarChart } from "./lib/recharts-bar-chart";
const root = document.querySelector("#order-demo");
function Demo() {
  const [count, setCount] = useState(2),
    [show, setShow] = useState(false);
  const [ja, setJa] = useState(document.documentElement.lang === "ja");
  const [play, setPlay] = useState(document.body.classList.contains("play"));
  const choice = (j, e) => (ja ? j : e);
  const total = 5600 + count * 250;
  const progress = useSpring((count / 24) * 100, 12, !play);
  useEffect(() => {
    const lang = () => setJa(document.documentElement.lang === "ja"),
      motion = () => setPlay(document.body.classList.contains("play"));
    document.addEventListener("langchange", lang);
    document.addEventListener("motion", motion);
    return () => {
      document.removeEventListener("langchange", lang);
      document.removeEventListener("motion", motion);
    };
  }, []);
  return (
    <MotionConfig reducedMotion={play ? "user" : "always"}>
      <div className="example">
        <div className="cap">
          <b>
            {show
              ? choice("卸の受注画面", "Distributor desk")
              : choice("お店の発注画面", "Shop order")}
          </b>
          <small>#BH–1024</small>
        </div>
        <Separator decorative />
        <h3>{choice("ビール 350 ml", "Beer 350 ml")}</h3>
        <div className="cap">
          <span>{choice("1ケース（24本入）", "1 case (24 bottles)")}</span>
          <b>¥5,600</b>
        </div>
        <div className="cap">
          <span>{choice("バラ　¥250 / 本", "Singles · ¥250 each")}</span>
          {show ? (
            <b>{count} × ¥250</b>
          ) : (
            <div className="stepper">
              <button
                aria-label={choice("減らす", "Decrease")}
                disabled={count === 0}
                onClick={() => setCount(count - 1)}
              >
                −
              </button>
              <output>{count}</output>
              <button
                aria-label={choice("増やす", "Increase")}
                disabled={count === 24}
                onClick={() => setCount(count + 1)}
              >
                +
              </button>
            </div>
          )}
        </div>
        {!show && (
          <div className="progress">
            <div style={{ transform: "scaleX(" + progress / 100 + ")" }} />
          </div>
        )}
        {show && (
          <div className="breakdown">
            <small>
              {choice("本数の内訳", "Bottles by unit")}　 ·　24 + {count} ={" "}
              {24 + count}
            </small>
            <EvilBarChart
              className="bars"
              config={{
                qty: {
                  label: choice("本数", "Bottles"),
                  colors: { light: ["#47deda"], dark: ["#47deda"] },
                },
              }}
              data={[
                { name: choice("ケース", "Case"), qty: 24 },
                { name: choice("バラ", "Singles"), qty: count },
              ]}
              xDataKey="name"
            >
              <EvilBarChart.XAxis dataKey="name" />
              <EvilBarChart.Bar
                dataKey="qty"
                variant="gradient"
                isAnimationActive={play}
              />
            </EvilBarChart>
          </div>
        )}
        <div className="cap amount">
          <span>
            {choice("合計", "Total")} · {24 + count} {choice("本", "bottles")}
          </span>
          {play ? (
            <AnimatedCounter prefix="¥" value={total} locale="ja-JP" />
          ) : (
            <strong>¥{total.toLocaleString("ja-JP")}</strong>
          )}
        </div>
        <BorderBeam
          size="line"
          theme="dark"
          colorVariant="ocean"
          active={play}
          style={{ borderRadius: 36 }}
        >
          <ExpandingArrowButton
            className="preview"
            accentClassName="chevrons"
            labelClassName="btntext"
            onClick={() => setShow(!show)}
          >
            {show
              ? choice("数量を変更", "Edit quantity")
              : choice("卸の画面を見る", "Preview receipt")}
          </ExpandingArrowButton>
        </BorderBeam>
      </div>
    </MotionConfig>
  );
}
createRoot(root).render(<Demo />);
