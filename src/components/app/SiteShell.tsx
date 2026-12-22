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

/** Everything that surrounds a public page */
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const [settings, overrides, content] = await Promise.all([getSettings(), getSiteImages(), ensureContent()]);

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
        <div className="app-content">{children}</div>
        <FloatingContactButtons settings={settings} />
        <SiteFooter settings={settings} />
        <ServiceWorker />
      </ImageManifestProvider>
    </SettingsProvider>
    </ContentProvider>
  );
}
