import type { Metadata } from "next";
import Image from "../../components/OptimizedImage";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { docArticles } from "../../data/docArticles";
import ArticleReviewCard from "../../components/ArticleReviewCard";
import RelatedContent from "../../components/RelatedContent";
import { knowledgeDates } from "../../data/knowledgeDates";
import { counterpartOf, hreflangAlternates } from "../../data/translationPairs";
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

const nepaliFaqQuestions: Record<string, (topic: string) => string> = {
  "Clinical Definition": (topic) => `${topic} भनेको के हो?`,
  "Signs and Symptoms": (topic) => `${topic} का लक्षण के-के हुन्?`,
  "Symptoms": (topic) => `${topic} का लक्षण के-के हुन्?`,
  "Causes": (topic) => `${topic} किन हुन्छ?`,
  "Risk Factors": (topic) => `${topic} को जोखिम कारक के-के हुन्?`,
  "Transmission": (topic) => `${topic} सर्छ वा वंशाणुगत हुन्छ?`,
  "Diagnosis": (topic) => `${topic} को निदान कसरी गरिन्छ?`,
  "Types": (topic) => `${topic} का प्रकार के-के हुन्?`,
  "Treatment": (topic) => `${topic} को उपचार कसरी गरिन्छ?`,
};

// FAQ pairs for the page, shown visibly and emitted as FAQPage JSON-LD (the two must match).
// Uses the article's own FAQs when it has them. Otherwise they are derived from the article's
// own question-style sections: the heading becomes the question and the section's opening
// complete sentences become the answer, so nothing is written that the page does not already say.
function deriveFaqs(article: NonNullable<ReturnType<typeof getArticle>>, lang: string): { question: string; answer: string }[] {
  if (article.faqs) return article.faqs;
  const out: { question: string; answer: string }[] = [];
  for (const section of article.sections) {
    let question =
      lang === "ne" && article.topic && nepaliFaqQuestions[section.heading]
        ? nepaliFaqQuestions[section.heading](article.topic)
        : displayHeading(section.heading, article.topic);
    const parts = question.split(" | ");
    if (parts.length > 1) {
      const ne = parts.find((p) => /[\u0900-\u097F]/.test(p));
      const en = parts.find((p) => !/[\u0900-\u097F]/.test(p));
      question = (lang === "ne" ? ne : en) ?? parts[0];
    }
    question = question.trim();
    if (!/[?？]$/.test(question)) continue;
    const firstParagraph = section.body.split("\n").find((line) => line.trim())?.trim() ?? "";
    const sentences = firstParagraph.split(/(?<=।)\s*|(?<=[.!?])\s+/).filter(Boolean);
    let answer = "";
    for (const sentence of sentences) {
      if ((answer + " " + sentence).trim().length > 380) break;
      answer = (answer + " " + sentence).trim();
      if (answer.length >= 140) break;
    }
    if (answer.length < 60) continue;
    out.push({ question, answer });
    if (out.length === 6) break;
  }
  return out.length >= 3 ? out : [];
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
      siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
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

// A short, self-contained answer for the top of a Nepali guide: the first two sentences
// of the opening section. Search and AI answer engines quote this block; it is also marked
// as speakable in the page's structured data.
function quickAnswer(body: string): string {
  const sentences = body.split("\n")[0].split(/(?<=[।?!])\s+/).filter(Boolean);
  let out = "";
  for (const sentence of sentences.slice(0, 2)) {
    if ((out + " " + sentence).trim().length > 340) break;
    out = (out + " " + sentence).trim();
  }
  return out || sentences[0] || "";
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

  const faqItems = deriveFaqs(article, pageLang);
  const faqs: string[][] = faqItems.map((f) => [f.question, f.answer]);

  const counterpart = counterpartOf(`/knowledge/${article.slug}/`);
  const summary = pageLang === "ne" && article.sections[0] ? quickAnswer(article.sections[0].body) : "";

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
        mainEntityOfPage: `${siteUrl}/knowledge/${article.slug}`,
        ...(summary
          ? { speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer", "h1"] } }
          : {}),
        ...(counterpart?.lang === "en"
          ? { translationOfWork: { "@type": "WebPage", url: `${siteUrl}${counterpart.href}`, inLanguage: "en" } }
          : counterpart
            ? { workTranslation: { "@type": "WebPage", url: `${siteUrl}${counterpart.href}`, inLanguage: "ne" } }
            : {}),
        // author + reviewedBy (Person @id), datePublished, dateModified, lastReviewed
        ...(dates ? buildArticleProvenance(dates) : { reviewedBy: doctorRef }),
      },
      ...(faqs.length > 0
        ? [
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
          ]
        : []),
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
          {meaning && <MeaningInNepali definition={meaning.definition} words={meaning.words} />}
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
            {pageLang === "ne" ? (
              "यो गाइड सामान्य मानसिक स्वास्थ्य शिक्षाका लागि हो। यसले व्यक्तिगत निदान वा उपचार योजनाको विकल्प दिँदैन। निदान वा औषधिको निर्णयका लागि मनोचिकित्सकसँग परामर्श गर्नुहोस्।"
            ) : (
              <>
                This guide supports general mental-health education and does not replace
                a personal diagnosis or treatment plan. <span lang="ne">व्यक्तिगत निदान वा औषधि निर्णयका
                लागि मनोचिकित्सकसँग प्रत्यक्ष परामर्श गर्नुहोस्।</span>
              </>
            )}
          </div>

          {dates ? (
            <ArticleReviewCard dates={dates} lang={pageLang} />
          ) : (
            <div className="rounded-lg border border-sage-200 bg-sage-50 p-5 text-sm leading-7 text-sage-950">
              <p className="font-bold">{pageLang === "ne" ? "चिकित्सकीय समीक्षा: डा. कुशल खरेल, MD Psychiatry" : "Medically reviewed by Dr. Kushal Kharel, MD Psychiatry"}</p>
            </div>
          )}

          {article.slug === "online-psychiatrist-nepal-video-consultation-kasari" && (
            <p lang="ne">
              <Link href="/online-psychiatrist-nepal/" className="font-semibold text-sage-800 underline">
                अनलाइन भिडियो परामर्श: कसरी काम गर्छ र कसरी बुक गर्ने
              </Link>
            </p>
          )}

          {summary && (
            <aside
              id="quick-answer"
              className="rounded-lg border border-sage-200 bg-sage-50 p-5 text-lg leading-9 text-sage-950"
            >
              <p className="text-sm font-bold uppercase tracking-[2px] text-sage-700">संक्षिप्तमा</p>
              <p className="mt-2">{summary}</p>
            </aside>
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

          {faqItems.length > 0 && (
            <section id="faq" className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-3xl font-bold text-sage-950">{pageLang === "ne" ? "धेरै सोधिने प्रश्नहरू" : "Frequently asked questions"}</h2>
              <div className="mt-5 space-y-5">
                {faqItems.map((faq) => (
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
            <h2 className="text-3xl font-bold">{pageLang === "ne" ? "मनोचिकित्सकसँग कुरा गर्ने बेला" : "Need professional help?"}</h2>
            <p className="mt-4 max-w-3xl leading-8 text-sage-100">
              {pageLang === "ne"
                ? "लक्षणले निद्रा, पढाइ, काम, सम्बन्ध वा दैनिक जीवनमा असर गरिरहेको छ भने मनोचिकित्सकको जाँचले निदान र उपचार योजना स्पष्ट गर्न मद्दत गर्छ।"
                : "If symptoms are affecting sleep, study, work, relationships, safety or daily functioning, a psychiatric assessment can help clarify the diagnosis and treatment plan."}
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
                {pageLang === "ne" ? "थप लेख" : "More articles"}
              </Link>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
