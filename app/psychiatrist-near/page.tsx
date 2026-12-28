import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../components/BreadcrumbJsonLd";
import { clinicAddress, clinicHours, localAreas } from "../data/localAreas";
import { serializeJsonLd } from "../lib/schema";

const siteUrl = "https://drkushalkharel.com.np";
const path = "/psychiatrist-near/";
const title = "Psychiatrist near Kalanki, West Kathmandu";
const description = "Psychiatrist for west Kathmandu: Kirtipur, Balkhu, Sitapaila, Swoyambhu, Kuleshwor, Kalimati and more. Clinic in Kalanki, online visits too. +977 9861800547.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
};

export default function LocalAreasHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: `${siteUrl}${path}`,
    about: { "@id": `${siteUrl}#psychiatrist` },
    mainEntity: { "@type": "ItemList", itemListElement: localAreas.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: `Psychiatrist near ${a.name}`, url: `${siteUrl}/psychiatrist-near/${a.slug}/` })) },
  };
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Psychiatrist near you", path]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 pb-8 pt-28 lg:px-8 lg:pt-32">
          <h1 className="text-4xl font-bold leading-tight text-stone-950 md:text-5xl">Psychiatrist near Kalanki and west Kathmandu</h1>
          <p className="mt-5 text-lg leading-8 text-stone-600">
            Dr. Kushal Kharel&apos;s clinic is at {clinicAddress}. It is open {clinicHours}. Choose your area below for how to get there, or{" "}
            <Link href="/how-to-reach-dr-kharel-clinic/" className="font-semibold text-sage-700 underline">read how to reach the clinic</Link>.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-6 py-10 lg:px-8">
        <ul className="grid gap-2 sm:grid-cols-2">
          {localAreas.map((a) => (
            <li key={a.slug}><Link href={`/psychiatrist-near/${a.slug}/`} className="block rounded-lg border border-stone-200 bg-white p-3 font-semibold text-sage-800 hover:border-sage-400">Psychiatrist near {a.name}</Link></li>
          ))}
          <li><Link href="/psychiatrist-kalanki-nagarjun-kathmandu/" className="block rounded-lg border border-stone-200 bg-white p-3 font-semibold text-sage-800 hover:border-sage-400">Psychiatrist in Kalanki</Link></li>
        </ul>
      </div>
    </main>
  );
}
