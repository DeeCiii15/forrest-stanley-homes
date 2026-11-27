"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "wait" | "show">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const inView = () => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 48;
    };

    const onScroll = () => {
      if (!inView()) {
        return;
      }
      setState("show");
      window.removeEventListener("scroll", onScroll);
    };

    const frame = requestAnimationFrame(() => {
      if (inView()) {
        return;
      }
      setState("wait");
      window.addEventListener("scroll", onScroll, { passive: true });
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const motion =
    state === "wait" ? "reveal" : state === "show" ? "reveal reveal-in" : "";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${motion} ${className}`}
    >
      {children}
    </div>
  );
}
