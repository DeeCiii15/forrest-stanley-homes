import type { Metadata } from "next";
import { site, siteUrl } from "@/lib/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

const shareImage = {
  url: "/hero-farmhouse.webp",
  alt: "A white farmhouse with a wide green lawn.",
};

export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
