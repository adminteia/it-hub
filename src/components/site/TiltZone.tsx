"use client";

import { useRef } from "react";

export default function TiltZone({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const zoneRef = useRef<HTMLElement | null>(null);

  function onMove(event: React.MouseEvent<HTMLElement>) {
    const zone = zoneRef.current;
    if (!zone) return;
    const box = zone.getBoundingClientRect();
    zone.style.setProperty("--x", `${event.clientX - box.left}px`);
    zone.style.setProperty("--y", `${event.clientY - box.top}px`);
  }

  return (
    <section
      ref={zoneRef}
      className={`nx-zone ${className}`.trim()}
      onMouseMove={onMove}
      style={{ position: "relative" }}
    >
      {children}
      <div className="nx-ring" aria-hidden="true" />
    </section>
  );
}

export function tiltMove(event: React.MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  el.style.setProperty("--ry", `${x * 12}deg`);
  el.style.setProperty("--rx", `${-y * 12}deg`);
  el.style.setProperty("--l", "-6px");
}

export function tiltFlat(event: React.MouseEvent<HTMLElement>) {
  ["--ry", "--rx", "--l"].forEach((key) => {
    event.currentTarget.style.removeProperty(key);
  });
}
