import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "../components/BreadcrumbJsonLd";
import { buildSpeakableSpec, serializeJsonLd } from "../lib/schema";

const siteUrl = "https://drkushalkharel.com.np";
const path = "/psychiatrist-vs-psychologist-nepal/";
const title = "Psychiatrist vs Psychologist vs Counsellor in Nepal";
const description =
  "Not sure whether to see a psychiatrist, psychologist or counsellor in Nepal? Who does what, who can prescribe, and how to choose, from a Kathmandu psychiatrist.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Dr. Kushal Kharel Psychiatrist Clinic", images: [{ url: "/images/doctor.png", width: 1200, height: 630 }], type: "article" },
};

const rows: [string, string, string, string][] = [
  ["Psychiatrist", "A medical doctor (MBBS) with specialist training in psychiatry (MD).", "Yes", "Diagnosis, medication, and therapy such as CBT. Best when symptoms are moderate to severe, when a diagnosis is unclear, or when medicine may be needed."],
  ["Psychologist", "Usually a degree in psychology, often a master's or higher. Not a medical doctor.", "No", "Psychological assessment and structured talking therapy. Often works alongside a psychiatrist."],
  ["Counsellor", "Training varies, from short courses to postgraduate degrees. Check the training.", "No", "Support with stress, relationships, grief and life changes. Good for mild difficulties or as extra support."],
];

const faqs: [string, string][] = [
  ["What is the difference between a psychiatrist and a psychologist?", "A psychiatrist is a medical doctor who specialises in mental health. Psychiatrists can diagnose, prescribe medicine and give therapy. A psychologist is trained in psychology, not medicine, and gives talking therapy and psychological testing but does not prescribe medicine."],
  ["Who can prescribe medicine for depression or anxiety?", "Only a doctor can prescribe. In practice this means a psychiatrist or another medical doctor. Psychologists and counsellors cannot prescribe, though they can work with your doctor."],
  ["Should I see a psychiatrist or a counsellor first?", "If you are unsure, a psychiatrist can assess you and tell you whether you need medicine, therapy or both. If your difficulty is mild and linked to a clear stress, such as an exam or a family conflict, a counsellor may be enough. If you have thoughts of self-harm, cannot sleep for days, hear or see things others do not, or cannot function, see a psychiatrist soon."],
  ["Can a psychiatrist also do therapy?", "Yes. Some psychiatrists are also trained in therapy. Dr. Kushal Kharel is a consultant psychiatrist and certified CBT therapist, so assessment, therapy and, when needed, medicine can come from the same doctor."],
  ["Do I need a referral to see a psychiatrist in Kathmandu?", "No referral is needed at Dr. Kharel's clinic. You can call or message to book, in person at Kalanki or by video from anywhere in Nepal or abroad."],
  ["How do I check that a psychiatrist is registered in Nepal?", "Ask for the Nepal Medical Council (NMC) registration number and check it with the Council. Dr. Kharel's NMC number is 27199."],
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: title,
        description,
        url: `${siteUrl}${path}`,
        inLanguage: "en",
        about: { "@id": `${siteUrl}#psychiatrist` },
        isPartOf: { "@id": `${siteUrl}#website` },
        speakable: buildSpeakableSpec(["h1", "#quick-answer"]),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
  return (
    <main className="min-h-screen bg-stone-50 px-6 pb-16 pt-32 text-stone-900">
      <BreadcrumbJsonLd trail={[["Psychiatrist vs psychologist", path]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <div className="mx-auto max-w-3xl space-y-10">
        <section className="rounded-xl bg-white p-8 shadow-sm">
          <h1 className="text-4xl font-bold">Psychiatrist vs Psychologist vs Counsellor in Nepal</h1>
          <p id="quick-answer" className="mt-5 text-lg leading-8 text-stone-700">
            A psychiatrist is a medical doctor who can diagnose, prescribe medicine and give therapy. A psychologist and a counsellor give talking therapy and support but cannot prescribe. If you are unsure where to start, a psychiatrist can assess you and guide you to the right kind of help.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Who does what</h2>
          <div className="mt-4 overflow-x-auto rounded-lg border border-stone-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-sage-50"><tr><th className="p-3">Who</th><th className="p-3">Training</th><th className="p-3">Can prescribe?</th><th className="p-3">Best for</th></tr></thead>
              <tbody>
                {rows.map(([who, training, rx, best]) => (
                  <tr key={who} className="border-t border-stone-200 align-top">
                    <td className="p-3 font-semibold">{who}</td><td className="p-3 leading-6">{training}</td><td className="p-3">{rx}</td><td className="p-3 leading-6">{best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3 leading-8 text-stone-700">
          <h2 className="text-2xl font-bold text-stone-900">How to choose</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>See a psychiatrist</strong> if low mood, anxiety, panic, sleeplessness, voices, mood swings or addiction are affecting work, study or family life; if you think you may need medicine; or if you are not sure what is wrong.</li>
            <li><strong>See a psychologist or counsellor</strong> if the difficulty is mild and clearly linked to a stress or life event, or if you want regular talking therapy. If symptoms are not improving, ask for a psychiatric assessment.</li>
            <li><strong>Get help straight away</strong> if you have thoughts of ending your life. Call the national helpline 1166 or go to the nearest hospital emergency department.</li>
          </ul>
          <p>Most people with moderate or severe symptoms do best with a combination of therapy and, when needed, medicine. Read more in <Link href="/knowledge/therapy-vs-medication-which-is-right-nepal/" className="underline underline-offset-4">therapy or medication: which is right?</Link></p>
        </section>

        <section className="space-y-3 leading-8 text-stone-700">
          <h2 className="text-2xl font-bold text-stone-900">Seeing Dr. Kushal Kharel</h2>
          <p>
            Dr. Kushal Kharel is a consultant psychiatrist (MD Psychiatry, Nepal Medical Council No. 27199) and a certified CBT therapist. He sees patients at the clinic in Kalanki, Kathmandu, and by video in Nepali, English, Hindi or Bengali. See <Link href="/psychiatrist-and-therapist-kathmandu/" className="underline underline-offset-4">psychiatrist and therapist in Kathmandu</Link>, <Link href="/appointment/" className="underline underline-offset-4">how to book</Link> and <Link href="/blog/first-psychiatric-appointment-what-to-expect-nepal/" className="underline underline-offset-4">what to expect at a first appointment</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-4 space-y-4">
            {faqs.map(([q, a]) => (
              <div key={q} className="rounded-lg border border-stone-200 bg-white p-5">
                <h3 className="font-bold">{q}</h3>
                <p className="mt-2 leading-7 text-stone-700">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-sm leading-6 text-stone-600">General information, not medical advice. For an emergency, go to the nearest hospital or call 1166.</p>
      </div>
    </main>
  );
}
