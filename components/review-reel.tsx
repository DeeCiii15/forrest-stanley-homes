"use client";

import { useEffect, useRef, useState } from "react";
import { experienceRating, reviewSource, reviews, type ClientReview } from "@/lib/reviews";

const COLLAPSE_AT = 240;

function ReviewCard({ review }: { review: ClientReview }) {
  const [open, setOpen] = useState(false);
  const long = review.quote.length > COLLAPSE_AT;

  return (
    <article
      className={`navy-cross flex w-[min(74vw,28rem)] shrink-0 snap-start flex-col p-6 text-white sm:p-8 ${open ? "" : "h-[21rem]"}`}
    >
      <blockquote
        className={`font-serif text-xl leading-snug font-normal tracking-[-0.02em] ${open ? "" : "line-clamp-5"}`}
      >
        “{review.quote}”
      </blockquote>
      <div className="mt-4 h-5">
        {long ? (
          <button
            type="button"
            className="text-[11px] font-medium tracking-[0.16em] text-white/75 uppercase underline decoration-white/30 underline-offset-4"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "Show less" : "Read more"}
          </button>
        ) : null}
      </div>
      <p className="mt-auto pt-6 text-[11px] font-medium tracking-[0.16em] text-white uppercase">
        {review.name}
        <span className="mt-1 block font-sans font-normal tracking-normal text-white/60 normal-case">
          {review.role} · {review.place} · {review.year}
        </span>
      </p>
    </article>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path
        d={direction === "left" ? "M14.5 5.5 8 12l6.5 6.5" : "M9.5 5.5 16 12l-6.5 6.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ReviewReel() {
  const scroller = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const node = scroller.current;
    if (!node) return;
    setEdges({
      start: node.scrollLeft <= 4,
      end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 4,
    });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const move = (direction: number) => {
    const node = scroller.current;
    if (!node) return;
    const card = node.querySelector("article");
    const distance = card ? card.getBoundingClientRect().width + 16 : node.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * distance, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      className="border-b border-line bg-paper py-16 text-ink sm:py-20"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.24em] text-brass uppercase">
          Clients
        </p>
        <span className="mt-3 block h-px w-10 bg-brass" aria-hidden />
        <h2
          id="reviews-heading"
          className="mt-4 max-w-[16ch] font-serif text-3xl leading-[1.05] font-normal tracking-[-0.02em] sm:text-5xl"
        >
          In their words.
        </h2>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-[84rem] items-center gap-2 px-3 sm:gap-4 sm:px-8">
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-navy transition-opacity disabled:opacity-30"
          aria-label="Previous reviews"
          disabled={edges.start}
          onClick={() => move(-1)}
        >
          <Arrow direction="left" />
        </button>
        <div
          ref={scroller}
          onScroll={update}
          className="no-scrollbar flex min-w-0 flex-1 snap-x snap-mandatory items-start gap-4 overflow-x-auto"
        >
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-navy transition-opacity disabled:opacity-30"
          aria-label="Next reviews"
          disabled={edges.end}
          onClick={() => move(1)}
        >
          <Arrow direction="right" />
        </button>
      </div>

      <p className="mx-auto mt-8 w-full max-w-[84rem] px-5 text-sm leading-6 font-light text-muted sm:px-8">
        Rated {experienceRating.score} from {experienceRating.count} reviews on{" "}
        <a
          className="underline decoration-line underline-offset-4"
          href={experienceRating.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {experienceRating.label}
        </a>
        . These notes are public comments, also published on{" "}
        <a
          className="underline decoration-line underline-offset-4"
          href={reviewSource.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {reviewSource.label}
        </a>
        .
      </p>
    </section>
  );
}
