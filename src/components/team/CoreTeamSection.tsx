import SmartImage from "@/components/images/SmartImage";
import { teamPhoto } from "@/lib/images";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { teamMembers } from "@/data/team";
import { tx } from "@/lib/content/store";

export default function CoreTeamSection() {
  return (
    <section
      id="core-team"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
        {/* Header */}
        <div className="border-t border-line pt-6 sm:pt-7">
          <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end lg:gap-12">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-line" />

                <p className="text-caption font-semibold text-muted">
                  {tx("team/CoreTeamSection#core-team", "Core Team")}
                </p>
              </div>

              <h2 className="type-title mt-5 max-w-4xl">
                {tx("team/CoreTeamSection#the-people", "The people")}
                <span className="block text-muted">
                  {tx("team/CoreTeamSection#behind-the-work", "behind the work.")}
                </span>
              </h2>
            </div>

            <div className="lg:pb-1">
              <p className="text-xs leading-5 text-muted sm:text-sm sm:leading-6">
                {tx("team/CoreTeamSection#developers-designers-and-creatives-worki", "Developers, designers and creatives working together to turn ambitious ideas into meaningful digital experiences.")}
              </p>

              <div className="mt-4 flex items-center gap-3 text-caption text-muted">
                <span className="h-px w-6 bg-line" />
                {String(teamMembers.length).padStart(2, "0")}{tx("team/CoreTeamSection#people", " People")}
              </div>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-5">
          {teamMembers.map((member, index) => (
            <Link
              key={member.id}
              href={`/team/${member.id}`}
              className="group min-w-0"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-field bg-surface ring-1 ring-line">
                <div className="relative aspect-[4/5]">
                  <SmartImage {...teamPhoto(member)} alt={`${member.name} — ${member.role}`} fill zoom reveal={false} rounded={false} sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw" />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-scrim/0 transition-colors duration-500 group-hover:bg-scrim/20" />

                  {/* Number */}
                  <div className="absolute left-3 top-3">
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-field bg-surface px-1.5 text-caption font-semibold text-ink backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Role on hover */}
                  <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-caption font-semibold text-brand font-bold">
                          {member.role}
                        </span>

                        <p className="mt-1 text-caption leading-4 text-white ">
                          {member.shortBio}
                        </p>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight size={14} strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="mt-3 flex items-start justify-between gap-2 px-0.5">
                <div className="min-w-0">
                  <h3 className="type-headline truncate transition-colors duration-300">
                    {member.name}
                  </h3>

                  <p className="mt-1 truncate text-caption font-medium text-muted">
                    {member.role}
                  </p>
                </div>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-9 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-muted">
            {tx("team/CoreTeamSection#one-team-multiple-disciplines-one-direct", "One team. Multiple disciplines. One direction.")}
          </p>

          <span className="text-caption text-muted">
            {tx("team/CoreTeamSection#imx-digital-studio", "IMX Digital Studio")}
          </span>
        </div>
      </div>
    </section>
  );
}