"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { recordFigures } from "@/lib/awards";

function formatFigure(
  value: number,
  figure: (typeof recordFigures)[number],
  done: boolean,
) {
  const shown = figure.id === "homes" ? value.toLocaleString("en-US") : String(value);
  const suffix = done ? figure.suffix : figure.suffix.replace("+", "");
  return `${figure.prefix}${shown}${suffix}`;
}

function CountFigure({ figure }: { figure: (typeof recordFigures)[number] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [value, setValue] = useState<number>(figure.end);
  const [done, setDone] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - progress) ** 3;
        setValue(Math.round(figure.end * eased));
        setDone(progress >= 1);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      setValue(0);
      setDone(false);
      frame = requestAnimationFrame(tick);
    };

    const inView = () => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.9 && rect.bottom > 40;
    };

    if (inView()) run();

    const onScroll = () => {
      if (inView()) {
        window.removeEventListener("scroll", onScroll);
        run();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [figure.end]);

  const text = formatFigure(value, figure, done);

  return (
    <p
      ref={ref}
      className="font-serif text-5xl leading-none font-normal tracking-[-0.03em] sm:text-6xl"
      aria-label={formatFigure(figure.end, figure, true)}
    >
      {text}
    </p>
  );
}

function sealPoint(radius: number, degrees: number) {
  const radians = (degrees * Math.PI) / 180;
  return [120 + Math.sin(radians) * radius, 120 - Math.cos(radians) * radius];
}

function sealArc(radius: number, start: number, end: number, clockwise: boolean) {
  const [x1, y1] = sealPoint(radius, start);
  const [x2, y2] = sealPoint(radius, end);
  const delta = clockwise ? (end - start + 360) % 360 : (start - end + 360) % 360;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${delta > 180 ? 1 : 0} ${clockwise ? 1 : 0} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function starPoints(cx: number, cy: number, outer: number) {
  const inner = outer * 0.4;
  return Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = (Math.PI * index) / 5 - Math.PI / 2;
    return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`;
  }).join(" ");
}

function ropeStrand(radius: number, phase: number) {
  const steps = 240;
  let path = "";
  for (let index = 0; index <= steps; index++) {
    const turn = (index / steps) * Math.PI * 2;
    const wobble = Math.sin(turn * 16 + phase) * 1.8;
    const r = radius + wobble;
    const x = 120 + Math.sin(turn) * r;
    const y = 120 - Math.cos(turn) * r;
    path += `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return path;
}

function BestOfPeeDeeSeal({ className }: { className: string }) {
  const ribbon = "#285c79";
  const yearBlue = "#3d8fc2";
  const gold = "#f4d668";
  const toothCount = 32;
  const teeth = Array.from({ length: toothCount * 2 }, (_, index) => {
    const radius = index % 2 === 0 ? 114 : 101;
    const [x, y] = sealPoint(radius, (360 / (toothCount * 2)) * index);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label="2019 Best of the Pee Dee">
      <polygon points={teeth} fill={ribbon} />
      <circle cx="120" cy="120" r="101" fill={gold} />
      <path id="bopd-top" d={sealArc(90, -78, 78, true)} fill="none" />
      <path id="bopd-bottom" d={sealArc(93, 246, 114, false)} fill="none" />
      <text fill={ribbon} fontSize="14.5" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" letterSpacing="1.2">
        <textPath href="#bopd-top" startOffset="50%" textAnchor="middle">
          BEST OF THE
        </textPath>
      </text>
      <text fill={ribbon} fontSize="20" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" letterSpacing="2">
        <textPath href="#bopd-bottom" startOffset="50%" textAnchor="middle">
          PEE DEE
        </textPath>
      </text>
      <path d={ropeStrand(72, 0)} fill="none" stroke={ribbon} strokeWidth="2.2" strokeLinecap="round" />
      <path d={ropeStrand(72, Math.PI)} fill="none" stroke="#5b9dbe" strokeWidth="1.6" strokeLinecap="round" />
      <polygon points={starPoints(97, 93, 7)} fill={yearBlue} />
      <polygon points={starPoints(120, 85, 7.4)} fill={yearBlue} />
      <polygon points={starPoints(143, 93, 7)} fill={yearBlue} />
      <text
        x="120"
        y="126"
        textAnchor="middle"
        fill={yearBlue}
        fontSize="36"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
      >
        2019
      </text>
      <text
        x="120"
        y="141"
        textAnchor="middle"
        fill={ribbon}
        fontSize="8"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
      >
        Morning News
      </text>
      <rect x="102" y="144.5" width="9" height="6.5" fill="#c34640" />
      <text
        x="106.5"
        y="149.5"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="4"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
      >
        SC
      </text>
      <text
        x="113"
        y="150.2"
        fill={ribbon}
        fontSize="6"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        letterSpacing="0.3"
      >
        NOW
      </text>
    </svg>
  );
}

export function AwardMarks() {
  return (
    <ul className="grid max-w-lg grid-cols-3 items-end gap-3 sm:gap-5" aria-label="Awards">
      <li className="flex flex-col items-center text-center">
        <BestOfPeeDeeSeal className="h-20 w-20 sm:h-24 sm:w-24" />
        <p className="mt-2 text-[10px] leading-tight font-medium tracking-[0.12em] text-navy uppercase sm:text-[11px]">
          2019 Best REALTOR®
        </p>
      </li>
      <li className="flex flex-col items-center text-center">
        <a
          href="https://peedeerealtors.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pee Dee REALTORS Association, 2014 REALTOR of the Year"
          className="inline-flex"
        >
          <Image
            src="/awards/pee-dee-realtors.webp"
            alt=""
            width={250}
            height={70}
            className="h-8 w-auto max-w-full sm:h-10"
          />
        </a>
        <p className="mt-2 text-[10px] leading-tight font-medium tracking-[0.12em] text-navy uppercase sm:text-[11px]">
          2014 REALTOR® of the Year
        </p>
      </li>
      <li className="flex flex-col items-center text-center">
        <a
          href="https://peedeerealtors.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pee Dee REALTORS Association, 2013 Association President"
          className="inline-flex"
        >
          <Image
            src="/awards/pee-dee-realtors.webp"
            alt=""
            width={250}
            height={70}
            className="h-8 w-auto max-w-full sm:h-10"
          />
        </a>
        <p className="mt-2 text-[10px] leading-tight font-medium tracking-[0.12em] text-navy uppercase sm:text-[11px]">
          2013 Association President
        </p>
      </li>
    </ul>
  );
}

export function AwardBanner() {
  return (
    <section aria-label="Experience and sales">
      <div className="navy-cross text-white">
        <ul className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {recordFigures.map((figure) => (
            <li key={figure.id} className="px-4 py-10 text-center sm:py-12">
              <CountFigure figure={figure} />
              <p className="mt-3 text-[11px] font-medium tracking-[0.16em] text-white/70 uppercase">
                {figure.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
