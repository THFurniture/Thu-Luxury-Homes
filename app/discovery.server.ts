import { shownProjects } from "./data/projects";
import { publicPages, siteDescription, siteName, siteOrigin } from "./site";

type Page = {
  path: string;
  title: string;
  images?: readonly string[];
};

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function response(body: string, type: string) {
  return new Response(body, {
    headers: {
      "Content-Type": type + "; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}

export function sitemap() {
  const origin = siteOrigin;
  const pages: Page[] = [
    ...publicPages.map((page) => ({
      ...page,
      images: page.path === "/projects"
        ? shownProjects.map((project) => project.coverImage)
        : page.path === "/" ? ["/home-imgs/home-hero.avif"] : [],
    })),
  ];
  const entries = pages.map(({ path, images = [] }) => {
    const location = escapeXml(new URL(path, origin).href);
    const imageTags = images.map((image) =>
      "<image:image><image:loc>" + escapeXml(new URL(image, origin).href) + "</image:loc></image:image>",
    );
    return "  <url><loc>" + location + "</loc>" + imageTags.join("") + "</url>";
  });
  return response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n"), "application/xml");
}

export function robots() {
  const origin = siteOrigin;
  return response("User-agent: *\nAllow: /\n\nSitemap: " + new URL("/sitemap.xml", origin).href + "\n", "text/plain");
}

export function llms() {
  const origin = siteOrigin;
  function link({ path, title }: Page) {
    return "- [" + title.trim().replace(/[\r\n]+/g, " ").replace(/[\[\]]/g, "\\$&") + "](" + new URL(path, origin).href + ")";
  }

  return response([
    "# " + siteName,
    "",
    "> " + siteDescription,
    "",
    "## Main pages",
    "",
    ...publicPages.map(link),
    "",
  ].join("\n"), "text/plain");
}
