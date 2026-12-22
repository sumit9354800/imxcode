import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Palette,
  Video,
  Layers3,
} from "lucide-react";

import { teamMembers } from "@/data/team";
import { tx } from "@/lib/content/store";

const skillIcons = [Code2, Palette, Video, Layers3];

export default function TeamMemberSkillsSection() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* Ambient glow */}
      

      

      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* Header */}
        <div className="grid gap-6 border-b border-line pb-10 lg:grid-cols-[1fr_360px] lg:items-end lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <p className="text-caption font-semibold text-muted">
                {tx("team/TeamMemberSkillsSection#team-skills", "Team Skills")}
              </p>
            </div>

            <h2 className="type-title mt-5 max-w-4xl">
              {tx("team/TeamMemberSkillsSection#different-people", "Different people.")}
              <span className="block text-muted">
                {tx("team/TeamMemberSkillsSection#different-strengths", "Different strengths.")}
              </span>
            </h2>
          </div>

          <div>
            <p className="text-xs leading-5 text-muted sm:text-sm sm:leading-6">
              {tx("team/TeamMemberSkillsSection#our-team-brings-together-engineering-des", "Our team brings together engineering, design and creative capabilities to turn ideas into complete digital experiences.")}
            </p>

            <div className="mt-4 flex items-center gap-3 text-caption text-muted">
              <span className="h-px w-6 bg-line" />
              {String(teamMembers.length).padStart(2, "0")}{tx("team/TeamMemberSkillsSection#team-members", " Team Members")}
            </div>
          </div>
        </div>

        {/* Skill Matrix */}
        <div data-swipe className="mt-8 grid gap-3 sm:grid-cols-2">
          {teamMembers.map((member, memberIndex) => {
            const Icon = skillIcons[memberIndex % skillIcons.length];

            return (
              <Link
                key={member.id}
                href={`/team/${member.id}`}
                className="group relative min-w-0 overflow-hidden border border-line bg-bg p-5 transition-all duration-300 hover:border-muted hover:bg-bg sm:p-6"
              >
                {/* Hover line */}
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-brand transition-all duration-500 group-hover:w-full" />

                {/* Top */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-4">
                    {/* Icon */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-bg/20 bg-ink transition-colors duration-300 group-hover:border-muted rounded-field">
                      <Icon
                        size={17}
                        strokeWidth={1.5}
                        className="text-bg/70"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="type-headline truncate">
                        {member.name}
                      </h3>

                      <p className="mt-1 truncate text-caption font-semibold text-brand">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Number + arrow */}
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-caption font-medium text-muted">
                      {String(memberIndex + 1).padStart(2, "0")}
                    </span>

                    <span className="flex h-7 w-7 items-center justify-center border border-line text-muted transition-all duration-300 group-hover:border-muted group-hover:text-brand rounded-field">
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {member.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-full border border-line px-2.5 py-1.5 text-caption font-medium text-muted transition-colors duration-300 group-hover:border-muted group-hover:text-ink"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>

                {/* Bottom */}
                <div className="mt-5 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-caption text-muted">
                    {String(member.skills.length).padStart(2, "0")}{tx("team/TeamMemberSkillsSection#core-skills", " Core Skills")}
                  </span>

                  <span className="text-caption text-muted transition-colors duration-300 group-hover:text-brand">
                    {tx("team/TeamMemberSkillsSection#view-profile", "View profile")}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-caption leading-5 text-muted sm:text-xs">
            {tx("team/TeamMemberSkillsSection#one-team-multiple-disciplines-bringing-t", "One team, multiple disciplines — bringing technology, design and creative thinking together under one roof.")}
          </p>

          <div className="flex items-center gap-3 text-caption font-semibold text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            {tx("team/TeamMemberSkillsSection#imx-digital-studio", "IMX Digital Studio")}
          </div>
        </div>
      </div>
    </section>
  );
}