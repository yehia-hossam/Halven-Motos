import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";
import { Parallax, Reveal, TextReveal } from "@/components/animations";
import { BikeArt } from "@/components/products/art";
import { timeline } from "@/data/home";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About", description: "The story, mission and philosophy behind HalvenMotos." };
const pillars = [
  ["Mission", "To build motorcycles that make ordinary journeys feel extraordinary, with honest engineering and uncompromising craft."],
  ["Vision", "A world where every rider owns a machine they trust, understand and love to ride, for decades."],
  ["Design philosophy", "Every line must earn its place. We design from the rider outward, then let the bodywork tell the truth about the machine."],
  ["Performance philosophy", "Speed is only useful when it can be used. We tune for feel, control and confidence before peak numbers."],
];
export default function AboutPage() {
  return (
    <>
      <PageHeader kicker="Our story" title="Made by riders" crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} intro={`${site.name} began in a rented Milan garage in 1998. Today we build motorcycles in the same spirit: obsessive, hands-on and impatient for the next corner.`} />
      <section className="relative overflow-hidden bg-ink py-24 text-white"><Parallax speed={10}><div className="mx-auto max-w-5xl px-6"><BikeArt color="#7c3aed" label="Halven touring motorcycle" /></div></Parallax></section>
      <Container className="py-24"><Reveal stagger={0.12} className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-2">
        {pillars.map(([t, p]) => <div key={t} className="bg-bone p-8 sm:p-12"><h2 className="font-display text-4xl">{t}</h2><p className="mt-4 max-w-md leading-relaxed text-ink/70">{p}</p></div>)}</Reveal></Container>
      <section className="bg-white py-24"><Container><TextReveal text="Twenty-eight years of forward motion" className="font-display max-w-4xl text-[clamp(2.6rem,7vw,6rem)]" />
        <ol className="mt-16 border-l-2 border-ink/15">{timeline.map((t) => (
          <li key={t.year} className="relative pb-12 pl-8 last:pb-0 sm:pl-12"><span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-accent ring-4 ring-white" />
            <p className="font-display text-5xl text-accent">{t.year}</p><h3 className="mt-2 text-xl font-extrabold uppercase">{t.title}</h3><p className="mt-2 max-w-xl text-ink/70">{t.text}</p></li>))}</ol></Container></section>
      <Container className="grid gap-10 py-24 md:grid-cols-2">
        <div id="privacy"><h2 className="font-display text-4xl">Privacy policy</h2><p className="mt-4 text-sm leading-relaxed text-ink/70">We collect only the information needed to process your orders and improve your experience. We never sell personal data. Replace this text with your own policy before launch.</p></div>
        <div id="terms"><h2 className="font-display text-4xl">Terms &amp; conditions</h2><p className="mt-4 text-sm leading-relaxed text-ink/70">By using this website you agree to our purchase, delivery and returns terms. Prices include applicable taxes unless stated otherwise. Replace this text with your own terms before launch.</p></div>
      </Container>
    </>
  );
}
