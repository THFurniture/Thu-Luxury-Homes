import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { publicPages } from "./site";

export default [
  ...publicPages.map(({ path, file }) =>
    path === "/" ? index(file) : route(path.slice(1), file),
  ),
  route("sitemap.xml", "routes/sitemap.ts"),
  route("robots.txt", "routes/robots.ts"),
  route("llms.txt", "routes/llms.ts"),
] satisfies RouteConfig;
