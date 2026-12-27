export default function PlusCross({ open }: { open: boolean }) {
  return (
    <span className={`plus-cross${open ? " is-open" : ""}`} aria-hidden="true">
      <span />
      <span />
    </span>
  );
}
