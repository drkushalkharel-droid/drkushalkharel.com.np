import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { metaDescriptionFor, metaTitleFor } from "../../../data/nepaliResourceMeta";
import { getNepaliResource, nepaliResources } from "../../../data/nepaliResources";
import { getCondition } from "../../../data/conditions";
import { hreflangAlternates } from "../../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../../lib/schema";
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd";
import PrintButton from "../../../resources/PrintButton";
import { englishMedicationPage } from "../../../data/medicationNepaliLinks";

// Nepali text reviewed by Dr. Kushal Kharel.
const siteUrl = "https://drkushalkharel.com.np";

export function generateStaticParams() {
  return nepaliResources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getNepaliResource(slug);
  if (!r) return {};
  const path = `/ne/resources/${r.slug}/`;
  const title = metaTitleFor(r.slug, r.title);
  const description = metaDescriptionFor(r.slug, r.description);
  return {
    title,
    description,
    alternates: { canonical: path, languages: hreflangAlternates(path) },
    ...languageMetadata("ne"),
    keywords: [r.title, r.category, "डा. कुशल खरेल", "मनोचिकित्सक काठमाडौँ"],
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function NepaliResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getNepaliResource(slug);
  if (!r) notFound();

  const path = `/ne/resources/${r.slug}/`;
  const url = `${siteUrl}${path}`;
  const siblings = nepaliResources.filter((x) => x.slug !== r.slug && x.category === r.category).slice(0, 4);
  const condition = r.relatedConditionSlug ? getCondition(r.relatedConditionSlug) : undefined;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: r.title,
      description: r.description,
      url,
      inLanguage: "ne",
      medicalAudience: ["Patient", "Caregiver"],
      about: condition ? { "@id": `${siteUrl}/conditions/${condition.slug}#condition` } : r.category,
      reviewedBy: { "@id": `${siteUrl}#psychiatrist` },
      author: { "@id": `${siteUrl}#psychiatrist` },
      dateModified: "2026-12-24",
      translationOfWork: { "@type": "WebPage", url: `${siteUrl}/resources/${r.enSlug}/`, inLanguage: "en" },
      speakable: buildSpeakableSpec(["#resource-quick-answer", "h1"]),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "ne",
      mainEntity: r.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 print:bg-white">
      <BreadcrumbJsonLd trail={[["नेपाली जानकारी पत्र", "/ne/resources/"], [r.title, path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}

      <section className="bg-white print:hidden">
        <div className="mx-auto max-w-3xl px-6 pb-8 pt-28 lg:px-8 lg:pt-32">
          <Link href="/ne/resources/" className="font-semibold text-sage-700">&larr; सबै जानकारी पत्र</Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[3px] text-sage-700">{r.category}</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6 py-10 lg:px-8 print:py-4">
        <h1 className="text-3xl font-bold leading-tight text-stone-950 md:text-4xl">{r.title}</h1>
        <aside id="resource-quick-answer" className="mt-5 rounded-lg border border-sage-200 bg-sage-50 p-5 leading-8 text-stone-800">
          <p className="text-sm font-bold text-sage-800">संक्षिप्तमा</p>
          <p className="mt-1">{r.description}</p>
        </aside>
        <p className="mt-3 text-sm text-stone-600">चिकित्सकीय समीक्षा: डा. कुशल खरेल, कन्सल्टेन्ट मनोचिकित्सक · अन्तिम अद्यावधिक: २०२६-१२-२४</p>

        <div className="mt-6 flex flex-wrap items-center gap-4 print:hidden">
          <PrintButton label="यो पृष्ठ छाप्नुहोस् / PDF सेभ गर्नुहोस्" />
          <Link href={`/resources/${r.enSlug}/`} lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">English version</Link>
          {englishMedicationPage[r.slug] && (
            <Link href={`/medications/${englishMedicationPage[r.slug]}/`} lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">Detailed medication guide (English)</Link>
          )}
        </div>

        <div className="mt-10 space-y-8 border-t border-stone-200 pt-8 print:border-stone-300">
          {r.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-xl font-bold text-sage-950">{s.heading}</h2>
              {s.body && <p className="mt-3 leading-8 text-stone-700">{s.body}</p>}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-stone-700">
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>

        {r.urgentNote && (
          <div className="mt-10 rounded-lg border border-red-200 bg-red-50 p-5 leading-7 text-red-950 print:border-red-400">
            <p className="font-bold">कहिले तुरुन्तै सहयोग लिने</p>
            <p className="mt-2">{r.urgentNote}</p>
            <p className="mt-2 font-semibold">आत्महत्याको सोच आएमा हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस्।</p>
          </div>
        )}

        <section className="mt-10 print:hidden">
          <h2 className="text-xl font-bold text-sage-950">बारम्बार सोधिने प्रश्न</h2>
          <div className="mt-4 space-y-5">
            {r.faqs.map((f) => (
              <div key={f.question}>
                <h3 className="font-bold text-stone-900">{f.question}</h3>
                <p className="mt-1 leading-7 text-stone-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {siblings.length > 0 && (
          <nav aria-label="सम्बन्धित जानकारी पत्र" className="mt-10 print:hidden">
            <h2 className="text-xl font-bold text-sage-950">सम्बन्धित जानकारी पत्र</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-700">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/ne/resources/${s.slug}/`} className="font-semibold text-sage-700 hover:underline">{s.title}</Link>
                </li>
              ))}
              <li><Link href="/ne/resources/" className="font-semibold text-sage-700 hover:underline">सबै नेपाली जानकारी पत्र</Link></li>
            </ul>
          </nav>
        )}

        <div className="mt-10 rounded-lg border border-stone-200 bg-stone-100 p-5 text-sm leading-6 text-stone-600 print:border-stone-300">
          <p>यो सामग्री बिरामी र परिवारको शिक्षाका लागि मात्र हो र व्यक्तिगत चिकित्सकीय सल्लाहको विकल्प होइन। आफ्नो निदान वा उपचार योजनाका लागि डा. कुशल खरेल वा योग्य मानसिक स्वास्थ्य विशेषज्ञसँग परामर्श गर्नुहोस्।</p>
          <p className="mt-2 font-semibold text-stone-800">डा. कुशल खरेल, MD Psychiatry — कन्सल्टेन्ट मनोचिकित्सक, काठमाडौँ, नेपाल</p>
          <p>फोन: +977 9861800547 · drkushalkharel.com.np</p>
        </div>

        {condition && (
          <div className="mt-6 print:hidden">
            <Link href={`/conditions/${condition.slug}/`} className="font-semibold text-sage-700 hover:underline">
              यस रोगबारे थप जान्नुहोस् (English) &rarr;
            </Link>
          </div>
        )}
      </article>
    </main>
  );
}
