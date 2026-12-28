import Link from "next/link";

const survey = "https://jnhrc.com.np/index.php/jnhrc/article/view/1389";

export default function KeyFacts() {
  return (
    <section aria-labelledby="key-facts" className="bg-white py-10">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <h2 id="key-facts" className="text-2xl font-bold text-stone-950">In short</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-stone-700">
          <li>Dr. Kharel is a psychiatrist in Kalanki, Kathmandu, for children, adults and older adults.</li>
          <li>You can be seen at the clinic or by video, including from outside Nepal.</li>
          <li>To book, <Link href="/book/" className="underline">use the booking page</Link>, call or send a WhatsApp message to +977 9861800547.</li>
          <li>
            You are not alone: about 1 in 10 adults in Nepal has had a mental disorder at some point, 4.3% had one
            at the time of the survey, and 4.2% had alcohol use disorder in the past year.
          </li>
        </ul>
        <p className="mt-3 text-sm text-stone-500">
          Source: <a href={survey} target="_blank" rel="noopener noreferrer" className="underline">National Mental Health Survey, Nepal, 2019–2020 (Journal of Nepal Health Research Council)</a>.
        </p>
      </div>
    </section>
  );
}
