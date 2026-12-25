import Analytics from "@/components/app/Analytics";
import ServiceWorker from "@/components/app/ServiceWorker";
import { ContentProvider } from "@/components/app/ContentProvider";
import { SettingsProvider } from "@/components/app/SettingsProvider";
import SiteMobileChrome from "@/components/app/SiteMobileChrome";
import Splash from "@/components/app/Splash";
import { ImageManifestProvider, type ImageManifest } from "@/components/images/ImageManifestProvider";
import FloatingContactButtons from "@/components/layout/FloatingContactButtons";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { ensureContent, forBrowser } from "@/lib/content/server";
import { getSettings, getSiteImages } from "@/lib/db/queries";
import { SeasonalBar, SeasonalLayer } from "@/components/seasonal/SeasonalLayer";
import { loadSeasonal } from "@/lib/db/seasonal";
import { liveOffers, pickFestival } from "@/lib/seasonal";

/** Everything that surrounds a public page */
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const [settings, overrides, content, seasonal] = await Promise.all([getSettings(), getSiteImages(), ensureContent(), loadSeasonal()]);
  // The server's pick is what the page is drawn with; the browser checks again
  // with its own clock. Home-page-only items are left to the browser.
  const everywhere = { ...seasonal, festivals: seasonal.festivals.filter((item) => item.where === "all"), offers: seasonal.offers.filter((item) => item.where === "all") };
  const seasonalProps = {
    data: seasonal,
    initialFestival: pickFestival(everywhere.festivals, "", null)?.id ?? null,
    initialOffers: liveOffers(everywhere.offers, "", null).map((item) => item.id),
  };

  let live: ImageManifest | undefined;
  if (process.env.NODE_ENV === "development") {
    const { readImageFolder } = await import("@/lib/image-files");
    live = readImageFolder();
  }

  return (
    <ContentProvider value={forBrowser(content)}>
    <SettingsProvider value={settings}>
      <ImageManifestProvider live={live} overrides={overrides}>
        <Analytics />
        <Splash />
        <SiteHeader />
        <SiteMobileChrome />
        <div className="app-content">
          <SeasonalBar {...seasonalProps} />
          {children}
        </div>
        <SeasonalLayer {...seasonalProps} />
        <FloatingContactButtons settings={settings} />
        <SiteFooter settings={settings} />
        <ServiceWorker />
      </ImageManifestProvider>
    </SettingsProvider>
    </ContentProvider>
  );
}
