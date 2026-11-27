import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export function TextLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className =
    "font-medium text-navy underline decoration-line underline-offset-[0.2em] transition-colors hover:decoration-navy";

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function PrimaryLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className =
    "inline-flex min-h-12 items-center justify-center bg-navy px-6 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-navy/80";

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center justify-center border border-navy px-6 text-[11px] font-medium tracking-[0.18em] text-navy uppercase transition-colors hover:bg-navy hover:text-white"
    >
      {children}
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-line">
      <Reveal className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-[11px] font-medium tracking-[0.24em] text-brass uppercase">
          {eyebrow}
        </p>
        <span className="mt-4 block h-px w-10 bg-brass" aria-hidden />
        <h1 className="mt-5 max-w-[14ch] font-serif text-5xl leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.75] font-light text-muted">
          {lede}
        </p>
      </Reveal>
    </header>
  );
}

export function GuideSections({
  sections,
}: {
  sections: { heading: string; paragraphs: string[] }[];
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      {sections.map((section, index) => (
        <Reveal key={section.heading} delay={index * 40}>
          <section className="grid gap-4 border-b border-line py-14 md:grid-cols-[14rem_1fr] md:gap-16">
            <h2 className="font-serif text-4xl leading-none tracking-tight text-ink">
              {section.heading}
            </h2>
            <div className="space-y-4 text-base leading-7 text-ink">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}

export type SectionTone = "paper" | "deep" | "white";

const sectionTone: Record<SectionTone, string> = {
  paper: "bg-paper",
  deep: "bg-paper-deep",
  white: "bg-white",
};

export function PictureStory({
  eyebrow,
  title,
  children,
  src,
  alt,
  caption,
  position = "object-center",
  aspect = "aspect-[3/4]",
  flip = false,
  tone = "paper",
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  src: string;
  alt: string;
  caption?: string;
  position?: string;
  aspect?: string;
  flip?: boolean;
  tone?: SectionTone;
}) {
  return (
    <section className={`border-b border-line ${sectionTone[tone]}`}>
      <Reveal className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-14 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-2">
        <figure className={flip ? "lg:order-2" : undefined}>
          <div className={`relative overflow-hidden bg-paper-deep ${aspect}`}>
            <Image
              src={src}
              alt={alt}
              fill
              className={`object-cover ${position}`}
              sizes="(min-width: 1024px) 36rem, 100vw"
            />
          </div>
          {caption ? (
            <figcaption className="mt-3 text-sm leading-6 text-muted">{caption}</figcaption>
          ) : null}
        </figure>
        <div className={flip ? "lg:order-1" : undefined}>
          <p className="text-[11px] font-medium tracking-[0.22em] text-navy uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-5xl">
            {title}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-muted">
            {children}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function DetailGrid({
  eyebrow,
  title,
  items,
  tone = "deep",
}: {
  eyebrow: string;
  title: string;
  items: { title: string; body: string }[];
  tone?: SectionTone;
}) {
  return (
    <section className={`border-b border-line ${sectionTone[tone]}`}>
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] font-medium tracking-[0.22em] text-navy uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-3 max-w-[18ch] font-serif text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-5xl">
          {title}
        </h2>
        <ul className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.title} className="border-t border-line pt-5">
              <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
              <p className="mt-2 leading-7 text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Questions({
  heading,
  items,
  tone = "paper",
}: {
  heading: string;
  items: { q: string; a: string }[];
  tone?: SectionTone;
}) {
  return (
    <section className={`border-b border-line ${sectionTone[tone]}`}>
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <h2 className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-ink">
          {heading}
        </h2>
        <dl className="divide-y divide-line border-t border-line">
          {items.map((item) => (
            <div key={item.q} className="py-6">
              <dt className="font-serif text-2xl leading-snug text-ink">
                {item.q}
              </dt>
              <dd className="mt-3 leading-7 text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function TalkToForrest({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <section className="bg-paper px-5 pt-6 pb-16 sm:px-8 sm:pt-10 sm:pb-24">
      <Reveal className="navy-cross mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 text-white sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:py-16">
        <div className="max-w-xl">
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 leading-relaxed text-white/70">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex min-h-12 items-center justify-center bg-white px-6 text-[11px] font-medium tracking-[0.18em] text-navy uppercase"
          >
            Call {site.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center border border-white/40 px-6 text-[11px] font-medium tracking-[0.18em] text-white uppercase hover:bg-white hover:text-navy"
          >
            Send a message
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link
                href={item.href}
                className="underline decoration-line underline-offset-4 hover:text-navy"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
