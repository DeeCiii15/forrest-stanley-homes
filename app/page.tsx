import Image from "next/image";
import { AwardBanner, AwardMarks } from "@/components/award-banner";
import { ClosingRibbon } from "@/components/closing-ribbon";
import { TalkToForrest } from "@/components/content";
import { HomePaths } from "@/components/home-paths";
import { Reveal } from "@/components/reveal";
import { ReviewReel } from "@/components/review-reel";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Forrest Stanley, REALTOR in Florence, South Carolina",
  description:
    "Forrest Stanley is a REALTOR and real estate agent in Florence, South Carolina. He helps people buy and sell homes across the Pee Dee.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="relative -mt-16 min-h-dvh overflow-hidden bg-navy text-white">
        <Image
          src="/hero-farmhouse.webp"
          alt="A white farmhouse with a wide green lawn."
          fill
          priority
          className="city-pan object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_top,#002040_0%,rgba(0,32,64,0.72)_22%,rgba(0,32,64,0.18)_46%,transparent_68%)] lg:hidden"
          aria-hidden
        />
        <div
          className="absolute inset-0 hidden bg-gradient-to-r from-navy/80 via-navy/30 to-navy/5 lg:block"
          aria-hidden
        />
        <div className="relative z-10 flex min-h-dvh flex-col justify-end px-5 pt-28 pb-28 sm:px-10 lg:justify-center lg:px-16 lg:pb-16">
          <p className="hero-rise text-[11px] font-medium tracking-[0.28em] text-white/70 uppercase">
            {site.role} · Florence, South Carolina
          </p>
          <h1 className="hero-rise delay-1 mt-6 max-w-[12ch] font-serif text-[2.7rem] leading-[1.02] font-normal tracking-[-0.02em] sm:text-6xl lg:text-[4.6rem]">
            Buy or sell with real estate expertise{" "}
            <span className="italic">you can trust.</span>
          </h1>
        </div>
      </section>

      <HomePaths />

      <Reveal>
        <section className="grid border-b border-line lg:grid-cols-2">
          <div className="group relative h-[64vw] min-h-72 overflow-hidden lg:h-auto lg:min-h-[32rem]">
            <Image
              src="/forrest-stanley-portrait.webp"
              alt="Forrest Stanley, REALTOR in Florence, South Carolina."
              fill
              className="object-cover object-[center_28%] transition duration-700 ease-out group-hover:scale-[1.04]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="flex flex-col justify-center gap-10 px-5 py-10 sm:px-10 lg:py-14">
            <div>
              <p className="text-[11px] font-medium tracking-[0.24em] text-brass uppercase">
                About Forrest
              </p>
              <span className="mt-3 block h-px w-10 bg-brass" aria-hidden />
              <h2 className="mt-4 max-w-[16ch] font-serif text-3xl leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-5xl">
                A Florence REALTOR® since{" "}
                <span className="italic text-brass">1999.</span>
              </h2>
              <div className="mt-4 max-w-md space-y-4 text-base leading-7 font-light text-muted">
                <p>
                  I started in real estate because I like working with people.
                  I enjoy helping someone find the home they have been hoping
                  for, and I enjoy helping someone else sell when it is time
                  to move on. The paperwork has to be right. The people are
                  why I stayed with it.
                </p>
                <p>
                  I have been doing that since 1999. Along the way I was
                  president of the Pee Dee Realtors Association, REALTOR® of
                  the Year, and the 2019 Best REALTOR® in the Best of the Pee
                  Dee contest. I am a mega-million dollar producer. I also
                  hold the National Association of REALTORS® Referral and
                  Relocation Certification, which is the part that matters when
                  a transfer, a hospital, or the university is why someone is
                  looking at Florence from another state.
                </p>
                <p>
                  People who have worked with me tend to talk about the
                  practical things. I know the streets. I answer. I&apos;m
                  present until the closing is complete. If you are buying, I
                  would rather narrow the search than fill a Saturday with
                  houses that were never going to work. If you are selling, the
                  first conversation is what similar homes nearby actually sold
                  for.
                </p>
              </div>
            </div>
            <AwardMarks />
          </div>
        </section>
        <AwardBanner />
      </Reveal>

      <ClosingRibbon />
      <ReviewReel />
      <TalkToForrest
        title="Start with a conversation."
        body="Buying, selling, or still deciding. A call or a note is enough."
      />
    </>
  );
}
