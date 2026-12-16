import { Badge } from "@/components/ui/Badge";

/** Brand for things waiting on you, solid for finished, neutral for the rest */
export default function StatusBadge({ status }: { status: string }) {
  const tone = status === "New" ? "brand" : status === "Delivered" ? "solid" : "neutral";
  return <Badge tone={tone}>{status}</Badge>;
}
