import Link from "next/link";
import { onlinePatientReachStatement } from "../data/onlineCare";

// Shown on condition and treatment pages. Every point must be a fact that can be checked.
export default function WhyDrKharel({ topic }: { topic?: string }) {
  return (
    <section id="why-dr-kharel" className="rounded-lg border border-sage-200 bg-sage-50 p-6 leading-7 shadow-sm md:p-8">
      <h2 className="text-2xl font-bold text-sage-950">
        Your psychiatrist{topic ? ` for ${topic}` : ""}: Dr. Kushal Kharel
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700">
        <li><strong>Psychiatrist and certified CBT therapist:</strong> diagnosis, therapy and, when needed, medicine from the same doctor.</li>
        <li><strong>Active clinician:</strong> MD Psychiatry, registered with the Nepal Medical Council (No. 27199), seeing patients seven days a week.</li>
        <li><strong>Experience across borders:</strong> {onlinePatientReachStatement} This includes Nepalis living abroad.</li>
        <li><strong>Clinic founder:</strong> founder of Kathmandu Mental Health Clinic, with care in person and online in Nepali, English, Hindi and Bengali.</li>
      </ul>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-sage-700">
        <Link href="/about/" className="underline">About Dr. Kharel</Link>
        <Link href="/appointment/" className="underline">Book an appointment</Link>
      </p>
    </section>
  );
}
