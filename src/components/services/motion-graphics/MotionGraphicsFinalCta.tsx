import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function MotionGraphicsFinalCta() {
  return (
    <section className="bg-surface px-6 py-16 text-ink sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-xs font-medium text-ink">
            {tx("services/motion-graphics/MotionGraphicsFinalCta#give-your-idea-movement", "Give your idea movement")}
          </span>

          <h2 className="type-title mt-4 max-w-3xl">
            {tx("services/motion-graphics/MotionGraphicsFinalCta#ready-to-make-something-move", "Ready to make something move?")}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-ink sm:text-base">
            {tx("services/motion-graphics/MotionGraphicsFinalCta#tell-us-what-you-want-to-communicate-and", "Tell us what you want to communicate and we'll turn the idea into motion designed to capture attention and make an impact.")}
          </p>
        </div>

        <Link
          href="/contact"
          className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
        >
          {tx("services/motion-graphics/MotionGraphicsFinalCta#start-a-project", "Start a project")}
          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}