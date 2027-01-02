import type { Metadata } from "next";
import PillarArticle from "../components/PillarArticle";
import { anxietyExtraSectionsEn } from "../data/anxietyExtraSections";
import { getPillar } from "../data/pillars";
import { hreflangAlternates } from "../data/translationPairs";
import { seoDescription, seoTitle } from "../lib/seoText";

const pageUrl = "https://drkushalkharel.com.np/anxiety";
const title = seoTitle("/anxiety/", "Anxiety Treatment in Kathmandu | Symptoms, Causes & Help");
const description =
  seoDescription("/anxiety/", "A bilingual patient guide to anxiety disorders by Dr. Kushal Kharel, Consultant Psychiatrist in Kathmandu. Learn symptoms, causes, treatment options, CBT, medication and when to seek help.");

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/anxiety/",
    languages: hreflangAlternates("/anxiety/"),
  },
  keywords: [
    "Best Psychiatrist in Nepal for Anxiety",
    "Top Psychiatrist in Kathmandu for Anxiety",
    "Anxiety Treatment Kathmandu",
    "Anxiety Doctor Nepal",
    "Psychiatrist for Anxiety Kathmandu",
    "Best Anxiety Doctor Nepal",
    "Panic Attack Doctor Kathmandu",
    "Panic Attack Treatment Nepal",
    "CBT Nepal",
    "Dr Kushal Kharel Anxiety",
    "चिन्ता रोग उपचार",
    "मनोचिकित्सक काठमाडौं",
  ],
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [
      {
        url: "/images/doctor.png",
        width: 1200,
        height: 630,
        alt: "Dr. Kushal Kharel - Consultant Psychiatrist in Kathmandu",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/doctor.png"],
  },
};

// Shown on the page and included in its FAQPage schema.
const anxietyFaqs: [string, string][] = [
  ["Can anxiety be cured?", "Most people improve significantly with the right treatment. Some recover fully, while others learn to manage symptoms well and prevent relapse."],
  ["Will I need medicine forever?", "Usually not. Duration depends on severity, recurrence and response. Medication decisions should be reviewed with a psychiatrist."],
  ["Can I consult online?", "Yes. Dr. Kushal Kharel is a Consultant Psychiatrist and certified CBT therapist. Counselling is included in every case; structured CBT and medication for anxiety are considered when clinically appropriate. Online consultations are available through Google Meet in Nepali, English, Hindi or Bengali, including for Nepalis living abroad."],
  ["Who treats anxiety in Kathmandu?", "Dr. Kushal Kharel, a Consultant Psychiatrist in Kathmandu, treats anxiety disorders including generalized anxiety disorder, panic disorder, social anxiety and phobias, using evidence-based CBT and medication when appropriate, in person or online."],
  ["Who is the best psychiatrist for anxiety in Kathmandu?", "There is no single certified 'best' psychiatrist, look for a registered specialist with relevant experience. Dr. Kushal Kharel is a Nepal Medical Council-registered Consultant Psychiatrist in Kathmandu who treats anxiety disorders using evidence-based CBT and medication, in person or online."],
];

const anxietyLinks: [string, string][] = [
  ["Book an online consultation for anxiety", "/online-psychiatrist-nepal/"],
  ["Panic attack treatment in Kathmandu", "/panic-attack-treatment-kathmandu/"],
  ["Social anxiety treatment", "/blog/social-anxiety-treatment-nepal/"],
  ["Social anxiety disorder", "/conditions/social-anxiety-disorder/"],
  ["Generalized anxiety disorder", "/conditions/generalized-anxiety-disorder/"],
  ["Specific phobias", "/conditions/specific-phobias/"],
  ["Agoraphobia", "/conditions/agoraphobia/"],
  ["Health anxiety", "/blog/health-anxiety-treatment-nepal/"],
];

export default function AnxietyPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: title,
    description,
    url: pageUrl,
    inLanguage: "en",
    about: {
      "@type": "MedicalCondition",
      name: "Anxiety Disorders",
    },
    medicalAudience: ["Patient", "Caregiver"],
    reviewedBy: { "@id": "https://drkushalkharel.com.np#psychiatrist" },
    publisher: {
      "@type": "Person",
      name: "Dr. Kushal Kharel",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <PillarArticle pillar={getPillar("anxiety")!} extraSections={anxietyExtraSectionsEn} pageFaqs={anxietyFaqs} topicLinks={anxietyLinks} />
    </>
  );
}
