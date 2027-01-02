import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { buildSpeakableSpec, serializeJsonLd } from "../lib/schema";
import { getPageDates } from "../data/pageDates";
import RelatedContent from "../components/RelatedContent";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { seoDescription, seoTitle } from "../lib/seoText";
import { reviewStats } from "../data/reviewStats";
import { buildCoordinationFaqs, careCoordination, careCoordinationSummary, onlinePatientReachStatement, onlineTreatmentStatement, paymentStatement, prescriptionAbroadStatement, publishedClinicHours, timeZoneBookingStatement } from "../data/onlineCare";

const siteUrl = "https://drkushalkharel.com.np";
const pageUrl = `${siteUrl}/online-psychiatrist-nepal/`;
const heading = "Online Psychiatrist in Nepal: Video Consultation with Dr. Kushal Kharel";
const title = seoTitle("/online-psychiatrist-nepal/", "Online Psychiatrist in Nepal | Video Consultation");
const description = seoDescription("/online-psychiatrist-nepal/", "Video consultation with a psychiatrist for people in Nepal and Nepalis abroad. Book on our booking page or WhatsApp +977 9861800547.");

export const metadata: Metadata = {
  // Absolute: the site suffix would push this title past 60 characters.
  title: { absolute: title },
  description,
  alternates: { canonical: "/online-psychiatrist-nepal/", languages: hreflangAlternates("/online-psychiatrist-nepal/") },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630, alt: "Online psychiatric consultation with Dr. Kushal Kharel" }],
    type: "article",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/doctor.png"] },
};

// Time zones are computed at build time from IANA data, never typed by hand.
// 6:00 PM Nepal time (12:15 UTC) is only an example inside the published hours.
const zones = [
  ["United Kingdom (London)", "Europe/London"],
  ["UAE (Dubai)", "Asia/Dubai"],
  ["Qatar and Saudi Arabia", "Asia/Qatar"],
  ["US East (New York)", "America/New_York"],
  ["Australia (Sydney)", "Australia/Sydney"],
] as const;

function localTime(month: number, timeZone: string) {
  return new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(new Date(Date.UTC(2027, month, 13, 12, 15)));
}

const conditions: [label: string, href: string][] = [
  ["Anxiety and constant worry", "/anxiety/"],
  ["Depression", "/conditions/major-depressive-disorder/"],
  ["OCD", "/conditions/ocd/"],
  ["ADHD", "/conditions/adhd/"],
  ["Sleep problems and insomnia", "/sleep-problems-treatment-nepal/"],
  ["Panic attacks", "/panic-attack-treatment-kathmandu/"],
  ["Bipolar disorder (stable follow-up)", "/conditions/bipolar-i-disorder/"],
  ["Schizophrenia (stable follow-up)", "/conditions/schizophrenia/"],
];

// Shown on the page and used, unchanged, for the FAQPage schema.
const faqs = [
  {
    question: "Is there a psychiatrist in Nepal who sees patients by video call?",
    answer: "Yes. Dr. Kushal Kharel, a Nepal Medical Council-registered Consultant Psychiatrist (MD Psychiatry, registration #27199) in Kalanki, Kathmandu, sees patients by video call on Google Meet or WhatsApp, in Nepali, English, Hindi or Bengali.",
  },
  {
    question: "Can I see a Nepali psychiatrist by video call from abroad?",
    answer: "Yes. You can book from abroad and the clinic arranges a time around your time zone and work shift. Whether a video call suits you depends on your symptoms, safety and local emergency access, which are checked when you book.",
  },
  {
    question: "How do I arrange an online appointment from my time zone?",
    answer: timeZoneBookingStatement,
  },
  {
    question: "Can prescriptions from Nepal be used overseas?",
    answer: prescriptionAbroadStatement,
  },
  {
    question: "Who is a good online psychiatrist in Nepal?",
    answer: "There is no official ranking of psychiatrists in Nepal, so check facts you can verify. Dr. Kushal Kharel is a Nepal Medical Council-registered Consultant Psychiatrist (MD Psychiatry, #27199), is listed among the registered psychiatrists on the Psychiatrists' Association of Nepal website, has a 5.0 Google rating from " + reviewStats.reviewCount + " reviews, and consults by video in Nepali, English, Hindi or Bengali for people in Nepal and abroad.",
  },
  {
    question: "Can I get ADHD or addiction treatment online?",
    answer: "Yes, for most people. ADHD assessment and addiction treatment (for example clonazepam, alprazolam, tramadol, brown sugar or alcohol) both begin with a consultation, which can be by video or phone, including from abroad. Treatment is outpatient first, and rehab is suggested later only if it is needed.",
  },
  {
    question: "What should I prepare for an online psychiatric appointment?",
    answer: "Choose a private, quiet place. Keep your current medicines, previous reports and main questions nearby, and share your current location at the start in case urgent local support is needed.",
  },
  {
    question: "When is online psychiatry not appropriate?",
    answer: "Immediate danger, severe confusion, overdose, serious withdrawal symptoms, violent behaviour, inability to care for basic needs and urgent physical symptoms need local in-person or emergency assessment.",
  },
  ...buildCoordinationFaqs(),
];

