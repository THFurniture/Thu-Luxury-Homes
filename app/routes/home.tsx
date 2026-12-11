import { siteDescription, siteName, siteOrigin } from "../site";
import { HomePage } from "../components/home/home-page";
import { SitePage } from "../components/site/site-page";
import { buildPageMeta } from "../lib/seo";
import type { Route } from "./+types/home";

export function meta({ location }: Route.MetaArgs) {
  return [...buildPageMeta({
    title: "Thu Luxury Homes | Vancouver Home Staging",
    description:
      "Thu Luxury Homes provides premium home staging and interior design services across Greater Vancouver, BC.",
    pathname: location.pathname,
    imagePath: "/og/main-og.jpg",
    imageAlt: "Luxury staged home interior by Thu Luxury Homes",
  }), {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": siteOrigin + "/#organization",
      name: siteName,
      url: siteOrigin + "/",
      description: siteDescription,
      areaServed: "Greater Vancouver, BC",
    },
  }];
}

export default function Home() {
  return (
    <SitePage>
      <HomePage />
    </SitePage>
  );
}
