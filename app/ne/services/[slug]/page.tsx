import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd";
import { getNepaliService, nepaliServiceMetaDescription, nepaliServiceMetaTitle, nepaliServices } from "../../../data/nepaliServices";
import { hreflangAlternates } from "../../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../../lib/schema";

// TODO(Dr. Kharel): review the Nepali text.
const siteUrl = "https://drkushalkharel.com.np";

export function generateStaticParams() {
  return nepaliServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getNepaliService(slug);
  if (!s) return {};
  const path = `/ne/services/${s.slug}/`;
  const title = nepaliServiceMetaTitle(s);
  const description = nepaliServiceMetaDescription(s);
  return {
    title,
    description,
    alternates: { canonical: path, languages: hreflangAlternates(path) },
    ...languageMetadata("ne"),
    keywords: [s.title, "मनोचिकित्सक काठमाडौँ", "डा. कुशल खरेल"],
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function NepaliServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getNepaliService(slug);
  if (!s) notFound();
  const path = `/ne/services/${s.slug}/`;
  const url = `${siteUrl}${path}`;
  const idx = nepaliServices.findIndex((x) => x.slug === s.slug);
  const others = [1, 2, 3, 4, 5].map((k) => nepaliServices[(idx + k) % nepaliServices.length]);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: s.title,
      description: s.quick,
      url,
      inLanguage: "ne",
      about: { "@id": `${siteUrl}#psychiatrist` },
      dateModified: "2026-12-24",
      translationOfWork: { "@type": "WebPage", url: `${siteUrl}${s.enPath}`, inLanguage: "en" },
      speakable: buildSpeakableSpec(["#service-quick-answer", "h1"]),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "ne",
      mainEntity: s.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["सेवा र क्लिनिक जानकारी", "/ne/services/"], [s.title, path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 pb-4 pt-28 lg:px-8 lg:pt-32">
          <Link href="/ne/services/" className="font-semibold text-sage-700">&larr; सबै सेवा</Link>
        </div>
      </section>
      <article className="mx-auto max-w-3xl px-6 py-8 lg:px-8">
        <h1 className="text-3xl font-bold leading-tight text-stone-950 md:text-4xl">{s.title}</h1>
        <aside id="service-quick-answer" className="mt-5 rounded-lg border border-sage-200 bg-sage-50 p-5 leading-8 text-stone-800">
          <p className="text-sm font-bold text-sage-800">संक्षिप्तमा</p>
          <p className="mt-1">{s.quick}</p>
        </aside>
        <p className="mt-3 text-sm text-stone-600">अन्तिम अद्यावधिक: २०२६-१२-२४</p>

        <ul className="mt-8 list-disc space-y-2 pl-5 leading-7 text-stone-700">
          {s.points.map((p) => <li key={p}>{p}</li>)}
        </ul>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-sage-950">बारम्बार सोधिने प्रश्न</h2>
          <div className="mt-4 space-y-5">
            {s.faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="font-bold text-stone-900">{q}</h3>
                <p className="mt-1 leading-7 text-stone-700">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-lg border border-stone-200 bg-white p-5 leading-7 text-stone-700">
          <h2 className="font-bold text-sage-950">भेट्न वा सम्पर्क गर्न</h2>
          <p className="mt-2">फोन / WhatsApp: +977 9861800547</p>
          <p>क्लिनिक: कलंकी-१४, मल्पोट रोडनजिक, कलंकी भाटभटेनी सुपरमार्केट नजिक, काठमाडौँ</p>
          <p>आइतबार–शुक्रबार बिहान ८–राति १०; शनिबार बिहान १०–दिउँसो ४। अनलाइन परामर्श पनि उपलब्ध।</p>
          <p className="mt-2 text-sm">क्लिनिक आपत्कालीन सेवा होइन। आत्महत्याको सोच वा तत्काल खतरा भए हेल्पलाइन 1166 वा नजिकको अस्पताल।</p>
        </section>

        <nav aria-label="अन्य सेवा" className="mt-8">
          <h2 className="text-xl font-bold text-sage-950">अन्य सेवा</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-700">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/ne/services/${o.slug}/`} className="font-semibold text-sage-700 hover:underline">{o.title}</Link></li>
            ))}
            <li><Link href="/ne/conditions/" className="font-semibold text-sage-700 hover:underline">मानसिक रोगहरू</Link></li>
          </ul>
        </nav>

        <p className="mt-8">
          <Link href={s.enPath} lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">पूर्ण जानकारी (English) &rarr;</Link>
        </p>
        <div className="mt-6 rounded-lg border border-stone-200 bg-stone-100 p-5 text-sm leading-6 text-stone-600">
          <p>यो सामग्री शिक्षाका लागि मात्र हो र व्यक्तिगत चिकित्सकीय सल्लाहको विकल्प होइन।</p>
          <p className="mt-2 font-semibold text-stone-800">डा. कुशल खरेल, MD Psychiatry — कन्सल्टेन्ट मनोचिकित्सक, नेपाल मेडिकल काउन्सिल दर्ता नं. २७१९९</p>
        </div>
      </article>
    </main>
  );
}
