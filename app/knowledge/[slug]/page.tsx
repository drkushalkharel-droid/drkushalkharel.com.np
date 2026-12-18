import type { Metadata } from "next";
import Image from "../../components/OptimizedImage";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { docArticles } from "../../data/docArticles";
import ArticleReviewCard from "../../components/ArticleReviewCard";
import RelatedContent from "../../components/RelatedContent";
import { knowledgeDates } from "../../data/knowledgeDates";
import { hreflangAlternates } from "../../data/translationPairs";
import { buildArticleProvenance, doctorRef } from "../../lib/siteSchema";
import { metaFor, seoTitle as seoTitleFor } from "../../lib/seoText";
import MeaningInNepali from "../../components/MeaningInNepali";
import { meaningDescription, meaningHeading, meaningTitle, nepaliMeanings } from "../../data/nepaliMeanings";
import { detectLanguage, languageMetadata, ogLocaleFor, paragraphLanguage } from "../../lib/language";

const siteUrl = "https://drkushalkharel.com.np";

function getArticle(slug: string) {
  return docArticles.find((article) => article.slug === slug);
}

// Auto-detected from the article text, so a newly added Nepali article gets
// lang="ne" and og:locale ne_NP without any extra flag. English-with-Nepali
// "Bilingual" articles stay "en" (their Nepali paragraphs are marked inline).
function articleLanguage(article: NonNullable<ReturnType<typeof getArticle>>) {
  return detectLanguage(article.sections.map((section) => `${section.heading} ${section.body}`).join(" "));
}

// Generic clinical labels rewritten to how patients actually phrase these
// questions when searching, with the article's specific condition name
// inserted for SEO/AEO heading-to-query matching (e.g. "What causes
// dementia?" instead of a generic "What causes it?" repeated on every
// article). Only rewrites known generic headings — bespoke, already-specific
// headings (including the many written directly in Nepali) are left exactly
// as authored.
const genericHeadingQuestions: Record<string, (topic: string) => string> = {
  "Clinical Definition": (topic) => `What is ${topic}?`,
  "Signs and Symptoms": (topic) => `What are the signs and symptoms of ${topic}?`,
  "Symptoms": (topic) => `What are the symptoms of ${topic}?`,
  "Causes": (topic) => `What causes ${topic}, and what are the risk factors?`,
  "Risk Factors": (topic) => `What are the risk factors for ${topic}?`,
  "Transmission": (topic) => `Is ${topic} inherited or contagious?`,
  "Diagnosis": (topic) => `How is ${topic} diagnosed?`,
  "Types": (topic) => `What are the types of ${topic}?`,
  "Treatment": (topic) => `How is ${topic} treated?`,
};

// Fallback wording used only if a generic heading somehow appears on an
// article with no topic set.
const genericHeadingFallback: Record<string, string> = {
  "Clinical Definition": "What is it?",
  "Signs and Symptoms": "What are the signs and symptoms?",
  "Symptoms": "What are the symptoms?",
  "Causes": "What causes it?",
  "Risk Factors": "What are the risk factors?",
  "Transmission": "Is it inherited or contagious?",
  "Diagnosis": "How is it diagnosed?",
  "Types": "What are the types?",
  "Treatment": "How is it treated?",
};

function displayHeading(heading: string, topic?: string) {
  const build = genericHeadingQuestions[heading];
  if (!build) return heading;
  return topic ? build(topic) : genericHeadingFallback[heading];
}

