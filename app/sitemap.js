const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://speedcube-pro.vercel.app";

export default function sitemap() {
  const routes = ["", "/2x2", "/3x3", "/3x3/f2l", "/3x3/oll", "/3x3/pll", "/4x4", "/pyraminx", "/megaminx"];
  return routes.map(r => ({
    url: `${SITE_URL}${r}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.8,
  }));
}
