import Link from "next/link";

export default function PenLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="nx-pen" style={{ padding: "10px 0", fontSize: 18 }}>
      {children}
      <svg
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        fill="none"
        stroke="#ff7352"
        strokeWidth="4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path pathLength={1} d="M2 8C40 2 70 11 110 6S170 3 198 7" />
      </svg>
    </Link>
  );
}
