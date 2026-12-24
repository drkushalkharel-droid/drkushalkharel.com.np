import Link from "next/link";
import { Check, Clock3, CreditCard, Languages, ShieldCheck, Users, Video, Zap } from "lucide-react";
import { careCoordination, careCoordinationHeading, careCoordinationSummary, conditionsTreated, consultantTitle, onlinePatientReachStatement, onlineTreatmentStatement, onlineTreatments, type OnlineFaq } from "../data/onlineCare";

// Name line shown above the H1 on every abroad page, so the role and the
// service are attached to the doctor's name.
export function NameLine() {
  return (
    <p className="mt-8 text-sm font-semibold uppercase tracking-[3px] text-sage-700">
      {`Dr. Kushal Kharel | ${consultantTitle} & Online Therapy`}
    </p>
  );
}

// The "what Dr. Kushal treats" list shown in the intro of every abroad page.
export function TreatedList() {
  return (
    <div className="mt-8 max-w-3xl">
      <h2 className="text-lg font-bold text-stone-950">
        What Dr. Kushal Kharel treats for Nepalis abroad
      </h2>
      <p className="mt-3 leading-7 text-stone-700">{onlineTreatmentStatement}</p>
      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {conditionsTreated.map((item) => (
          <li key={item} className="flex items-start gap-2 leading-7 text-stone-700">
            <Check size={18} className="mt-1 shrink-0 text-sage-700" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Small row of facts shown under the hero on every online-care page.
export function OnlineFactsRow() {
  const facts = [
    { icon: Video, label: "Google Meet or WhatsApp video call" },
    { icon: Languages, label: "Nepali or English" },
    { icon: Clock3, label: "Arranged around your time zone and work shift" },
    { icon: Zap, label: "Same-day consultation for urgent needs" },
    { icon: ShieldCheck, label: "Private and confidential" },
    { icon: CreditCard, label: "Pay by card or bank transfer" },
  ];

  return (
    <>
      <ul className="mt-8 flex flex-wrap gap-3">
        {facts.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-4 py-2 text-sm font-semibold text-sage-900"
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
      <OnlinePatientStat />
    </>
  );
}

export function OnlinePatientStat() {
  return (
    <div className="mt-5 rounded-lg border border-sage-200 bg-sage-50 p-4 text-sage-950">
      <p className="flex items-start gap-3 leading-7">
        <Users size={20} className="mt-1 shrink-0 text-sage-700" aria-hidden="true" />
        <span>
          <strong>{onlinePatientReachStatement}</strong>{" "}
          <Link href="/online-psychiatrist-nepal/#video-consultations" className="font-semibold text-sage-800 underline">
            See how video consultations work.
          </Link>
        </span>
      </p>
    </div>
  );
}

// The four conditions Dr. Kushal treats by video, each with the approach used.
export function OnlineTreatmentCards({
  id,
  heading,
  intro,
}: {
  id?: string;
  heading: string;
  intro?: string;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
      <h2 className="text-3xl font-bold text-stone-950">{heading}</h2>
      {intro && <p className="mt-4 max-w-3xl leading-8 text-stone-600">{intro}</p>}
      <p className="mt-4 max-w-3xl leading-8 text-stone-600">{onlineTreatmentStatement}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {onlineTreatments.map((item) => (
          <div
            key={item.id}
            className="flex flex-col rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-semibold uppercase tracking-[2px] text-sage-700">
              {item.condition}
            </p>
            <h3 className="mt-3 text-2xl font-bold text-stone-950">{item.approach}</h3>
            <p className="mt-3 flex-1 leading-7 text-stone-600">{item.detail}</p>
            <Link href={item.href} className="mt-5 font-semibold text-sage-700 underline">
              {item.linkLabel}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: OnlineFaq[] }) {
  return (
    <div className="mt-8 space-y-5">
      {faqs.map((faq) => (
        <div key={faq.question} className="rounded-lg border border-stone-200 p-5">
          <h3 className="font-bold text-sage-950">{faq.question}</h3>
          <p className="mt-2 leading-7 text-stone-700">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}

// The six ways Dr. Kushal coordinates care for patients abroad (free intro call,
// GP, overseas psychiatrist, family in Nepal and abroad, medicine by courier).
export function CareCoordination({ place, className = "", compact = false }: { place?: string; className?: string; compact?: boolean }) {
  if (compact) {
    return (
      <section id="care-coordination" className={`scroll-mt-24 ${className}`}>
        <h2 className="text-3xl font-bold text-stone-950">{place ? `Care coordination for patients in ${place}` : "Care coordination"}</h2>
        <p className="mt-4 max-w-3xl leading-8 text-stone-600">
          Dr. Kushal coordinates with your GP, writes a psychiatric assessment for a local psychiatrist when needed, works with family in Nepal or abroad with your consent, and arranges medicine by parcel or courier as per the rules of your country. A free 15-minute briefing call is available before you book.{" "}
          <Link href="/psychiatrist-for-nepalis-abroad/#care-coordination" className="font-semibold text-sage-800 underline">How care coordination works</Link>.
        </p>
      </section>
    );
  }
  return (
    <section id="care-coordination" className={`scroll-mt-24 ${className}`}>
      <h2 className="text-3xl font-bold text-stone-950">
        {place ? `${careCoordinationHeading}, for patients in ${place}` : careCoordinationHeading}
      </h2>
      <p className="mt-4 max-w-3xl leading-8 text-stone-600">{careCoordinationSummary}</p>
      <ol className="mt-8 grid gap-5 md:grid-cols-2">
        {careCoordination.map((item, index) => (
          <li key={item.id} className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[2px] text-sage-700">Step {index + 1}</p>
            <h3 className="mt-2 text-xl font-bold text-stone-950">{item.title}</h3>
            <p className="mt-3 leading-7 text-stone-600">{item.detail}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 leading-7 text-stone-600">
        Start with the free 15-minute call: message the clinic on{" "}
        <a href="https://wa.me/9779861800547" className="font-semibold text-sage-800 underline">WhatsApp</a> or call{" "}
        <a href="tel:+9779861800547" className="font-semibold text-sage-800 underline">+977 9861800547</a>. Read more about{" "}
        <Link href="/blog/sending-psychiatric-medications-abroad-nepal/" className="font-semibold text-sage-800 underline">sending medication abroad</Link>{" "}
        and{" "}
        <Link href="/psychiatric-care-for-family-in-nepal/" className="font-semibold text-sage-800 underline">care for family in Nepal</Link>.
      </p>
    </section>
  );
}
