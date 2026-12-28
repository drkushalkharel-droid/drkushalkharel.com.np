import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleDirectory from "../../../components/ArticleDirectory";
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd";
import PageJsonLd from "../../../components/PageJsonLd";
import { directoryArticles } from "../../../data/knowledgeArticles";
import { knowledgeTopicPages } from "../../../data/knowledgeTopicPages";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return knowledgeTopicPages.map((page) => ({ topic: page.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const page = knowledgeTopicPages.find((item) => item.id === topic);
  if (!page) return {};
  const url = `/knowledge/topics/${page.id}/`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
      images: [{ url: "/images/doctor.png", width: 800, height: 800, alt: "Dr. Kushal Kharel, Consultant Psychiatrist" }],
      type: "website",
    },
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  const page = knowledgeTopicPages.find((item) => item.id === topic);
  if (!page) notFound();
  const path = `/knowledge/topics/${page.id}/`;
  const articles = directoryArticles.filter((a) => a.topic === page.id);

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <BreadcrumbJsonLd trail={[["Knowledge", "/knowledge/"], [page.heading, path]]} />
      <PageJsonLd type="CollectionPage" path={path} name={page.title} description={page.description} items={articles.map((a) => ({ name: a.title, path: a.href }))} />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 pb-12 pt-28 lg:pt-32">
          <Link href="/knowledge/" className="text-sm font-semibold text-sage-700 underline">All topics</Link>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{page.heading}</h1>
          {page.intro.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg leading-8 text-stone-700">{paragraph}</p>
          ))}
          <p className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 leading-7 text-stone-800">
            <strong>Need help now?</strong> Call the national helpline{" "}
            <a href="tel:1166" className="font-semibold underline">1166</a> or go to the nearest hospital emergency department.
          </p>

          <h2 className="mt-10 text-2xl font-bold">{page.signsTitle}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-stone-700">
            {page.signs.map((sign) => <li key={sign}>{sign}</li>)}
          </ul>

          <h2 className="mt-10 text-2xl font-bold">How care works</h2>
          <p className="mt-4 leading-8 text-stone-700">{page.care}</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {page.links.map((link) => (
              <li key={link.href}><Link href={link.href} className="font-semibold text-sage-700 underline">{link.label}</Link></li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-6 text-stone-500">This is general information, not a diagnosis. An assessment is needed to know what applies to you.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="tel:+9779861800547" className="rounded-lg bg-sage-700 px-6 py-3 font-semibold text-white">Book Appointment</a>
            <a href="https://wa.me/9779861800547" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-green-600 px-6 py-3 font-semibold text-green-700">WhatsApp</a>
          </div>
        </div>
      </section>

      <section aria-labelledby="topic-articles" className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <h2 id="topic-articles" className="mb-6 text-3xl font-bold">Articles on this topic</h2>
        <ArticleDirectory articles={articles} topics={[{ id: page.id, label: "Guides" }]} />
      </section>
    </main>
  );
}
