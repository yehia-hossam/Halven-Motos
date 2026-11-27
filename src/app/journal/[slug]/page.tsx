import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Breadcrumbs } from "@/components/ui";
import { ScrollProgress } from "@/components/animations";
import { ArticleCard } from "@/components/home/HomeSections";
import { BikeArt } from "@/components/products/art";
import { ShareButtons } from "@/components/layout/ShareButtons";
import { getJournalArticleBySlug, getJournalArticles } from "@/services/journal.service";
import { formatDate } from "@/lib/utils";

type Props = { params: { slug: string } };
export async function generateStaticParams() { return (await getJournalArticles()).map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getJournalArticleBySlug(params.slug);
  return a ? { title: a.title, description: a.excerpt, openGraph: { title: a.title, description: a.excerpt, type: "article" } } : {};
}
export default async function ArticlePage({ params }: Props) {
  const a = await getJournalArticleBySlug(params.slug); if (!a) notFound();
  const related = (await getJournalArticles()).filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <article>
      <ScrollProgress />
      <header className="relative overflow-hidden pb-16 pt-40 text-white" style={{ background: `linear-gradient(135deg, ${a.accent}, #0b0b10 80%)` }}>
        <div className="dot-grid absolute inset-0 opacity-40" />
        <Container className="relative max-w-4xl"><Breadcrumbs dark items={[{ label: "Home", href: "/" }, { label: "Journal", href: "/journal" }, { label: a.category }]} />
          <h1 className="font-display mt-8 text-[clamp(2.6rem,7vw,6rem)]">{a.title}</h1>
          <p className="mt-6 text-sm uppercase tracking-widest text-white/70">{a.author} · {formatDate(a.date)} · {a.readingMinutes} min read</p></Container>
      </header>
      <Container className="max-w-3xl py-16">
        <div className="mb-12 rounded-3xl bg-ink p-6"><BikeArt color={a.accent} label={a.title} /></div>
        <p className="text-xl font-semibold leading-relaxed">{a.excerpt}</p>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink/80">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6"><ShareButtons title={a.title} slug={a.slug} /><Link href="/journal" className="text-sm font-bold uppercase underline">← All stories</Link></div>
      </Container>
      <section className="bg-white py-20"><Container><h2 className="font-display text-4xl sm:text-5xl">Keep reading</h2><div className="mt-10 grid gap-8 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} article={r} />)}</div></Container></section>
    </article>
  );
}
