import type { Metadata } from "next";

type PageMetadataInput = {
  slug: string;
  title: string;
  intro: string;
};

export function pageMetadata(page: PageMetadataInput): Metadata {
  return {
    title: page.title,
    description: page.intro || undefined,
    alternates: {
      canonical: `/${page.slug === "breast-health" || page.slug === "cervical-health" ? `screenings/${page.slug}` : page.slug}/`,
    },
  };
}
