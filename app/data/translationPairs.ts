// English <-> Nepali page pairs that are the same content in another language.
// This is the single source for hreflang: page <link rel="alternate"> tags and
// the sitemap's xhtml:link entries are both generated from it.
//
// Only list genuine equivalents. hreflang between pages that merely share a
// topic is misuse, and Google may ignore the whole cluster. The English page is
// always the x-default.
//
// Reviewed and deliberately NOT paired:
//   /counselling-in-nepal/ vs /knowledge/counselling-services-nepal/ - same topic,
//   but the Nepali page adds an overthinking section and drops the counselling-vs-
//   psychiatry comparison, so it is not an equivalent. Pair them if you make it one.

import { nepaliResources } from "./nepaliResources";
import { nepaliConditions } from "./nepaliConditions";
import { nepaliServices } from "./nepaliServices";
import { screeningTools } from "./screening";

const siteUrl = "https://drkushalkharel.com.np";

export type TranslationPair = { en: string; ne: string };

export const translationPairs: TranslationPair[] = [
  { en: "/nepalese-abroad/", ne: "/ne/bideshma-nepali/" },
  ...["gulf", "europe", "uk-ireland", "usa-canada", "australia-new-zealand", "east-asia", "southeast-asia", "south-asia"].map((slug) => ({
    en: `/nepalese-abroad/${slug}/`,
    ne: `/ne/bideshma-nepali/${slug}/`,
  })),
  { en: "/blog/clonazepam-dependence-treatment-nepal/", ne: "/knowledge/clonazepam-lat-kasari-chhudaune-nepal/" },
  { en: "/blog/alprazolam-dependence-treatment-nepal/", ne: "/knowledge/alprazolam-lat-kasari-chhudaune-nepal/" },
  { en: "/blog/roxy-oxycodone-addiction-treatment-nepal/", ne: "/knowledge/roxy-oxycodone-lat-kasari-chhudaune-nepal/" },
  { en: "/blog/tramadol-addiction-treatment-nepal/", ne: "/knowledge/tramadol-lat-kasari-chhudaune-nepal/" },
  { en: "/blog/opioid-heroin-brown-sugar-addiction-treatment-nepal/", ne: "/knowledge/brown-sugar-lat-kasari-chhudaune-nepal/" },
  { en: "/anxiety/", ne: "/anxiety/np/" },
  { en: "/blog/social-anxiety-treatment-nepal/", ne: "/knowledge/samajik-chinta-social-anxiety-lakshan-upchar-nepal/" },
  { en: "/blog/panic-attack-vs-heart-attack/", ne: "/knowledge/panic-attack-ki-heart-attack-pharak-nepal/" },
  { en: "/blog/generalized-anxiety-disorder-nepal/", ne: "/knowledge/samanyikrit-chinta-rog-gad-lakshan-upchar-nepal/" },
  { en: "/blog/overthinking-treatment-nepal/", ne: "/knowledge/dherai-sochne-overthinking-upchar-nepal/" },
  { en: "/blog/health-anxiety-treatment-nepal/", ne: "/knowledge/swasthya-chinta-health-anxiety-upchar-nepal/" },
  { en: "/blog/specific-phobias-treatment-nepal/", ne: "/knowledge/dar-phobia-lakshan-upchar-nepal/" },
  { en: "/blog/postpartum-depression-nepal/", ne: "/knowledge/sutkeri-pachhiko-depression-postpartum-nepal/" },
  { en: "/blog/bipolar-disorder-vs-depression/", ne: "/knowledge/bipolar-rog-ra-depression-ko-pharak-nepal/" },
  { en: "/blog/premenstrual-dysphoric-disorder-pmdd-nepal/", ne: "/knowledge/pmdd-pms-ko-pharak-masik-chakra-mood-nepal/" },
  { en: "/blog/postpartum-depression-in-fathers-nepal/", ne: "/knowledge/buba-ma-sutkeri-pachhiko-depression-nepal/" },
  { en: "/blog/postpartum-psychosis-nepal/", ne: "/knowledge/sutkeri-pachhiko-psychosis-aakasmik-awastha-nepal/" },
  { en: "/blog/depression-vs-normal-sadness/", ne: "/knowledge/udasi-ra-depression-ko-pharak-nepal/" },
  { en: "/blog/internet-gaming-addiction-nepal/", ne: "/knowledge/game-internet-lat-gaming-addiction-nepal/" },
  { en: "/blog/gutkha-tobacco-addiction-treatment-nepal/", ne: "/knowledge/gutkha-khaini-surti-lat-kasari-chhudaune-nepal/" },
  { en: "/blog/smoking-cessation-quit-smoking-nepal/", ne: "/knowledge/churot-dhumrapan-kasari-chhudaune-nepal/" },
  { en: "/blog/gambling-addiction-treatment-nepal/", ne: "/knowledge/juwa-gambling-addiction-lat-upchar-nepal/" },
  { en: "/blog/cannabis-substance-induced-psychosis-nepal/", ne: "/knowledge/ganja-lagu-padarth-psychosis-lakshan-nepal/" },
  { en: "/blog/father-drinks-too-much-help-nepal/", ne: "/knowledge/buba-dherai-rakshi-khancha-pariwarle-ke-garne-nepal/" },
  { en: "/blog/sleep-problems-and-mental-health/", ne: "/knowledge/nidra-samasya-ra-mansik-swasthya-nepal/" },
  { en: "/blog/insomnia-cbt-treatment-without-medication-nepal/", ne: "/knowledge/anidra-insomnia-cbt-i-aushadhi-bina-upchar-nepal/" },
  { en: "/blog/sleep-apnea-mental-health-nepal/", ne: "/knowledge/sleep-apnea-nidra-ma-sas-rokine-mansik-swasthya-nepal/" },
  { en: "/blog/stress-management-professionals-nepal/", ne: "/knowledge/kaam-ko-tanab-professional-stress-burnout-nepal/" },
  { en: "/blog/exam-stress-see-board-exams-nepal/", ne: "/knowledge/pariksha-ko-tanab-see-board-exam-chinta-nepal/" },
  { en: "/blog/stress-management-therapy-counseling-nepal/", ne: "/knowledge/tanab-vyavasthapan-counselling-therapy-nepal/" },
  { en: "/blog/workaholism-overwork-burnout-nepal/", ne: "/knowledge/kaam-ko-lat-workaholism-adhik-kaam-mansik-samasya-nepal/" },
  { en: "/blog/marriage-pressure-mental-health-nepal/", ne: "/knowledge/bibaha-ko-dabab-mansik-swasthya-nepal/" },
  { en: "/blog/joint-family-in-law-conflict-mental-health-nepal/", ne: "/knowledge/sanyukta-pariwar-sasu-sasura-dwanda-mansik-swasthya-nepal/" },
  { en: "/blog/divorce-separation-mental-health-impact-nepal/", ne: "/knowledge/sambandha-biccheda-divorce-mansik-swasthya-nepal/" },
  { en: "/blog/infertility-mental-health-emotional-toll-nepal/", ne: "/knowledge/santan-nahunu-infertility-mansik-swasthya-nepal/" },
  { en: "/blog/domestic-violence-mental-health-impact-nepal/", ne: "/knowledge/gharelu-hinsa-mansik-swasthya-asar-nepal/" },
  { en: "/blog/help-family-member-with-depression-nepal/", ne: "/knowledge/pariwarko-sadasya-lai-depression-bhayo-kasari-sahayog-garne-nepal/" },
  { en: "/blog/mental-health-nepali-migrant-workers/", ne: "/knowledge/bidesh-ma-kaam-garne-nepali-mansik-swasthya/" },
  { en: "/blog/mental-health-nepali-students-abroad/", ne: "/knowledge/bidesh-ma-padhne-nepali-bidyarthi-mansik-swasthya/" },
  { en: "/blog/elderly-loneliness-late-life-depression-nepal/", ne: "/knowledge/briddha-aamabuwa-ekalopan-late-life-depression-nepal/" },
  { en: "/blog/lgbtq-mental-health-support-nepal/", ne: "/knowledge/lgbtq-plus-mansik-swasthya-sahayog-nepal/" },
  { en: "/blog/menopause-mental-health-nepal/", ne: "/knowledge/rajonibritti-menopause-mansik-swasthya-nepal/" },
  { en: "/blog/dashain-tihar-festival-loneliness-depression/", ne: "/knowledge/dashain-tihar-ma-ekalopan-udasi-nepal/" },
  { en: "/blog/career-vs-family-expectations-mental-health-nepal/", ne: "/knowledge/career-ra-pariwar-ko-apeksha-ko-dwanda-mansik-swasthya/" },
  { en: "/blog/eating-disorders-warning-signs-nepal/", ne: "/knowledge/khana-sambandhi-bikar-eating-disorder-lakshan-nepal/" },
  { en: "/blog/social-media-body-image-mental-health-nepal/", ne: "/knowledge/social-media-ra-sharir-ko-chhabi-body-image-mansik-swasthya-nepal/" },
  { en: "/blog/muscle-dysmorphia-body-image-men-nepal/", ne: "/knowledge/muscle-dysmorphia-purush-ma-sharir-ko-chhabi-samasya-nepal/" },
  { en: "/blog/andropause-male-midlife-mental-health-nepal/", ne: "/knowledge/purush-ma-madhya-umer-andropause-mansik-swasthya-nepal/" },
  { en: "/blog/erectile-dysfunction-treatment-nepal/", ne: "/knowledge/erectile-dysfunction-psychological-causes-nepal-guide/" },
  { en: "/blog/premature-ejaculation-treatment-nepal/", ne: "/knowledge/premature-ejaculation-shighra-skhalan-treatment-nepal/" },
  { en: "/blog/adult-adhd-nepal/", ne: "/knowledge/waskaharu-ma-adhd-lakshan-nidan-upchar-nepal/" },
  { en: "/blog/adult-autism-late-diagnosis-nepal/", ne: "/knowledge/waskaharu-ma-autism-deri-nidan-lakshan-nepal/" },
  { en: "/blog/ptsd-treatment-nepal/", ne: "/knowledge/ptsd-trauma-pachhiko-tanab-upchar-nepal/" },
  { en: "/blog/schizophrenia-early-warning-signs/", ne: "/knowledge/schizophrenia-psychosis-shuruwati-sanket-nepal/" },
  { en: "/blog/borderline-personality-disorder-nepal/", ne: "/knowledge/borderline-personality-disorder-lakshan-upchar-nepal/" },
  { en: "/blog/early-signs-of-dementia-vs-normal-aging-nepal/", ne: "/knowledge/dementia-ko-shuruwati-sanket-sadharan-budhyauli-farak-nepal/" },
  { en: "/blog/self-harm-in-teenagers-nepal/", ne: "/knowledge/kishor-kishori-ma-aafulai-hani-garne-self-harm-nepal/" },
  { en: "/blog/signs-you-should-see-a-psychiatrist/", ne: "/knowledge/manochikitsak-lai-kahile-dekhaune-sanket-nepal/" },
  { en: "/blog/psychiatric-medications-myths-facts/", ne: "/knowledge/manasik-rog-ka-aushadhi-mith-ra-tathya-nepal/" },
  { en: "/blog/mental-health-screening-tools-explained/", ne: "/knowledge/mansik-swasthya-screening-test-phq9-gad7-bujhau/" },
  { en: "/blog/free-low-cost-mental-health-services-nepal/", ne: "/knowledge/nishulka-sasto-mansik-swasthya-sewa-nepal/" },
  { en: "/blog/first-psychiatric-appointment-what-to-expect-nepal/", ne: "/knowledge/manochikitsak-sanga-pahilo-bhet-ko-taiyari-nepal/" },
  { en: "/blog/second-opinion-psychiatry-when-to-switch-nepal/", ne: "/knowledge/manochikitsa-ma-dosro-sallah-second-opinion-kahile-nepal/" },
  { en: "/blog/whatsapp-support-between-sessions-nepal/", ne: "/knowledge/bhet-ko-bichma-whatsapp-sahayog-manochikitsak-nepal/" },
  { en: "/blog/anger-management-irritability-treatment-nepal/", ne: "/knowledge/risa-ra-chidchidapan-anger-management-upchar-nepal/" },
  { en: "/blog/somatic-symptom-disorder-treatment-nepal/", ne: "/knowledge/sharirik-lakshan-bina-kaaran-somatic-symptom-disorder-nepal/" },
  { en: "/blog/depersonalization-derealization-treatment-nepal/", ne: "/knowledge/afnai-sharir-ya-sansar-nauloo-lagne-depersonalization-derealization-nepal/" },
  { en: "/blog/antenatal-pregnancy-anxiety-nepal/", ne: "/knowledge/garbhawastha-ma-chinta-antenatal-anxiety-upchar-nepal/" },
  { en: "/blog/postpartum-anxiety-nepal/", ne: "/knowledge/sutkeri-pachhiko-chinta-postpartum-anxiety-nepal/" },
  { en: "/blog/perfectionism-ocpd-high-standards-nepal/", ne: "/knowledge/perfectionism-ocpd-ucho-mapdand-kahile-samasya-nepal/" },
  { en: "/blog/narcissistic-personality-disorder-nepal/", ne: "/knowledge/narcissistic-personality-disorder-npd-lakshan-upchar-nepal/" },
  { en: "/blog/anxiety-vs-depression-difference-nepal/", ne: "/knowledge/chinta-ra-depression-ek-sath-hunu-nepal/" },
  { en: "/blog/nightmares-sleep-paralysis-when-to-worry-nepal/", ne: "/knowledge/aithan-sleep-paralysis-nepal/" },
  { en: "/blog/suicide-warning-signs-how-to-help-nepal/", ne: "/knowledge/aatmahatya-ka-chetawani-sanket-kasari-sahayog-garne-nepal/" },
  { en: "/blog/earthquake-disaster-trauma-nepal/", ne: "/knowledge/bhukampa-prakop-pachhiko-trauma-ptsd-nepal/" },
  { en: "/blog/caregiver-burnout-mental-illness-dementia-nepal/", ne: "/knowledge/hekchahar-garne-parivar-ko-thakan-caregiver-burnout-nepal/" },
  { en: "/blog/childhood-trauma-healing-nepal/", ne: "/knowledge/bachpan-ko-trauma-wayaskta-ma-asar-ra-upchar-nepal/" },
  { en: "/blog/grief-bereavement-counseling-nepal/", ne: "/knowledge/shok-bereavement-grief-counselling-nepal/" },
  { en: "/blog/separation-anxiety-school-refusal-children-nepal/", ne: "/knowledge/bachcha-school-jana-nachahane-separation-anxiety-nepal/" },
  { en: "/blog/specific-learning-disorder-dyslexia-children-nepal/", ne: "/knowledge/bachcha-padhna-lekhna-garo-dyslexia-learning-disorder-nepal/" },
  { en: "/blog/alcohol-addiction-treatment-nepal/", ne: "/knowledge/raksi-ko-lat-alcohol-addiction-upchar-nepal/" },
  { en: "/blog/festival-alcohol-use-dashain-nepal/", ne: "/knowledge/dashain-tihar-chadparba-ma-raksi-badhne-samasya-nepal/" },
  { en: "/blog/gambling-addiction-nepalese-abroad/", ne: "/knowledge/bidesh-ma-nepali-haru-ma-juwa-gambling-addiction-nepal/" },
  { en: "/blog/mobile-overuse-technology-addiction-nepal/", ne: "/knowledge/mobile-ko-lat-phone-overuse-technology-addiction-nepal/" },
  { en: "/blog/screen-time-technology-children-parents-nepal/", ne: "/knowledge/bachcha-ko-screen-time-abhibhawak-ko-chinta-nepal/" },
  { en: "/blog/oppositional-defiant-disorder-parenting-nepal/", ne: "/knowledge/bachcha-ma-jiddi-avagya-oppositional-defiant-disorder-nepal/" },
  { en: "/blog/panic-disorder-vs-generalized-anxiety-nepal/", ne: "/knowledge/panic-disorder-ra-generalized-anxiety-ko-pharak-nepal/" },
  { en: "/blog/mental-health-medical-students-nepal/", ne: "/knowledge/medical-bidyarthi-haru-ko-mansik-swasthya-burnout-nepal/" },
  { en: "/blog/memory-problems-dementia-assessment-nepal/", ne: "/knowledge/yaadasta-ko-samasya-dementia-ko-janch-kasari-hunchha-nepal/" },
  { en: "/blog/ocd-common-misconceptions/", ne: "/knowledge/ocd-ka-bhram-ra-sachchai-safai-ko-bani-matra-hoina-nepal/" },
  { en: "/blog/do-i-have-hiv-anxiety-testing/", ne: "/knowledge/hiv-ko-chinta-health-anxiety-test-ra-lakshan-nepal/" },
  { en: "/blog/first-job-career-transition-anxiety-nepal/", ne: "/knowledge/pahilo-jagir-ra-career-parivartan-ko-chinta-nepal/" },
  { en: "/blog/chronic-illness-depression-overlooked-connection-nepal/", ne: "/knowledge/dirgha-rog-ra-depression-chhutne-jodan-nepal/" },
  { en: "/blog/relaxation-breathing-exercises-anxiety-nepal/", ne: "/knowledge/chinta-ma-saans-ko-vyayam-relaxation-kasari-garne-nepal/" },
  { en: "/blog/chronic-pain-mental-health-nepal/", ne: "/knowledge/dirgha-dukhai-chronic-pain-ra-mansik-swasthya-nepal/" },
  { en: "/blog/monsoon-season-mental-health-nepal/", ne: "/knowledge/barkha-yam-monsoon-ma-mann-bhari-hunu-mansik-swasthya-nepal/" },
  { en: "/blog/sending-psychiatric-medications-abroad-nepal/", ne: "/knowledge/bidesh-ma-manochikitsa-ko-ausadhi-pathaune-niyam-nepal/" },
  { en: "/blog/ketamine-therapy-depression-anxiety-nepal/", ne: "/knowledge/ketamine-therapy-depression-chinta-ke-jannu-parchha-nepal/" },
  { en: "/blog/personality-testing-psychometric-assessment-nepal/", ne: "/knowledge/personality-testing-psychometric-assessment-kasari-hunchha-nepal/" },
  { en: "/blog/psychiatric-hospitalization-inpatient-referral-nepal/", ne: "/knowledge/manochikitsa-ma-bharna-inpatient-referral-kahile-chahinchha-nepal/" },
  { en: "/blog/alcohol-drug-rehab-referral-collaboration-nepal/", ne: "/knowledge/raksi-ra-nasha-ko-rehab-referral-sahakarya-hekchahar-nepal/" },
  { en: "/blog/spirituality-religion-mental-health-treatment-nepal/", ne: "/knowledge/dharma-adhyatmik-biswas-ra-manochikitsa-upchar-ek-sath-nepal/" },
  { en: "/blog/relationship-counselling-nepal/", ne: "/knowledge/sambandha-paramarsha-relationship-counselling-nepal/" },
  { en: "/blog/online-addiction-treatment-consultation-abroad-nepal/", ne: "/knowledge/bidesh-ma-nepali-ra-pariwar-ko-lagi-addiction-online-paramarsha-nepal/" },
  { en: "/blog/online-psychiatric-consultation-nepal/", ne: "/knowledge/online-psychiatrist-nepal-video-consultation-kasari/" },
  { en: "/blog/psychiatric-doctor-kathmandu/", ne: "/knowledge/manochikitsak-kathmandu-kasari-chhanne-kalanki/" },
  { en: "/help-relative-abroad-see-psychiatrist/", ne: "/knowledge/help-relative-abroad-psychiatrist-nepal/" },
  { en: "/home-visit-psychiatrist-nepal/", ne: "/knowledge/home-visit-psychiatric-assessment-nepal/" },
  { en: "/resources/", ne: "/ne/resources/" },
  ...nepaliResources.map((r) => ({ en: `/resources/${r.enSlug}/`, ne: `/ne/resources/${r.slug}/` })),
  ...nepaliServices.map((x) => ({ en: x.enPath, ne: `/ne/services/${x.slug}/` })),
  { en: "/screening/", ne: "/ne/screening/" },
  { en: "/calm-now/", ne: "/ne/calm-now/" },
  ...["breathing-exercise", "grounding-5-4-3-2-1", "stop-technique", "tipp-technique", "feelings-wheel", "muscle-relaxation", "thought-record", "safety-plan"].map((s) => ({ en: `/calm-now/${s}/`, ne: `/ne/calm-now/${s}/` })),
  ...screeningTools.map((t) => ({ en: `/screening/${t.id}/`, ne: `/ne/screening/${t.id}/` })),
  { en: "/conditions/", ne: "/ne/conditions/" },
  ...nepaliConditions.map((c) => ({ en: `/conditions/${c.enSlug}/`, ne: `/ne/conditions/${c.slug}/` })),
];

function withSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

function findPair(path: string): TranslationPair | undefined {
  const p = withSlash(path);
  return translationPairs.find((pair) => pair.en === p || pair.ne === p);
}

// The other-language version of a page, if it has one.
export function counterpartOf(path: string): { href: string; lang: "en" | "ne" } | undefined {
  const p = withSlash(path);
  const pair = findPair(p);
  if (!pair) return undefined;
  return p === pair.en ? { href: pair.ne, lang: "ne" } : { href: pair.en, lang: "en" };
}

// `alternates.languages` for a page, or undefined when it has no translation.
// Relative paths (resolved against metadataBase) for page metadata.
export function hreflangAlternates(path: string): Record<string, string> | undefined {
  const pair = findPair(path);
  if (!pair) return undefined;
  return { en: pair.en, ne: pair.ne, "x-default": pair.en };
}

// Same, absolute, for sitemap entries.
export function hreflangAlternatesAbsolute(path: string): Record<string, string> | undefined {
  const rel = hreflangAlternates(path);
  if (!rel) return undefined;
  return Object.fromEntries(Object.entries(rel).map(([lang, href]) => [lang, `${siteUrl}${href}`]));
}
