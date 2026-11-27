import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Forrest Stanley in Florence, SC",
  description:
    "Call, email, or write Forrest Stanley, REALTOR at Palmetto Realtors in Florence, South Carolina.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Call, email, or send a note."
        lede="The fastest way to reach me is my cell. The form is here when you would rather write the question down."
      />
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <address className="space-y-8 text-base not-italic">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
              Cell
            </p>
            <a
              href={`tel:${site.phoneTel}`}
              className="mt-2 block font-serif text-3xl text-navy"
            >
              {site.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
              Email
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block text-navy underline decoration-line underline-offset-4"
            >
              {site.email}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
              Office
            </p>
            <a
              href={`tel:${site.officePhoneTel}`}
              className="mt-2 block font-serif text-3xl text-navy"
            >
              {site.officePhoneDisplay}
            </a>
          </div>
        </address>
        <ContactForm />
      </div>
    </>
  );
}
