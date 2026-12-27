export default function ArrowRelay({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span className={`arrow-relay ${className}`.trim()} aria-hidden="true">
      <span>→</span>
      <span>→</span>
    </span>
  );
}
