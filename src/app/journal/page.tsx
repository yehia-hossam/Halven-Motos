import type { Metadata } from "next";
import { JournalView } from "@/components/layout/JournalView";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Journal", description: "Reviews, riding tips, news, stories and events from the HalvenMotos team." };
export default function JournalPage() {
  return (<><PageHeader kicker="The Journal" title="Stories" crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]} intro="Long reads, honest reviews and the odd route worth stealing." /><JournalView /></>);
}
