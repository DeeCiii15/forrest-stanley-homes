"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  return pathname === href;
}

function isExternal(href: string): href is `http${string}` {
  return href.startsWith("http");
}

function CallOrText({ prominent = false }: { prominent?: boolean }) {
  return (
    <a
      href={`tel:${site.phoneTel}`}
      className="inline-flex items-center gap-2 whitespace-nowrap"
    >
      <span
        className={`font-medium tracking-[0.2em] uppercase opacity-60 ${prominent ? "text-xs" : "text-[10px]"}`}
      >
        Call or text
      </span>
      <span
        className={`font-serif leading-none font-medium tracking-normal normal-case ${prominent ? "text-3xl" : "text-lg"}`}
      >
        {site.phoneDisplay}
      </span>
    </a>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 8;
      setScrolled((current) => (current === next ? current : next));
    };

    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero
          ? "is-overlay bg-transparent text-white"
          : "border-b border-line bg-paper text-ink"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 sm:gap-3.5">
          <Image
            src={site.logo}
            alt={site.logoAlt}
            width={800}
            height={267}
            priority
            className={`brand-mark h-6 w-auto shrink-0 sm:h-8 ${overHero ? "brightness-0 invert" : ""}`}
          />
          <span className="h-5 w-px shrink-0 bg-current opacity-40" aria-hidden />
          <span className="truncate text-[12px] font-medium tracking-[0.16em] uppercase sm:text-[13px] sm:tracking-[0.2em]">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const current = isCurrent(pathname, item.href);
            const className = `text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-60 ${
              current ? "opacity-100" : "opacity-80"
            }`;
            if (isExternal(item.href)) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={className}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={className}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden lg:inline-flex">
            <CallOrText />
          </span>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative block h-5 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-200 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"
                }`}
              />
              <span
                className={`absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-200 ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-paper px-6 py-8 text-ink lg:hidden"
        >
          <ul className="flex flex-col">
            {nav.map((item, index) => (
              <li key={item.href} className="border-b border-line">
                {isExternal(item.href) ? (
                  <a
                    href={item.href}
                    style={{ animationDelay: `${index * 60}ms` }}
                    className="hero-rise flex min-h-16 items-center font-serif text-4xl"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    style={{ animationDelay: `${index * 60}ms` }}
                    className="hero-rise flex min-h-16 items-center font-serif text-4xl"
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-8">
              <CallOrText prominent />
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
