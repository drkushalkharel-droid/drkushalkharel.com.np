import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { FileCheck } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("medical-fitness-certificate")!;
const meta = metaFor("/medical-fitness-certificate/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/medical-fitness-certificate/", languages: hreflangAlternates("/medical-fitness-certificate/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/medical-fitness-certificate`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function MedicalFitnessCertificatePage() {
  return <AudienceLandingPage page={page} icon={FileCheck} />;
}
