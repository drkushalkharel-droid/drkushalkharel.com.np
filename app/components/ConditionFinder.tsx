"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type FinderCondition = { slug: string; title: string; category: string; blurb: string; symptoms: string[] };

const STOP = new Set(["the", "and", "for", "with", "that", "have", "has", "can", "not", "feel", "feeling", "i", "my", "me", "am", "is", "a", "to", "of", "in", "it", "so", "very", "much", "get", "getting", "cannot", "can't", "too", "also", "been", "but", "are", "was", "when", "what"]);

const examples = ["cannot sleep", "panic attacks", "hearing voices", "mood swings", "drinking too much", "constant worry", "child cannot focus", "low mood"];

// Everyday words people type, mapped to the clinical words used in the guides.
const SYNONYMS: Record<string, string[]> = {
  low: ["depress"], sad: ["depress"], sadness: ["depress"], hopeless: ["depress"],
  voices: ["hallucinat"], drinking: ["alcohol"], drunk: ["alcohol"], sleep: ["insomnia", "sleep"], sleepless: ["insomnia"],
  worry: ["anxiety", "worry"], nervous: ["anxiety"], scared: ["anxiety", "fear"], panic: ["panic"],
  focus: ["attention", "adhd"], hyper: ["hyperactiv"], stress: ["stress"], angry: ["anger", "irritab"], trauma: ["trauma", "ptsd"],
  smoking: ["nicotine", "tobacco"], gambling: ["gambling"], phone: ["internet", "gaming"],
};

function tokens(text: string) {
  const base = text.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w));
  return Array.from(new Set(base.flatMap((w) => [w, ...(SYNONYMS[w] ?? [])])));
}

export default function ConditionFinder({ items }: { items: FinderCondition[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category)))], [items]);

  const results = useMemo(() => {
    const words = tokens(query);
    const pool = category === "All" ? items : items.filter((i) => i.category === category);
    if (words.length === 0) return [];
    return pool
      .map((c) => {
        const title = c.title.toLowerCase();
        const symptoms = c.symptoms.join(" ").toLowerCase();
        const blurb = c.blurb.toLowerCase();
        let score = 0;
        for (const w of words) {
          const re = new RegExp(`\\b${w}`);
          if (re.test(title)) score += 4;
          if (re.test(symptoms)) score += 3;
          if (re.test(blurb)) score += 1;
        }
        return { c, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [query, category, items]);

  return (
    <section id="condition-finder" aria-labelledby="finder-heading" className="border-t border-stone-200 bg-sage-50">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <h2 id="finder-heading" className="text-3xl font-bold text-stone-950">What are you experiencing?</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-700">Type a symptom or worry in plain words. This finds guides that match. It is not a diagnosis; only an assessment can say what is going on.</p>
        <div className="mt-6 max-w-2xl">
          <label htmlFor="finder-input" className="sr-only">Describe your symptom</label>
          <input
            id="finder-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="For example: cannot sleep, panic attacks, hearing voices"
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-lg"
          />
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Examples">
            {examples.map((e) => (
              <button key={e} type="button" onClick={() => setQuery(e)} className="rounded-full border border-sage-300 bg-white px-3 py-1 text-sm text-sage-900 hover:bg-sage-100">{e}</button>
            ))}
          </div>
          <label htmlFor="finder-category" className="mt-4 block text-sm font-semibold text-stone-700">Narrow by area</label>
          <select id="finder-category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2">
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div aria-live="polite" className="mt-6">
          {query.trim() === "" ? null : results.length === 0 ? (
            <p className="text-stone-700">No close match. Try other words, or <Link href="/appointment/" className="font-semibold text-sage-800 underline">book an assessment</Link>.</p>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {results.map(({ c }) => (
                <li key={c.slug}>
                  <Link href={`/conditions/${c.slug}/`} className="block h-full rounded-lg border border-stone-200 bg-white p-5 hover:border-sage-400">
                    <span className="text-xs font-semibold uppercase tracking-wide text-sage-700">{c.category}</span>
                    <span className="mt-1 block text-lg font-bold text-stone-950">{c.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-stone-600">{c.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-stone-800">
          If you are thinking of harming yourself or someone else, do not wait: call the national helpline 1166 or go to the nearest hospital emergency department.
        </p>
      </div>
    </section>
  );
}
