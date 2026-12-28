import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import { screeningTools } from "../../data/screening";
import { nepaliScreening } from "../../data/nepaliScreening";
import { hreflangAlternates } from "../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../lib/schema";

// TODO(Dr. Kharel): review the Nepali text.
const siteUrl = "https://drkushalkharel.com.np";
const path = "/ne/screening/";
const title = "निःशुल्क मानसिक स्वास्थ्य आत्म-जाँच";
const description =
  "डिप्रेसन, चिन्ता, OCD, PTSD, बाइपोलार, ADHD, रक्सी, निद्रा, पानिक र सुत्केरीपछिको डिप्रेसनको निःशुल्क नेपाली आत्म-जाँच। अंक र सुझाव, डा. कुशल खरेलबाट।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, languages: hreflangAlternates(path) },
  ...languageMetadata("ne"),
  keywords: ["मानसिक स्वास्थ्य जाँच नेपाली", "डिप्रेसन जाँच", "चिन्ता जाँच", "डा. कुशल खरेल"],
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function NepaliScreeningHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${siteUrl}${path}`,
    inLanguage: "ne",
    about: { "@id": `${siteUrl}#psychiatrist` },
    speakable: buildSpeakableSpec(["#screening-quick-answer", "h1"]),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: screeningTools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: nepaliScreening[t.id].title, url: `${siteUrl}/ne/screening/${t.id}/` })),
    },
  };
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["आत्म-जाँच", path]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 pb-10 pt-28 lg:px-8 lg:pt-32">
          <h1 className="text-3xl font-bold leading-tight text-stone-950 md:text-4xl">{title}</h1>
          <p id="screening-quick-answer" className="mt-5 text-lg leading-8 text-stone-700">
            प्रत्येक प्रश्नको इमानदार उत्तर दिनुहोस्, अंक र सामान्य व्याख्या पाउनुहोस्। यी जाँच जानकारी र प्रारम्भिक मार्गदर्शनका लागि मात्र हुन्, मनोचिकित्सकको निदानको विकल्प होइनन्।
          </p>
          <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 leading-7 text-amber-950">
            आत्महत्या, आफूलाई चोट, ओभरडोज, हिंसा, गम्भीर अलमल वा तत्काल खतरा भए अहिल्यै आपत्कालीन सेवा वा नजिकको अस्पताल सम्पर्क गर्नुहोस्। हेल्पलाइन 1166।
          </div>
          <p className="mt-4 text-sm leading-6 text-stone-600">
            यी नेपाली जाँच साइटका आफ्नै लक्षण-क्षेत्रका सरल नेपाली रूप हुन्; PHQ, BDI, HAM-A आदिका प्रमाणित नेपाली अनुवाद होइनन्। <Link href="/screening/" lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">English version</Link>
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
        <ul className="grid gap-4 sm:grid-cols-2">
          {screeningTools.map((t) => (
            <li key={t.id}>
              <Link href={`/ne/screening/${t.id}/`} className="block h-full rounded-lg border border-stone-200 bg-white p-5 hover:border-sage-400">
                <p className="text-sm font-semibold text-sage-700">{nepaliScreening[t.id].q}</p>
                <h2 className="mt-2 text-lg font-bold text-stone-950">{nepaliScreening[t.id].title}</h2>
                <p className="mt-2 text-sm leading-6 text-stone-600">{nepaliScreening[t.id].desc}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-stone-700">थप: <Link href="/ne/conditions/" className="font-semibold text-sage-700 hover:underline">मानसिक रोगहरू</Link> · <Link href="/ne/services/" className="font-semibold text-sage-700 hover:underline">सेवा र क्लिनिक जानकारी</Link></p>
      </div>
    </main>
  );
}
