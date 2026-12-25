import { SITE_URL } from "@/lib/site.mjs";

export default function sitemap() {
  const routes = ["", "/2x2", "/3x3", "/3x3/f2l", "/3x3/oll", "/3x3/pll", "/4x4", "/5x5", "/6x6", "/7x7", "/pyraminx", "/megaminx", "/skewb", "/square1", "/clock", "/timer"];
  return routes.map(r => ({
    url: `${SITE_URL}${r}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.8,
  }));
}
