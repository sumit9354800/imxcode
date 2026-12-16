import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import VideoEditingHero from "@/components/services/video-editing/VideoEditingHero";
import VideoEditingTypes from "@/components/services/video-editing/VideoEditingTypes";
import VideoEditingCapabilities from "@/components/services/video-editing/VideoEditingCapabilities";
import VideoEditingProcess from "@/components/services/video-editing/VideoEditingProcess";
import VideoEditingWork from "@/components/services/video-editing/VideoEditingWork";
import VideoEditingFinalCta from "@/components/services/video-editing/VideoEditingFinalCta";

export const metadata = pageMetadata({
  title: "Video Editing Services",
  description: "Reels, YouTube videos, promos and business videos edited by IMX with clean cuts, sound, captions and colour.",
  path: "/services/video-editing",
});

export default function VideoEditingPage() {
  return (
    <main>
      <PageBanner slot="service-video-editing-banner" title="Video Editing" />
      <VideoEditingHero />
      <VideoEditingTypes />
      <ServiceGallery service="video-editing" />
      <VideoEditingCapabilities />
      <VideoEditingProcess />
      <VideoEditingWork />
      <VideoEditingFinalCta />
    </main>
  );
}
