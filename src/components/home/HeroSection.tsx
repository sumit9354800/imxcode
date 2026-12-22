import { Mark } from "@/components/app/Logo";
import Link from "next/link";
import PhotoSection from "@/components/images/PhotoSection";
import { tx } from "@/lib/content/store";

const capabilities = [
  "Web Development",
  "UI/UX Design",
  "Branding",
  "Graphic Design",
  "Video & Motion",
];


export default function HeroSection() {
  return (
    <PhotoSection slot="heroHome" priority className="bg-bg text-ink">

      {/* Ambient lighting */}
      

      

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--topbar-h)-190px)] lg:min-h-[calc(100svh-72px)] max-w-[1600px] flex-col px-6 pb-7 pt-10 sm:px-8 lg:px-12 xl:px-16">
        {/* =====================================================
            TOP BAR
        ====================================================== */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-line" />

            <p className="text-caption font-medium text-muted sm:text-xs">
              {tx("home/HeroSection#digital-studio-technology-creative", "Digital Studio · Technology · Creative")}
            </p>
          </div>

          <span className="hidden text-caption text-muted sm:block">
            {tx("home/HeroSection#imx-001", "IMX / 001")}
          </span>
        </div>

        {/* =====================================================
            HERO CONTENT
        ====================================================== */}

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-0 lg:py-4">
          {/* LEFT */}
          <div className="relative z-20">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption text-muted">
                {tx("home/HeroSection#built-for-ambitious-brands", "Built for ambitious brands")}
              </span>
            </div>

            <h1 className="type-large-title max-w-[850px]">
              <span className="block">{tx("home/HeroSection#we-build", "We build")}</span>

              <span className="relative block text-muted">
                {tx("home/HeroSection#digital", "digital")}
              </span>

              <span className="block">{tx("home/HeroSection#experiences", "experiences.")}</span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {tx("home/HeroSection#imx-is-a-digital-studio-combining-techno", "IMX is a digital studio combining technology, design and creative expertise to build premium digital experiences for ambitious businesses and organizations worldwide.")}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex h-13 items-center gap-4 rounded-full bg-brand px-6 text-sm font-medium !text-on-brand transition-all duration-300 hover:bg-ink hover:!text-bg"
              >
                <span className="">{tx("home/HeroSection#start-a-project", "Start a project")}</span>

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/work"
                className="inline-flex h-13 items-center rounded-full border border-line bg-surface px-6 text-sm font-medium !text-ink transition-all duration-300 hover:border-muted hover:bg-brand hover:!text-on-brand"
              >
                {tx("home/HeroSection#explore-our-work", "Explore our work")}
              </Link>
            </div>
          </div>

          {/* =====================================================
              3D VISUAL
          ====================================================== */}

          <div className="photo-hide relative hidden h-[590px] items-center justify-center lg:flex">
            {/* Main 3D stage */}
            <div
              className="relative h-[470px] w-[470px]"
              style={{ perspective: "1200px" }}
            >
              {/* Outer orbit */}
              <div
                className="absolute inset-[-35px] rounded-full border border-line"
                style={{
                  transform: "rotateX(68deg) rotateZ(-18deg)",
                }}
              />

              {/* Olive orbit */}
              <div
                className="absolute inset-[-5px] rounded-full border border-line"
                style={{
                  transform: "rotateX(68deg) rotateZ(25deg)",
                }}
              />

              {/* Dashed orbit */}
              <div
                className="absolute inset-[25px] animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-line"
                style={{
                  transform: "rotateX(68deg)",
                }}
              />

              {/* Vertical axis */}
              <div className="absolute left-1/2 top-[-20px] h-[510px] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-line to-transparent" />

              {/* Horizontal axis */}
              <div className="absolute left-[-20px] top-1/2 h-px w-[510px] -translate-y-1/2 bg-gradient-to-r from-transparent via-line to-transparent" />

              {/* =================================================
                  3D IMX CORE
              ================================================== */}

              <div
                className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2"
                style={{
                  transformStyle: "preserve-3d",
                  transform:
                    "translate(-50%, -50%) rotateX(18deg) rotateY(-28deg)",
                }}
              >
                {/* Back glow */}
                

                {/* Glass back plate */}
                <div
                  className="absolute inset-[18px] rounded-card border border-line bg-surface backdrop-blur-xl"
                  style={{
                    transform: "translateZ(-35px)",
                  }}
                />

                {/* Main black block */}
                <div
                  className="absolute inset-[38px] rounded-card bg-surface shadow-soft"
                  style={{
                    transform: "translateZ(35px)",
                  }}
                >
                  {/* Inner border */}
                  <div className="absolute inset-3 rounded-card border border-line" />

                  {/* Olive inner core */}
                  <div className="absolute inset-[28px] rounded-card border border-line" />

                  {/* Core glow */}
                  

                  {/* IMX symbol */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Mark className="h-[76px] w-auto object-contain" />
                  </div>

                  {/* Technical data */}
                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                    <div>
                      <p className="text-caption text-muted">
                        {tx("home/HeroSection#digital-studio", "Digital Studio")}
                      </p>

                      <p className="mt-1 text-caption text-muted">
                        {tx("home/HeroSection#technology-design", "Technology / Design")}
                      </p>
                    </div>

                    <span className="text-caption text-muted">
                      01
                    </span>
                  </div>
                </div>

                {/* Top 3D plane */}
                <div
                  className="absolute left-[38px] top-[2px] h-[36px] w-[184px] rounded-t-card bg-surface"
                  style={{
                    transformOrigin: "bottom center",
                    transform: "rotateX(90deg)",
                  }}
                />

                {/* Right 3D plane */}
                <div
                  className="absolute right-[2px] top-[38px] h-[184px] w-[36px] rounded-r-card bg-surface"
                  style={{
                    transformOrigin: "left center",
                    transform: "rotateY(90deg)",
                  }}
                />
              </div>

              {/* =================================================
                  FLOATING UI CARDS
              ================================================== */}

              <div
                className="absolute left-[56%] top-[48%] z-30 w-[150px] -translate-y-1/2 rounded-card border border-line bg-surface p-5 shadow-soft backdrop-blur-xl transition-transform duration-500 hover:-translate-y-[55%]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="h-2 w-2 rounded-full bg-muted" />

                  <span className="text-caption font-medium text-muted">
                    01
                  </span>
                </div>

                <p className="text-caption font-medium text-ink">
                  {tx("home/HeroSection#strategy", "Strategy")}
                </p>

                <div className="mt-4 h-px w-full bg-line" />

                <p className="mt-3 text-caption leading-5 text-muted">
                  {tx("home/HeroSection#ideas-into-digital-systems", "Ideas into digital systems.")}
                </p>
              </div>

              <div className="absolute bottom-[62px] right-[-18px] w-[135px] rounded-card border border-line bg-surface p-4 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-caption text-muted">
                    {tx("home/HeroSection#build", "Build")}
                  </span>

                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                </div>

                <p className="mt-5 text-lg font-medium !text-ink">
                  {tx("home/HeroSection#digital-2", "Digital")}
                  <br />
                  {tx("home/HeroSection#systems", "systems.")}
                </p>

                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-line">
                  <div className="h-full w-[78%] bg-ink" />
                </div>
              </div>

              {/* Floating labels */}
              <div className="absolute right-[55px] top-[35px] rounded-full border border-line bg-surface px-4 py-2 backdrop-blur-md">
                <span className="text-caption text-muted">
                  {tx("home/HeroSection#creative", "Creative")}
                </span>
              </div>

              <div className="absolute bottom-[55px] left-[65px] rounded-full border border-line bg-surface px-4 py-2 backdrop-blur-md">
                <span className="text-caption text-muted">
                  {tx("home/HeroSection#technology", "Technology")}
                </span>
              </div>

              {/* Orbit points */}
              <span className="absolute left-[22px] top-[45%] h-2 w-2 rounded-full bg-muted" />

              <span className="absolute right-[38px] top-[28%] h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="absolute bottom-[38px] right-[36%] h-1.5 w-1.5 rounded-full bg-muted" />
            </div>
          </div>
        </div>

        {/* =====================================================
            CAPABILITIES
        ====================================================== */}

        <div className="border-t border-line pt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            {capabilities.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-3 text-caption font-medium text-muted sm:text-xs"
              >
                <span className="text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhotoSection>
  );
}
