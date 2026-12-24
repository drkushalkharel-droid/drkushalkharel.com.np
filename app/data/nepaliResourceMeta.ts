// Search-result titles and descriptions for the Nepali resource pages. The root layout
// adds " | Dr. Kharel", so a title here is only the part before it (at most 47 characters).
// Descriptions are 120-155 characters; short page descriptions get the doctor line appended.

export const nepaliResourceMetaTitle: Record<string, string> = {
  "adhd-ko-stimulant-ausadhi-margadarshan": "ADHD को उत्तेजक औषधि: मार्गदर्शन",
  "antidepressant-ausadhi-margadarshan": "एन्टिडिप्रेसेन्ट (SSRI/SNRI) औषधि: मार्गदर्शन",
  "antipsychotic-ausadhi-margadarshan": "एन्टिसाइकोटिक औषधि: मार्गदर्शन",
  "benzodiazepine-ausadhi-margadarshan": "बेन्जोडाइजेपाइन चक्की: मार्गदर्शन",
  "bipolar-rog-jankari-patra": "बाइपोलार रोग: जानकारी पत्र",
  "bipolar-rog-parivar-margadarshan": "बाइपोलार: परिवारका लागि मार्गदर्शन",
  "depression-parivar-margadarshan": "डिप्रेसन: परिवारका लागि मार्गदर्शन",
  "hekchahar-garne-ko-aaphno-khayal": "स्याहारकर्ताले आफ्नो पनि ख्याल गर्ने",
  "mood-stabilizer-ausadhi-margadarshan": "मुड स्टेबिलाइजर औषधि: मार्गदर्शन",
  "ocd-jankari-patra": "OCD: बिरामीका लागि जानकारी पत्र",
  "panic-attack-sambhalne-tarika": "पानिक अट्याक आउँदा के गर्ने",
  "panic-disorder-jankari-patra": "पानिक डिसअर्डर: जानकारी पत्र",
  "raksi-ko-lat-jankari-patra": "रक्सीको लत: बिरामीका लागि जानकारी पत्र",
  "raksi-ko-lat-parivar-margadarshan": "रक्सीको लत: परिवारका लागि मार्गदर्शन",
  "ramro-nidra-ko-bani-sleep-hygiene": "राम्रो निद्राका बानी (Sleep Hygiene)",
  "samanyikrit-chinta-rog-jankari-patra": "सामान्यीकृत चिन्ता रोग (GAD): जानकारी पत्र",
  "schizophrenia-jankari-patra": "स्किजोफ्रेनिया: जानकारी पत्र",
  "schizophrenia-parivar-margadarshan": "स्किजोफ्रेनिया: परिवारका लागि मार्गदर्शन",
};

export const nepaliResourceMetaDescription: Record<string, string> = {
  "ocd-jankari-patra": "चिन्ता ल्याउने अनिच्छित विचार (obsession) र तिनलाई क्षणभर शान्त पार्ने दोहोरिने अनुष्ठान (compulsion)। ERP थेरापी र औषधिले राम्रो गर्छ।",
  "antidepressant-ausadhi-margadarshan": "SSRI र SNRI एन्टिडिप्रेसेन्टले कसरी काम गर्छन्, सामान्य साइड इफेक्ट र उपचारमा के आशा गर्ने। मात्रा र योजना चिकित्सकले तय गर्छन्।",
  "schizophrenia-jankari-patra": "नभएका आवाज सुन्ने, गलत विश्वास, अव्यवस्थित सोच र कम भावनात्मक अभिव्यक्ति भएको दीर्घकालीन रोग। आधुनिक उपचारले धेरैमा स्थिरता ल्याउँछ।",
  "adhd-ko-stimulant-ausadhi-margadarshan": "ADHD उपचारमा प्रयोग हुने उत्तेजक औषधिबारे सामान्य जानकारी: बालबालिका, किशोर र वयस्कमा सामान्य असर र चाहिने निगरानी। डा. कुशल खरेलबाट।",
  "chinta-sambhalne-coping-cards": "चिन्ता बढ्दा प्रयोग गर्ने ग्राउन्डिङ प्रविधि र सामना गर्ने वाक्यको सानो सेट, छापेर सन्दर्भ कार्डका रूपमा राख्न मिल्ने। डा. कुशल खरेलबाट।",
};

const DOCTOR_LINE = " काठमाडौँका मनोचिकित्सक डा. कुशल खरेलबाट।";

export function metaTitleFor(slug: string, fallback: string): string {
  return nepaliResourceMetaTitle[slug] ?? fallback;
}

export function metaDescriptionFor(slug: string, description: string): string {
  const override = nepaliResourceMetaDescription[slug];
  if (override) return override;
  return [...description].length < 120 ? `${description}${DOCTOR_LINE}` : description;
}
