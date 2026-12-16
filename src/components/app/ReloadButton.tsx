"use client";

import { Button } from "@/components/ui/Button";

export default function ReloadButton() {
  return <Button onClick={() => window.location.reload()}>Try again</Button>;
}
