import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { hreflangAlternates } from "../data/translationPairs";
import { conditions } from "../data/conditions";
import { metaFor } from "../lib/seoText";
import BreadcrumbJsonLd from "../components/BreadcrumbJsonLd";
import PageJsonLd from "../components/PageJsonLd";
import ConditionFinder from "../components/ConditionFinder";

const siteUrl = "https://drkushalkharel.com.np";

const meta = metaFor("/conditions/", { title: "Psychiatric Conditions Library A-Z", description: "A growing, evidence-based library of psychiatric disorders, causes, symptoms, diagnosis, treatment, medications, therapy and family guidance, by Dr. Kushal Kharel, Consultant Psychiatrist in Kathmandu, Nepal." });

export const metadata: Metadata = {
  title: meta.title,
  description:
    meta.description,
  keywords: [
    "Psychiatric Conditions Nepal",
    "Mental Illness Symptoms and Treatment",
    "Psychiatry Disorders A-Z",
    "Best Psychiatrist in Nepal",
    "Dr Kushal Kharel",
    "Psychiatrist Kathmandu",
  ],
  alternates: {
    canonical: "/conditions/",
    languages: hreflangAlternates("/conditions/"),
  },
  openGraph: {
    title: "Psychiatric Conditions Library A-Z | Dr. Kushal Kharel",
    description:
      "Evidence-based, patient-friendly guides to psychiatric disorders, causes, symptoms, diagnosis and treatment.",
    url: `${siteUrl}/conditions`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function ConditionsLibraryPage() {
  // Suicide prevention is shown in the crisis box at the top, not as one condition among many.
  const crisisSlug = "suicide-prevention";
  const az = conditions.filter((c) => c.slug !== crisisSlug).sort((x, y) => x.title.localeCompare(y.title));
  const letters = Array.from(new Set(az.map((c) => c.title[0].toUpperCase())));
  return (
    <>
    <Navbar />
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Conditions", "/conditions/"]]} />
      <PageJsonLd type="CollectionPage" path="/conditions/" items={conditions.map((c) => ({ name: c.title, path: `/conditions/${c.slug}/` }))} name={meta.title} description={meta.description} />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-8 lg:pt-32">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-sage-700">
            Conditions Library
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Mental health conditions: guides from a psychiatrist in Nepal
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            Find a condition below, or describe what you are experiencing. Each guide explains symptoms, diagnosis and treatment, and when to see a psychiatrist.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/book/" className="rounded-lg bg-sage-700 px-6 py-3 font-semibold text-white transition hover:bg-sage-800">
              Book Appointment
            </Link>
            <Link href="/ne/conditions/" lang="ne" hrefLang="ne" className="rounded-lg border border-sage-700 px-6 py-3 font-semibold text-sage-700 transition hover:bg-sage-700 hover:text-white">
              नेपालीमा पढ्नुहोस्
            </Link>
            <Link href="/knowledge/" className="rounded-lg border border-sage-700 px-6 py-3 font-semibold text-sage-700 transition hover:bg-sage-700 hover:text-white">
              Nepali Patient Guides
            </Link>
          </div>
          <div className="mt-8 max-w-3xl rounded-lg border border-red-200 bg-red-50 p-4 leading-7 text-red-950">
            <p className="font-bold">Thinking about suicide or harming yourself?</p>
            <p>
              Call <a href="tel:1166" className="font-bold underline">1166</a> or go to the nearest hospital emergency department.{" "}
              <Link href={`/conditions/${crisisSlug}/`} className="font-semibold underline">Suicide prevention and crisis support</Link>
            </p>
          </div>
        </div>
      </section>

      <ConditionFinder
        crisisSlug={crisisSlug}
        items={conditions.map((c) => ({ slug: c.slug, title: c.title, category: c.category, blurb: c.shortDescription.length > 150 ? c.shortDescription.slice(0, 147).trimEnd() + "..." : c.shortDescription, symptoms: c.symptoms.slice(0, 8) }))}
      />

      <section aria-labelledby="az-heading" className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
        <h2 id="az-heading" className="text-3xl font-bold text-stone-950">Conditions A–Z</h2>
        <nav aria-label="Jump to a letter" className="mt-4 flex flex-wrap gap-2">
          {letters.map((letter) => (
            <a key={letter} href={`#letter-${letter}`} className="flex h-10 w-10 items-center justify-center rounded-md border border-stone-300 bg-white font-bold text-sage-800 hover:border-sage-500 hover:bg-sage-50">
              {letter}
            </a>
          ))}
        </nav>
        {letters.map((letter) => (
          <div key={letter} id={`letter-${letter}`} className="mt-8 scroll-mt-28 border-t border-stone-200 pt-5">
            <h3 className="text-2xl font-bold text-sage-800">{letter}</h3>
            <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {az.filter((c) => c.title[0].toUpperCase() === letter).map((condition) => (
                <li key={condition.slug}>
                  <Link href={`/conditions/${condition.slug}/`} className="font-semibold text-sage-800 underline-offset-2 hover:underline">
                    {condition.title}
                  </Link>
                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-stone-600">{condition.shortDescription}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="bg-sage-950 py-16 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold">Don&apos;t see your condition yet?</h2>
          <p className="mt-4 text-lg leading-8 text-sage-100">
            This library is growing continuously. If you can&apos;t find what
            you&apos;re looking for, a psychiatric consultation can still help
            clarify your symptoms and the right next steps.
          </p>
          <Link href="/book/" className="mt-8 inline-block rounded-lg bg-white px-8 py-4 font-semibold text-sage-950">
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}
