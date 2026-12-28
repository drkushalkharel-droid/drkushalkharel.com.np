import type { Metadata } from "next";
import Link from "next/link";
import CalmShell from "../../components/calm/CalmShell";
import { hreflangAlternates } from "../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../lib/schema";

// TODO(Dr. Kharel): review the Nepali text.
const siteUrl = "https://drkushalkharel.com.np";
const path = "/ne/calm-now/";
const title = "अहिले शान्त हुनुहोस्: सास र ग्राउन्डिङ अभ्यास";
const description = "पानिक, चिन्ता वा तीव्र भावनाको क्षणका लागि निःशुल्क नेपाली अभ्यास: सास फेर्ने, ग्राउन्डिङ, STOP, TIPP र भावनाको चक्र। साइन-अप चाहिँदैन।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, languages: hreflangAlternates(path) },
  ...languageMetadata("ne"),
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const picks = [
  { q: "मुटु छिटो ढुकढुक गर्दैछ, सास फेर्न गाह्रो छ", href: "/ne/calm-now/breathing-exercise/", go: "सास फेर्ने अभ्यास" },
  { q: "विचार रोकिँदैनन् वा सबै अवास्तविक लाग्छ", href: "/ne/calm-now/grounding-5-4-3-2-1/", go: "५-४-३-२-१ ग्राउन्डिङ" },
  { q: "रिसले फुट्न लागेको छु, पछुताउने काम गर्लाजस्तो छ", href: "/ne/calm-now/stop-technique/", go: "STOP प्रविधि" },
  { q: "भावना यति ठूलो छ कि सोच्नै सकिँदैन", href: "/ne/calm-now/tipp-technique/", go: "TIPP सीप" },
  { q: "शरीर तनावमा छ, आराम गर्न सक्दिनँ", href: "/ne/calm-now/muscle-relaxation/", go: "मांसपेशी खुकुलो पार्ने" },
  { q: "चिन्ता वा कठोर विचारले छोडिरहेको छैन", href: "/ne/calm-now/thought-record/", go: "विचार लेखा" },
  { q: "आफूलाई हानि गर्ने सोच फर्किए भनेर योजना चाहिन्छ", href: "/ne/calm-now/safety-plan/", go: "सुरक्षा योजना" },
  { q: "नराम्रो लागिरहेको छ तर के हो भन्न सक्दिनँ", href: "/ne/calm-now/feelings-wheel/", go: "भावनाको चक्र" },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${siteUrl}${path}`,
    inLanguage: "ne",
    about: { "@id": `${siteUrl}#psychiatrist` },
    speakable: buildSpeakableSpec(["h1", "#calm-intro"]),
    mainEntity: { "@type": "ItemList", itemListElement: picks.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.go, url: `${siteUrl}${p.href}` })) },
  };
  return (
    <CalmShell
      lang="ne"
      title="अहिले शान्त हुनुहोस्: अभिभूत हुँदाका अभ्यास"
      intro="अहिले नै प्रयोग गर्न मिल्ने छोटा अभ्यास, फोनमै, नेपालीमा। यो क्षणमा तपाईंलाई सबैभन्दा मिल्ने वाक्य छान्नुहोस्।"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <ul className="space-y-3">
        {picks.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="flex min-h-20 flex-col justify-between gap-3 rounded-2xl border-2 border-sage-300 bg-white p-5 hover:border-sage-700 sm:flex-row sm:items-center">
              <span className="block text-lg font-bold">{p.q}</span>
              <span className="shrink-0 rounded-lg bg-sage-800 px-4 py-2 text-center font-bold text-white">{p.go}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-10 max-w-3xl space-y-3 leading-8 text-stone-700">
        <h2 className="text-2xl font-bold text-stone-900">यी अभ्यास के हुन् र के होइनन्</h2>
        <p>यी संज्ञानात्मक व्यवहार थेरापी, माइन्डफुलनेस र DBT मा प्रयोग हुने दैनिक सीप हुन्। कठिन क्षणलाई अलि हल्का बनाउन सक्छन्। यिनले मानसिक रोगको निदान वा उपचार गर्दैनन्।</p>
        <p>यहाँ गरेको कुनै कुरा सुरक्षित वा कतै पठाइँदैन। खाता वा साइन-अप चाहिँदैन। पीडा बारम्बार फर्किरहे वा सम्हाल्न सकिएन भने चिकित्सकलाई भेट्नुहोस्। <Link href="/book/" className="underline underline-offset-4">गोप्य परामर्श बुक गर्न</Link> वा <Link href="/ne/screening/" className="underline underline-offset-4">छोटो मानसिक स्वास्थ्य आत्म-जाँच गर्न</Link> सकिन्छ।</p>
      </section>
    </CalmShell>
  );
}
