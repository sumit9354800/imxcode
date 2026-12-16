import type { Metadata } from "next";
import SiteShell from "@/components/app/SiteShell";
import StateScreen from "@/components/app/StateScreen";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteShell>
      <StateScreen slot="stateNotFound" title="Page not found" text="This page has moved or never existed.">
        <ButtonLink href="/">Go to Home</ButtonLink>
        <ButtonLink href="/work" variant="secondary">
          See our work
        </ButtonLink>
      </StateScreen>
    </SiteShell>
  );
}
