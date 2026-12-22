import { videoEditingProcess } from "@/data/services/video-editing";
import { tx } from "@/lib/content/store";

export default function VideoEditingProcess() {
  return (
    <section className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/video-editing/VideoEditingProcess#our-editing-process", "Our editing process")}
            </span>

            <h2 className="type-title mt-4 max-w-xl">
              {tx("services/video-editing/VideoEditingProcess#from-raw-footage", "From raw footage")}
              <span className="block text-muted">
                {tx("services/video-editing/VideoEditingProcess#to-final-cut", "to final cut.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/video-editing/VideoEditingProcess#a-structured-editing-workflow-keeps-the", "A structured editing workflow keeps the story clear, the visuals consistent and the final delivery ready for its intended audience.")}
          </p>
        </div>

        {/* Process timeline */}
        <div data-swipe="cards" className="mt-16 border-t border-line">
          {videoEditingProcess.map((step, index) => (
            <div
              key={step.number}
              className="group grid gap-6 border-b border-line py-8 transition-colors hover:bg-surface sm:grid-cols-[90px_220px_1fr] sm:items-start sm:gap-8 lg:py-10"
            >
              {/* Number */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted">
                  {step.number}
                </span>

                {index < videoEditingProcess.length - 1 && (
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
            {tx("services/video-editing/VideoEditingProcess#good-editing-is-invisible-when-it-works", "Good editing is invisible when it works — the audience simply stays engaged with the story.")}
          </p>

          <span className="text-xs font-medium text-muted">
            {tx("services/video-editing/VideoEditingProcess#select-shape-refine-deliver", "Select → Shape → Refine → Deliver")}
          </span>
        </div>
      </div>
    </section>
  );
}