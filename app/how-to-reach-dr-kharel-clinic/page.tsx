import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../components/BreadcrumbJsonLd";
import { clinicAddress, clinicHours, localAreas, mapsUrl } from "../data/localAreas";
import { buildSpeakableSpec, serializeJsonLd } from "../lib/schema";

const siteUrl = "https://drkushalkharel.com.np";
const path = "/how-to-reach-dr-kharel-clinic/";
const title = "How to Reach Dr. Kharel's Clinic in Kalanki";
const description = "Address, map, opening hours, parking and directions to Dr. Kushal Kharel's psychiatry clinic in Kalanki-14, Kathmandu. Call +977 9861800547 for help.";

const faqs = [
  { question: "Where is Dr. Kushal Kharel's clinic?", answer: `${clinicAddress}.` },
  { question: "What are the clinic hours?", answer: `${clinicHours}. It is not a 24-hour or emergency service.` },
  { question: "Is there parking near the clinic?", answer: "Roadside parking is available nearby." },
  { question: "What if I cannot travel to Kalanki?", answer: "Use online consultation by Google Meet or WhatsApp video, in Nepali, English, Hindi or Bengali." },
  { question: "Who do I call if I get lost?", answer: "Call or WhatsApp +977 9861800547 and the clinic will guide you." },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "article" },
};

export default function HowToReachPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      url: `${siteUrl}${path}`,
      inLanguage: "en",
      about: { "@id": `${siteUrl}#psychiatrist` },
      dateModified: "2026-12-24",
      speakable: buildSpeakableSpec(["#reach-quick-answer", "h1"]),
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
  ];
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Contact", "/contact/"], ["How to reach the clinic", path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 pb-8 pt-28 lg:px-8 lg:pt-32">
          <h1 className="text-4xl font-bold leading-tight text-stone-950 md:text-5xl">How to reach Dr. Kharel&apos;s clinic in Kalanki</h1>
          <p id="reach-quick-answer" className="mt-5 text-lg leading-8 text-stone-600">
            The clinic is at {clinicAddress}. It is open {clinicHours}. Search &ldquo;Dr. Kushal Kharel Psychiatrist Clinic Kalanki&rdquo; on Google Maps for a live route.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-sage-700 px-6 py-3 font-semibold text-white">Open in Google Maps</a>
            <a href="tel:+9779861800547" className="rounded-lg border border-sage-700 px-6 py-3 font-semibold text-sage-700">Call +977 9861800547</a>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-3xl space-y-10 px-6 py-10 lg:px-8">
        <section>
          <h2 className="text-2xl font-bold text-stone-950">Finding the clinic</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-stone-700">
            <li>Go to Kalanki, the main junction on the western side of Kathmandu.</li>
            <li>The clinic is in Kalanki-14, near Malpot Road and close to Kalanki Bhatbhateni Supermarket.</li>
            <li>Roadside parking is available nearby.</li>
            <li>Bring any previous prescriptions, reports and the medicines you take.</li>
            <li>Not sure where you are? Call +977 9861800547 and the clinic will guide you.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-stone-950">Coming from nearby areas</h2>
          <p className="mt-3 leading-8 text-stone-700">Choose where you are coming from:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {localAreas.map((a) => (
              <li key={a.slug}><Link href={`/psychiatrist-near/${a.slug}/`} className="block rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-sage-800 hover:border-sage-400">{a.name}</Link></li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-stone-950">Cannot travel?</h2>
          <p className="mt-3 leading-8 text-stone-700">
            <Link href="/online-psychiatrist-nepal/" className="font-semibold text-sage-700 underline">Online consultation</Link> by video is available from anywhere in Nepal and abroad. See{" "}
            <Link href="/psychiatrist-fee-nepal/" className="font-semibold text-sage-700 underline">fees</Link> and the{" "}
            <Link href="/psychiatry-clinic-kathmandu/" className="font-semibold text-sage-700 underline">clinic page</Link>.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-stone-950">Questions</h2>
          <div className="mt-4 space-y-5">
            {faqs.map((f) => (
              <div key={f.question}><h3 className="font-bold text-stone-900">{f.question}</h3><p className="mt-1 leading-7 text-stone-700">{f.answer}</p></div>
            ))}
          </div>
        </section>
        <p className="text-sm leading-6 text-stone-600">The clinic is not an emergency service. In an emergency go to the nearest hospital; for suicidal thoughts call the helpline 1166.</p>
      </div>
    </main>
  );
}
