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
                  Realizing how much I love working with people, I began my
                  real estate career in 1999. For nearly 28 years now, it has
                  been my pleasure to take buyers and sellers through the
                  entire real estate process. I&apos;m always available and
                  present from start to finish.
                </p>
                <p>
                  As a co-owner of Palmetto Group, Realtors® in Florence, SC,
                  where I&apos;m a REALTOR® and the Relocation Director, I
                  assist homeowners with selling their current home as well as
                  helping buyers find their dream home.
                </p>
                <p>
                  I hold the National Association of REALTORS® Referral and
                  Relocation Certification which allows me to also expertly
                  assist corporate buyers and sellers when they are transferring
                  into the area or relocating out of the area.
                </p>
                <p>
                  I have been blessed to consistently be a mega-million dollar
                  top producer.
                </p>
                <p>
                  I served as president of the Pee Dee Realtors® Association in
                  2013, REALTOR® of the year in 2014, and the 2019 Best
                  REALTOR® in the Best of the Pee Dee.
                </p>
                <p>
                  As a husband, father, and grandfather, family is incredibly
                  important to me, and so is the place we call home.
                </p>
                <p>
                  As an individual, a couple, or a family, it is always my
                  pleasure and privilege to help you with all of your real
                  estate needs.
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
