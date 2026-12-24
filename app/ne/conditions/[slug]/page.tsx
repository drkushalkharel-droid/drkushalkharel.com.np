import type { Metadata } from "next";
import Image from "../../../components/OptimizedImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd";
import { getCondition } from "../../../data/conditions";
import {
  getNepaliCondition,
  nepaliCategoryOf,
  nepaliConditionMetaDescription,
  nepaliConditionMetaTitle,
  nepaliConditions,
} from "../../../data/nepaliConditions";
import { hreflangAlternates } from "../../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../../lib/schema";

// TODO(Dr. Kharel): review the Nepali text.
const siteUrl = "https://drkushalkharel.com.np";

export function generateStaticParams() {
  return nepaliConditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getNepaliCondition(slug);
  if (!c) return {};
  const path = `/ne/conditions/${c.slug}/`;
  const title = nepaliConditionMetaTitle(c);
  const description = nepaliConditionMetaDescription(c);
  return {
    title,
    description,
    alternates: { canonical: path, languages: hreflangAlternates(path) },
    ...languageMetadata("ne"),
    keywords: [c.title, "लक्षण", "उपचार", "मनोचिकित्सक काठमाडौँ", "डा. कुशल खरेल"],
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function NepaliConditionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getNepaliCondition(slug);
  if (!c) notFound();

  const en = getCondition(c.enSlug);
  const path = `/ne/conditions/${c.slug}/`;
  const url = `${siteUrl}${path}`;
  const category = nepaliCategoryOf(c);
  const related = nepaliConditions
    .filter((x) => x.slug !== c.slug && getCondition(x.enSlug)?.category === en?.category)
    .slice(0, 4);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: c.title,
      description: c.quick,
      url,
      inLanguage: "ne",
      medicalAudience: ["Patient", "Caregiver"],
      about: { "@id": `${siteUrl}/conditions/${c.enSlug}#condition` },
      reviewedBy: { "@id": `${siteUrl}#psychiatrist` },
      author: { "@id": `${siteUrl}#psychiatrist` },
      dateModified: "2026-12-24",
      translationOfWork: { "@type": "WebPage", url: `${siteUrl}/conditions/${c.enSlug}/`, inLanguage: "en" },
      speakable: buildSpeakableSpec(["#condition-quick-answer", "h1"]),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "ne",
      mainEntity: c.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["मानसिक रोगहरू", "/ne/conditions/"], [c.title, path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 pb-6 pt-28 lg:px-8 lg:pt-32">
          <Link href="/ne/conditions/" className="font-semibold text-sage-700">&larr; सबै रोग</Link>
          <p className="mt-6 text-sm font-semibold text-sage-700">{category}</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6 py-8 lg:px-8">
        <h1 className="text-3xl font-bold leading-tight text-stone-950 md:text-4xl">{c.title}</h1>
        <aside id="condition-quick-answer" className="mt-5 rounded-lg border border-sage-200 bg-sage-50 p-5 leading-8 text-stone-800">
          <p className="text-sm font-bold text-sage-800">संक्षिप्तमा</p>
          <p className="mt-1">{c.quick}</p>
        </aside>
        <p className="mt-3 text-sm text-stone-600">चिकित्सकीय समीक्षा: डा. कुशल खरेल, कन्सल्टेन्ट मनोचिकित्सक · अन्तिम अद्यावधिक: २०२६-१२-२४</p>

        {en?.diagram && (
          <figure className="mt-8">
            <Image src={en.diagram.src} alt={en.diagram.alt} width={900} height={560} className="h-auto w-full rounded-lg border border-stone-200 bg-white" />
            <figcaption className="mt-2 text-sm text-stone-600">चित्र (अंग्रेजी लेबलसहित): {en.diagram.caption}</figcaption>
          </figure>
        )}

        <section className="mt-8">
          <h2 className="text-xl font-bold text-sage-950">मुख्य लक्षण</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-stone-700">
            {c.signs.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <section className="mt-8 rounded-lg border border-red-200 bg-red-50 p-5 leading-7 text-red-950">
          <h2 className="font-bold">कहिले डाक्टर देखाउने</h2>
          <p className="mt-2">{c.see}</p>
          <p className="mt-2 font-semibold">संकटमा हुनुहुन्छ भने हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस्।</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-sage-950">उपचार</h2>
          <p className="mt-3 leading-8 text-stone-700">{c.treat}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-sage-950">बारम्बार सोधिने प्रश्न</h2>
          <div className="mt-4 space-y-5">
            {c.faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="font-bold text-stone-900">{q}</h3>
                <p className="mt-1 leading-7 text-stone-700">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-lg border border-stone-200 bg-white p-5 leading-7">
          <h2 className="font-bold text-sage-950">परामर्श</h2>
          <p className="mt-2 text-stone-700">डा. कुशल खरेल काठमाडौँमा र अनलाइन (विदेशबाट पनि) परामर्श दिनुहुन्छ। +977 9861800547 मा सम्पर्क गर्नुहोस्।</p>
        </section>

        {related.length > 0 && (
          <nav aria-label="सम्बन्धित रोग" className="mt-8">
            <h2 className="text-xl font-bold text-sage-950">सम्बन्धित रोग</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-700">
              {related.map((r) => (
                <li key={r.slug}><Link href={`/ne/conditions/${r.slug}/`} className="font-semibold text-sage-700 hover:underline">{r.title}</Link></li>
              ))}
            </ul>
          </nav>
        )}

        <p className="mt-8">
          <Link href={`/conditions/${c.enSlug}/`} lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">पूर्ण जानकारी (English) &rarr;</Link>
        </p>
        <div className="mt-6 rounded-lg border border-stone-200 bg-stone-100 p-5 text-sm leading-6 text-stone-600">
          <p>यो सामग्री शिक्षाका लागि मात्र हो र व्यक्तिगत चिकित्सकीय सल्लाहको विकल्प होइन।</p>
          <p className="mt-2 font-semibold text-stone-800">डा. कुशल खरेल, MD Psychiatry — कन्सल्टेन्ट मनोचिकित्सक, काठमाडौँ</p>
        </div>
      </article>
    </main>
  );
}
