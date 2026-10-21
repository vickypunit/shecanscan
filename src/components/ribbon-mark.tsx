/** Awareness-ribbon mark (inline SVG, inherits currentColor). */
export function RibbonMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M32 6c-9 0-15 6.5-15 14.5 0 7 5 13 11 19.5L20 58l7 0 5-12 5 12 7 0-8-18c6-6.500 11-12.500 11-19.500C47 12.500 41 6 32 6Zm0 8c4.500 0 7 3 7 6.500 0 3.500-2.500 7-7 12-4.500-5-7-8.500-7-12C25 17 27.500 14 32 14Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}
