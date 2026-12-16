import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

import { SITE_URL } from "@/lib/seo";
import { splashScript } from "@/components/app/Splash";

const nunito = localFont({
  variable: "--font-nunito",
  src: "../fonts/nunito-latin-wght-normal.woff2",
  weight: "200 1000",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "IMX Digital Studio | Web Development, UI/UX Design & Digital Experiences",
    template: "%s | IMX Digital Studio",
  },

  description:
    "IMX Digital Studio is a digital agency building premium websites, digital products, UI/UX experiences and creative solutions for businesses, startups, education and e-commerce brands.",

  applicationName: "IMX Digital Studio",

  keywords: [
    "IMX Digital Studio",
    "digital agency India",
    "web development agency India",
    "web design agency India",
    "UI UX design agency",
    "Next.js development agency",
    "React development agency",
    "website development company",
    "premium website design",
    "digital product development",
    "ecommerce website development",
    "business website development",
    "creative digital agency",
    "Delhi NCR digital agency",
    "India digital studio",
  ],

  authors: [
    {
      name: "IMX Digital Studio",
      url: SITE_URL,
    },
  ],

  creator: "IMX Digital Studio",
  publisher: "IMX Digital Studio",
  category: "technology",

  verification: {
    google: "WlESotBSkGBuV9SvGMkZGrewiFjYA26y_HTQxnov5yM",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "IMX Digital Studio",
    title:
      "IMX Digital Studio | Web Development, UI/UX Design & Digital Experiences",
    description:
      "Premium websites, digital products, UI/UX experiences and creative digital solutions built for businesses, startups, education and e-commerce brands.",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "IMX Digital Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "IMX Digital Studio | Web Development, UI/UX Design & Digital Experiences",
    description:
      "Premium websites, digital products, UI/UX experiences and creative digital solutions by IMX Digital Studio.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      { url: "/icons/app/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/app/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/icons/app/favicon-48.png",
    apple: "/icons/app/apple-touch-icon.png",
  },

  appleWebApp: {
    capable: true,
    title: "IMX",
    statusBarStyle: "default",
  },

  other: {
    "apple-mobile-web-app-capable": "yes",
  },

  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "only light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The splash script adds a class before React loads
    <html lang="en" className={nunito.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
        {children}
      </body>
    </html>
  );
}
