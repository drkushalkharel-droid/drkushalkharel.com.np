import type { Metadata } from "next";
import Image from "../../components/OptimizedImage";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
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
  buildSpeakableSpec,
} from "../../lib/schema";
import RelatedContent from "../../components/RelatedContent";
import ArticleReviewCard from "../../components/ArticleReviewCard";
import { referenceLinks } from "../../data/referenceLinks";
import { pageDates } from "../../data/pageDates";
import { CONDITIONS_REVIEWED } from "../../data/reviewDate";
import OnlineConsultationCTA from "../../components/consultation/OnlineConsultationCTA";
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
  const isCrisis = crisisCategories.has(condition.category);
  const dates = pageDates[`/conditions/${condition.slug}/`];
  const shortName = condition.title.replace(/\s*\([^)]*\)\s*$/, "");
  const treatmentPage = clusters.find((cluster) =>
    cluster.reference.includes(`/conditions/${condition.slug}/`),
  )?.primary;
  const relatedConditions = conditions.filter(
    (item) => item.category === condition.category && item.slug !== condition.slug,
  );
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
    lastReviewed: CONDITIONS_REVIEWED,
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
    <>
    <Navbar />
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
          {dates && <ArticleReviewCard dates={{ ...dates, reviewed: CONDITIONS_REVIEWED }} className="mt-6" />}
        </div>
      </section>
      <nav aria-label="Sections of this guide" className="sticky top-20 z-30 border-y border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl gap-6 whitespace-nowrap px-4 text-sm font-semibold text-sage-800 sm:px-6 sm:text-base lg:px-8">
          <a href="#symptoms-causes" className="py-3 hover:underline">Symptoms &amp; causes</a>
          <a href="#diagnosis-treatment" className="py-3 hover:underline">Diagnosis &amp; treatment</a>
        </div>
      </nav>

      <article className="mx-auto max-w-4xl space-y-6 px-6 py-10 lg:px-8">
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
          <h2 id="symptoms-causes" className="scroll-mt-36 border-b-2 border-sage-700 pb-2 pt-4 text-2xl font-bold uppercase tracking-[2px] text-sage-800">Symptoms &amp; causes</h2>
          <Section id="overview" title="Overview">
            <p>{condition.overview}</p>
            <p id="definition">{condition.definition}</p>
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
          <Section id="symptoms" title="Symptoms">
            <ul className="list-disc space-y-2 pl-5">
              {condition.symptoms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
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
          {!isCrisis && (
          <Section id="when-to-see" title="When to see a psychiatrist">
            <p>Arrange an assessment if symptoms keep going, are getting worse, or affect your sleep, work, study or relationships. Do not wait for them to become severe.</p>
          </Section>
          )}
          <section id="urgent-care" className="rounded-lg border border-red-200 bg-red-50 p-6 leading-7 text-red-950 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold text-red-900">When to get urgent help</h2>
            <p className="mt-5">{condition.urgentCare}</p>
          </section>
          <Section id="causes" title="Causes">
            <p>{condition.causes}</p>
            <h3 id="brain-mechanisms" className="text-xl font-bold text-sage-950">What happens in the brain</h3>
            <p>{condition.brainMechanisms}</p>
          </Section>
          <Section id="risk-factors" title="Risk factors">
            <ul className="list-disc space-y-2 pl-5">
              {condition.riskFactors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
          <Section id="prevention" title="Prevention">
            <ul className="list-disc space-y-2 pl-5">
              {condition.prevention.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
          <h2 id="diagnosis-treatment" className="scroll-mt-36 border-b-2 border-sage-700 pb-2 pt-4 text-2xl font-bold uppercase tracking-[2px] text-sage-800">Diagnosis &amp; treatment</h2>
          <Section id="diagnosis" title="Diagnosis">
            <h3 className="text-xl font-bold text-sage-950">Assessment and tests</h3>
            <ul className="list-disc space-y-2 pl-5">
              {condition.investigations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 id="diagnostic-criteria" className="text-xl font-bold text-sage-950">What the diagnosis is based on</h3>
            <ul className="list-disc space-y-2 pl-5">
              {condition.diagnosticCriteria.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 id="differential-diagnosis" className="text-xl font-bold text-sage-950">Other conditions to rule out</h3>
            <dl className="space-y-4">
              {condition.differentialDiagnosis.map((item) => (
                <div key={item.name}>
                  <dt className="font-bold text-sage-950">{item.name}</dt>
                  <dd className="mt-1">{item.note}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Section id="treatment" title="Treatment">
            <p>{condition.treatmentOverview}</p>
            {onlineApproach && (
              <div className="rounded-lg border border-sage-200 bg-sage-50 p-5 text-base leading-7 text-sage-950">
                <h3 className="text-xl font-bold">{onlineApproach.heading}</h3>
                <p className="mt-2">{onlineApproach.text}</p>
                <Link href="/nepalese-abroad/" className="mt-3 inline-block font-semibold text-sage-700 underline">
                  Online consultation for Nepalis living abroad
                </Link>
              </div>
            )}
            <h3 id="medications" className="text-xl font-bold text-sage-950">Medicines</h3>
            <dl className="space-y-4">
              {condition.medications.map((item) => (
                <div key={item.name}>
                  <dt className="font-bold text-sage-950">{item.name}</dt>
                  <dd className="mt-1">{item.note}</dd>
                </div>
              ))}
            </dl>
            <p className="text-base text-stone-500">Do not start, stop or change a medicine without talking to your doctor.</p>
            <h3 id="psychotherapy" className="text-xl font-bold text-sage-950">Psychotherapy</h3>
            <dl className="space-y-4">
              {condition.psychotherapy.map((item) => (
                <div key={item.name}>
                  <dt className="font-bold text-sage-950">{item.name}</dt>
                  <dd className="mt-1">{item.note}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Section id="lifestyle-advice" title="Self-care and lifestyle">
            <ul className="list-disc space-y-2 pl-5">
              {condition.lifestyleAdvice.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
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
          <Section id="prognosis" title="Outlook">
            <p>{condition.prognosis}</p>
          </Section>
          <Section id="family-guidance" title="Family support">
            <p>{condition.familyGuidance}</p>
          </Section>
          <section id="doctors-approach" className="rounded-lg border border-sage-200 bg-sage-50 p-6 md:p-8">
            <h2 className="text-xl font-bold uppercase tracking-[2px] text-sage-800">
              How Dr. Kharel Approaches {condition.title}
            </h2>
            <p className="mt-3 leading-7 text-stone-700">{condition.doctorsApproach}</p>
          </section>
          {!isCrisis && (
            <Section id="appointment" title="Preparing for your appointment">
              <p>It helps to bring or write down:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Your main problems, when they started and what makes them better or worse</li>
                <li>All medicines and supplements you take, and any you have tried before</li>
                <li>Past illnesses, previous mental health treatment and any family history</li>
                <li>Old prescriptions and test reports, if you have them</li>
                <li>Your questions, and a family member or friend if you would like support</li>
              </ul>
            </Section>
          )}
          {!isCrisis && (
            <OnlineConsultationCTA topic={shortName}>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                {treatmentPage && <Link href={treatmentPage.href} className="underline">{treatmentPage.anchor}</Link>}
                <Link href="/psychiatry-clinic-kathmandu/" className="underline">Psychiatrist in Kathmandu</Link>
                <Link href="/nepalese-abroad/" className="underline">Psychiatrist in Nepal for Nepalis abroad</Link>
                {onlineBookingLabels[condition.slug] && (
                  <Link href="/online-psychiatrist-nepal/" className="underline">Online consultation for {onlineBookingLabels[condition.slug]}</Link>
                )}
              </p>
            </OnlineConsultationCTA>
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
          <Section id="references" title="Guidelines and references">
            <ol className="list-decimal space-y-2 pl-5">
              {condition.references.map((ref) => {
                const link = referenceLinks[ref];
                return (
                  <li key={ref} className="break-words">
                    {link ? (
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sage-800 underline">{link.title ?? ref}</a>
                    ) : (
                      ref
                    )}
                    {link?.date && <span className="text-stone-500"> ({link.date})</span>}
                  </li>
                );
              })}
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
          <Link href="/conditions/" className="inline-block font-semibold text-sage-700 underline">All conditions A–Z</Link>
      </article>
    </main>
    <Footer />
    </>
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
    <section id={id} className="scroll-mt-36 rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-2xl font-bold text-sage-950">{title}</h2>
      <div className="mt-5 space-y-4 text-lg leading-9 text-stone-700">{children}</div>
    </section>
  );
}
