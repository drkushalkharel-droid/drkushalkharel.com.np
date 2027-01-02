"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { findConditions, isCrisis, type FinderCondition } from "../lib/conditionSearch";

const text = {
  en: {
    heading: "What are you experiencing?",
    help: "Type a symptom or worry in plain words, in English or Nepali. This finds guides that match. It is not a diagnosis; only an assessment can say what is going on.",
    label: "Describe your symptom",
    placeholder: "For example: cannot sleep, panic attacks, hearing voices",
    examples: ["cannot sleep", "panic attacks", "hearing voices", "mood swings", "drinking too much", "constant worry", "child cannot focus", "low mood"],
    area: "Narrow by area",
    all: "All",
    none: "No close match. Try other words, or",
    book: "book an assessment",
    crisisTitle: "Please get help now",
    crisis: "Call the national suicide prevention helpline 1166, or go to the nearest hospital emergency department. If you can, tell someone near you and do not stay alone.",
    call: "Call 1166",
    guide: "Read the suicide prevention guide",
    base: "/conditions/",
    end: ".",
  },
  ne: {
    heading: "तपाईंलाई के भइरहेको छ?",
    help: "आफ्नो समस्या सरल शब्दमा लेख्नुहोस्। मिल्ने पृष्ठहरू देखिन्छन्। यो रोगको निदान होइन; निदान जाँचपछि मात्र हुन्छ।",
    label: "आफ्नो समस्या लेख्नुहोस्",
    placeholder: "जस्तै: निद्रा लाग्दैन, चिन्ता, रक्सी",
    examples: ["निद्रा लाग्दैन", "धेरै चिन्ता", "मन उदास", "आवाज सुन्छु", "रक्सी", "धेरै रिस", "बिर्सने"],
    area: "विषय छान्नुहोस्",
    all: "सबै",
    none: "मिल्ने पृष्ठ भेटिएन। अरू शब्द लेख्नुहोस्, वा",
    book: "जाँचका लागि समय लिनुहोस्",
    crisisTitle: "कृपया अहिले नै सहयोग लिनुहोस्",
    crisis: "आत्महत्या रोकथाम हेल्पलाइन 1166 मा फोन गर्नुहोस् वा नजिकको अस्पतालको आकस्मिक कक्षमा जानुहोस्। सकेसम्म नजिकको कसैलाई भन्नुहोस् र एक्लै नबस्नुहोस्।",
    call: "1166 मा फोन गर्नुहोस्",
    guide: "आत्महत्या रोकथामबारे पढ्नुहोस्",
    base: "/ne/conditions/",
    end: "।",
  },
} as const;

export default function ConditionFinder({ items, crisisSlug, lang = "en" }: { items: FinderCondition[]; crisisSlug: string; lang?: "en" | "ne" }) {
  const t = text[lang];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);
  const crisis = isCrisis(query);
  const results = useMemo(() => {
    const pool = category ? items.filter((i) => i.category === category) : items;
    // Choosing an area with no search words lists everything in it.
    return category && !query.trim() ? pool : findConditions(pool, query);
  }, [query, category, items]);

  return (
    <section id="condition-finder" aria-labelledby="finder-heading" className="border-t border-stone-200 bg-sage-50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <h2 id="finder-heading" className="text-3xl font-bold text-stone-950">{t.heading}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-700">{t.help}</p>
        <div className="mt-6 max-w-2xl">
          <label htmlFor="finder-input" className="sr-only">{t.label}</label>
          <input
            id="finder-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-lg"
          />
          <div role="alert">
            {crisis && (
              <div className="mt-3 rounded-lg border-2 border-red-600 bg-red-50 p-5 text-red-950">
              <p className="text-xl font-bold">{t.crisisTitle}</p>
              <p className="mt-2 leading-7">{t.crisis}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a href="tel:1166" className="rounded-lg bg-red-700 px-6 py-3 font-bold text-white hover:bg-red-800">{t.call}</a>
                <Link href={`${t.base}${crisisSlug}/`} className="font-semibold underline">{t.guide}</Link>
              </div>
            </div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {t.examples.map((e) => (
              <button key={e} type="button" onClick={() => setQuery(e)} className="rounded-full border border-sage-300 bg-white px-3 py-1 text-sm text-sage-900 hover:bg-sage-100">{e}</button>
            ))}
          </div>
          <label htmlFor="finder-category" className="mt-4 block text-sm font-semibold text-stone-700">{t.area}</label>
          <select id="finder-category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2">
            <option value="">{t.all}</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div aria-live="polite" className="mt-6">
          {crisis ? null : !query.trim() && !category ? null : results.length === 0 ? (
            <p className="text-stone-700">{t.none} <Link href="/book/" className="font-semibold text-sage-800 underline">{t.book}</Link>{t.end}</p>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {results.map((c) => (
                <li key={c.slug}>
                  <Link href={`${t.base}${c.slug}/`} className="block h-full rounded-lg border border-stone-200 bg-white p-5 hover:border-sage-400">
                    <span className="text-xs font-semibold uppercase tracking-wide text-sage-700">{c.category}</span>
                    <span className="mt-1 block text-lg font-bold text-stone-950">{c.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-stone-600">{c.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
