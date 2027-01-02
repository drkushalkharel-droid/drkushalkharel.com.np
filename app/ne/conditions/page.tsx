import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import ConditionFinder from "../../components/ConditionFinder";
import { conditions } from "../../data/conditions";
import { getNepaliConditionsByCategory, nepaliConditions } from "../../data/nepaliConditions";
import { hreflangAlternates } from "../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../lib/schema";

// TODO(Dr. Kharel): review the Nepali text.
const siteUrl = "https://drkushalkharel.com.np";
const path = "/ne/conditions/";
const title = "मानसिक रोगहरू: लक्षण र उपचार सरल नेपालीमा";
const description =
  "डिप्रेसन, चिन्ता, OCD, ADHD, बाइपोलार, लत, निद्रा र अन्य ६९ मानसिक रोगका लक्षण, कहिले डाक्टर देखाउने र उपचार। डा. कुशल खरेलबाट।";

const faqs = [
  { question: "मानसिक रोगका लक्षण कसरी चिन्ने?", answer: "मन, सोच, निद्रा वा व्यवहारमा आएको परिवर्तन २ हप्ताभन्दा बढी रहे र दैनिकी बिगारे जाँच गराउनुहोस्। आफ्नो अवस्थाको पृष्ठ यहाँबाट रोज्नुहोस्।" },
  { question: "कहिले मनोचिकित्सकलाई देखाउने?", answer: "लक्षणले काम, पढाइ वा सम्बन्ध बिगारेमा देखाउनुहोस्। आत्महत्याको सोच आए तुरुन्तै हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस्।" },
  { question: "मानसिक रोग निको हुन्छ?", answer: "धेरैजसो रोगमा सही उपचारले राम्रो सुधार हुन्छ। कुनै रोग दीर्घकालीन भए पनि नियमित उपचारले सामान्य जीवन सम्भव हुन्छ।" },
  { question: "डा. कुशल खरेलसँग कसरी परामर्श लिने?", answer: "+977 9861800547 मा सम्पर्क गर्नुहोस्। काठमाडौँमा भेट्न वा विश्वभरबाट अनलाइन परामर्श लिन सकिन्छ।" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, languages: hreflangAlternates(path) },
  ...languageMetadata("ne"),
  keywords: ["मानसिक रोग नेपाली", "डिप्रेसन लक्षण", "चिन्ता रोग उपचार", "मनोचिकित्सक काठमाडौँ", "डा. कुशल खरेल"],
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function NepaliConditionsPage() {
  const groups = getNepaliConditionsByCategory();
  // English symptoms are included so that English words also find the Nepali page.
  const finderItems = groups.flatMap((g) =>
    g.items.map((c) => {
      const en = conditions.find((e) => e.slug === c.enSlug);
      return { slug: c.slug, title: c.title, category: g.label, blurb: c.quick.length > 150 ? `${c.quick.slice(0, 147).trimEnd()}...` : c.quick, symptoms: [...c.signs, en?.title ?? "", ...(en?.symptoms.slice(0, 8) ?? [])] };
    }),
  );
  const crisisSlug = nepaliConditions.find((c) => c.enSlug === "suicide-prevention")!.slug;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: `${siteUrl}${path}`,
      inLanguage: "ne",
      isPartOf: { "@id": `${siteUrl}#website` },
      about: { "@id": `${siteUrl}#psychiatrist` },
      speakable: buildSpeakableSpec(["#conditions-quick-answer", "h1"]),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: nepaliConditions.length,
        itemListElement: nepaliConditions.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${siteUrl}/ne/conditions/${c.slug}/` })),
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
      <BreadcrumbJsonLd trail={[["मानसिक रोगहरू", path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 pb-10 pt-28 lg:px-8 lg:pt-32">
          <h1 className="text-3xl font-bold leading-tight text-stone-950 md:text-4xl">{title}</h1>
          <aside id="conditions-quick-answer" className="mt-5 rounded-lg border border-sage-200 bg-sage-50 p-5 leading-8 text-stone-800">
            <p className="text-sm font-bold text-sage-800">संक्षिप्तमा</p>
            <p className="mt-1">यहाँ {nepaliConditions.length} वटा मानसिक रोगको छोटो, सरल जानकारी छ: लक्षण, कहिले डाक्टर देखाउने र उपचार। आफ्नो अवस्था रोज्नुहोस्।</p>
          </aside>
          <p className="mt-3 text-sm text-stone-600"><Link href="/conditions/" lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">English version</Link></p>
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 leading-7 text-red-950">
            <p className="font-bold">संकटमा हुनुहुन्छ?</p>
            <p>आत्महत्याको सोच आएमा वा तुरुन्त खतरा भएमा हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस् वा नजिकको अस्पताल जानुहोस्।</p>
          </div>
        </div>
      </section>

      <ConditionFinder lang="ne" items={finderItems} crisisSlug={crisisSlug} />

      <div className="mx-auto max-w-4xl space-y-10 px-6 py-10 lg:px-8">
        {groups.map((g) => (
          <section key={g.category}>
            <h2 className="text-xl font-bold text-sage-950">{g.label}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {g.items.map((c) => (
                <li key={c.slug}>
                  <Link href={`/ne/conditions/${c.slug}/`} className="block rounded-lg border border-stone-200 bg-white p-3 font-semibold text-sage-800 hover:border-sage-400">{c.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section>
          <h2 className="text-xl font-bold text-sage-950">बारम्बार सोधिने प्रश्न</h2>
          <div className="mt-4 space-y-5">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="font-bold text-stone-900">{f.question}</h3>
                <p className="mt-1 leading-7 text-stone-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-stone-700">
          थप पढ्न: <Link href="/ne/resources/" className="font-semibold text-sage-700 hover:underline">छाप्न मिल्ने जानकारी पत्र</Link> · <Link href="/nepalese-abroad/" className="font-semibold text-sage-700 hover:underline">विदेशमा रहेका नेपालीका लागि अनलाइन परामर्श</Link>
        </p>
        <div className="rounded-lg border border-stone-200 bg-stone-100 p-5 text-sm leading-6 text-stone-600">
          <p>यो सामग्री शिक्षाका लागि मात्र हो र व्यक्तिगत चिकित्सकीय सल्लाहको विकल्प होइन।</p>
          <p className="mt-2 font-semibold text-stone-800">डा. कुशल खरेल, MD Psychiatry — कन्सल्टेन्ट मनोचिकित्सक, काठमाडौँ · +977 9861800547</p>
        </div>
      </div>
    </main>
  );
}
