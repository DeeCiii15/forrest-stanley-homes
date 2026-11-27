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

export const metadata = pageMetadata({
  title: "Selling a Home in Florence, SC | Forrest Stanley",
  description:
    "How selling a home in Florence, South Carolina works with Forrest Stanley: pricing, the listing, showings, and a closing attorney.",
  path: "/sell",
});

const steps = [
  {
    title: "A walk-through at the house",
    body: "I come to the property. The useful conversation is about your house, not a speech. Bring the questions you already have about price, timing, and what you would have to fix.",
  },
  {
    title: "Closed sales, then your net",
    body: "The price comes from homes that have sold nearby, in similar condition, and from the houses a buyer would compare yours to right now. Next to each price I put what you would walk away with after the payoff, taxes, the attorney, and the recording fee.",
  },
  {
    title: "Repairs and the disclosure",
    body: "Safety items, and the defects an inspector is going to write down, are the repairs that matter. South Carolina sellers complete the Residential Property Condition Disclosure Statement, unless the sale is exempt. The buyer should hear what you know from you, before an inspector does.",
  },
  {
    title: "The listing and the photos",
    body: "The listing agreement is signed before the photos go up. It goes on the MLS through Palmetto Realtors, which is how other agents and their buyers find it. The pictures should show the rooms as they are, because the showing has to match them.",
  },
  {
    title: "Showings",
    body: "You set the hours, the notice you need, and what happens with pets. The first stretch on the market is when serious buyers are looking. I tell you what other agents say after a showing, including when the house is being passed over.",
  },
  {
    title: "Offers side by side",
    body: "I line offers up by more than price: financing, earnest money, how long the buyer wants for due diligence, and the closing date. A clean offer a little under asking often beats a higher one that depends on a shaky loan.",
  },
  {
    title: "Inspection and appraisal",
    body: "After you accept, the buyer inspects and may ask for repairs or a credit. The appraisal can come in short. Both are normal, and both are negotiable. You decide what to give.",
  },
  {
    title: "The closing attorney",
    body: "The file moves to a South Carolina closing attorney. I stay on the inspection, the appraisal, and the date until the deed is recorded and the proceeds are sent.",
  },
];

const checks = [
  {
    title: "The list price",
    body: "You choose it, after you have seen the closed sales and what each price does to your net. A higher number that sits for two months is not a win.",
  },
  {
    title: "What to repair",
    body: "Fix what is unsafe and what an inspection will turn into a fight. Leave the updates a buyer is going to redo. I will say which is which before you spend the money.",
  },
  {
    title: "How the house is shown",
    body: "Houses show better when the owners are out, and that is not always possible. The plan is built around your hours, not a lockbox that surprises you.",
  },
  {
    title: "The next house",
    body: "If you need to buy at the same time, say so at the walk-through. The closing date, a few days to move after closing, or selling first are all ordinary. They have to be in the contract.",
  },
];

const questions = [
  {
    q: "What does it cost to sell?",
    a: "The costs people feel are the commission in the listing agreement, the mortgage payoff, the deed recording fee, prorated taxes, the attorney, and any repairs or credits you agree to give the buyer. I will put those next to the price so you are looking at what you would walk away with.",
  },
  {
    q: "Do I have to fix everything before it is listed?",
    a: "No. Fix what is unsafe and what an inspection will turn into a fight. Leave the updates a buyer is going to redo. Some sellers pay for an inspection before they list, so they are the ones who decide what to repair and what to disclose.",
  },
  {
    q: "What do I have to tell a buyer?",
    a: "What you know, on the state disclosure form. A leak you repaired, a room that floods in a hard rain, a system you have been nursing along. Hiding it is how a sale comes apart during due diligence, or after.",
  },
  {
    q: "How long from an accepted offer to closing?",
    a: "A sale with a mortgage often needs about a month. Cash can be shorter. The date is whatever the contract says, and it has to leave room for the buyer’s inspection, appraisal, and loan.",
  },
];

export default function SellPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(questions)} />
      <header className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="relative order-1 aspect-[3/4] overflow-hidden bg-paper-deep sm:aspect-[4/5] lg:order-2">
            <Image
              src="/moments/closing-porch.webp"
              alt="Forrest Stanley with a client on a brick porch, holding a sold sign."
              fill
              priority
              className="object-cover object-[center_42%]"
              sizes="(min-width: 1024px) 36rem, 100vw"
            />
          </div>
          <Reveal className="order-2 lg:order-1">
            <p className="text-[11px] font-medium tracking-[0.24em] text-navy uppercase">
              Sellers
            </p>
            <span className="mt-4 block h-px w-10 bg-navy" aria-hidden />
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl">
              The first conversation is at your house.
            </h1>
            <p className="mt-6 text-lg leading-[1.7] font-light text-muted">
              Sellers usually talk to more than one agent. The conversation
              worth having is about your house: what similar homes closed for,
              what you would walk away with, and which repairs are worth
              doing before anyone sees a sign. I come to the property. I have
              sold houses in Florence since 1999, and the price still comes
              from the sales around yours.
            </p>
          </Reveal>
        </div>
      </header>

      <ProcessTimeline
        eyebrow="The selling process"
        title="From the walk-through to the closing."
        steps={steps}
        tone="white"
        pinned
      />

      <DetailGrid
        eyebrow="Before you list"
        title="Decisions that stay with you."
        items={checks}
        tone="deep"
      />

      <PictureStory
        eyebrow="Showings"
        title="Hours you can live with, then an honest read."
        src="/moments/closing-storefront.webp"
        alt="Forrest Stanley with two clients outside a brick building, holding a sold sign."
        tone="paper"
      >
        <p>
          Most of the useful work before the sign goes up is ordinary. Clear
          the rooms. Fix the items an inspector writes up on almost every
          older Florence house: a tired roof, moisture under the house, a
          system that has been patched. Staging, if you want it, comes after
          that conversation.
        </p>
        <p>
          Once it is live, the first stretch is when serious buyers are
          looking. I collect what other agents say after a showing and tell
          you if the house is being passed over. Quiet showings are a pricing
          conversation. Waiting a month to admit that costs you the buyers who
          were ready.
        </p>
      </PictureStory>

      <PictureStory
        eyebrow="Under contract"
        title="The offer, the inspection, and the proceeds."
        src="/moments/closing-indoors.webp"
        alt="Forrest Stanley indoors with a client after a closing."
        flip
        tone="white"
      >
        <p>
          When offers come, I line them up by more than price. Financing,
          earnest money, the due diligence period, and the closing date all
          change what the offer is worth. You pick the one you can live with.
        </p>
        <p>
          After you accept, the buyer inspects and may ask for repairs or a
          credit. The appraisal can come in short. Both are normal, and both
          are negotiable. I stay on the file until the attorney records the
          deed and the proceeds are sent. Closing is at the attorney’s office.
        </p>
      </PictureStory>

      <Questions heading="Questions from sellers." items={questions} tone="deep" />

      <p className="mx-auto w-full max-w-6xl px-5 py-8 text-sm leading-6 text-muted sm:px-8">
        This is how a Florence sale usually moves. It is not legal or tax
        advice. The listing agreement, the contract, and the closing attorney
        govern the file.
      </p>

      <TalkToForrest
        title="Ask what the house should list for."
        body="Call or write with the address. I will look at the recent sales around it before I give you a number."
      />
    </>
  );
}
