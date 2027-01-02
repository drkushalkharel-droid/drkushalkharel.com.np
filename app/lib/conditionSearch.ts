// Matching for the condition finder. Used on the English and Nepali condition pages.
// TODO(Dr. Kharel): review the crisis phrases and the Nepali everyday words.

export type FinderCondition = { slug: string; title: string; category: string; blurb: string; symptoms: string[] };

// Any of these shows the helpline and suicide guide instead of ordinary matches.
const CRISIS: RegExp[] = [
  /suicid|kill(ing)?\s*my\s*self|end(ing)?\s+(my|this)\s+(own\s+)?life|take\s+my\s+(own\s+)?life/i,
  /(want(ing)?\s+to|wanna)\s+die|wish\s+i\s+(was|were)\s+dead|better\s+off\s+dead|no\s+reason\s+to\s+live/i,
  /(don'?t|do\s+not)\s+want\s+to\s+(live|be\s+alive)|self[\s-]*harm|(hurt|harm|cut)(ting|ing)?\s+my\s*self|overdose|hang(ing)?\s+my\s*self/i,
  /आत्महत्या|आत्मघात|मर्न\s*मन|मर्ने\s*(सोच|विचार|मन)|मर्न\s*चाह|मरूँ\s*जस्तो/,
  /बाँच्न\s*(मन\s*)?(छैन|लागेन|लाग्दैन|चाहन्न)|आफूलाई\s*(चोट|हानि)|झुन्डि|ज्यान\s*(फाल|दिन)|विष\s*(खा|पिउ|पिए)/,
  /a+tma\s*hatya|marn[ae]\s*man|ba+chna\s*man\s*(chaina|lag)/i,
];

export function isCrisis(query: string) {
  return CRISIS.some((re) => re.test(query));
}

const STOP = new Set(["the", "and", "for", "with", "that", "have", "has", "can", "not", "feel", "feeling", "i", "my", "me", "am", "is", "a", "to", "of", "in", "it", "so", "very", "much", "get", "getting", "cannot", "can't", "too", "also", "been", "but", "are", "was", "when", "what"]);

// Everyday words people type, mapped to the clinical words used in the guides.
const SYNONYMS: Record<string, string[]> = {
  low: ["depress"], sad: ["depress"], sadness: ["depress"], hopeless: ["depress"],
  voices: ["hallucinat"], drinking: ["alcohol"], drunk: ["alcohol"], sleep: ["insomnia", "sleep"], sleepless: ["insomnia"],
  worry: ["anxiety", "worry"], nervous: ["anxiety"], scared: ["anxiety", "fear"], panic: ["panic"],
  focus: ["attention", "adhd"], hyper: ["hyperactiv"], stress: ["stress"], angry: ["anger", "irritab"], trauma: ["trauma", "ptsd"],
  smoking: ["nicotine", "tobacco"], gambling: ["gambling"], phone: ["internet", "gaming"], forgetful: ["memory", "forget", "dementia"],
  // Nepali typed in English letters
  nindra: ["insomnia", "sleep"], nidra: ["insomnia", "sleep"], chinta: ["anxiety", "worry"], udas: ["depress"], dikka: ["depress"],
  raksi: ["alcohol"], ris: ["anger", "irritab"], dar: ["fear", "phobia"], tanab: ["stress"],
};

const NEPALI: [RegExp, string[]][] = [
  [/निद्रा|निन्द|सुत्न/, ["insomnia", "sleep"]],
  [/चिन्ता|पिर|छटपटी/, ["anxiety", "worry"]],
  [/तनाव|टेन्सन|टेन्शन/, ["stress", "anxiety"]],
  [/डर/, ["fear", "phobia", "anxiety"]],
  [/घबरा|मुटु/, ["panic"]],
  [/उदास|दिक्क|निराश|डिप्रेस|मन\s*नलाग|मन\s*लाग्दैन/, ["depress"]],
  [/रक्सी|मदिरा|जाँड/, ["alcohol"]],
  [/चुरोट|सुर्ती|खैनी/, ["nicotine", "tobacco"]],
  [/गाँजा/, ["cannabis"]],
  [/आवाज\s*सुन/, ["hallucinat", "voices"]],
  [/शंका|शङ्का/, ["delusion", "suspicio"]],
  [/बिर्स/, ["memory", "forget", "dementia"]],
  [/रिस|झर्को/, ["anger", "irritab"]],
  [/धोइरह|सफाइ|दोहोर्/, ["obsess", "compuls"]],
  [/ध्यान|चकचक/, ["attention", "adhd", "hyperactiv"]],
  [/मोबाइल|गेम|इन्टरनेट/, ["internet", "gaming"]],
  [/जुवा/, ["gambling"]],
  [/खाना/, ["eating", "food"]],
  [/शीघ्रपतन|छिटो\s*स्खलन/, ["premature ejaculation"]],
  [/उत्थान|यौन\s*कमजोरी/, ["erectile"]],
  [/टाउको/, ["headache", "migraine"]],
  [/मुड/, ["mood"]],
];

function tokens(query: string) {
  const text = query.toLowerCase();
  const english = text.split(/[^a-z]+/).filter((w) => w.length > 1 && !STOP.has(w)).flatMap((w) => [...(w.length > 2 ? [w] : []), ...(SYNONYMS[w] ?? [])]);
  const nepali = NEPALI.filter(([re]) => re.test(text)).flatMap(([, words]) => words);
  const devanagari = text.split(/[\s,।?!.]+/).filter((w) => /[ऀ-ॿ]{3,}/.test(w));
  return Array.from(new Set([...english, ...nepali, ...devanagari]));
}

export function findConditions(items: FinderCondition[], query: string) {
  const words = tokens(query);
  if (words.length === 0) return [];
  return items
    .map((c) => {
      const title = c.title.toLowerCase();
      const symptoms = c.symptoms.join(" ").toLowerCase();
      const blurb = c.blurb.toLowerCase();
      let score = 0;
      for (const w of words) {
        // \b only understands English letters, so Nepali words match anywhere.
        const re = new RegExp(/^[a-z]/.test(w) ? `\\b${w}` : w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
        if (re.test(title)) score += 4;
        if (re.test(symptoms)) score += 3;
        if (re.test(blurb)) score += 1;
      }
      return { c, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((r) => r.c);
}
