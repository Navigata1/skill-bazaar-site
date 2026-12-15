export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      aria-hidden="true"
      className="brand-mark"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        fill="currentColor"
        stroke="none"
        d="m20 7 2 10 5-4-4 5 10 2-10 2 4 5-5-4-2 10-2-10-5 4 4-5-10-2 10-2-4-5 5 4Z"
      />
      <path d="m20 3 17 17-17 17L3 20Z" />
    </svg>
  );
}
