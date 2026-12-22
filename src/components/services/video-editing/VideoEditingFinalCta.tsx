import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function VideoEditingFinalCta() {
  return (
    <section className="bg-surface px-6 py-16 text-ink sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-xs font-medium text-ink">
            {tx("services/video-editing/VideoEditingFinalCta#bring-your-footage-to-life", "Bring your footage to life")}
          </span>

          <h2 className="type-title mt-4 max-w-3xl">
            {tx("services/video-editing/VideoEditingFinalCta#have-a-story-worth-telling", "Have a story worth telling?")}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-ink sm:text-base">
            {tx("services/video-editing/VideoEditingFinalCta#share-your-footage-idea-or-campaign-with", "Share your footage, idea or campaign with us and let's turn it into a video people want to watch.")}
          </p>
        </div>

        <Link
          href="/contact"
          className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
        >
          {tx("services/video-editing/VideoEditingFinalCta#start-a-project", "Start a project")}
          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}