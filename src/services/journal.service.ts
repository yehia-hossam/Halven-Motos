import { journalArticles } from "@/data/journal";
export async function getJournalArticles() { return journalArticles; }
export async function getJournalArticleBySlug(slug: string) { return journalArticles.find((a) => a.slug === slug) ?? null; }
