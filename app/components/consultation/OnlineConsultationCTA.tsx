import Link from "next/link";

// One consultation block for every article, so wording and destinations stay the same.
export default function OnlineConsultationCTA({ topic, children }: { topic: string; children?: React.ReactNode }) {
  return (
    <aside aria-labelledby="consultation-cta" className="rounded-lg bg-sage-950 p-6 text-white md:p-8">
      <h2 id="consultation-cta" className="text-2xl font-bold">Looking for psychiatric consultation?</h2>
      <p className="mt-3 max-w-3xl leading-8 text-sage-100">
        If you would like to discuss concerns about {topic} with a psychiatrist, you can ask for a video consultation with Dr. Kushal Kharel, or be seen at the clinic in Kalanki, Kathmandu.
      </p>
      <div className="mt-5 flex flex-wrap gap-4">
        <Link href="/book/" className="rounded-lg bg-white px-6 py-3 font-semibold text-sage-950">Request a consultation</Link>
        <Link href="/online-psychiatrist-nepal/" className="rounded-lg border border-white/60 px-6 py-3 font-semibold text-white">How video consultation works</Link>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-sage-200">
        Whether video care is possible depends on where you are at the time of the appointment and the rules that apply there. It is not for emergencies.
      </p>
      {children}
    </aside>
  );
}
