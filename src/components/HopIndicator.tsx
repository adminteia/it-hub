"use client";

import { useLayoutEffect, useRef, useState } from "react";

type HopBox = { x: number; y: number; w: number; h: number; ready: boolean };

export function useHopBox<T extends HTMLElement = HTMLElement>(
  activeKey: string,
  revision = "",
) {
  const rootRef = useRef<T | null>(null);
  const [box, setBox] = useState<HopBox>({
    x: 0,
    y: 0,
    w: 0,
    h: 0,
    ready: false,
  });

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    function measure() {
      const node = rootRef.current;
      if (!node) return;
      const active = node.querySelector<HTMLElement>(`[data-hop="${activeKey}"]`);
      if (!active) {
        setBox((current) => ({ ...current, ready: false }));
        return;
      }
      const rootRect = node.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      setBox({
        x: activeRect.left - rootRect.left + node.scrollLeft,
        y: activeRect.top - rootRect.top + node.scrollTop,
        w: activeRect.width,
        h: activeRect.height,
        ready: true,
      });
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [activeKey, revision]);

  return { rootRef, box };
}

export function HopPill({ box }: { box: HopBox }) {
  return (
    <span
      className={`hop-pill${box.ready ? " is-ready" : ""}`}
      style={{
        transform: `translate(${box.x}px, ${box.y}px)`,
        width: box.w,
        height: box.h,
      }}
      aria-hidden="true"
    />
  );
}
