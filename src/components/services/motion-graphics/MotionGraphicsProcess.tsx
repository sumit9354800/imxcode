import { motionGraphicsProcess } from "@/data/services/motion-graphics";
import { tx } from "@/lib/content/store";

export default function MotionGraphicsProcess() {
  return (
    <section className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/motion-graphics/MotionGraphicsProcess#our-motion-process", "Our motion process")}
            </span>

            <h2 className="type-title mt-4 max-w-xl">
              {tx("services/motion-graphics/MotionGraphicsProcess#from-first-frame", "From first frame")}
              <span className="block text-muted">
                {tx("services/motion-graphics/MotionGraphicsProcess#to-final-movement", "to final movement.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/motion-graphics/MotionGraphicsProcess#great-motion-starts-with-a-clear-idea-we", "Great motion starts with a clear idea. We build each animation through a focused process that keeps the concept, movement and final output connected.")}
          </p>
        </div>

        {/* Process timeline */}
        <div data-swipe="cards" className="mt-16 border-t border-line">
          {motionGraphicsProcess.map((step, index) => (
            <div
              key={step.number}
              className="group grid gap-6 border-b border-line py-8 transition-colors hover:bg-surface sm:grid-cols-[90px_220px_1fr] sm:items-start sm:gap-8 lg:py-10"
            >
              {/* Number */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted">
                  {step.number}
                </span>

                {index < motionGraphicsProcess.length - 1 && (
                  <span className="hidden h-px w-8 bg-line sm:block" />
                )}
              </div>

              {/* Title */}
              <h3 className="type-headline">
                {step.title}
              </h3>

              {/* Description */}
              <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-muted">
            {tx("services/motion-graphics/MotionGraphicsProcess#every-transition-timing-decision-and-mov", "Every transition, timing decision and movement is refined to make the final experience feel intentional.")}
          </p>

          <span className="text-xs font-medium text-muted">
            {tx("services/motion-graphics/MotionGraphicsProcess#concept-animate-refine-deliver", "Concept → Animate → Refine → Deliver")}
          </span>
        </div>
      </div>
    </section>
  );
}