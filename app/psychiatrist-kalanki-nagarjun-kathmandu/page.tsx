import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import Link from "next/link";
import { Stethoscope } from "lucide-react";
import { localAreas } from "../data/localAreas";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("psychiatrist-kalanki-nagarjun-kathmandu")!;
const meta = metaFor("/psychiatrist-kalanki-nagarjun-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/psychiatrist-kalanki-nagarjun-kathmandu/", languages: hreflangAlternates("/psychiatrist-kalanki-nagarjun-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/psychiatrist-kalanki-nagarjun-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function PsychiatristKalankiNagarjunPage() {
  return (
    <>
      <AudienceLandingPage page={page} icon={Stethoscope} />
      <nav aria-label="Areas near Kalanki" className="mx-auto max-w-4xl px-6 pb-16 lg:px-8">
        <h2 className="text-xl font-bold text-stone-950">Coming from another area?</h2>
        <p className="mt-2 text-stone-600">
          See <Link href="/how-to-reach-dr-kharel-clinic/" className="font-semibold text-sage-700 underline">how to reach the clinic</Link> or choose your area:
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {localAreas.map((a) => (
            <li key={a.slug}><Link href={`/psychiatrist-near/${a.slug}/`} className="block rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-sage-800 hover:border-sage-400">{a.name}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
