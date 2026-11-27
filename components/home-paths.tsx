"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const lines = ["Find your new Florence home,", "or sell the one you have."] as const;

const paths = [
  {
    href: "/buy",
    title: "I'm buying",
    src: "/moments/closing-stairs.webp",
    alt: "Forrest Stanley with a family and their baby on the stairs of a house, holding a sold sign.",
    position: "object-[center_30%]",
    motion: "buy",
  },
  {
    href: "/sell",
    title: "I'm selling",
    src: "/moments/closing-porch.webp",
    alt: "Forrest Stanley with a client on a brick porch, holding a sold sign.",
    position: "object-[center_42%]",
    motion: "sell",
  },
] as const;

function letterDelay(index: number) {
  return { animationDelay: `${index * 28}ms` };
}

export function HomePaths() {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const inView = () => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.82 && rect.bottom > 48;
    };

    if (inView()) {
      setPhase("play");
      return;
    }

    setPhase("wait");
    const onScroll = () => {
      if (!inView()) return;
      setPhase("play");
      window.removeEventListener("scroll", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const playing = phase === "play";
  let index = 0;

  return (
    <section
      ref={ref}
      className="border-b border-line px-5 py-16 sm:py-24"
      aria-labelledby="paths-heading"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="paths-heading"
          aria-label="Find your new Florence home, or sell the one you have."
          className="text-center font-serif text-4xl leading-[1.15] font-normal tracking-[-0.02em] text-ink sm:text-5xl"
        >
          {lines.map((line, lineIndex) => (
            <span key={line}>
              {line.split(" ").map((word, wordIndex, words) => {
                const letters = [...word].map((character) => {
                  const current = index;
                  index += 1;
                  return (
                    <span
                      key={`${word}-${current}`}
                      aria-hidden
                      className={playing ? "script-char" : phase === "wait" ? "script-hold" : undefined}
                      style={playing ? letterDelay(current) : undefined}
                    >
                      {character}
                    </span>
                  );
                });
                const spaceIndex = index;
                if (wordIndex < words.length - 1) index += 1;
                return (
                  <span key={`${line}-${wordIndex}`} className="inline-block whitespace-nowrap">
                    {letters}
                    {wordIndex < words.length - 1 ? (
                      <span
                        aria-hidden
                        className={playing ? "script-char" : phase === "wait" ? "script-hold" : undefined}
                        style={playing ? letterDelay(spaceIndex) : undefined}
                      >
                        {"\u00a0"}
                      </span>
                    ) : null}
                  </span>
                );
              })}
              {lineIndex === 0
                ? (() => {
                    const gap = index;
                    index += 1;
                    return (
                      <>
                        <span
                          aria-hidden
                          className={playing ? "script-char" : phase === "wait" ? "script-hold" : undefined}
                          style={playing ? letterDelay(gap) : undefined}
                        >
                          {"\u00a0"}
                        </span>
                        <br className="hidden sm:block" />
                      </>
                    );
                  })()
                : null}
            </span>
          ))}
        </h2>
        <span
          className={`mx-auto mt-6 block h-px w-28 origin-center bg-navy sm:w-40 ${playing ? "path-rule-in" : phase === "wait" ? "script-hold" : ""}`}
          aria-hidden
        />
        <div className="mt-10 flex flex-col items-center justify-center gap-12 sm:mt-14 sm:flex-row sm:gap-16 lg:gap-24">
          {paths.map((path) => (
            <Link
              key={path.href}
              href={path.href}
              className={`group relative block aspect-square w-[min(78vw,22rem)] overflow-hidden rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy ${
                playing
                  ? path.motion === "buy"
                    ? "fly-buy"
                    : "fly-sell"
                  : phase === "wait"
                    ? path.motion === "buy"
                      ? "fly-hold-left"
                      : "fly-hold-right"
                    : ""
              }`}
            >
              <Image
                src={path.src}
                alt={path.alt}
                fill
                className={`object-cover transition duration-700 ease-out group-hover:scale-[1.04] ${path.position}`}
                sizes="(min-width: 640px) 22rem, 78vw"
              />
              <span
                className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,32,64,0.62)_0%,rgba(0,32,64,0.18)_68%)] transition-opacity duration-500 group-hover:opacity-90"
                aria-hidden
              />
              <span className="absolute inset-0 flex items-center justify-center px-8 text-center font-serif text-4xl leading-none text-white not-italic [text-shadow:0_2px_16px_rgba(0,16,32,0.45)]">
                {path.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
