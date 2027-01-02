import type { Metadata } from "next";
import Image from "../../components/OptimizedImage";
import Link from "next/link";
import { counterpartOf, hreflangAlternates } from "../../data/translationPairs";
import { notFound } from "next/navigation";
import { conditions, getCondition } from "../../data/conditions";
import { screeningTools } from "../../data/screening";
import { resources } from "../../data/resources";
import { supportingArticles } from "../../data/supportingArticles";
import { conditionOnlineApproach } from "../../data/onlineCare";
import {
  buildHowToJsonLd,
  buildMedicalConditionJsonLd,
  buildQuickFacts,
  buildSpeakableSpec,
} from "../../lib/schema";
import RelatedContent from "../../components/RelatedContent";
import WhyDrKharel from "../../components/WhyDrKharel";
import { conditionTitle, metaFor } from "../../lib/seoText";
import { clusters } from "../../data/contentClusters";

// Crisis pages send people to emergency care, so they get no clinic promotion block.
const crisisCategories = new Set(["Psychiatric Emergencies", "Suicide Prevention and Crisis Support"]);

// Conditions that have a "treatment in Kathmandu" page of their own (contentClusters.ts).
const referencePages = new Set(clusters.flatMap((cluster) => cluster.reference));

const siteUrl = "https://drkushalkharel.com.np";

// Condition pages that carry a contextual link to the online consultation page.
const onlineBookingLabels: Record<string, string> = {
  "generalized-anxiety-disorder": "anxiety",
  "major-depressive-disorder": "depression",
  adhd: "ADHD",
  ocd: "OCD",
};

const baseToc = [
  { id: "overview", label: "Overview" },
  { id: "doctors-approach", label: "How Dr. Kharel Approaches This" },
  { id: "definition", label: "Definition" },
  { id: "causes", label: "Causes" },
  { id: "risk-factors", label: "Risk Factors" },
  { id: "brain-mechanisms", label: "Brain Mechanisms" },
  { id: "symptoms", label: "Symptoms" },
  { id: "diagnostic-criteria", label: "Diagnostic Criteria" },
  { id: "differential-diagnosis", label: "Differential Diagnosis" },
  { id: "investigations", label: "Investigations" },
  { id: "treatment", label: "Treatment" },
  { id: "treatment-at-a-glance", label: "Treatment at a Glance" },
  { id: "medications", label: "Medications" },
  { id: "psychotherapy", label: "Psychotherapy" },
  { id: "lifestyle-advice", label: "Lifestyle Advice" },
  { id: "prognosis", label: "Prognosis" },
  { id: "prevention", label: "Prevention" },
  { id: "family-guidance", label: "Family Guidance" },
];

const howToTocItem = { id: "how-to", label: "Step-by-Step Guide" };

const endToc = [
  { id: "faqs", label: "FAQs" },
  { id: "myth-vs-fact", label: "Myth vs Fact" },
  { id: "urgent-care", label: "When to Seek Urgent Care" },
  { id: "references", label: "References" },
];

