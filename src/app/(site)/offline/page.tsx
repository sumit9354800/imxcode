import type { Metadata } from "next";
import ReloadButton from "@/components/app/ReloadButton";
import StateScreen from "@/components/app/StateScreen";
import { ensureContent } from "@/lib/content/server";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

export default async function OfflinePage() {
  await ensureContent();
  return (
    <main>
      <StateScreen slot="stateOffline" title="You're offline" text="Pages you opened before are still available. Reconnect to see the rest.">
        <ReloadButton />
      </StateScreen>
    </main>
  );
}
