type Locale = (ja: string, en: string) => string;

const bowls = [
  ["assets/photos/hotaru-1-s.webp", "澄んだ塩", "Clear & light"],
  ["assets/bh/ramen.webp", "香ばしい醤油", "Deep soy"],
  ["assets/photos/hotaru-3-s.webp", "味玉入り", "Egg included"],
  ["assets/photos/hotaru-2-s.webp", "唐辛子の辛さ", "Chilli heat"],
];

export function Bowl({ index, l }: { index: number; l: Locale }) {
  const [src, ja, en] = bowls[index];
  return (
    <span className="shoku-image">
      <img
        src={src}
        width="190"
        height="85"
        loading="lazy"
        decoding="async"
        alt=""
      />
      <em>{l(ja, en)}</em>
    </span>
  );
}

// One continuous ink outline for each side, like the menu by the ticket machine.
const sides = [
  "M4 20C3 13 14 2 22 5S32 17 26 24S5 30 4 20ZM11 21C10 16 17 12 20 15S21 23 16 24Q12 25 11 21Z",
  "M3 16H29Q28 26 17 27Q6 26 3 16ZM11 28H21M5 11L28 5M5 13L28 8M12 9Q9 11 12 16M16 8Q13 11 16 16M20 8Q17 11 20 16",
  "M3 21C4 6 22 3 29 20Q27 26 23 23Q20 26 16 23Q12 26 9 23Q6 25 3 21ZM7 13L11 17M13 10L15 15M20 10L19 15M25 14L23 17",
  "M5 9V26Q5 28 8 28H19Q22 28 22 25V9Q22 3 17 5Q15 1 11 5Q4 3 5 9ZM22 11Q29 9 28 15V18Q28 21 22 21M6 10Q10 7 11 12Q13 17 15 11Q18 9 22 11M10 16V24M17 16V24",
  "M4 16H28Q27 26 16 27Q5 26 4 16ZM10 28H22M5 16Q4 12 10 10Q12 6 17 9Q22 6 23 10Q28 10 27 16M7 16L13 10M13 16L19 10M19 16L24 11",
  "M7 6H16L14 12Q21 16 19 25Q18 28 11 28Q3 28 4 23Q4 15 9 12ZM6 17H17M21 19H29L27 27H23ZM7 3H16",
];
export function Side({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="30"
      height="30"
      strokeWidth="1.55"
      stroke="currentColor"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={sides[index - 4]} />
    </svg>
  );
}

// Leave the original vector sleeve visible during decode, on a missing
// print, and until the shop or the regular’s pick actually comes into view.
function showPress(image: SVGImageElement | null) {
  if (!image || typeof IntersectionObserver === "undefined") return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    image.setAttribute("href", "assets/bh/onkei-press.webp");
  });
  observer.observe(image.ownerSVGElement!);
  return () => observer.disconnect();
}

export function Jacket({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 100 100" className="jacket" aria-hidden="true">
      <rect
        width="100"
        height="100"
        fill={["#de5e32", "#28415b", "#529986"][index]}
      />
      <circle
        cx="56"
        cy="38"
        r="26"
        fill={["#ffc864", "#ffeaca", "#f8b585"][index]}
      />
      <g fill="#13232f">
        {index === 0 ? (
          <path d="M5 65H19V49H29L29 37H34V57H39V32H41V16H42V32L45 36V46H53V52H59V37H67V59H76V31H82V48H88V44H100V74H5Z" />
        ) : index === 1 ? (
          <path d="M25 68L45 43L54 54L78 25L100 58V73H25ZM26 51Q77 34 79 74L25 84Z" />
        ) : (
          <path
            d="M7 63L44 36H89L100 49V71L71 77ZM46 37L43 65L52 68L57 37M63 37L61 70H68L71 37"
            fillRule="evenodd"
          />
        )}
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={"M22 " + (68 + i * 4) + "H100"}
          stroke="#f4d8a2"
          strokeWidth={i * 0.18 + 0.6}
        />
      ))}
      <rect x="4" width="15" height="100" fill="#f2dfa9" />
      <image
        ref={showPress}
        x={-100 * index}
        width="300"
        height="100"
        onError={(event) => event.currentTarget.removeAttribute("href")}
      />
      {Array.from(["東京の雨", "紙の月", "始発"][index]).map((t, i) => (
        <text
          key={i}
          x="11.5"
          y={14 + i * 14}
          fontSize={11}
          textAnchor="middle"
          fill="#162435"
        >
          {t}
        </text>
      ))}
      <text x="24" y="95" fontSize="7" letterSpacing="2" fill="#ffefdb">
        ONK · 00{1 + index}
      </text>
    </svg>
  );
}

const prints = {
  bar: [
    "assets/bh/bar.webp",
    "生ビール　2杯",
    "Draft beer for two",
    "PROPAGANDA",
  ],
  hotaru: [
    "assets/bh/ramen.webp",
    "塩らーめん ＋ 味玉",
    "Shio ramen + egg",
    "MENYA HOTARU",
  ],
  kaede: [
    "assets/bh/coffee.webp",
    "朝の一杯",
    "Morning pour-over",
    "KAEDE & KETTLE",
  ],
  bloom: [
    "assets/photos/petal-3.webp",
    "季節の花束",
    "Seasonal bouquet",
    "HANABIYORI",
  ],
  vinyl: ["", "東京の雨", "Tokyo Rain", "ONKEI RECORDS"],
};
export function Pick({ shop, l }: { shop: keyof typeof prints; l: Locale }) {
  const [url, ja, en, title] = prints[shop];
  return (
    <div className="guest-print">
      {url ? (
        <img src={url} alt="" decoding="async" loading="lazy" />
      ) : (
        <div className="record-art">
          <i />
          <Jacket index={0} />
        </div>
      )}
      <div>
        <small>{title}</small>
        <b>{l(ja, en)}</b>
      </div>
    </div>
  );
}

export const noodleTypes = [
  ["やわらかめ", "Soft"],
  ["ふつう", "Regular"],
  ["かため", "Firm"],
];
export function Firmness({
  choice,
  change,
  l,
}: {
  choice: number;
  change: (n: number) => void;
  l: Locale;
}) {
  return (
    <div
      className="firmness"
      role="group"
      aria-label={l("麺のかたさ", "Noodle texture")}
    >
      <span>{l("麺のかたさ", "Texture")}</span>
      {noodleTypes.map(([ja, en], i) => (
        <button
          type="button"
          aria-pressed={i === choice}
          key={i}
          onClick={() => change(i)}
        >
          {l(ja, en)}
        </button>
      ))}
    </div>
  );
}