export function generateStaticParams() {
  return conditions.map((condition) => ({ slug: condition.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const condition = getCondition(slug);

  if (!condition) {
    return {};
  }

  const url = `/conditions/${condition.slug}/`;
  const { title, description } = metaFor(url, {
    title: conditionTitle(condition.title, referencePages.has(url)),
    description: condition.shortDescription,
  });

  return {
    title,
    description,
    alternates: {
      canonical: `/conditions/${condition.slug}/`,
      languages: hreflangAlternates(`/conditions/${condition.slug}/`),
    },
    keywords: [
      condition.title,
      `${condition.title} symptoms`,
      `${condition.title} treatment Nepal`,
      `${condition.title} causes`,
      `${condition.title} diagnosis`,
      "Dr Kushal Kharel",
      "Psychiatrist Kathmandu",
      ...(condition.extraKeywords ?? []),
    ],
    openGraph: {
      title,
      description,
      url: `${siteUrl}/conditions/${condition.slug}`,
      siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
      images: [
        {
          url: "/images/doctor.png",
          width: 1200,
          height: 630,
          alt: "Dr. Kushal Kharel - Consultant Psychiatrist",
        },
      ],
      locale: "en_US",
      type: "article",
    },
  };
}

export default async function ConditionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const condition = getCondition(slug);

  if (!condition) {
    notFound();
  }

  const pageUrl = `${siteUrl}/conditions/${condition.slug}`;
  const shortName = condition.title.replace(/\s*\([^)]*\)\s*$/, "");
  const treatmentPage = clusters.find((cluster) =>
    cluster.reference.includes(`/conditions/${condition.slug}/`),
  )?.primary;
  const relatedConditions = conditions.filter(
    (item) => item.category === condition.category && item.slug !== condition.slug,
  );
  const toc = condition.howTo
    ? [...baseToc, howToTocItem, ...endToc]
    : [...baseToc, ...endToc];
  const quickFacts = buildQuickFacts(condition);
  const onlineApproach = conditionOnlineApproach[condition.slug];
  const screeningTool = screeningTools.find((tool) => tool.relatedConditionSlug === condition.slug);
  const relatedResources = resources.filter((resource) => resource.relatedConditionSlug === condition.slug);
  const relatedArticles = supportingArticles.filter((article) =>
    article.related.includes(`/conditions/${condition.slug}`),
  );

  const medicalConditionJsonLd = buildMedicalConditionJsonLd(condition, pageUrl);

  const webPageJsonLd = {
    "@type": "MedicalWebPage",
    name: condition.title,
    description: condition.shortDescription,
    url: pageUrl,
    inLanguage: "en",
    about: { "@id": `${pageUrl}#condition` },
    medicalAudience: ["Patient", "Caregiver", "MedicalAudience"],
    reviewedBy: { "@id": `${siteUrl}#psychiatrist` },
    speakable: buildSpeakableSpec(["#cond-quick-answer"]),
    relatedLink: relatedConditions.map((item) => `${siteUrl}/conditions/${item.slug}`),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: condition.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Conditions Library", item: `${siteUrl}/conditions` },
      { "@type": "ListItem", position: 3, name: condition.title, item: pageUrl },
    ],
  };

  const howToJsonLd = condition.howTo
    ? buildHowToJsonLd({
        id: `${pageUrl}#how-to`,
        name: condition.howTo.name,
        description: condition.howTo.description,
        totalTime: condition.howTo.totalTime,
        steps: condition.howTo.steps,
      })
    : null;

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [webPageJsonLd, medicalConditionJsonLd, ...(howToJsonLd ? [howToJsonLd] : [])],
          }),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 pb-12 pt-28 lg:px-8 lg:pt-32">
          <Link href="/conditions/" className="font-semibold text-sage-700">
            &larr; Conditions Library
          </Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[3px] text-sage-700">
            {condition.category}
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-stone-950 md:text-6xl">
            {condition.title}
          </h1>
          <p id="cond-quick-answer" className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            {condition.shortDescription}
          </p>
          {counterpartOf(`/conditions/${condition.slug}/`) && (
            <p className="mt-4">
              <Link href={counterpartOf(`/conditions/${condition.slug}/`)!.href} lang="ne" hrefLang="ne" className="font-semibold text-sage-700 hover:underline">नेपालीमा छोटो जानकारी पढ्नुहोस् &rarr;</Link>
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="tel:+9779861800547" className="rounded-lg bg-sage-700 px-6 py-3 font-semibold text-white transition hover:bg-sage-800">
              Book Appointment
            </a>
            <a
              href="https://wa.me/9779861800547"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-green-600 px-6 py-3 font-semibold text-green-700 transition hover:bg-green-600 hover:text-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <article className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-stone-950">On this page</h2>
            <nav className="mt-4 max-h-[70vh] space-y-1 overflow-y-auto">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block rounded-md px-3 py-1.5 text-sm font-semibold text-stone-600 transition hover:bg-sage-50 hover:text-sage-700"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 leading-7 text-amber-950">
            This page is for patient and family education only. It does not replace
            a professional psychiatric assessment. For a personal diagnosis or
            treatment plan, please consult Dr. Kushal Kharel or a qualified
            mental health professional directly.
          </div>

          {condition.nepaliMeaning && (
            <div className="rounded-lg border border-stone-200 bg-white p-5 leading-7">
              <p className="text-sm font-semibold uppercase tracking-[2px] text-sage-700">
                Meaning in Nepali
              </p>
              <p className="mt-2 text-lg font-bold text-stone-950">
                {condition.title} ({condition.nepaliMeaning.term})
              </p>
              <p className="mt-1 text-stone-700">{condition.nepaliMeaning.meaning}</p>
            </div>
          )}

          <div className="rounded-lg border border-sage-200 bg-sage-50 p-6 md:p-8">
            <h2 className="text-xl font-bold uppercase tracking-[2px] text-sage-800">Key Facts</h2>
            <p className="mt-3 leading-7 text-stone-700">{quickFacts.extendedSummary}</p>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-bold text-sage-950">Common symptoms</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-700">
                  {quickFacts.keySymptoms.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-sage-950">Key risk factors</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-700">
                  {quickFacts.keyRiskFactors.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {screeningTool && (
            <div className="flex flex-col items-start gap-4 rounded-lg border border-green-200 bg-green-50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold text-green-950">{screeningTool.searchQuestion}</p>
                <p className="mt-1 text-green-900">
                  Take a free, confidential self-rated screening for {condition.title.toLowerCase()}.
                </p>
              </div>
              <Link
                href={`/screening/${screeningTool.id}/`}
                className="shrink-0 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
              >
                Take the screening
              </Link>
            </div>
          )}

          {relatedResources.length > 0 && (
            <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
              <p className="font-bold text-sage-950">Downloadable resources</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {relatedResources.map((resource) => (
                  <Link
                    key={resource.slug}
                    href={`/resources/${resource.slug}/`}
                    className="rounded-full border border-sage-200 bg-sage-50 px-4 py-2 text-sm font-semibold text-sage-900 transition hover:border-sage-400 hover:bg-sage-100"
                  >
                    {resource.title}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <Section id="overview" title={`What is ${condition.title}?`}>
            <p>{condition.overview}</p>
            {condition.diagram && (
              <figure className="mt-6">
                <div className="overflow-hidden rounded-lg border border-stone-200">
                  <Image
                    src={condition.diagram.src}
                    alt={condition.diagram.alt}
                    width={1408}
                    height={768}
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="w-full"
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm text-stone-500">
                  {condition.diagram.caption}
                </figcaption>
              </figure>
            )}
          </Section>

          <section id="doctors-approach" className="rounded-lg border border-sage-200 bg-sage-50 p-6 md:p-8">
            <h2 className="text-xl font-bold uppercase tracking-[2px] text-sage-800">
              How Dr. Kharel Approaches {condition.title}
            </h2>
            <p className="mt-3 leading-7 text-stone-700">{condition.doctorsApproach}</p>
          </section>

          {!crisisCategories.has(condition.category) && (
            <section id="treatment-center" className="rounded-lg border border-stone-200 bg-white p-6 leading-7 shadow-sm md:p-8">
              <h2 className="text-2xl font-bold text-sage-950">
                {shortName} Treatment Center in Kathmandu, Nepal
              </h2>
              <p className="mt-3 text-stone-700">
                Dr. Kushal Kharel, MD Psychiatry (Nepal Medical Council No. 27199), assesses and
                treats {shortName} at the clinic in Kalanki, Kathmandu, near Kalanki Bhatbhateni.
                Online video consultation in Nepali, English, Hindi or Bengali is available for people elsewhere in
                Nepal and for Nepalis living abroad.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-sage-700">
                <Link href="/appointment/" className="underline">Book an appointment</Link>
                {treatmentPage && (
                  <Link href={treatmentPage.href} className="underline">{treatmentPage.anchor}</Link>
                )}
                <Link href="/psychiatry-clinic-kathmandu/" className="underline">Psychiatrist in Kathmandu</Link>
                <Link href="/nepalese-abroad/" className="underline">Psychiatrist in Nepal for Nepalis abroad</Link>
              </div>
            </section>
          )}

          {!crisisCategories.has(condition.category) && <WhyDrKharel topic={shortName} />}

          <Section id="definition" title="Definition">
            <p>{condition.definition}</p>
          </Section>

          <Section id="causes" title={`What causes ${condition.title}?`}>
            <p>{condition.causes}</p>
          </Section>

          <Section id="risk-factors" title={`What are the risk factors for ${condition.title}?`}>
            <ul className="list-disc space-y-2 pl-5">
              {condition.riskFactors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="brain-mechanisms" title={`What happens in the brain with ${condition.title}?`}>
            <p>{condition.brainMechanisms}</p>
          </Section>

          <Section id="symptoms" title={`What are the symptoms of ${condition.title}?`}>
            <ul className="list-disc space-y-2 pl-5">
              {condition.symptoms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="diagnostic-criteria" title={`How is ${condition.title} diagnosed?`}>
            <ul className="list-disc space-y-2 pl-5">
              {condition.diagnosticCriteria.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="differential-diagnosis" title="Differential Diagnosis">
            <p className="mb-4 text-base text-stone-500">
              Conditions a psychiatrist will consider and rule out before confirming this diagnosis:
            </p>
            <dl className="space-y-4">
              {condition.differentialDiagnosis.map((item) => (
                <div key={item.name}>
                  <dt className="font-bold text-sage-950">{item.name}</dt>
                  <dd className="mt-1">{item.note}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="investigations" title={`What tests are used to assess ${condition.title}?`}>
            <ul className="list-disc space-y-2 pl-5">
              {condition.investigations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="treatment" title={`How is ${condition.title} treated?`}>
            <p>{condition.treatmentOverview}</p>
            {onlineBookingLabels[condition.slug] && (
              <p>
                <Link href="/online-psychiatrist-nepal/" className="font-semibold text-sage-800 underline">
                  Book an online consultation for {onlineBookingLabels[condition.slug]}
                </Link>
              </p>
            )}
            {onlineApproach && (
              <div className="rounded-lg border border-sage-200 bg-sage-50 p-5 text-base leading-7 text-sage-950">
                <h3 className="text-xl font-bold">{onlineApproach.heading}</h3>
                <p className="mt-2">{onlineApproach.text}</p>
                <Link href="/nepalese-abroad/" className="mt-3 inline-block font-semibold text-sage-700 underline">
                  Online consultation for Nepalis living abroad
                </Link>
              </div>
            )}
          </Section>

          <Section id="treatment-at-a-glance" title="Treatment at a Glance">
            <div className="overflow-x-auto rounded-lg border border-stone-200">
              <table className="w-full min-w-[560px] text-left text-base">
                <thead className="bg-stone-100 text-stone-700">
                  <tr>
                    <th className="px-4 py-3 font-bold">Type</th>
                    <th className="px-4 py-3 font-bold">Approach</th>
                    <th className="px-4 py-3 font-bold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {condition.medications.map((item) => (
                    <tr key={`med-${item.name}`} className="border-t border-stone-200 odd:bg-white even:bg-stone-50">
                      <td className="px-4 py-3 font-semibold text-sage-950">Medication</td>
                      <td className="px-4 py-3">{item.name}</td>
                      <td className="px-4 py-3 text-stone-600">{item.note}</td>
                    </tr>
                  ))}
                  {condition.psychotherapy.map((item) => (
                    <tr key={`psy-${item.name}`} className="border-t border-stone-200 odd:bg-white even:bg-stone-50">
                      <td className="px-4 py-3 font-semibold text-sage-950">Psychotherapy</td>
                      <td className="px-4 py-3">{item.name}</td>
                      <td className="px-4 py-3 text-stone-600">{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="medications" title={`What medications are used for ${condition.title}?`}>
            <dl className="space-y-4">
              {condition.medications.map((item) => (
                <div key={item.name}>
                  <dt className="font-bold text-sage-950">{item.name}</dt>
                  <dd className="mt-1">{item.note}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="psychotherapy" title={`What therapy helps with ${condition.title}?`}>
            <dl className="space-y-4">
              {condition.psychotherapy.map((item) => (
                <div key={item.name}>
                  <dt className="font-bold text-sage-950">{item.name}</dt>
                  <dd className="mt-1">{item.note}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="lifestyle-advice" title={`What lifestyle changes help with ${condition.title}?`}>
            <ul className="list-disc space-y-2 pl-5">
              {condition.lifestyleAdvice.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="prognosis" title={`What is the long-term outlook for ${condition.title}?`}>
            <p>{condition.prognosis}</p>
          </Section>

          <Section id="prevention" title={`Can ${condition.title} be prevented?`}>
            <ul className="list-disc space-y-2 pl-5">
              {condition.prevention.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="family-guidance" title={`How can family help someone with ${condition.title}?`}>
            <p>{condition.familyGuidance}</p>
          </Section>

          {condition.howTo && (
            <Section id="how-to" title={condition.howTo.name}>
              <p>{condition.howTo.description}</p>
              <ol className="mt-4 space-y-4">
                {condition.howTo.steps.map((step, index) => (
                  <li key={step.name} className="rounded-lg border border-stone-200 p-4">
                    <p className="font-bold text-sage-950">
                      Step {index + 1}: {step.name}
                    </p>
                    <p className="mt-1">{step.text}</p>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          <Section id="faqs" title="Frequently Asked Questions">
            <div className="space-y-5">
              {condition.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-bold text-sage-950">{faq.question}</h3>
                  <p className="mt-1">{faq.answer}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="myth-vs-fact" title="Myth vs Fact">
            <div className="space-y-4">
              {condition.mythsVsFacts.map((item) => (
                <div key={item.myth} className="rounded-lg border border-stone-200 p-4">
                  <p><span className="font-bold text-red-700">Myth: </span>{item.myth}</p>
                  <p className="mt-2"><span className="font-bold text-green-700">Fact: </span>{item.fact}</p>
                </div>
              ))}
            </div>
          </Section>

          <section id="urgent-care" className="rounded-lg border border-red-200 bg-red-50 p-6 leading-7 text-red-950 shadow-sm md:p-8">
            <h2 className="text-3xl font-bold text-red-900">When should you seek urgent care for {condition.title}?</h2>
            <p className="mt-5">{condition.urgentCare}</p>
          </section>

          <Section id="references" title="References">
            <ol className="list-decimal space-y-2 pl-5">
              {condition.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ol>
          </Section>

          {relatedArticles.length > 0 && (
            <section className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-3xl font-bold text-sage-950">From the Blog</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {relatedArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}/`}
                    className="rounded-lg border border-stone-200 p-4 font-semibold text-sage-800 transition hover:border-sage-300 hover:bg-sage-50"
                  >
                    {article.title}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {condition.category === "Substance Use and Addictive Disorders" && (
            <section className="rounded-lg border border-sage-200 bg-sage-50 p-6 shadow-sm md:p-8">
              <h2 className="text-2xl font-bold text-sage-950">Looking for a combined addiction treatment overview?</h2>
              <p className="mt-3 leading-7 text-stone-700">
                For a broader look at addiction assessment, counselling, medication and rehab
                referral in Kathmandu, covering alcohol, nicotine, cannabis, gambling and
                internet or gaming use together, see the addiction treatment overview page.
              </p>
              <Link
                href="/addiction-treatment-kathmandu/"
                className="mt-5 inline-block rounded-lg bg-sage-700 px-5 py-3 font-semibold text-white transition hover:bg-sage-800"
              >
                Addiction treatment in Kathmandu
              </Link>
            </section>
          )}

          {relatedConditions.length > 0 && (
            <section className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-3xl font-bold text-sage-950">
                Related {condition.category}
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {relatedConditions.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/conditions/${item.slug}/`}
                    className="rounded-lg border border-stone-200 p-4 font-semibold text-sage-800 transition hover:border-sage-300 hover:bg-sage-50"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <RelatedContent path={`/conditions/${condition.slug}/`} heading="Patient guides and related reading" />

          <section className="rounded-lg bg-sage-950 p-8 text-white">
            <h2 className="text-3xl font-bold">Need professional help?</h2>
            <p className="mt-4 max-w-3xl leading-8 text-sage-100">
              If these symptoms are affecting your sleep, work, relationships or
              daily functioning, a psychiatric assessment can help clarify the
              diagnosis and treatment plan.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href="tel:+9779861800547" className="rounded-lg bg-white px-6 py-3 font-semibold text-sage-950">
                +977 9861800547
              </a>
              <Link href="/conditions/" className="rounded-lg border border-white/50 px-6 py-3 font-semibold text-white">
                More conditions
              </Link>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-3xl font-bold text-sage-950">{title}</h2>
      <div className="mt-5 space-y-4 text-lg leading-9 text-stone-700">{children}</div>
    </section>
  );
}
