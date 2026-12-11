export const siteName = "Thu Luxury Homes";
export const siteDescription = "Home staging and residential interior design in Greater Vancouver, BC.";
export const siteOrigin = "https://www.thuluxuryhomes.ca";

export const publicPages = [
  { path: "/", file: "routes/home.tsx", title: "Home" },
  { path: "/about-us", file: "routes/about-us.tsx", title: "About us" },
  { path: "/projects", file: "routes/projects.tsx", title: "Projects" },
] as const;
