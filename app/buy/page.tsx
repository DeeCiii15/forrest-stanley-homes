import Image from "next/image";
import {
  DetailGrid,
  PictureStory,
  Questions,
  TalkToForrest,
} from "@/components/content";
import { ProcessTimeline } from "@/components/process-timeline";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Buying a Home in Florence, SC | Forrest Stanley",
  description:
    "How buying a home in Florence, South Carolina works with Forrest Stanley: the buyer agreement, showings, due diligence, and a closing attorney.",
  path: "/buy",
});

const steps = [
  {
    title: "A conversation",
    body: "A call or a note is enough to start. Tell me the price you want to stay under, when you need to move, and whether this is for work, more room, or a change of town.",
  },
  {
    title: "A buyer agreement",
    body: "Showings start after a written agreement. It names me as your agent and says what I will do and how I am paid. We go through it before anyone gets in the car.",
  },
  {
    title: "A pre-approval",
    body: "A lender who has looked at income, debts, and savings. What they will lend and what you want to pay every month are two different numbers. Shop from the second one.",
  },
  {
    title: "A short list of houses",
    body: "I would rather show you fewer houses that fit than fill a Saturday. The search follows the commute, the bedrooms, the yard, and whether you want to renovate.",
  },
  {
    title: "The offer",
    body: "The offer is the standard South Carolina contract. It sets the price, the closing date, the earnest money, and the due diligence period. I read those dates with you before you sign. Price is only one of the lines a seller is judging.",
  },
  {
    title: "Due diligence",
    body: "The window is whatever the contract says. Book the inspection the day the offer is accepted. The report comes back with time left to ask for a repair, a credit, or to move on.",
  },
  {
    title: "The appraisal and the loan",
    body: "The lender orders the appraisal and finishes the loan while the inspection is underway. A low appraisal is a negotiation. It should not be news the night before closing.",
  },
  {
    title: "The closing attorney",
    body: "South Carolina closings are handled by an attorney, and you usually choose the firm. That office holds the earnest money, clears the title, and records the deed. You walk the house again, then you sit down, sign, and get the keys.",
  },
];

const checks = [
  {
    title: "Flood zone and insurance",
    body: "Florence is inland, and parts of the Pee Dee have still taken water in heavy storms. Look up the flood map for the address and get an insurance quote before you are attached to the house.",
  },
  {
    title: "The bones of an older house",
    body: "Roof, crawl space, moisture, and wood-destroying insects. A lender on a financed purchase commonly asks for that insect report. Age of the HVAC and the plumbing matters more than the paint.",
  },
  {
    title: "County utilities",
    body: "A lot outside the city may be on a well and a septic system. Those need their own inspection. Some of those addresses can qualify for a USDA loan and some cannot. The map, not the neighborhood name, decides it.",
  },
  {
    title: "Taxes if you will live there",
    body: "South Carolina assesses an owner-occupied legal residence at 4 percent and other residential property at 6 percent. Applying is a county form. It is worth knowing before you budget the tax bill.",
  },
];

const questions = [
  {
    q: "Who handles the closing?",
    a: "A South Carolina closing attorney. You usually choose the firm. I can tell you who my clients have used. The attorney searches the title, prepares the documents, and records the deed.",
  },
  {
    q: "Do we have to sign something before we look at houses?",
    a: "Yes. Showings start after a written buyer agreement. It is the document that puts me on your side of the deal, and it spells out the fee. Read it before you sign it. Ask about any line that is unclear.",
  },
  {
    q: "How long is due diligence?",
    a: "There is no statewide number. The contract you sign sets the days, and the clock starts when the offer is accepted. That is the time for the inspection and a decision. Miss it, and the choices get narrower.",
  },
  {
    q: "What is earnest money?",
    a: "A deposit that shows the offer is serious. On a resale it is commonly held by the closing attorney and credited to you if you close. The contract says what happens to it if the sale falls through. New construction can be different, because builders write their own terms.",
  },
];

export default function BuyPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(questions)} />
      <header className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="relative order-1 aspect-[3/4] overflow-hidden bg-paper-deep sm:aspect-[4/5] lg:order-2">
            <Image
              src="/moments/closing-stairs.webp"
              alt="Forrest Stanley with a family and their baby on the stairs of a house, holding a sold sign."
              fill
              priority
              className="object-cover object-[center_30%]"
              sizes="(min-width: 1024px) 36rem, 100vw"
            />
          </div>
          <Reveal className="order-2 lg:order-1">
            <p className="text-[11px] font-medium tracking-[0.24em] text-navy uppercase">
              Buyers
            </p>
            <span className="mt-4 block h-px w-10 bg-navy" aria-hidden />
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl">
              The house comes after the paperwork.
            </h1>
            <p className="mt-6 text-lg leading-[1.7] font-light text-muted">
              Most people start by saving listings. In Florence the houses
              that work start earlier: a lender who has already said yes, a
              written agreement, and a clear idea of how you want to live. I
              stay with it through the closing attorney.
            </p>
          </Reveal>
        </div>
      </header>

      <ProcessTimeline
        eyebrow="The buying process"
        title="From the first call to the keys."
        steps={steps}
        tone="white"
        pinned
      />

      <DetailGrid
        eyebrow="Before you write an offer"
        title="What to check on a Florence house."
        items={checks}
        tone="deep"
      />

      <PictureStory
        eyebrow="Showings"
        title="A short list, then a walk through the house."
        src="/moments/closing-door.webp"
        alt="Forrest Stanley with clients at the front door of a brick house, holding a sold sign."
        tone="paper"
      >
        <p>
          Once the agreement is signed, I build the search around the commute,
          the bedrooms, the yard, and whether you want to renovate. Everything
          else gets cut. You can also look at{" "}
          <a
            href={site.listingsUrl}
            className="text-navy underline decoration-line underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            what I have listed
          </a>{" "}
          before you are ready to hire anyone.
        </p>
        <p>
          On a tour I am looking past the photos. An older house gets a look
          at the roof, the crawl, and how the yard drains. A newer subdivision
          gets a look at the HOA dues and the rules before you get attached.
          If it is new construction, bring me in before the builder’s contract.
          Those terms are not the same as a resale.
        </p>
      </PictureStory>

      <PictureStory
        eyebrow="Under contract"
        title="The offer, the inspection, and the attorney."
        src="/moments/closing-lawn.webp"
        alt="Forrest Stanley with a client on the lawn of a brick house, holding a sold sign."
        flip
        tone="white"
      >
        <p>
          The offer sets the price, the closing date, the earnest money, and
          the due diligence period. I read those dates with you before you
          sign.
        </p>
        <p>
          After acceptance, book the inspection immediately. The report comes
          back with time left to ask for a repair, a credit, or to move on.
          While that happens the lender orders the appraisal and finishes the
          loan. A low appraisal is a negotiation, not a surprise to discover
          the night before closing.
        </p>
        <p>
          You walk the house again before the appointment. Then you sit down
          with the attorney, sign, and get the keys.
        </p>
      </PictureStory>

      <Questions heading="Questions from buyers." items={questions} tone="deep" />

      <p className="mx-auto w-full max-w-6xl px-5 py-8 text-sm leading-6 text-muted sm:px-8">
        This is how a Florence purchase usually moves. It is not legal, tax,
        or lending advice. Your contract, your lender, and your closing
        attorney govern the file.
      </p>

      <TalkToForrest
        title="Tell me what you are looking for."
        body="A price, a part of town, and whether you are moving for work. That is enough to start."
      />
    </>
  );
}
