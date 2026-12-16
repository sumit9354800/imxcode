"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <Card className="mx-auto mt-10 max-w-lg text-center">
      <h1 className="type-headline">This page couldn&apos;t load</h1>
      <p className="mt-2 text-sm text-muted">
        {process.env.NODE_ENV === "development"
          ? error.message
          : "The database may not be connected. Check MONGODB_URI, and in Atlas allow access from anywhere (0.0.0.0/0), then try again."}
      </p>
      <Button onClick={reset} className="mt-5">
        Try again
      </Button>
    </Card>
  );
}
