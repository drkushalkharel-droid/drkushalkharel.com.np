"use client";

import { useState } from "react";
import PlanOutput from "./PlanOutput";

const sections = [
  { id: "signs", title: "1. My warning signs", ne: "मेरा चेतावनीका सङ्केत", help: "Thoughts, moods or situations that tell me a crisis may be starting.", ph: "e.g. not sleeping, staying alone, thinking I am a burden", def: "" },
  { id: "coping", title: "2. Things I can do on my own to calm down", ne: "आफैं गर्न सकिने कुरा", help: "Things that help me cope without contacting anyone.", ph: "e.g. breathing exercise, a walk, music, prayer", def: "" },
  { id: "places", title: "3. People and places that give me company", ne: "साथ दिने मान्छे र ठाउँ", help: "Somewhere or someone to be around, even if I do not talk about the crisis.", ph: "Name, phone, place", def: "" },
  { id: "people", title: "4. People I can ask for help", ne: "मदत माग्न सकिने मान्छे", help: "Two or three trusted people. Ask them beforehand if they are willing.", ph: "Name and phone number", def: "" },
  { id: "pros", title: "5. Professionals and services to contact", ne: "सम्पर्क गर्ने डाक्टर र सेवा", help: "My doctor or clinic, and the emergency options.", ph: "", def: "National Suicide Prevention Helpline: 1166 (free)\nNearest hospital emergency room: " },
  { id: "safe", title: "6. Making my surroundings safer", ne: "वरिपरि सुरक्षित बनाउने", help: "Ways to put distance between me and anything I could use to harm myself, for example giving medicines or pesticides to someone I trust to keep.", ph: "e.g. ask my brother to keep my tablets", def: "" },
  { id: "reason", title: "One reason for living", ne: "बाँच्नुका लागि एउटा कारण", help: "Something or someone that matters to me.", ph: "", def: "" },
];

const sectionsNe = [
  { id: "signs", title: "१. मेरा चेतावनीका सङ्केत", help: "संकट सुरु हुन लागेको जनाउ दिने विचार, मनस्थिति वा परिस्थिति।", ph: "जस्तै: निद्रा नलाग्नु, एक्लै बस्नु, म बोझ हुँ भन्ने सोच", def: "" },
  { id: "coping", title: "२. शान्त हुन आफैं गर्न सकिने कुरा", help: "कसैलाई सम्पर्क नगरी सामना गर्न मद्दत गर्ने कुरा।", ph: "जस्तै: सास फेर्ने अभ्यास, हिँड्न जाने, सङ्गीत, पूजा", def: "" },
  { id: "places", title: "३. साथ दिने मान्छे र ठाउँ", help: "संकटबारे नबोले पनि साथमा बस्न सकिने मान्छे वा ठाउँ।", ph: "नाम, फोन, ठाउँ", def: "" },
  { id: "people", title: "४. मदत माग्न सकिने मान्छे", help: "विश्वासिला दुई-तीन जना। पहिले नै तयार छन् कि सोध्नुहोस्।", ph: "नाम र फोन नम्बर", def: "" },
  { id: "pros", title: "५. सम्पर्क गर्ने डाक्टर र सेवा", help: "मेरो डाक्टर वा क्लिनिक, र आपत्कालीन विकल्प।", ph: "", def: "राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन: 1166 (निःशुल्क)\nनजिकको अस्पतालको आकस्मिक कक्ष: " },
  { id: "safe", title: "६. वरिपरि सुरक्षित बनाउने", help: "आफूलाई हानि गर्न प्रयोग हुन सक्ने कुरा टाढा राख्ने उपाय, जस्तै औषधि वा विषादी विश्वासिलो मान्छेलाई राख्न दिने।", ph: "जस्तै: मेरा चक्की दाइलाई राख्न भन्ने", def: "" },
  { id: "reason", title: "बाँच्नुका लागि एउटा कारण", help: "मेरा लागि महत्त्वपूर्ण कुनै कुरा वा मान्छे।", ph: "", def: "" },
];

export default function SafetyPlan({ lang = "en" }: { lang?: "en" | "ne" }) {
  const isNe = lang === "ne";
  const list = isNe ? sectionsNe : sections;
  const [v, setV] = useState<Record<string, string>>(() => Object.fromEntries(sections.map((s) => [s.id, isNe ? sectionsNe.find((n) => n.id === s.id)!.def : s.def])));
  return (
    <>
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        {list.map((s) => (
          <div key={s.id} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <label htmlFor={`sp-${s.id}`} className="block text-lg font-bold">{s.title}</label>
            {!isNe && <span lang="ne" className="block text-sage-800">{(s as (typeof sections)[number]).ne}</span>}
            <span className="mt-1 block text-sm text-stone-600">{s.help}</span>
            <textarea
              id={`sp-${s.id}`}
              rows={4}
              value={v[s.id]}
              placeholder={s.ph}
              onChange={(e) => setV({ ...v, [s.id]: e.target.value })}
              className="mt-3 w-full rounded-lg border border-stone-300 p-3 text-base"
            />
          </div>
        ))}
      </form>
      <PlanOutput
        heading={isNe ? "मेरो सुरक्षा योजना" : "My safety plan"}
        filename="my-safety-plan"
        lang={lang}
        lines={list.map((s) => ({ label: s.title, value: v[s.id] }))}
      />
    </>
  );
}
