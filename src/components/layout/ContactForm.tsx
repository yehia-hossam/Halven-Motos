"use client";
import { useState } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Button, Container, Field, TextArea } from "@/components/ui";
import { email, minLen, phone, required, validate } from "@/lib/validation";
import { useStore } from "@/store";
import { site } from "@/config/site";

const empty = { name: "", email: "", phone: "", subject: "", message: "" };
export function ContactView() {
  const [f, setF] = useState(empty); const [errors, setErrors] = useState<Partial<typeof empty>>({}); const [sent, setSent] = useState(false); const toast = useStore((s) => s.toast);
  const bind = (k: keyof typeof empty) => ({ value: f[k], error: errors[k], onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value }) });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(f, { name: [required, minLen(2)], email: [required, email], phone: [phone], subject: [required], message: [required, minLen(20)] });
    setErrors(errs); if (Object.keys(errs).length) return;
    // Backend hook: POST `f` to your API route / email service here.
    setSent(true); setF(empty); toast("Message sent. We'll reply within one business day.");
  };
  return (
    <Container className="grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr]">
      {sent ? <div className="rounded-3xl bg-white p-10"><h2 className="font-display text-5xl">Thank you</h2><p className="mt-4 text-ink/70">Your message is on its way to our team.</p><Button className="mt-6" onClick={() => setSent(false)}>Send another</Button></div> : (
        <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" {...bind("name")} /><Field label="Email" type="email" {...bind("email")} />
          <Field label="Phone (optional)" type="tel" {...bind("phone")} /><Field label="Subject" {...bind("subject")} />
          <div className="sm:col-span-2"><TextArea label="Message" {...bind("message")} /></div>
          <div className="sm:col-span-2"><Button type="submit" size="lg">Send message</Button></div>
        </form>)}
      <div className="space-y-6">
        <ul className="space-y-4 text-sm">{[[Mail, site.contact.email], [Phone, site.contact.phone], [MapPin, site.contact.address], [Clock, site.contact.hours]].map(([I, t], n) => { const Icon = I as typeof Mail; return <li key={n} className="flex gap-3"><Icon size={18} className="mt-0.5 shrink-0" />{t as string}</li>; })}</ul>
        <p className="flex flex-wrap gap-2">{site.social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-4 py-2 text-xs font-semibold uppercase hover:bg-ink hover:text-white">{s.label}</a>)}</p>
        <div role="img" aria-label="Map placeholder" className="dot-grid relative grid aspect-[4/3] place-items-center rounded-3xl bg-ink text-white"><div className="text-center"><MapPin className="mx-auto text-accent" size={36} /><p className="mt-2 text-xs uppercase tracking-widest text-white/60">Map placeholder · embed your map here</p></div></div>
      </div>
    </Container>
  );
}
