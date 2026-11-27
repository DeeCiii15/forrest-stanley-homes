"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const modes = [
  {
    id: "sale",
    label: "For sale",
    title: "The homes he has listed right now.",
    body: "Photos, prices, and status stay on his Palmetto Group profile, where the MLS record updates. Open that list instead of a copy that will go stale.",
  },
  {
    id: "sold",
    label: "Sold",
    title: "Closings, on the same record.",
    body: "Houses he has taken through to a closing are published with the active listings. That history is the brokerage record, refreshed with the MLS.",
  },
] as const;

export function HomeListings() {
  const [modeId, setModeId] = useState<(typeof modes)[number]["id"]>("sale");
  const mode = modes.find((item) => item.id === modeId) ?? modes[0];

  return (
    <section id="listings" className="scroll-mt-20 border-b border-line bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] text-brass uppercase">
              Listings
            </p>
            <span className="mt-4 block h-px w-10 bg-brass" aria-hidden />
          </div>
          <div role="tablist" aria-label="Listing status" className="flex gap-6">
            {modes.map((item) => {
              const selected = item.id === mode.id;
              return (
                <button
                  key={item.id}
                  id={`listings-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="listings-panel"
                  className={`font-serif text-3xl font-normal tracking-[-0.02em] transition-opacity sm:text-4xl ${
                    selected ? "text-ink" : "text-ink/25 hover:text-ink/50"
                  }`}
                  onClick={() => setModeId(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="listings-panel"
          role="tabpanel"
          aria-labelledby={`listings-tab-${mode.id}`}
          key={mode.id}
          className="swap-in mt-10 max-w-3xl"
        >
          <h2 className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-6xl">
            {mode.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-[1.75] font-light text-muted">
            {mode.body}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.listingsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center bg-navy px-6 text-[11px] font-medium tracking-[0.18em] text-white uppercase"
          >
            Open the live list
          </a>
          <a
            href={site.listingsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center border border-navy px-6 text-[11px] font-medium tracking-[0.18em] text-navy uppercase"
          >
            Forrest&apos;s listings
          </a>
        </div>
      </div>
    </section>
  );
}
