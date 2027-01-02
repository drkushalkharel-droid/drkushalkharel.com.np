// What people often say at a first visit, in English and Nepali, as reported by Dr. Kharel.
const concerns = [
  { en: "“I feel sad” or “I feel low.”", ne: "“मलाई दुखी लाग्छ” वा “मन एकदम खिन्न छ।”" },
  { en: "“I feel anxious.”", ne: "“मलाई चिन्ता र डर लागिरहन्छ।”" },
  { en: "“My sleep is disturbed.”", ne: "“राम्रोसँग निद्रा लाग्दैन।”" },
  { en: "“I have thoughts of suicide.”", ne: "“मलाई आत्महत्याका विचार आउँछन्।”" },
];

export default function PatientWords() {
  return (
    <section aria-labelledby="patient-words" className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
      <h2 id="patient-words" className="text-3xl font-bold text-stone-950">What people often tell me</h2>
      <p lang="ne" className="mt-2 text-lg text-stone-600">धेरैले भेटमा यस्तो भन्नुहुन्छ</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {concerns.map((concern) => (
          <li key={concern.en} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
            <p className="font-semibold text-stone-900">{concern.en}</p>
            <p lang="ne" className="mt-2 leading-8 text-stone-700">{concern.ne}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 leading-7 text-stone-700">You do not need the right words. Start with whatever you are feeling, in Nepali, English, Hindi or Bengali.</p>
      <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-5 leading-7 text-stone-800">
        <p>
          <strong>Thinking of suicide? Do not wait for an appointment.</strong> Call the national helpline{" "}
          <a href="tel:1166" className="font-semibold underline">1166</a> or go to the nearest hospital emergency department.
        </p>
        <p lang="ne" className="mt-2 leading-8">
          <strong>आत्महत्याको विचार आएमा अपोइन्टमेन्ट नपर्खनुहोस्।</strong> राष्ट्रिय हेल्पलाइन ११६६ मा फोन गर्नुहोस् वा नजिकको अस्पतालको आकस्मिक कक्षमा जानुहोस्।
        </p>
      </div>
    </section>
  );
}
