import type { Metadata } from "next";

/** The one address Google should use. Keep it the same as the main domain in Vercel. */
export const SITE_URL = "https://www.imxcode.in";
export const SITE_NAME = "IMX Digital Studio";

export const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path === "/" ? "" : path}`);

/**
 * Title, description, canonical address and share card for one page. Every
 * public page needs its own, or Google treats it as a copy of another page.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = "/og-image.png",
}: {
  /** The site name is added after it */
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: `${title} | IMX` },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: SITE_NAME, title, description, locale: "en_IN", images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
