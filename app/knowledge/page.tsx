import type { Metadata } from "next";
import Link from "next/link";
import {
  internalArticles,
  publishedArticles,
  type ArticleLink,
} from "../data/articles";
import { docArticles } from "../data/docArticles";
import { metaFor } from "../lib/seoText";
import BreadcrumbJsonLd from "../components/BreadcrumbJsonLd";
import PageJsonLd from "../components/PageJsonLd";
import ArticleDirectory from "../components/ArticleDirectory";
import { knowledgeTopics, topicFor } from "../data/knowledgeTopics";

const meta = metaFor("/knowledge/", { title: "Mental Health Articles & Patient Guides | Dr. Kushal Kharel", description: "Mental health articles and patient guides by Dr. Kushal Kharel on anxiety, depression, addiction, sleep, teen mental health and evidence-based psychiatric care in Nepal." });

export const metadata: Metadata = {
  title: meta.title,
  description:
    meta.description,
  keywords: [
    "Mental Health Articles Nepal",
    "Psychiatrist Articles Nepal",
    "Best Psychiatrist in Nepal Articles",
    "Top Psychiatrist in Kathmandu",
    "Nepali Mental Health Education",
    "Anxiety Depression Addiction Nepal",
    "Mental Health Patient Guides",
    "Online Psychiatrist Nepal",
  ],
  alternates: {
    canonical: "/knowledge/",
  },
  openGraph: {
    title: meta.title,
    description:
      "Trusted psychiatric education for patients and families in Nepal.",
    url: "https://drkushalkharel.com.np/knowledge",
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630, alt: "Dr. Kushal Kharel - Consultant Psychiatrist" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description:
      "Practical patient guides from Dr. Kushal Kharel for anxiety, depression, burnout and mental health in Nepal.",
    images: ["/images/doctor.png"],
    creator: "@Drkushalpsych",
  },
};

// The hand-picked articles under "Start here". Change the addresses to change the picks.
const startHere = [
  "/anxiety/",
  "/knowledge/manochikitsak-lai-kahile-dekhaune-sanket-nepal/",
  "/knowledge/manochikitsak-sanga-pahilo-bhet-ko-taiyari-nepal/",
  "/knowledge/manasik-rog-ka-aushadhi-mith-ra-tathya-nepal/",
];

const withSlash = (href: string) => (href.startsWith("http") || href.endsWith("/") ? href : `${href}/`);

export default function KnowledgePage() {
  const docArticleLinks: ArticleLink[] = docArticles.map((article) => ({
    title: article.title,
    description: article.description,
    href: `/knowledge/${article.slug}`,
    category: article.category,
    language: article.language,
  }));
  // Some articles appear in more than one list; keep one of each, preferring the article's own data.
  const all = Array.from(
    new Map(
      [...internalArticles, ...publishedArticles, ...docArticleLinks].map((a) => [withSlash(a.href), { ...a, href: withSlash(a.href) }]),
    ).values(),
  );
  const picks = startHere.flatMap((href) => all.filter((a) => a.href === href));
  const directory = all.map((a) => ({
    href: a.href,
    title: a.title,
    search: `${a.title} ${a.description} ${a.category}`.toLowerCase(),
    category: a.category,
    language: a.language,
    topic: topicFor(a.href, a.category),
    isExternal: a.isExternal,
  }));

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Knowledge", "/knowledge/"]]} />
      <PageJsonLd type="CollectionPage" path="/knowledge/" items={all.map((a) => ({ name: a.title, path: a.href }))} name={meta.title} description={meta.description} />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-8 lg:pt-32">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-sage-700">
            Mental Health Knowledge
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Articles and patient guides for better mental health decisions
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            Practical, evidence-based mental health education from Dr. Kushal
            Kharel for patients, families and caregivers in Nepal.
          </p>
          <p className="mt-3 text-stone-600">
            New to a word? See the <Link href="/knowledge/mental-health-terms-in-nepali/" className="font-semibold text-sage-700 underline">mental health glossary in Nepali</Link>.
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

      <div className="mx-auto max-w-7xl px-6 pt-10 lg:px-8">
        <p className="rounded-lg border border-amber-300 bg-amber-50 p-5 leading-7 text-stone-800">
          <strong>Need help now?</strong> If you are thinking of harming yourself or someone else, call the national helpline{" "}
          <a href="tel:1166" className="font-semibold underline">1166</a> or go to the nearest hospital emergency department.{" "}
          <Link href="/knowledge/suicide-crisis-helplines-nepal/" className="font-semibold underline">All helplines and crisis contacts</Link>
        </p>
      </div>

      <section aria-labelledby="start-here" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <h2 id="start-here" className="text-3xl font-bold">Start here</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {picks.map((a) => (
            <li key={a.href}>
              <Link href={a.href} className="block h-full rounded-lg border border-stone-200 bg-white p-5 text-lg font-bold leading-snug text-stone-950 shadow-sm hover:border-sage-400">
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-articles" className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <h2 id="all-articles" className="mb-6 text-3xl font-bold">All articles</h2>
          <ArticleDirectory articles={directory} topics={knowledgeTopics.map(({ id, label }) => ({ id, label }))} />
        </div>
      </section>
    </main>
  );
}