export default function OnlinePsychiatristNepalPage() {
  const dates = getPageDates("/online-psychiatrist-nepal/");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: heading,
        headline: heading,
        description,
        inLanguage: "en",
        medicalAudience: ["Patient", "Caregiver"],
        about: { "@id": `${siteUrl}#psychiatrist` },
        author: { "@id": `${siteUrl}#psychiatrist` },
        reviewedBy: { "@id": `${siteUrl}#psychiatrist` },
        speakable: buildSpeakableSpec(["#online-consultation-answer"]),
        ...(dates ? { datePublished: dates.published, dateModified: dates.modified } : {}),
      },
      {
        // Same values as the homepage definition of this @id.
        "@type": ["Physician", "Person"],
        "@id": `${siteUrl}#psychiatrist`,
        name: "Dr. Kushal Kharel",
        url: siteUrl,
        address: { "@type": "PostalAddress", streetAddress: "Kalanki-14, Near Malpot Road, Near Kalanki Bhatbhateni Supermarket", addressLocality: "Kathmandu", addressRegion: "Bagmati", postalCode: "44600", addressCountry: "NP" },
        telephone: "+9779861800547",
        medicalSpecialty: "Psychiatry",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Online Consultation", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
    ],
  };

  return (
    <>
    <Navbar />
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 pb-12 pt-24 lg:px-8 lg:pt-28">
          <nav aria-label="Breadcrumb" className="text-sm text-stone-600"><Link href="/" className="underline">Home</Link> / Online Consultation</nav>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-stone-950 md:text-5xl">{heading}</h1>
          <p id="online-consultation-answer" className="mt-4 max-w-3xl text-lg leading-8 text-stone-700">See an online psychiatrist in Nepal by video call: Dr. Kushal Kharel consults people across Nepal and Nepalis abroad, and you book on the booking page or by WhatsApp.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/book/" data-conversion="appointment" className="inline-flex items-center gap-3 rounded-lg bg-clay-700 px-6 py-3 font-bold text-white transition hover:bg-clay-800"><CalendarCheck size={20} aria-hidden="true" />Book a video consultation</Link>
            <a href="https://wa.me/9779861800547" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-lg border border-green-700 px-6 py-3 font-bold text-green-800"><MessageCircle size={20} aria-hidden="true" />WhatsApp</a>
          </div>
          {/* TODO(Dr. Kharel): add years of practice here if you want it shown; no value is in the repo. */}
          <p className="mt-4 text-sm font-semibold text-sage-900">Consultant Psychiatrist · MD Psychiatry · Nepal Medical Council #27199 · certified CBT therapist</p>
        </div>
      </section>

      <article className="mx-auto max-w-5xl space-y-6 px-6 py-12 lg:px-8">
        <Section id="video-consultations" title="How a video consultation works">
          <ol className="list-decimal space-y-3 pl-5">
            <li><strong>Book.</strong> On the <Link href="/book/" className="underline">booking page</Link>, choose a video session, pick a day and time (shown in Nepal time) and send the ready-written WhatsApp request. The clinic replies to confirm.</li>
            {/* TODO(Dr. Kharel): when is payment due (before or after the session)? */}
            <li><strong>Pay.</strong> {paymentStatement}</li>
            <li><strong>Get your link.</strong> The clinic sends the video link for Google Meet, or arranges a WhatsApp video call.</li>
            <li><strong>Attend the session.</strong> Join from a private, quiet place. The first consultation is an assessment and an agreed plan.</li>
            <li><strong>Follow up.</strong> Later visits review symptoms, sleep, daily functioning and any medicine. Some people continue online; others move to an in-person visit in Kathmandu.</li>
          </ol>
        </Section>

        <Section title="Why people choose Dr. Kushal Kharel for online care">
          <ul className="list-disc space-y-2 pl-5">
            <li>Nepal Medical Council-registered Consultant Psychiatrist, MD Psychiatry (#27199), and certified CBT therapist.</li>
            <li>Listed among the <a href="https://psychiatrynepal.org.np/register-psychiatrist/" target="_blank" rel="noopener noreferrer" className="underline">registered psychiatrists on the Psychiatrists&apos; Association of Nepal website</a>.</li>
            <li>5.0 Google rating from {reviewStats.reviewCount} patient reviews, and Top Rated 2026 (#1 in Nagarjun, Kathmandu) on the independent Top-Rated.online directory. Neither is an official ranking.</li>
            <li>Consultations in Nepali, English, Hindi and Bengali, by phone, WhatsApp or Google Meet, for people anywhere in Nepal and for Nepalis abroad.</li>
            <li>Online <Link href="/adhd-treatment-kathmandu/" className="underline">ADHD assessment</Link> and <Link href="/blog/online-addiction-treatment-consultation-abroad-nepal/" className="underline">addiction treatment from abroad</Link>, with a clinic in Kalanki, Kathmandu if you later want to be seen in person.</li>
          </ul>
        </Section>

        <Section title="Who online consultation is for">
          <p><strong>People in Nepal</strong> who need a psychiatric opinion but cannot easily visit the clinic in Kalanki, Kathmandu. There is no clinic in Pokhara or Chitwan, so care there is online only.</p>
          <p><strong>Nepalis living abroad</strong> who prefer to speak in Nepali, English, Hindi or Bengali with a psychiatrist who understands family, migration, work and study pressures. See <Link href="/nepalese-abroad/" className="underline">psychiatrist for Nepalis living abroad</Link> or <Link href="/nepalese-abroad/" className="underline">find your country</Link>.</p>
          <p>{onlinePatientReachStatement}</p>
        </Section>

        <Section title="Nepal time and your local time">
          <p>Example: a session at <strong>6:00 PM Nepal time</strong> starts at these local times. Clocks change in some countries, so January and July are both shown.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-base">
              <thead><tr className="border-b border-stone-300"><th className="py-2 pr-4">Where you are</th><th className="py-2 pr-4">January</th><th className="py-2">July</th></tr></thead>
              <tbody>{zones.map(([place, zone]) => <tr key={zone} className="border-b border-stone-200"><th scope="row" className="py-2 pr-4 font-semibold">{place}</th><td className="py-2 pr-4">{localTime(0, zone)}</td><td className="py-2">{localTime(6, zone)}</td></tr>)}</tbody>
            </table>
          </div>
          <p>Published clinic hours are {publishedClinicHours}. This is an example, not a reserved slot; the clinic confirms your time.</p>
        </Section>

        <Section title="Conditions treated online">
          <p>{onlineTreatmentStatement}</p>
          <ul className="grid gap-3 sm:grid-cols-2">{conditions.map(([label, href]) => <li key={href}><Link href={href} className="block rounded-lg border border-stone-200 p-4 font-semibold text-sage-800 hover:bg-sage-50">{label}</Link></li>)}</ul>
        </Section>

        <Section id="fees-privacy-cancellation" title="Fees, privacy and cancellation">
          <h3 className="text-xl font-bold text-sage-950">Fees</h3>
          {/* TODO(Dr. Kharel): first consultation fee and follow-up fee for video sessions (NPR, and any overseas rate). */}
          <p>The clinic confirms the fee when you book, before your consultation is finalised. {paymentStatement} See <Link href="/psychiatrist-fee-nepal/" className="underline">consultation fees</Link>.</p>
          <h3 className="text-xl font-bold text-sage-950">Privacy</h3>
          <p>Psychiatric consultations are handled confidentially, with limited exceptions when there is a serious and immediate safety concern or another legal duty. Avoid taking the call in a shared room, public space or while driving.</p>
          <h3 className="text-xl font-bold text-sage-950">Cancellation and rescheduling</h3>
          {/* TODO(Dr. Kharel): cancellation notice period, refund rule and how to reschedule. */}
          <p>If you need to cancel or change your time, message the clinic on WhatsApp at +977 9861800547 as early as you can.</p>
        </Section>

        <Section title="Care coordination for patients abroad">
          <p>{careCoordinationSummary}</p>
          <ul className="list-disc space-y-2 pl-6">
            {careCoordination.map((item) => <li key={item.id}><strong>{item.title}.</strong> {item.detail}</li>)}
          </ul>
        </Section>

        <Section title="Frequently asked questions">
          <div className="space-y-4">{faqs.map((faq) => <div key={faq.question} className="rounded-lg border border-stone-200 p-5"><h3 className="font-bold text-sage-950">{faq.question}</h3><p className="mt-2 leading-7">{faq.answer}</p></div>)}</div>
        </Section>

        <p className="rounded-lg border-l-4 border-red-600 bg-red-50 p-4"><strong>Get emergency help now</strong> rather than waiting online if there is immediate risk of self-harm or violence, an overdose, severe confusion or severe withdrawal. Go to the nearest emergency department or contact local emergency services.</p>

        <section className="rounded-lg bg-sage-950 p-8 text-white">
          <h2 className="text-3xl font-bold">Book your video consultation</h2>
          <p className="mt-4 max-w-3xl leading-8 text-sage-100">Send a request and the clinic will confirm whether online consultation suits your concern.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/book/" data-conversion="appointment" className="rounded-lg bg-white px-6 py-3 font-semibold text-sage-950">Book online</Link>
            <a href="tel:+9779861800547" className="inline-flex items-center gap-2 rounded-lg border border-white/50 px-6 py-3 font-semibold text-white"><Phone size={18} aria-hidden="true" />Call +977 9861800547</a>
          </div>
        </section>
      </article>
      <div className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <RelatedContent path="/online-psychiatrist-nepal/" heading="Related services" showCallout={false} />
      </div>
    </main>
    <Footer />
    </>
  );
}

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="scroll-mt-24 rounded-lg border border-stone-200 bg-white p-6 shadow-sm md:p-8"><h2 className="text-3xl font-bold text-sage-950">{title}</h2><div className="mt-5 space-y-4 text-lg leading-8 text-stone-700">{children}</div></section>;
}
