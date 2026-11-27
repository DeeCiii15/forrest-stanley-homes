import Image from "next/image";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="navy-cross pb-24 text-white lg:pb-0">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center px-5 py-14 text-center sm:px-8">
        <a
          href={site.brokerageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex"
        >
          <Image
            src={site.logo}
            alt={site.logoAlt}
            width={800}
            height={267}
            className="h-auto w-56 brightness-0 invert"
          />
        </a>
        <p className="mt-6 text-sm leading-7">
          <a className="hover:underline" href={`tel:${site.phoneTel}`}>
            Cell {site.phoneDisplay}
          </a>
          <br />
          <a className="hover:underline" href={`tel:${site.officePhoneTel}`}>
            Office {site.officePhoneDisplay}
          </a>
          <br />
          <a className="hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto w-full max-w-3xl px-5 py-5 text-center text-xs leading-5 text-white/45 sm:px-8">
          {site.name} is a licensed {site.role} with {site.brokerage}. Equal
          Housing Opportunity.
        </p>
      </div>
    </footer>
  );
}

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <a
        href={`tel:${site.phoneTel}`}
        className="navy-cross flex min-h-14 items-center justify-center pb-[env(safe-area-inset-bottom)] text-[11px] font-medium tracking-[0.2em] text-white uppercase"
      >
        Call {site.phoneDisplay}
      </a>
    </div>
  );
}
