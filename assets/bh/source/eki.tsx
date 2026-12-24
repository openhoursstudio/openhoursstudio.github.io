// A pair of original eki stamps. The tiny type follows the ink ring, not
// the document language, just like a station's romanised seal.
export function StationSeal({ night, mark }: { night: boolean; mark: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className="eki-seal" viewBox="0 0 128 128" fill="none" stroke="currentColor">
      <defs>
        <path id={mark} d="M13 64a51 51 0 1 1 102 0" />
      </defs>
      <circle cx="64" cy="64" r="61" strokeWidth="2.8" />
      <circle cx="64" cy="64" r="57.5" strokeDasharray=".6 1 .8 0 9 .6" />
      <circle cx="64" cy="64" r="47" strokeWidth="1.5" />
      <g fill="currentColor" stroke="none" fontFamily="Code, monospace" textAnchor="middle">
        <text fontSize="8.5" letterSpacing="2"><textPath href={"#" + mark} startOffset="50%">BEYOND HOURS</textPath></text>
        <text x="64" y="98" fontSize="9.5" letterSpacing="2.5">{night ? "OSAKA" : "KYOTO"}</text>
        <text x="64" y="43" lang="ja" fontSize="17" fontWeight="bold" letterSpacing="3">{night ? "大阪" : "京都"}</text>
      </g>
      <path d="M7 64h7m99 0h8M56 115h16M55 118h18" strokeWidth="2" />
      <path d="M18 61h14m-13-5h19M24 50h20m42 0h13M90 55h13m-9 5h14M21 80h20m-14 5h18m41-5h20m-23 5h19" strokeWidth="1.5" />
      <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {night ? (
          <>
            <path d="M37 67h54q-5 14-18 17H55Q42 81 37 67Zm19 18v2h16v-2m-30-14h44m-35-9q-5-3 0-7t0-7m8 13q-4-3 0-6t0-7" />
            <path d="M66 64q0-12 6-13l18-6M70 64q0-10 5-10l16-5m-17 15q1-8 7-8" />
            <path d="M42 66q8-10 19 0m18 0 5-6 3 6m-43 8h40l-10 8H54z" fill="currentColor" />
          </>
        ) : (
          <>
            <path d="M41 62h40q0 17-11 20H53Q43 80 41 62Zm41 2q20-6 8 6-4 4-10 4M36 83q18 8 55 0ZM49 68h25M52 72h20M58 76h9" />
            <path d="M53 58q-4-2 0-5t0-6m8 11q-5-2 0-6t0-5m8 11q-4-2 0-6" />
            <path d="m84 47-2 5-5-1 3 4-3 2 6 1 4-2 2-4-4 1Z" fill="currentColor" />
          </>
        )}
      </g>
      {[-1,1].map(side=><g key={side} transform={side<0?"translate(128 0) scale(-1 1)":""}>
        <path d="M10 73q4 33 37 42" strokeWidth="1.5" />
        <path d="m9 73 4 9 2-7m-3 10 5 5 1-7m-1 11 5 3-1-6m2 11 7 1-2-5m2 10h7l-4-5m6 11 6-1-5-4" strokeWidth="1.6" />
      </g>)}
    </svg>
  );
}
