"use client";

import { useEffect, useState } from "react";
import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { buttonClass, ButtonLink } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import type { WorkProject } from "@/data/work";
import { tx } from "@/lib/content/store";

export default function ProjectQuickView({ project, onClose }: { project: WorkProject | null; onClose: () => void }) {
  // Keep the last project on screen while the sheet slides away
  const [shown, setShown] = useState(project);
  useEffect(() => {
    if (project) setShown(project);
  }, [project]);

  return (
    <Sheet open={Boolean(project)} onClose={onClose} title={shown?.title ?? "Project"}>
      {shown && (
        <>
          <SmartImage src={shown.image} alt={`${shown.title} project preview`} ratio="16/10" reveal={false} sizes="(max-width: 1023px) 100vw, 560px" className="rounded-card" />
          <p className="mt-4 text-xs text-muted">
            {[shown.category, shown.year].filter(Boolean).join(" · ")}
          </p>
          <p className="mt-2 text-sm text-ink">{shown.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {shown.technologies.map((technology) => (
              <Badge key={technology}>{technology}</Badge>
            ))}
          </div>
          <div className="sticky bottom-0 mt-5 flex gap-3 bg-bg pt-2">
            <ButtonLink href={`/work/${shown.id}`} className="flex-1">
              {tx("work/ProjectQuickView#view-project", "View project")}
            </ButtonLink>
            {shown.liveUrl && (
              <a href={shown.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonClass({ variant: "secondary" }, "flex-1")}>
                {tx("work/ProjectQuickView#live-website", "Live website")}
              </a>
            )}
          </div>
        </>
      )}
    </Sheet>
  );
}
