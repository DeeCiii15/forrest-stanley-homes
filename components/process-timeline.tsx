"use client";

import { useEffect, useRef, useState } from "react";
import type { SectionTone } from "@/components/content";

const toneClass: Record<SectionTone, string> = {
  paper: "bg-paper",
  deep: "bg-paper-deep",
  white: "bg-white",
};

const nodeClass: Record<SectionTone, string> = {
  paper: "bg-paper",
  deep: "bg-paper-deep",
  white: "bg-white",
};

export function ProcessTimeline({
  eyebrow,
  title,
  steps,
  tone = "white",
  pinned = false,
}: {
  eyebrow: string;
  title: string;
  steps: { title: string; body: string }[];
  tone?: SectionTone;
  pinned?: boolean;
}) {
  const track = useRef<HTMLElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  const lock = pinned && !reduce;

  useEffect(() => {
    if (!lock) return;
    const node = track.current;
    if (!node) return;

    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const scrollable = node.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(scrollable, 0));
      const progress = scrollable <= 0 ? 0 : passed / scrollable;
      const index = Math.round(progress * (steps.length - 1));
      setActive((current) => (current === index ? current : index));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [lock, steps.length]);

  const choose = (index: number) => {
    if (!lock || !track.current) {
      setActive(index);
      if (!lock) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        items.current[index]?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center",
        });
      }
      return;
    }

    const node = track.current;
    const start = node.getBoundingClientRect().top + window.scrollY;
    const scrollable = node.offsetHeight - window.innerHeight;
    const top = start + (steps.length === 1 ? 0 : (index / (steps.length - 1)) * scrollable);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  };

  if (lock) {
    const step = steps[active];
    return (
      <section
        ref={track}
        className={`border-b border-line ${toneClass[tone]}`}
        style={{ height: `calc(100dvh + ${(steps.length - 1) * 42}vh)` }}
      >
        <div className="sticky top-0 flex h-dvh flex-col justify-center px-5 pt-20 pb-24 sm:px-8 lg:pb-16">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[17rem_1fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-navy uppercase">
                {eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                {title}
              </h2>
              <ol className="mt-6 flex gap-2 overflow-x-auto pb-1 lg:mt-8 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                {steps.map((item, index) => {
                  const current = index === active;
                  return (
                    <li key={item.title} className="shrink-0">
                      <button
                        type="button"
                        aria-current={current ? "step" : undefined}
                        onClick={() => choose(index)}
                        className={`flex items-center gap-3 rounded-full px-2 py-1.5 text-left text-sm transition-colors lg:w-full lg:rounded-sm lg:px-3 lg:py-2 ${
                          current ? "bg-paper-deep text-ink" : "text-muted hover:text-ink"
                        }`}
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] ${
                            index <= active
                              ? "border-navy bg-navy text-white"
                              : `border-line text-navy ${nodeClass[tone]}`
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span className="hidden lg:inline">{item.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12" aria-live="polite">
              <h3 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">{step.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">{step.body}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const progress = steps.length > 1 ? (active / (steps.length - 1)) * 100 : 0;

  return (
    <section className={`border-b border-line ${toneClass[tone]}`}>
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] font-medium tracking-[0.22em] text-navy uppercase">{eyebrow}</p>
        <h2 className="mt-3 max-w-[18ch] font-serif text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-5xl">
          {title}
        </h2>
        <ol className="relative mt-12">
          <span className="absolute top-4 bottom-4 left-4 w-px bg-line" aria-hidden />
          <span
            className="absolute top-4 left-4 w-px origin-top bg-navy"
            style={{ height: `calc(${progress}% - 0.5rem)` }}
            aria-hidden
          />
          {steps.map((step, index) => {
            const current = index === active;
            const reached = index <= active;
            return (
              <li
                key={step.title}
                ref={(node) => {
                  items.current[index] = node;
                }}
                className="relative pb-2"
                aria-current={current ? "step" : undefined}
              >
                <div className="grid grid-cols-[2rem_1fr] gap-4 sm:gap-6">
                  <button
                    type="button"
                    className={`relative z-10 mt-3 grid h-8 w-8 place-items-center rounded-full border text-[11px] font-medium ${
                      reached
                        ? "border-navy bg-navy text-white"
                        : `border-line text-navy ${nodeClass[tone]}`
                    }`}
                    aria-label={`Step ${index + 1}: ${step.title}`}
                    onClick={() => choose(index)}
                  >
                    {index + 1}
                  </button>
                  <div className={`mb-4 rounded-sm px-4 py-4 sm:px-5 ${current ? "bg-paper-deep" : ""}`}>
                    <h3 className="font-serif text-2xl leading-snug text-ink">
                      <button type="button" className="text-left" onClick={() => choose(index)}>
                        {step.title}
                      </button>
                    </h3>
                    <p className="mt-2 leading-7 text-muted">{step.body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
