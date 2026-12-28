import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CalmShell from "../../../components/calm/CalmShell";
import GuidedSteps from "../../../components/calm/GuidedSteps";
import BreathingTool from "../../../components/calm/BreathingTool";
import FeelingsWheel from "../../../components/calm/FeelingsWheel";
import SafetyPlan from "../../../components/calm/SafetyPlan";
import ThoughtRecord from "../../../components/calm/ThoughtRecord";
import { nepaliCalm, nepaliCalmBySlug } from "../../../data/nepaliCalm";
import { counterpartOf, hreflangAlternates } from "../../../data/translationPairs";
import { languageMetadata, ogLocaleFor } from "../../../lib/language";
import { buildSpeakableSpec, serializeJsonLd } from "../../../lib/schema";

// TODO(Dr. Kharel): review the Nepali text and the safety wording.
const siteUrl = "https://drkushalkharel.com.np";

export const dynamicParams = false;
export function generateStaticParams() {
  return nepaliCalm.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = nepaliCalmBySlug[slug];
  if (!c) return {};
  const path = `/ne/calm-now/${slug}/`;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: path, languages: hreflangAlternates(path) },
    ...languageMetadata("ne"),
    openGraph: { title: c.title, description: c.description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", locale: ogLocaleFor.ne, images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
    twitter: { card: "summary_large_image", title: c.title, description: c.description },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = nepaliCalmBySlug[slug];
  if (!c) notFound();
  const path = `/ne/calm-now/${slug}/`;
  const enPath = `/calm-now/${slug}/`;
  const guide = counterpartOf("/knowledge/suicide-safety-plan-nepal/");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: c.h1,
    description: c.description,
    url: `${siteUrl}${path}`,
    inLanguage: "ne",
    isPartOf: { "@id": `${siteUrl}#website` },
    about: { "@id": `${siteUrl}#psychiatrist` },
    translationOfWork: { "@type": "WebPage", url: `${siteUrl}${enPath}`, inLanguage: "en" },
    speakable: buildSpeakableSpec(["h1", "#calm-intro"]),
  };
  let tool: React.ReactNode = null;
  if (c.steps) {
    tool = <GuidedSteps lang="ne" steps={c.steps} finishTitle={c.finishTitle ?? ""} finishBody={c.finishBody ?? ""} finishNe="" />;
  } else if (slug === "breathing-exercise") tool = <BreathingTool lang="ne" />;
  else if (slug === "feelings-wheel") tool = <FeelingsWheel lang="ne" />;
  else if (slug === "safety-plan") tool = <SafetyPlan lang="ne" />;
  else if (slug === "thought-record") tool = <ThoughtRecord lang="ne" />;
  return (
    <CalmShell lang="ne" current={enPath} title={c.h1} intro={c.intro}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      {c.safety && (
        <div className="mb-6 rounded-xl border border-amber-400 bg-amber-50 p-5 leading-7 text-stone-800">
          {c.safety.heading && <h2 className="text-lg font-bold">{c.safety.heading}</h2>}
          <p className="mt-1">{c.safety.text}</p>
        </div>
      )}
      {tool}
      {c.sections.map((s) => (
        <section key={s.heading} className="mt-10 max-w-3xl space-y-3 leading-8 text-stone-700">
          <h2 className="text-2xl font-bold text-stone-900">{s.heading}</h2>
          {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
          {slug === "safety-plan" && guide && (
            <p>थप पढ्नुहोस्: <Link href={guide.href} className="underline underline-offset-4">सुरक्षा योजनाबारे हाम्रो लेख</Link>।</p>
          )}
        </section>
      ))}
    </CalmShell>
  );
}
