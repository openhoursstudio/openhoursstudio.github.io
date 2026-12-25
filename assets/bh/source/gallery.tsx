import { morningReel } from "./asagiri";
import { StationSeal } from "./eki";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { Card, CardContent } from "./lib/affect-card";
import { TiltCard } from "./lib/tilt-card";
const cases = [
  {
    slug: "hotaru",
    image: "ramen",
    title: ["麺屋ほたる", "Menya Hotaru"],
    category: ["深夜ラーメン店", "Late-night ramen"],
  },
  {
    slug: "kaede-kettle",
    image: "coffee",
    title: ["Kaede & Kettle", "Kaede & Kettle"],
    category: ["ハンドドリップ珈琲店", "Hand-drip café"],
  },
];
function Case({ project, lang, motion }) {
  const [show, setShow] = useState(false);
  const { slug, image, title, category } = project;
  const page = "work/" + slug + "/index.html";
  const night = slug === "hotaru";
  return (
    <Card as="article" className="case">
      <CardContent>
        <div className="eki-strip" aria-hidden="true">
          <span>{night ? "01" : "02"}　/　{night ? "OSAKA" : "KYOTO"}</span>
          <i />
          <span>{night ? "00:00" : "07:00"} JST</span>
        </div>
        <TiltCard max={motion ? 7 : 0} className="tilt" glare={motion}>
          <div className="cover" data-preview={show}>
            <a href={page} tabIndex={-1} aria-label={title[lang]}>
              <img
                className="cover-shot"
                loading="lazy"
                decoding="async"
                src={"assets/bh/" + image + ".webp"}
                width="1536"
                height="1024"
                alt=""
              />
              <div className="mockups" aria-hidden="true">
                <img
                  className="wide-shot"
                  src={"assets/shots/" + slug + "-desk.webp"}
                  width="1200"
                  height="750"
                  alt=""
                />
                <img
                  className="thin-shot"
                  src={"assets/shots/" + slug + "-phone.webp"}
                  width="520"
                  height="1125"
                  alt=""
                />
              </div>
            </a>
            <button
              type="button"
              className="switch-art"
              aria-label={
                (show
                  ? lang
                    ? "Show photo"
                    : "写真に戻る"
                  : lang
                    ? "Preview site"
                    : "サイトを見る") +
                " · " +
                title[lang]
              }
              aria-pressed={show}
              onClick={() => setShow(!show)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                {show ? (
                  <>
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <circle cx="9" cy="9" r="1.6" />
                    <path d="m3 17 6-4 3 2 4-5 5 6" />
                  </>
                ) : (
                  <>
                    <path d="M12 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2M5 20h7M9 17v3" />
                    <rect x="15" y="10" width="7" height="11" rx="1" />
                  </>
                )}
              </svg>
              {show
                ? lang
                  ? "Show photo"
                  : "写真に戻る"
                : lang
                  ? "Preview site"
                  : "サイトを見る"}
            </button>
          </div>
        </TiltCard>
        <div className="caption">
          <StationSeal night={night} mark={"eki-" + slug} />
          <div>
            <small>
              {category[lang]}　/　{lang ? "Concept" : "コンセプト"}
            </small>
            <h3>
              <a href={page}>
                {title[lang]}
                <svg
                  width="26"
                  height="26"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M4 20 20 4M4 4h16v16" />
                </svg>
              </a>
            </h3>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
function Gallery() {
  const state = () => ({
    lang: document.documentElement.lang === "ja" ? 0 : 1,
    motion: document.body.classList.contains("play"),
  });
  const [view, setView] = useState(state);
  useEffect(() => {
    const update = () => setView(state());
    document.addEventListener("langchange", update);
    document.addEventListener("motion", update);
    return () => {
      document.removeEventListener("langchange", update);
      document.removeEventListener("motion", update);
    };
  }, []);
  return cases.map((project) => (
    <Case key={project.slug} project={project} {...view} />
  ));
}
const target = document.getElementById("cases");
if (target) createRoot(target).render(<Gallery />);

const reel = document.querySelector(".asagiri");
if (reel) morningReel(reel);
