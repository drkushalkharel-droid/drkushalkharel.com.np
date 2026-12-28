import type { Metadata } from "next";
import Link from "next/link";
import { hreflangAlternates } from "../data/translationPairs";
import { conditions, getConditionsByCategory } from "../data/conditions";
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
  const groups = getConditionsByCategory();

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Conditions", "/conditions/"]]} />
      <PageJsonLd type="CollectionPage" path="/conditions/" items={conditions.map((c) => ({ name: c.title, path: `/conditions/${c.slug}/` }))} name={meta.title} description={meta.description} />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-8 lg:pt-32">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-sage-700">
            Conditions Library
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            A comprehensive, evidence-based guide to psychiatric conditions
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600"> Each entry covers causes, brain mechanisms, symptoms, diagnosis, treatment, medications, psychotherapy, lifestyle advice, prognosis, family guidance and frequently asked questions. This library is being expanded continuously, new conditions are added regularly. </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="tel:+9779861800547" className="rounded-lg bg-sage-700 px-6 py-3 font-semibold text-white transition hover:bg-sage-800">
              Book Appointment
            </a>
            <Link href="/ne/conditions/" lang="ne" hrefLang="ne" className="rounded-lg border border-sage-700 px-6 py-3 font-semibold text-sage-700 transition hover:bg-sage-700 hover:text-white">
              नेपालीमा पढ्नुहोस्
            </Link>
            <Link href="/knowledge/" className="rounded-lg border border-sage-700 px-6 py-3 font-semibold text-sage-700 transition hover:bg-sage-700 hover:text-white">
              Nepali Patient Guides
            </Link>
          </div>
        </div>
      </section>

      <ConditionFinder
        items={conditions.map((c) => ({ slug: c.slug, title: c.title, category: c.category, blurb: c.shortDescription.length > 150 ? c.shortDescription.slice(0, 147).trimEnd() + "..." : c.shortDescription, symptoms: c.symptoms.slice(0, 8) }))}
      />

      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <h2 className="text-3xl font-bold text-stone-950">Conditions at a Glance</h2>
          <p className="mt-4 max-w-3xl leading-8 text-stone-600"> A quick-reference summary of every condition in this library, category, a key symptom and the primary treatment approach. </p>
          <div className="mt-8 overflow-x-auto rounded-lg border border-stone-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-stone-100 text-stone-700">
                <tr>
                  <th className="px-4 py-3 font-bold">Condition</th>
                  <th className="px-4 py-3 font-bold">Category</th>
                  <th className="px-4 py-3 font-bold">Key Symptom</th>
                  <th className="px-4 py-3 font-bold">Primary Treatment</th>
                </tr>
              </thead>
              <tbody>
                {conditions.map((condition) => (
                  <tr key={condition.slug} className="border-t border-stone-200 odd:bg-white even:bg-stone-50">
                    <td className="px-4 py-3 font-semibold">
                      <Link href={`/conditions/${condition.slug}/`} className="text-sage-700 hover:underline">
                        {condition.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-stone-600">{condition.category}</td>
                    <td className="px-4 py-3 text-stone-600">{condition.symptoms[0]}</td>
                    <td className="px-4 py-3 text-stone-600">
                      {condition.psychotherapy[0]?.name ?? condition.medications[0]?.name ?? "Individualized"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.category} className="border-t border-stone-200 bg-stone-50">
          <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
            <h2 className="text-3xl font-bold text-stone-950">{group.category}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((condition) => (
                <Link
                  key={condition.slug}
                  href={`/conditions/${condition.slug}/`}
                  className="block h-full rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sage-300 hover:shadow-md"
                >
                  <h3 className="text-2xl font-bold leading-snug text-stone-950">
                    {condition.title}
                  </h3>
                  <p className="mt-3 leading-7 text-stone-600">{condition.shortDescription}</p>
                  <p className="mt-5 font-semibold text-sage-700">Read full guide</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-sage-950 py-16 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold">Don&apos;t see your condition yet?</h2>
          <p className="mt-4 text-lg leading-8 text-sage-100">
            This library is growing continuously. If you can&apos;t find what
            you&apos;re looking for, a psychiatric consultation can still help
            clarify your symptoms and the right next steps.
          </p>
          <a
            href="tel:+9779861800547"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-4 font-semibold text-sage-950"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </main>
  );
}
