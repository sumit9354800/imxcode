import { ArrowRight } from "lucide-react";
import { graphicDesignProcess } from "@/data/services/graphic-design";
import { tx } from "@/lib/content/store";

export default function GraphicDesignProcess() {
  return (
    <section className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/graphic-design/GraphicDesignProcess#our-process", "Our process")}
            </span>

            <h2 className="type-title mt-4 max-w-xl">
              {tx("services/graphic-design/GraphicDesignProcess#from-a-blank-canvas", "From a blank canvas")}
              <span className="block text-muted">
                {tx("services/graphic-design/GraphicDesignProcess#to-visual-impact", "to visual impact.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/graphic-design/GraphicDesignProcess#we-turn-an-idea-or-message-into-a-clear", "We turn an idea or message into a clear visual system through a focused process that balances creativity with communication.")}
          </p>
        </div>

        {/* Process */}
        <div data-swipe="cards" className="mt-16 border-t border-line">
          {graphicDesignProcess.map((step, index) => (
            <div
              key={step.number}
              className="group grid gap-6 border-b border-line py-8 sm:py-10 lg:grid-cols-[100px_1fr_auto] lg:items-center lg:gap-10"
            >
              {/* Number */}
              <div className="flex items-center justify-between lg:block">
                <span className="text-sm font-medium text-muted">
                  {step.number}
                </span>

                <span className="text-xs text-muted lg:hidden">
                  {tx("services/graphic-design/GraphicDesignProcess#stage", "Stage ")}{index + 1}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3 className="type-headline">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {step.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-muted group-hover:bg-ink group-hover:text-bg lg:flex">
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-muted">
            {tx("services/graphic-design/GraphicDesignProcess#04-stages", "04 stages")}
          </span>

          <span className="text-sm font-medium text-muted">
            {tx("services/graphic-design/GraphicDesignProcess#ideas-made-visible", "Ideas made visible.")}
          </span>
        </div>
      </div>
    </section>
  );
}