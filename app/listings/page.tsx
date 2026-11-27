import { PageHeader, PrimaryLink } from "@/components/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Listings in Florence, SC | Forrest Stanley",
  description:
    "See Forrest Stanley’s current listings and recent closings on his Palmetto Realtors profile in Florence, South Carolina.",
  path: "/listings",
});

export default function ListingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Listings"
        title="What I have for sale, kept current by the MLS."
        lede="Active listings and recent closings are published on my Palmetto Realtors profile. That record updates when the MLS does, so this page sends you there instead of copying houses that will go stale."
      />
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h2 className="font-serif text-4xl text-navy">
              Open my brokerage profile
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              You will see the homes I have listed and a history of closed
              sales. Listing details, photos, and status belong to that MLS
              display. When you are ready to tour one, call me directly.
            </p>
            <div className="mt-8">
              <PrimaryLink href={site.listingsUrl} external>
                View listings on {site.brokerage}
              </PrimaryLink>
            </div>
          </div>
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="font-semibold tracking-[0.14em] text-brass uppercase">
                Cell
              </dt>
              <dd className="mt-1 font-serif text-2xl text-navy">
                <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold tracking-[0.14em] text-brass uppercase">
                Office
              </dt>
              <dd className="mt-1 font-serif text-2xl text-navy">
                <a href={`tel:${site.officePhoneTel}`}>{site.officePhoneDisplay}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
