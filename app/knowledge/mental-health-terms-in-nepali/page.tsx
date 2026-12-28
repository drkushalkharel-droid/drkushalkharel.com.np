import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import { nepaliMeanings } from "../../data/nepaliMeanings";
import { buildSpeakableSpec, serializeJsonLd } from "../../lib/schema";

// TODO(Dr. Kharel): review the Nepali terms before wider promotion. Definitions are the ones already shown
// on each condition guide (app/data/nepaliMeanings.ts); this page only gathers them in one place.
const siteUrl = "https://drkushalkharel.com.np";
const path = "/knowledge/mental-health-terms-in-nepali/";
const title = "Mental Health Terms in Nepali: English-Nepali Glossary";
const description =
  "Plain-language glossary of mental health terms in Nepali: anxiety, OCD, ADHD, insomnia, dementia, schizophrenia and more, each linked to a full patient guide.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
};

const entries = Object.entries(nepaliMeanings).sort((a, b) => a[1].term.localeCompare(b[1].term));

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Mental health terms in Nepali",
    url: `${siteUrl}${path}`,
    inLanguage: ["en", "ne"],
    hasDefinedTerm: entries.map(([slug, m]) => ({
      "@type": "DefinedTerm",
      name: m.term,
      alternateName: m.nepali,
      description: m.definition,
      url: `${siteUrl}/knowledge/${slug}/`,
    })),
  };
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Patient guides", "/knowledge/"], ["Mental health terms in Nepali", path]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({ ...jsonLd, speakable: buildSpeakableSpec(["h1", "#glossary-intro"]) }) }} />
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 pb-10 pt-28 lg:px-8 lg:pt-32">
          <h1 className="text-3xl font-bold leading-tight text-stone-950 md:text-4xl">Mental Health Terms in Nepali</h1>
          <p id="glossary-intro" className="mt-5 max-w-3xl text-lg leading-8 text-stone-700">
            What common mental health words mean in Nepali. Each row gives the Nepali word, a one-line meaning and a link to the full patient guide by Dr. Kushal Kharel, Consultant Psychiatrist in Kathmandu.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-stone-600">
            This is general education, not a diagnosis. If a term describes how you feel, a consultation can help: <Link href="/appointment/" className="font-semibold text-sage-700 underline">book an appointment</Link>.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
        <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-sage-50 text-stone-700">
              <tr><th className="p-3">English</th><th className="p-3">नेपाली</th><th className="p-3">In plain English</th><th className="p-3">अर्थ</th></tr>
            </thead>
            <tbody>
              {entries.map(([slug, m]) => (
                <tr key={slug} className="border-t border-stone-200 align-top">
                  <td className="p-3 font-semibold"><Link href={`/knowledge/${slug}/`} className="text-sage-700 underline">{m.term}</Link></td>
                  <td lang="ne" className="p-3 font-semibold">{m.nepali}</td>
                  <td className="p-3 leading-6 text-stone-700">{m.term} means {m.gloss}.</td>
                  <td lang="ne" className="p-3 leading-6 text-stone-700">{m.definition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <section className="mt-10 max-w-3xl space-y-3 leading-8 text-stone-700">
          <h2 className="text-2xl font-bold text-stone-900">Using this glossary</h2>
          <p>Many mental health words have no single Nepali equivalent, and the English word is often used in conversation even in Nepali. Each guide linked above explains the term in full: what it looks like, what causes it, how it is assessed and how it is treated.</p>
          <p>Knowing the word is a starting point, not a diagnosis. Only a clinical assessment can say whether a term applies to you or to someone in your family. Read each guide for more detail, or call the clinic on +977 9861800547 to book a consultation.</p>
        </section>
        <h2 className="mt-10 text-2xl font-bold">Related words</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {entries.flatMap(([slug, m]) => (m.words ?? []).map(([en, ne]) => (
            <li key={`${slug}-${en}`} className="rounded-lg border border-stone-200 bg-white p-4 text-sm leading-6">
              <Link href={`/knowledge/${slug}/`} className="font-semibold text-sage-700 underline">{en}</Link>
              <span lang="ne" className="block text-stone-700">{ne}</span>
            </li>
          )))}
        </ul>
      </div>
    </main>
  );
}
