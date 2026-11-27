import type { Metadata } from "next";
import { ContactView } from "@/components/layout/ContactForm";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Contact", description: "Talk to the HalvenMotos team about test rides, orders and support." };
export default function ContactPage() {
  return (<><PageHeader kicker="Get in touch" title="Contact" crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} intro="Test rides, delivery questions or a bike you can't stop thinking about? We reply within one business day." /><ContactView /></>);
}
