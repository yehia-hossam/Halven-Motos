"use client";
import { ErrorState } from "@/components/ui";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <div className="pt-40"><ErrorState text="An unexpected error occurred. Please try again." retry={reset} /></div>;
}
