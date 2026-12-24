import { getCondition, conditionCategories } from "./conditions";
import { nepaliConditionsA } from "./nepaliConditionsA";
import { nepaliConditionsB } from "./nepaliConditionsB";
import { nepaliConditionsC } from "./nepaliConditionsC";

// Short patient-language Nepali summaries of the /conditions/ pages.
// TODO(Dr. Kharel): review the Nepali text.
export type NepaliCondition = {
  enSlug: string;
  slug: string;
  title: string;
  quick: string;
  signs: string[];
  see: string;
  treat: string;
  faqs: [string, string][];
};

export const nepaliConditions: NepaliCondition[] = [...nepaliConditionsA, ...nepaliConditionsB, ...nepaliConditionsC];

export const nepaliCategoryLabels: Record<string, string> = {
  "Anxiety Disorders": "चिन्ता रोग",
  "Obsessive-Compulsive and Related Disorders": "OCD र सम्बन्धित रोग",
  "Depressive Disorders": "डिप्रेसन र उदासीका रोग",
  "Suicide Prevention and Crisis Support": "आत्महत्या रोकथाम र संकटमा सहयोग",
  "Bipolar and Related Disorders": "बाइपोलार र मुडका रोग",
  "Psychotic Disorders": "साइकोसिसका रोग",
  "Trauma and Stressor-Related Disorders": "आघात र तनावसँग जोडिएका रोग",
  "Dissociative Disorders": "डिसोसिएटिभ (अलगावका) रोग",
  "Neurodevelopmental Disorders": "बाल विकाससँग जोडिएका रोग",
  "Personality Disorders": "पर्सनालिटी (व्यक्तित्व) रोग",
  "Disruptive, Impulse-Control, and Conduct Disorders": "रिस, आवेग र आचरणका समस्या",
  "Sleep-Wake Disorders": "निद्राका समस्या",
  "Substance Use and Addictive Disorders": "लत र नशाका रोग",
  "Neurocognitive Disorders": "स्मृति र सोचाइका रोग",
  "Eating Disorders": "खानपानका रोग",
  "Somatic Symptom and Related Disorders": "शारीरिक लक्षणसँग जोडिएका रोग",
  "Sexual Dysfunctions": "यौन स्वास्थ्यका समस्या",
  "Headache Disorders": "टाउको दुखाइका रोग",
  "Psychiatric Emergencies": "मनोचिकित्सकीय आपत्कालीन अवस्था",
};

export function nepaliCategoryOf(c: NepaliCondition): string {
  const en = getCondition(c.enSlug)?.category ?? "";
  return nepaliCategoryLabels[en] ?? en;
}

export function getNepaliCondition(slug: string): NepaliCondition | undefined {
  return nepaliConditions.find((c) => c.slug === slug);
}

export function getNepaliConditionsByCategory() {
  return conditionCategories
    .map((category) => ({
      category,
      label: nepaliCategoryLabels[category] ?? category,
      items: nepaliConditions.filter((c) => getCondition(c.enSlug)?.category === category),
    }))
    .filter((g) => g.items.length > 0);
}

const DOCTOR_LINE = " डा. कुशल खरेलबाट।";

export function nepaliConditionMetaTitle(c: NepaliCondition): string {
  let t = c.title;
  if ([...t].length > 47) t = t.replace(/\s*\(.*?\)\s*/g, " ").trim();
  if ([...t].length > 47) t = [...t].slice(0, 47).join("").trim();
  return t;
}

export function nepaliConditionMetaDescription(c: NepaliCondition): string {
  let d = c.quick;
  if ([...d].length < 120) d = `${d}${DOCTOR_LINE}`;
  if ([...d].length < 120) d = `${d} लक्षण, कहिले डाक्टर देखाउने र उपचारबारे सरल जानकारी।`;
  if ([...d].length > 155) {
    const cut = [...d].slice(0, 154).join("");
    const sp = cut.lastIndexOf(" ");
    d = `${cut.slice(0, sp > 100 ? sp : cut.length).replace(/[,।\s]+$/, "")}…`;
  }
  return d;
}
