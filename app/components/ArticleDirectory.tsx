"use client";

import { useState } from "react";
import Link from "next/link";

export type DirectoryArticle = {
  href: string;
  title: string;
  search: string;
  category: string;
  language: string;
  topic: string;
  isExternal?: boolean;
};

type Topic = { id: string; label: string; href?: string };

// Titles that are mostly Devanagari are marked as Nepali for screen readers and search.
const titleLang = (title: string) =>
  (title.match(/[\u0900-\u097F]/g)?.length ?? 0) > (title.match(/[A-Za-z]/g)?.length ?? 0) ? "ne" : undefined;

export default function ArticleDirectory({ articles, topics }: { articles: DirectoryArticle[]; topics: Topic[] }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All");
  const [topic, setTopic] = useState("all");

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = articles.filter(
    (a) =>
      (language === "All" || a.language === language) &&
      (topic === "all" || a.topic === topic) &&
      words.every((w) => a.search.includes(w)),
  );
  const languages = ["All", ...Array.from(new Set(articles.map((a) => a.language)))];
  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold ${on ? "border-sage-700 bg-sage-700 text-white" : "border-stone-300 bg-white text-stone-700 hover:border-sage-500"}`;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="flex-1">
          <label htmlFor="article-search" className="sr-only">Search articles</label>
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search in English or नेपाली, for example: panic, रक्सी, निद्रा"
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-lg"
          />
        </div>
        <div>
          <label htmlFor="article-language" className="sr-only">Language</label>
          <select id="article-language" value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3.5">
            {languages.map((l) => <option key={l} value={l}>{l === "All" ? "All languages" : l}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 empty:hidden" role="group" aria-label="Topic">
        {topics.length > 1 && [{ id: "all", label: "All topics" }, ...topics].map((t) => (
          <button key={t.id} type="button" aria-pressed={topic === t.id} onClick={() => setTopic(t.id)} className={chip(topic === t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-4 text-sm text-stone-600">
        {matches.length === 0 ? "No articles match. Try another word or choose All topics." : `${matches.length} articles`}
      </p>

      {topics.map((t) => {
        const items = matches.filter((a) => a.topic === t.id);
        if (items.length === 0) return null;
        return (
          <section key={t.id} aria-labelledby={`topic-${t.id}`} className="mt-10">
            <h3 id={`topic-${t.id}`} className="border-b border-stone-200 pb-2 text-2xl font-bold text-stone-950">{t.label}</h3>
            {t.href && (
              <Link href={t.href} className="mt-2 inline-block text-sm font-semibold text-sage-700 underline">
                About {t.label.toLowerCase().replace("ocd", "OCD")}
              </Link>
            )}
            <ul className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
              {items.map((a) => (
                <li key={a.href}>
                  {a.isExternal ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" lang={titleLang(a.title)} className="leading-7 text-sage-800 hover:underline">{a.title}</a>
                  ) : (
                    <Link href={a.href} prefetch={false} lang={titleLang(a.title)} className="leading-7 text-sage-800 hover:underline">{a.title}</Link>
                  )}
                  <span className="block text-xs text-stone-500">{a.category} · {a.language}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
