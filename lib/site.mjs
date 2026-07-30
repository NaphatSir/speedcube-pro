export const getSiteUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.startsWith("http")
      ? process.env.NEXT_PUBLIC_SITE_URL
      : `https://${process.env.NEXT_PUBLIC_SITE_URL}`;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://speedcube-pro-xi.vercel.app";
};

export const SITE_URL = getSiteUrl().replace(/\/$/, "");

/* metadata มาตรฐานของแต่ละหน้า — ใส่ OG/Twitter ของหน้าเองครบชุด
   (Next ไม่ deep-merge openGraph จาก layout: ถ้าหน้าไม่ประกาศเอง พรีวิวตอนแชร์จะเป็นของหน้าแรกทุกหน้า) */
export function pageMeta({ title, description, path = "/" }) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "SpeedcubePro",
      title,
      description,
      url,
      images: [`${SITE_URL}/og-image.jpg`],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og-image.jpg`],
    },
  };
}

