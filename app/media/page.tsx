import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../components/BreadcrumbJsonLd";
import { buildSpeakableSpec, serializeJsonLd } from "../lib/schema";

const siteUrl = "https://drkushalkharel.com.np";
const path = "/media/";
const title = "Talks, Training and Media Requests";
const description =
  "Dr. Kushal Kharel, consultant psychiatrist in Kathmandu, gives talks for schools, colleges and workplaces and answers journalists' questions. Nepali or English.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "website" },
};

const topics: [string, string][] = [
  ["Anxiety, depression and sleep problems", "/conditions/"],
  ["Alcohol, drug, gambling and internet addiction", "/conditions/"],
  ["Exam stress, anger and mental health in school and college students", "/community-mental-health-programs/"],
  ["Mental health of Nepalis working or studying abroad", "/nepalese-abroad/"],
  ["Suicide prevention, when to seek help and responsible media reporting", "/knowledge/suicide-safety-plan-nepal/"],
  ["CBT and everyday coping skills in plain language", "/calm-now/"],
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: title,
    description,
    url: `${siteUrl}${path}`,
    inLanguage: "en",
    about: { "@id": `${siteUrl}#psychiatrist` },
    speakable: buildSpeakableSpec(["h1", "#media-intro"]),
  };
  return (
    <main className="min-h-screen bg-stone-50 px-6 pb-16 pt-32 text-stone-900">
      <BreadcrumbJsonLd trail={[["Talks and media", path]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <div className="mx-auto max-w-3xl space-y-10">
        <section className="rounded-xl bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-sage-700">Talks and media</p>
          <h1 className="mt-4 text-4xl font-bold">Talks, Training and Media Requests</h1>
          <p id="media-intro" className="mt-5 text-lg leading-8 text-stone-600">
            Dr. Kushal Kharel is a consultant psychiatrist in Kalanki, Kathmandu (MD Psychiatry, Nepal Medical Council No. 27199) and a certified CBT therapist. He speaks and writes in Nepali and English, and takes requests from schools, colleges, workplaces, community groups and the press.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Topics</h2>
          <ul className="mt-4 space-y-2 leading-7">
            {topics.map(([label, href]) => (
              <li key={label}><Link href={href} className="text-sage-800 underline underline-offset-4">{label}</Link></li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Talks and workshops</h2>
          <p className="mt-3 leading-8 text-stone-700">
            Dr. Kushal gives talks and workshops for schools, colleges, workplaces and community groups. Sessions can be in Nepali or English, in person in Kathmandu or online. Examples of past school, community and suicide-prevention sessions are on the <Link href="/community-mental-health-programs/" className="text-sage-800 underline underline-offset-4">community programs page</Link>. For organisations, see <Link href="/corporate-mental-health-partner-nepal/" className="text-sage-800 underline underline-offset-4">corporate mental health partnership</Link>.
          </p>
          <p className="mt-3 leading-8 text-stone-700">Please say who the audience is, how many people, the age group and the date you have in mind.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">In the news</h2>
          <p className="mt-3 leading-8 text-stone-700">
            <a href="https://www.souryaonline.com/2026/12/754837.html" target="_blank" rel="noopener noreferrer" lang="ne" className="font-semibold text-sage-800 underline underline-offset-4">लागुऔषधको लत : क्षणिक सन्तुष्टिले जीवन बर्बाद</a>
          </p>
          <p className="mt-1 text-sm text-stone-500">Sourya Online, 27 December 2026, by Chamina Bhattarai. In Nepali.</p>
          <p className="mt-2 leading-8 text-stone-700">
            A report on drug addiction in Nepal, in which Dr. Kushal explains why force and confinement do not cure addiction, and why family and community support matter in recovery.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">For journalists</h2>
          <p className="mt-3 leading-8 text-stone-700">
            If you are writing about mental health, Dr. Kushal can explain a topic in plain words or check the facts in a story. Please send your questions and your deadline in your first message. For stories that mention suicide, the national helpline 1166 and the guidance on <Link href="/knowledge/suicide-safety-plan-nepal/" className="text-sage-800 underline underline-offset-4">safety plans</Link> can be included.
          </p>
          <p className="mt-3 leading-8 text-stone-700">
            Dr. Kushal can comment on mental health topics in general. He does not discuss the care of any individual patient.
          </p>
        </section>

        <section className="rounded-xl bg-sage-950 p-8 text-white">
          <h2 className="text-2xl font-bold">Media requests</h2>
          <p className="mt-3 leading-8 text-sage-100">
            For interviews, talks or training, email <a className="underline" href="mailto:drkushalkharel@gmail.com">drkushalkharel@gmail.com</a> or message on WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a className="rounded-lg bg-white px-6 py-3 font-semibold text-sage-950" href="https://wa.me/9779861800547">WhatsApp +977 9861800547</a>
            <a className="rounded-lg border border-white/50 px-6 py-3 font-semibold text-white" href="mailto:drkushalkharel@gmail.com">Email</a>
          </div>
          <p className="mt-4 text-sm text-sage-100">This line is for talks and press only. To book a consultation, use the <Link href="/appointment/" className="underline">appointment page</Link>.</p>
        </section>
      </div>
    </main>
  );
}
