import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import { nepaliServices } from "../../data/nepaliServices";
import { hreflangAlternates } from "../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../lib/schema";

// TODO(Dr. Kharel): review the Nepali text.
const siteUrl = "https://drkushalkharel.com.np";
const path = "/ne/services/";
const title = "मनोचिकित्सा सेवा र क्लिनिक जानकारी, नेपालीमा";
const description =
  "डा. कुशल खरेलका सेवा: परामर्श शुल्क, क्लिनिकको ठेगाना र समय, अनलाइन परामर्श, डिप्रेसन, पानिक, ADHD, लत र थेरापी उपचार। काठमाडौँ, कलंकी।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, languages: hreflangAlternates(path) },
  ...languageMetadata("ne"),
  keywords: ["मनोचिकित्सक काठमाडौँ", "परामर्श शुल्क", "अनलाइन मनोचिकित्सक", "डा. कुशल खरेल"],
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function NepaliServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${siteUrl}${path}`,
    inLanguage: "ne",
    about: { "@id": `${siteUrl}#psychiatrist` },
    speakable: buildSpeakableSpec(["#services-quick-answer", "h1"]),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: nepaliServices.length,
      itemListElement: nepaliServices.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${siteUrl}/ne/services/${s.slug}/` })),
    },
  };
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["सेवा र क्लिनिक जानकारी", path]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 pb-10 pt-28 lg:px-8 lg:pt-32">
          <h1 className="text-3xl font-bold leading-tight text-stone-950 md:text-4xl">{title}</h1>
          <aside id="services-quick-answer" className="mt-5 rounded-lg border border-sage-200 bg-sage-50 p-5 leading-8 text-stone-800">
            <p className="text-sm font-bold text-sage-800">संक्षिप्तमा</p>
            <p className="mt-1">डा. कुशल खरेल कलंकी, काठमाडौँका कन्सल्टेन्ट मनोचिकित्सक हुन्। क्लिनिकमा वा अनलाइन परामर्श लिन +977 9861800547 मा सम्पर्क गर्नुहोस्। आइतबार–शुक्रबार बिहान ८–राति १०, शनिबार बिहान १०–दिउँसो ४।</p>
          </aside>
          <p className="mt-3 text-sm text-stone-600"><Link href="/" lang="en" hrefLang="en" className="font-semibold text-sage-700 hover:underline">English site</Link></p>
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-6 py-10 lg:px-8">
        <ul className="grid gap-2 sm:grid-cols-2">
          {nepaliServices.map((s) => (
            <li key={s.slug}>
              <Link href={`/ne/services/${s.slug}/`} className="block rounded-lg border border-stone-200 bg-white p-3 font-semibold text-sage-800 hover:border-sage-400">{s.title}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-stone-700">
          थप: <Link href="/ne/conditions/" className="font-semibold text-sage-700 hover:underline">मानसिक रोगहरू</Link> · <Link href="/ne/resources/" className="font-semibold text-sage-700 hover:underline">जानकारी पत्र</Link> · <Link href="/nepalese-abroad/" className="font-semibold text-sage-700 hover:underline">विदेशमा रहेका नेपालीका लागि</Link>
        </p>
      </div>
    </main>
  );
}
