import type { MetadataRoute } from "next";
export const dynamic = "force-static";
const root = "https://shecanscan.com";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/about/",
    "/screenings/",
    "/screenings/breast-health/",
    "/screenings/cervical-health/",
    "/packages/",
    "/memberships/",
    "/our-team/",
    "/corporate-wellness/",
    "/clients/",
    "/contact/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/medical-disclaimer/",
    "/book-appointment/",
  ].map((url) => ({
    url: root + url,
    changeFrequency: "monthly",
    priority: url === "/" ? 1 : 0.7,
  }));
}
