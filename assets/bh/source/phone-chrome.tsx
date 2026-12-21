// Shared UI for both of the interactive screens on the physical handset.
export function PhoneStatus({ at }: { at: string }) {
  return (
    <div className="hs-status" aria-hidden="true">
      <b>{at}</b>
      <i />
      <svg viewBox="0 0 58 13" width="58" height="13" fill="currentColor">
        <path d="M1 11V8h2v3M5 11V6h2v5M9 11V4h2v7M13 11V2h2v9" />
        <path
          d="M19 4Q25 -1 31 4M21.3 6.4Q25 3.2 28.7 6.4M23.5 8.9Q25 7.2 26.5 8.9"
          stroke="currentColor"
          strokeWidth="1.65"
          fill="none"
          strokeLinecap="round"
        />
        <g transform="translate(16)">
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
        </g>
      </svg>
    </div>
  );
}

export function ActionIcon({
  name,
}: {
  name:
    | "go"
    | "edit"
    | "check"
    | "close"
    | "pause"
    | "play"
    | "seats"
    | "flower"
    | "record"
    | "calendar";
}) {
  const d = {
    go: "M4 12h15m-6-6 6 6-6 6",
    edit: "M4 20l4.7-1L20 7.7a2 2 0 0 0 0-2.8l-1-1a2 2 0 0 0-2.8 0L5 15zM14 6l4 4",
    check: "M4 12l5.5 5.5L20 7",
    close: "M6 6l12 12M6 18 18 6",
    pause: "M8 6v12m8-12v12",
    play: "M6.5 4.8v14.4L19 12z",
    seats:
      "M13 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM2.5 20c0-8 14-8 14 0M16.2 5Q22 8 16.2 11M18 14q4 1 4 6",
    flower:
      "M12 7C8-1 4 5 7 9c-7-2-7 6 0 5-5 6 3 10 5 3 2 7 10 3 5-3 7 1 7-7 0-5 3-4-1-10-5-2zM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
    record:
      "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0zM5.5 12q1-5.5 6.5-6.5M12 18.5q5.5-1 6.5-6.5",
    calendar:
      "M7.5 3v4m9-4v4M3 10h18M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM8 15l2.5 2.5 5-5",
  };
  return (
    <svg
      className="app-glyph"
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "pause" ? 3 : 1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d[name]} />
    </svg>
  );
}
