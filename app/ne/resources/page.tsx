import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import { getNepaliResourcesByCategory, nepaliResources } from "../../data/nepaliResources";
import { hreflangAlternates } from "../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../lib/schema";

// TODO(Dr. Kharel): review the Nepali resource text before relying on it clinically.
const siteUrl = "https://drkushalkharel.com.np";
const path = "/ne/resources/";
const title = "रोगबारे जानकारी पत्र, औषधि र सामना गर्ने साधन | डा. कुशल खरेल";
const description =
  "डिप्रेसन, चिन्ता, OCD, बाइपोलार, स्किजोफ्रेनिया, ADHD, रक्सीको लत, औषधि र निद्राबारे नेपालीमा निःशुल्क, छाप्न मिल्ने मार्गदर्शन। काठमाडौँका मनोचिकित्सक डा. कुशल खरेलबाट।";

const faqs = [
  { question: "यी जानकारी पत्र कसका लागि हुन्?", answer: "मनोरोगबारे जान्न चाहने बिरामी, परिवार र स्याहारकर्ताका लागि। यी शिक्षाका लागि हुन्, व्यक्तिगत उपचारको विकल्प होइनन्।" },
  { question: "यी पत्र कसरी छाप्ने वा सेभ गर्ने?", answer: "हरेक पृष्ठमा 'यो पृष्ठ छाप्नुहोस्' बटन छ। छाप्ने विन्डोमा 'Save as PDF' रोजेर PDF को रूपमा पनि सुरक्षित गर्न सकिन्छ।" },
  { question: "औषधि मार्गदर्शनमा मात्रा किन छैन?", answer: "मात्रा हरेक व्यक्तिको जाँचपछि चिकित्सकले निर्धारण गर्छन्, त्यसैले यी पत्रमा सामान्य जानकारी र सुरक्षाका कुरा मात्र छन्।" },
  { question: "आफ्नो अवस्थाबारे डाक्टरसँग कसरी कुरा गर्ने?", answer: "डा. कुशल खरेललाई +977 9861800547 मा सम्पर्क गर्नुहोस्। अनलाइन परामर्श पनि उपलब्ध छ।" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, languages: hreflangAlternates(path) },
  ...languageMetadata("ne"),
  keywords: ["मानसिक स्वास्थ्य जानकारी पत्र", "डिप्रेसन जानकारी नेपाली", "चिन्ता रोग उपचार", "औषधि मार्गदर्शन", "मनोचिकित्सक काठमाडौँ", "डा. कुशल खरेल"],
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function NepaliResourcesPage() {
  const groups = getNepaliResourcesByCategory();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: `${siteUrl}${path}`,
      inLanguage: "ne",
      reviewedBy: { "@id": `${siteUrl}#psychiatrist` },
      speakable: buildSpeakableSpec(["#resources-quick-answer", "h1"]),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: nepaliResources.length,
        itemListElement: nepaliResources.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.title, url: `${siteUrl}/ne/resources/${r.slug}/` })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "ne",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["नेपाली जानकारी पत्र", path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-8 lg:pt-32">
          <Link href="/" className="font-semibold text-sage-700">&larr; गृहपृष्ठ</Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[3px] text-sage-700">बिरामी तथा परिवारका लागि स्रोत</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-5xl">रोगबारे जानकारी पत्र, औषधि मार्गदर्शन र सामना गर्ने साधन</h1>
          <p id="resources-quick-answer" className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            मनोरोग बुझ्न चाहने बिरामी र परिवारका लागि सरल नेपालीमा लेखिएका निःशुल्क जानकारी पत्र: डिप्रेसन, चिन्ता, OCD, बाइपोलार, स्किजोफ्रेनिया, ADHD र रक्सीको लतबारे; औषधि मार्गदर्शन; सास र निद्राका साधन; र परिवारका लागि सहयोग। हरेक पत्र ब्राउजरबाटै छाप्न वा PDF सेभ गर्न मिल्छ।
          </p>
          <p className="mt-4 text-stone-600">
            <Link href="/resources/" className="font-semibold text-sage-700 hover:underline" hrefLang="en" lang="en">English version of this page</Link>
          </p>
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.category} className="border-t border-stone-200 bg-stone-50">
          <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
            <h2 className="text-3xl font-bold text-stone-950">{group.category}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((r) => (
                <Link key={r.slug} href={`/ne/resources/${r.slug}/`} className="block h-full rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sage-300 hover:shadow-md">
                  <h3 className="text-xl font-bold leading-snug text-stone-950">{r.title}</h3>
                  <p className="mt-3 leading-7 text-stone-600">{r.description}</p>
                  <p className="mt-5 font-semibold text-sage-700">पढ्नुहोस् र छाप्नुहोस्</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
          <h2 className="text-3xl font-bold text-stone-950">बारम्बार सोधिने प्रश्न</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="text-lg font-bold text-sage-950">{f.question}</h3>
                <p className="mt-2 leading-7 text-stone-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sage-950 py-16 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold">कुनै जानकारीबारे प्रश्न छ?</h2>
          <p className="mt-4 text-lg leading-8 text-sage-100">यी सामग्री शिक्षा र सहयोगका लागि हुन्; व्यक्तिगत चिकित्सकीय सल्लाहको विकल्प होइनन्। आफ्नो अवस्थाअनुसारको मार्गदर्शनका लागि डा. कुशल खरेललाई सम्पर्क गर्नुहोस्। आत्महत्याको सोच आएमा हेल्पलाइन 1166 मा तुरुन्तै सम्पर्क गर्नुहोस्।</p>
          <a href="tel:+9779861800547" className="mt-8 inline-block rounded-lg bg-white px-8 py-4 font-semibold text-sage-950">+977 9861800547 मा फोन गर्नुहोस्</a>
        </div>
      </section>
    </main>
  );
}
