import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import { areaFaqs, clinicAddress, clinicHours, getLocalArea, localAreas, mapsUrl, travelSummary } from "../../data/localAreas";
import { buildSpeakableSpec, serializeJsonLd } from "../../lib/schema";

const siteUrl = "https://drkushalkharel.com.np";

export function generateStaticParams() {
  return localAreas.map((a) => ({ area: a.slug }));
}

function metaText(name: string) {
  const short = name.replace(/\s*\(.*?\)/, "");
  const title = `Psychiatrist near ${short}, Kathmandu`;
  const description = `Psychiatrist near ${short}: Dr. Kushal Kharel's clinic is in Kalanki, west Kathmandu, with online visits too. See how to get there. Call +977 9861800547.`;
  return { title, description };
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area } = await params;
  const a = getLocalArea(area);
  if (!a) return {};
  const { title, description } = metaText(a.name);
  const path = `/psychiatrist-near/${a.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: path },
    keywords: [`psychiatrist near ${a.name}`, `psychiatrist in ${a.name}`, `${a.name} psychiatrist`, "psychiatrist Kalanki", "Dr Kushal Kharel"],
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "article" },
  };
}

export default async function LocalAreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  const a = getLocalArea(area);
  if (!a) notFound();
  const path = `/psychiatrist-near/${a.slug}/`;
  const faqs = areaFaqs(a);
  const nearby = localAreas.filter((x) => x.slug !== a.slug).slice(0, 5);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `Psychiatrist near ${a.name}, Kathmandu`,
      url: `${siteUrl}${path}`,
      inLanguage: "en",
      about: { "@id": `${siteUrl}#psychiatrist` },
      author: { "@id": `${siteUrl}#psychiatrist` },
      dateModified: "2026-12-24",
      speakable: buildSpeakableSpec(["#area-quick-answer", "h1"]),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Psychiatrist near you", "/psychiatrist-near/"], [a.name, path]]} />
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 pb-8 pt-28 lg:px-8 lg:pt-32">
          <Link href="/psychiatrist-near/" className="font-semibold text-sage-700">&larr; All areas near Kalanki</Link>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-stone-950 md:text-5xl">Psychiatrist near {a.name}, Kathmandu</h1>
          <p id="area-quick-answer" className="mt-5 text-lg leading-8 text-stone-600">
            Dr. Kushal Kharel&apos;s psychiatry clinic is in Kalanki-14, {a.bearing}. {a.about} If you live or work in {a.name}, you can visit the clinic in person or have a video consultation from home.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="tel:+9779861800547" className="rounded-lg bg-sage-700 px-6 py-3 font-semibold text-white">Call +977 9861800547</a>
            <a href="https://wa.me/9779861800547" className="rounded-lg border border-green-600 px-6 py-3 font-semibold text-green-700">WhatsApp</a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-10 px-6 py-10 lg:px-8">
        <section>
          <h2 className="text-2xl font-bold text-stone-950">Clinic location and hours</h2>
          <p className="mt-3 leading-8 text-stone-700"><strong>Distance from {a.name}:</strong> {travelSummary(a)} These are map-based estimates, so check live traffic on Google Maps before you leave.</p>
          <p className="mt-2 leading-8 text-stone-700">{clinicAddress}. Roadside parking is available nearby.</p>
          <p className="mt-2 leading-8 text-stone-700">{clinicHours}. The clinic is an outpatient clinic, not an emergency or 24-hour service.</p>
          <p className="mt-3"><a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-sage-700 underline">Get directions from {a.name} on Google Maps</a></p>
          <p className="mt-2"><Link href="/how-to-reach-dr-kharel-clinic/" className="font-semibold text-sage-700 underline">How to reach the clinic</Link></p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-stone-950">What Dr. Kharel treats</h2>
          <p className="mt-3 leading-8 text-stone-700">
            Anxiety and panic, depression, OCD, ADHD, sleep problems, bipolar disorder, psychosis and addiction, for children, adults and older adults. See the{" "}
            <Link href="/psychiatry-clinic-kathmandu/" className="font-semibold text-sage-700 underline">clinic page</Link>, the{" "}
            <Link href="/conditions/" className="font-semibold text-sage-700 underline">conditions library</Link> and{" "}
            <Link href="/psychiatrist-fee-nepal/" className="font-semibold text-sage-700 underline">consultation fees</Link>. Prefer not to travel? Use{" "}
            <Link href="/online-psychiatrist-nepal/" className="font-semibold text-sage-700 underline">online consultation</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-stone-950">Questions from {a.name}</h2>
          <div className="mt-4 space-y-5">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="font-bold text-stone-900">{f.question}</h3>
                <p className="mt-1 leading-7 text-stone-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="Other areas near Kalanki">
          <h2 className="text-xl font-bold text-stone-950">Other areas near Kalanki</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {nearby.map((n) => (
              <li key={n.slug}><Link href={`/psychiatrist-near/${n.slug}/`} className="block rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-sage-800 hover:border-sage-400">{n.name}</Link></li>
            ))}
            <li><Link href="/psychiatrist-kalanki-nagarjun-kathmandu/" className="block rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-sage-800 hover:border-sage-400">Kalanki</Link></li>
          </ul>
        </nav>

        <p className="text-sm leading-6 text-stone-600">
          This page gives general information and is not a substitute for personal medical advice. Dr. Kushal Kharel is registered with the Nepal Medical Council (#27199). In an emergency go to the nearest hospital; for suicidal thoughts call the helpline 1166.
        </p>
      </div>
    </main>
  );
}