export function generateStaticParams() {
  return docArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return {};
  }

  const isBilingual = article.language === "Bilingual";
  const title = isBilingual
    ? `${article.title} | Dr. Kushal Kharel`
    : `${article.title} | Nepali Patient Guide`;
  const seoTitle = article.nepaliMeaning
    ? `${article.title} (${article.nepaliMeaning.term}) — Meaning, Symptoms and Treatment`
    : title;
  const keywordTitle = article.title.split(" | ")[0];
  const meaning = nepaliMeanings[article.slug];
  const meta = meaning
    ? { title: meaningTitle(meaning), description: meaningDescription(meaning) }
    : metaFor(`/knowledge/${article.slug}/`, { title: seoTitle, description: article.description });

  return {
    // A "Meaning in Nepali" title is already a full title, so it skips the brand suffix.
    title: meaning ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: {
      canonical: `/knowledge/${article.slug}/`,
      languages: hreflangAlternates(`/knowledge/${article.slug}/`),
    },
    ...languageMetadata(articleLanguage(article)),
    keywords: [
      keywordTitle,
      `${keywordTitle} Nepal`,
      `${keywordTitle} treatment Nepal`,
      `${keywordTitle} doctor Nepal`,
      `best psychiatrist in Nepal for ${keywordTitle}`,
      `top psychiatrist in Kathmandu for ${keywordTitle}`,
      "Nepali mental health article",
      "Dr Kushal Kharel",
      "Psychiatrist Kathmandu",
      ...(article.slug === "boost-mental-health"
        ? [
            "how to boost mental health",
            "how to improve mental health",
            "mental health tips Nepal",
            "मानसिक स्वास्थ्य कसरी सुधार्ने",
            "mental health doctor Kathmandu",
          ]
        : []),
      ...(article.category === "Suicide Prevention"
        ? [
            "suicide prevention Nepal",
            "आत्महत्या रोकथाम",
            "suicide helpline Nepal",
            "suicide warning signs Nepal",
            "how to help someone suicidal Nepal",
            "mental health crisis Nepal",
            "1166 helpline Nepal",
            "psychiatrist for suicidal thoughts Kathmandu",
          ]
        : []),
    ],
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${siteUrl}/knowledge/${article.slug}`,
      siteName: "Dr. Kushal Kharel",
      images: [
        {
          url: "/images/doctor.png",
          width: 1200,
          height: 630,
          alt: "Dr. Kushal Kharel - Consultant Psychiatrist",
        },
      ],
      locale: ogLocaleFor[articleLanguage(article)],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/images/doctor.png"],
      creator: "@Drkushalpsych",
    },
  };
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const pageLang = articleLanguage(article);
  const dates = knowledgeDates[article.slug];
  // A Nepali guide whose title is only an English term ("Schizophrenia") would compete
  // with the English /conditions/ page for the same query, so its H1 is the Nepali-first
  // title from seoMetaCollections (e.g. "स्किजोफ्रेनिया: लक्षण, कारण र उपचार").
  const meaning = nepaliMeanings[article.slug];
  const heading = meaning
    ? meaningHeading(meaning)
    : pageLang === "ne" && !/[\u0900-\u097F]/.test(article.title)
      ? seoTitleFor(`/knowledge/${article.slug}/`, article.title)
      : article.title;

  const faqs: string[][] = article.faqs ? article.faqs.map((f) => [f.question, f.answer]) : [
    [
      "When should I see a psychiatrist for this issue?",
      "Seek a psychiatric assessment when symptoms persist, interfere with daily life, or involve safety concerns. Early review can make treatment more effective."
    ],
    [
      "Is online consultation available?",
      "Yes. Online consultation can be appropriate for selected follow-up appointments, medication reviews and psychoeducation, but urgent safety concerns should be managed in person."
    ],
    [
      "Will I definitely need medication?",
      "Not always. Treatment is individualised and may include therapy, lifestyle support or medication depending on the person’s symptoms and needs."
    ],
    [
      "Can this condition be treated in Nepal?",
      "Many people benefit from evidence-based psychiatric care in Nepal. Treatment options include therapy, medication and practical support tailored to local needs."
    ],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        name: article.title,
        description: article.description,
        url: `${siteUrl}/knowledge/${article.slug}`,
        inLanguage: article.language === "Bilingual" ? ["en", "ne"] : pageLang,
        about: {
          "@type": "MedicalCondition",
          name: article.title,
        },
        medicalAudience: ["Patient", "Caregiver"],
        // author + reviewedBy (Person @id), datePublished, dateModified, lastReviewed
        ...(dates ? buildArticleProvenance(dates) : { reviewedBy: doctorRef }),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Knowledge", item: `${siteUrl}/knowledge` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${siteUrl}/knowledge/${article.slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 pb-12 pt-28 lg:px-8 lg:pt-32">
          <Link href="/knowledge/" className="font-semibold text-sage-700">
            Back to articles
          </Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[3px] text-sage-700">
            {article.language === "Bilingual" ? "English & नेपाली Patient Guide" : "Nepali Patient Guide"}
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-stone-950 md:text-6xl">
            {heading}
          </h1>
          {meaning && <MeaningInNepali definition={meaning.definition} />}
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            {article.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="tel:+9779861800547"
              className="rounded-lg bg-sage-700 px-6 py-3 font-semibold text-white transition hover:bg-sage-800"
            >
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
            <h2 className="font-bold text-stone-950">विषयसूची</h2>
            <nav className="mt-4 space-y-2">
              {article.sections.map((section, index) => (
                <a
                  key={section.heading}
                  href={`#section-${index + 1}`}
                  className="block rounded-md px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-sage-50 hover:text-sage-700"
                >
                  {displayHeading(section.heading, article.topic)}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 leading-7 text-amber-950">
            This guide supports general mental-health education and does not replace
            a personal diagnosis or treatment plan. व्यक्तिगत निदान वा औषधि निर्णयका
            लागि मनोचिकित्सकसँग प्रत्यक्ष परामर्श गर्नुहोस्।
          </div>

          {dates ? (
            <ArticleReviewCard dates={dates} lang={pageLang} />
          ) : (
            <div className="rounded-lg border border-sage-200 bg-sage-50 p-5 text-sm leading-7 text-sage-950">
              <p className="font-bold">Medically reviewed by Dr. Kushal Kharel, MD Psychiatry</p>
            </div>
          )}

          {article.slug === "online-psychiatrist-nepal-video-consultation-kasari" && (
            <p lang="ne">
              <Link href="/online-psychiatrist-nepal/" className="font-semibold text-sage-800 underline">
                अनलाइन भिडियो परामर्श: कसरी काम गर्छ र कसरी बुक गर्ने
              </Link>
            </p>
          )}

          {article.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <section
                id={`section-${index + 1}`}
                className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8"
              >
                <h2 className="text-3xl font-bold text-sage-950">
                  {displayHeading(section.heading, article.topic)}
                </h2>
                <div className="mt-5 space-y-4 text-lg leading-9 text-stone-700">
                  {section.body.split("\n").map((paragraph) => {
                    // Mark paragraphs written in the other language (WCAG 3.1.2).
                    const paragraphLang = paragraph.trim() ? paragraphLanguage(paragraph) : pageLang;
                    return (
                      <p key={paragraph} lang={paragraphLang !== pageLang ? paragraphLang : undefined}>
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </section>
              {index === 1 && article.diagram && (
                <figure className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
                  <div className="overflow-hidden rounded-lg border border-stone-200">
                    <Image
                      src={article.diagram.src}
                      alt={article.diagram.alt}
                      width={1408}
                      height={768}
                      sizes="(max-width: 1024px) 100vw, 900px"
                      className="w-full"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-sm text-stone-500">
                    {article.diagram.caption}
                  </figcaption>
                </figure>
              )}
            </Fragment>
          ))}

          {article.faqs && (
            <section id="faq" className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-3xl font-bold text-sage-950">धेरै सोधिने प्रश्नहरू</h2>
              <div className="mt-5 space-y-5">
                {article.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="text-xl font-bold text-stone-950">{faq.question}</h3>
                    <p className="mt-2 text-lg leading-9 text-stone-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <RelatedContent
            path={`/knowledge/${article.slug}/`}
            lang={pageLang}
            browseAll={pageLang === "ne" ? { href: "/knowledge/", label: "सबै नेपाली रोगी गाइडहरू" } : { href: "/knowledge/", label: "Browse all patient guides" }}
          />

          <section className="rounded-lg bg-sage-950 p-8 text-white">
            <h2 className="text-3xl font-bold">Need professional help?</h2>
            <p className="mt-4 max-w-3xl leading-8 text-sage-100">
              If symptoms are affecting sleep, study, work, relationships,
              safety or daily functioning, a psychiatric assessment can help
              clarify the diagnosis and treatment plan.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="tel:+9779861800547"
                className="rounded-lg bg-white px-6 py-3 font-semibold text-sage-950"
              >
                +977 9861800547
              </a>
              <Link
                href="/knowledge/"
                className="rounded-lg border border-white/50 px-6 py-3 font-semibold text-white"
              >
                More articles
              </Link>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
