import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function GraphicDesignFinalCta() {
  return (
    <section className="bg-surface px-6 py-16 text-ink sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="text-xs font-medium text-ink">
              {tx("services/graphic-design/GraphicDesignFinalCta#make-it-visual", "Make it visual")}
            </span>

            <h2 className="type-title mt-4">
              {tx("services/graphic-design/GraphicDesignFinalCta#give-your-ideas", "Give your ideas")}
              <span className="block text-ink">
                {tx("services/graphic-design/GraphicDesignFinalCta#a-stronger-visual-voice", "a stronger visual voice.")}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-ink sm:text-base">
              {tx("services/graphic-design/GraphicDesignFinalCta#from-campaign-graphics-to-complete-visua", "From campaign graphics to complete visual systems, we create design that helps your message get noticed, understood and remembered.")}
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition hover:bg-ink hover:text-bg"
          >
            {tx("services/graphic-design/GraphicDesignFinalCta#start-a-project", "Start a project")}
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}