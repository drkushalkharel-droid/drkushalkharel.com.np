"use client";

import { useState } from "react";
import PlanOutput from "./PlanOutput";

const fields = [
  { id: "situation", title: "1. What happened?", ne: "के भयो?", help: "Where were you, who was there, what was going on? Facts only.", rows: 3 },
  { id: "feeling", title: "2. What did you feel?", ne: "के महसुस भयो?", help: "One or two words, such as anxious, sad, ashamed, angry.", rows: 1 },
  { id: "thought", title: "3. What thought went through your mind?", ne: "के कुरा मनमा आयो?", help: "The exact words, such as \"I will fail\" or \"nobody cares\".", rows: 2 },
  { id: "for", title: "4. Facts that support the thought", ne: "यो विचारको पक्षमा तथ्य", help: "What actually happened that suggests it is true?", rows: 3 },
  { id: "against", title: "5. Facts that do not fit the thought", ne: "यो विचारको विपक्षमा तथ्य", help: "What would you tell a friend with the same thought? Has anything gone differently before?", rows: 3 },
  { id: "balanced", title: "6. A more balanced thought", ne: "सन्तुलित विचार", help: "A fairer sentence that takes both sides into account. It does not have to be cheerful, only accurate.", rows: 2 },
];

const fieldsNe = [
  { id: "situation", title: "१. के भयो?", help: "कहाँ हुनुहुन्थ्यो, को थियो, के भइरहेको थियो? तथ्य मात्र।", rows: 3 },
  { id: "feeling", title: "२. के महसुस भयो?", help: "एक-दुई शब्द, जस्तै चिन्तित, उदास, लज्जित, रिसाएको।", rows: 1 },
  { id: "thought", title: "३. मनमा कुन विचार आयो?", help: "ठ्याक्कै शब्दहरू, जस्तै \"म असफल हुन्छु\" वा \"कसैलाई वास्ता छैन\"।", rows: 2 },
  { id: "for", title: "४. यो विचारको पक्षमा तथ्य", help: "वास्तवमा के भयो जसले यो सत्य हो भन्ने देखाउँछ?", rows: 3 },
  { id: "against", title: "५. यो विचारसँग नमिल्ने तथ्य", help: "यस्तै विचार भएको साथीलाई के भन्नुहुन्थ्यो? पहिले कुनै कुरा फरक भएको छ?", rows: 3 },
  { id: "balanced", title: "६. अलि सन्तुलित विचार", help: "दुवै पक्ष हेरेर एउटा निष्पक्ष वाक्य। उत्साहजनक हुनै पर्दैन, सही हुनुपर्छ।", rows: 2 },
];

export default function ThoughtRecord({ lang = "en" }: { lang?: "en" | "ne" }) {
  const isNe = lang === "ne";
  const [v, setV] = useState<Record<string, string>>({});
  const [before, setBefore] = useState(70);
  const [after, setAfter] = useState(50);
  const set = (id: string, s: string) => setV({ ...v, [id]: s });

  const list = isNe ? fieldsNe.map((f) => ({ ...f, ne: "" })) : fields;
  const slider = (label: string, ne: string, value: number, on: (n: number) => void, id: string) => (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <label htmlFor={id} className="block text-lg font-bold">{label}: <span className="tabular-nums">{value}</span> / 100</label>
      {!isNe && <span lang="ne" className="block text-sage-800">{ne}</span>}
      <input id={id} type="range" min={0} max={100} step={5} value={value} onChange={(e) => on(Number(e.target.value))} className="mt-3 h-8 w-full" />
      <span className="flex justify-between text-sm text-stone-600"><span>{isNe ? "० केही छैन" : "0 none"}</span><span>{isNe ? "१०० सबैभन्दा नराम्रो" : "100 the worst"}</span></span>
    </div>
  );

  return (
    <>
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        {list.map((f) => (
          <div key={f.id} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <label htmlFor={`tr-${f.id}`} className="block text-lg font-bold">{f.title}</label>
            {!isNe && <span lang="ne" className="block text-sage-800">{f.ne}</span>}
            <span className="mt-1 block text-sm text-stone-600">{f.help}</span>
            <textarea id={`tr-${f.id}`} rows={f.rows} value={v[f.id] ?? ""} onChange={(e) => set(f.id, e.target.value)} className="mt-3 w-full rounded-lg border border-stone-300 p-3 text-base" />
            {f.id === "feeling" && <div className="mt-4">{slider(isNe ? "० देखि १०० मा कति तीव्र?" : "How strong, from 0 to 100?", "कति तीव्र?", before, setBefore, "tr-before")}</div>}
          </div>
        ))}
        {slider(isNe ? "अहिले भावना कति तीव्र छ?" : "How strong is the feeling now?", "अहिले कति तीव्र?", after, setAfter, "tr-after")}
      </form>
      <PlanOutput
        heading={isNe ? "मेरो विचार लेखा" : "My thought record"}
        filename="my-thought-record"
        lang={lang}
        lines={[
          ...list.map((f) => ({ label: f.title, value: f.id === "feeling" && v.feeling ? `${v.feeling} (${before}/100)` : v[f.id] ?? "" })),
          { label: isNe ? "पछि भावनाको तीव्रता" : "Feeling strength after", value: v.balanced ? `${after}/100` : "" },
        ]}
      />
    </>
  );
}
