export default function PlusMark({ open }: { open: boolean }) {
  return (
    <svg
      className={`nx-plus${open ? " is-open" : ""}`}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ff7352"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
