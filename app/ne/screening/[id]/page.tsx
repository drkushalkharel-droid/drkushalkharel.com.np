import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd";
import { getCondition } from "../../../data/conditions";
import { localizeTool, nepaliScreening } from "../../../data/nepaliScreening";
import { getScreeningTool, screeningTools } from "../../../data/screening";
import { counterpartOf, hreflangAlternates } from "../../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../../lib/schema";
import SingleScreeningTool from "../../../screening/SingleScreeningTool";

// TODO(Dr. Kharel): review the Nepali text.
const siteUrl = "https://drkushalkharel.com.np";

export function generateStaticParams() {
  return screeningTools.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const tool = getScreeningTool(id);
  if (!tool) return {};
  const ne = nepaliScreening[tool.id];
  const path = `/ne/screening/${tool.id}/`;
  const seo = [...ne.seo].length < 120 ? `${ne.seo} डा. कुशल खरेल, काठमाडौँका मनोचिकित्सकबाट।` : ne.seo;
  return {
    title: ne.metaTitle,
    description: seo,
    alternates: { canonical: path, languages: hreflangAlternates(path) },
    ...languageMetadata("ne"),
    keywords: [ne.q, ne.title, "निःशुल्क आत्म-जाँच", "डा. कुशल खरेल"],
    openGraph: { title: ne.metaTitle, description: seo, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "article" },
    twitter: { card: "summary_large_image", title: ne.metaTitle, description: seo },
  };
}

export default async function NepaliScreeningPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const en = getScreeningTool(id);
  if (!en) notFound();
  const tool = localizeTool(en);
  const path = `/ne/screening/${tool.id}/`;
  const url = `${siteUrl}${path}`;
  const condition = en.relatedConditionSlug ? getCondition(en.relatedConditionSlug) : undefined;
  const conditionNe = en.relatedConditionSlug ? counterpartOf(`/conditions/${en.relatedConditionSlug}/`)?.href : undefined;

  const faqs: [string, string][] = [
    ["यो जाँच कति भरपर्दो छ?", `यो आत्म-मूल्याङ्कनमा आधारित निःशुल्क जाँच हो, जानकारीका लागि मात्र। ${tool.sourceNote} यसले पूर्ण मनोचिकित्सकीय जाँचको विकल्प हुन सक्दैन।`],
    ["के यो जाँच निदान हो?", "होइन। अंकले चिकित्सकसँग थप छलफल गर्न उपयुक्त हो कि होइन मात्र संकेत गर्छ। निदानका लागि तपाईंको इतिहास, अन्य रोग र कार्यक्षमता हेर्ने पूर्ण क्लिनिकल अन्तर्वार्ता चाहिन्छ।"],
    ["अंक उल्लेख्य आए के गर्ने?", "काठमाडौँमा वा अनलाइन पूर्ण परामर्शका लागि डा. कुशल खरेलसँग सम्पर्क गर्नुहोस्: +977 9861800547। तत्काल सुरक्षाको जोखिम भए आपत्कालीन सेवा लिनुहोस्; हेल्पलाइन 1166।"],
    ["के यो जाँच निःशुल्क र गोप्य छ?", "छ। यो जाँच निःशुल्क छ र तपाईंका उत्तर तपाईंको ब्राउजरमै रहन्छन्; सर्भरमा पठाइँदैनन् वा सुरक्षित गरिँदैनन्।"],
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: tool.title,
      description: tool.seoDescription,
      url,
      inLanguage: "ne",
      medicalAudience: ["Patient", "Caregiver"],
      about: condition ? { "@id": `${siteUrl}/conditions/${condition.slug}#condition` } : tool.shortTitle,
      translationOfWork: { "@type": "WebPage", url: `${siteUrl}/screening/${tool.id}/`, inLanguage: "en" },
      speakable: buildSpeakableSpec(["#tool-quick-answer", "h1"]),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "ne",
      mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["आत्म-जाँच", "/ne/screening/"], [tool.title, path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 pb-10 pt-28 lg:px-8 lg:pt-32">
          <Link href="/ne/screening/" className="font-semibold text-sage-700">&larr; सबै आत्म-जाँच</Link>
          <h1 className="mt-6 text-3xl font-bold leading-tight text-stone-950 md:text-4xl">{tool.searchQuestion}</h1>
          <p id="tool-quick-answer" className="mt-5 text-lg leading-8 text-stone-700">
            {tool.description} प्रत्येक प्रश्नको इमानदार उत्तर दिनुहोस्; अंक र सामान्य व्याख्या पाइन्छ। यो जानकारीका लागि मात्र हो र मनोचिकित्सकीय जाँचको विकल्प होइन।
          </p>
          <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 leading-7 text-amber-950">
            आत्महत्या, आफूलाई चोट, ओभरडोज, हिंसा, गम्भीर अलमल वा तत्काल खतरा भए अहिल्यै आपत्कालीन सेवा वा नजिकको अस्पताल सम्पर्क गर्नुहोस्। हेल्पलाइन 1166।
          </div>
          <p className="mt-3 text-sm text-stone-600">यो प्रमाणित नेपाली अनुवाद होइन, साइटका आफ्नै लक्षण-क्षेत्रको सरल नेपाली रूप हो। <Link href={`/screening/${tool.id}/`} lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">English version</Link></p>
        </div>
      </section>

      <SingleScreeningTool tool={tool} lang="ne" conditionHref={conditionNe} />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
          <h2 className="text-2xl font-bold text-stone-950">बारम्बार सोधिने प्रश्न</h2>
          <div className="mt-6 space-y-4">
            {faqs.map(([q, a]) => (
              <div key={q} className="rounded-lg border border-stone-200 p-5">
                <h3 className="font-bold text-sage-950">{q}</h3>
                <p className="mt-2 leading-7 text-stone-700">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
