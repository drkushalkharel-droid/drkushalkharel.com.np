import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { Stethoscope } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import PatientWords from "../components/PatientWords";
import SiteEntitySchema from "../components/SiteEntitySchema";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("psychiatry-clinic-kathmandu")!;
const meta = metaFor("/psychiatry-clinic-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/psychiatry-clinic-kathmandu/", languages: hreflangAlternates("/psychiatry-clinic-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/psychiatry-clinic-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function PsychiatryClinicKathmanduPage() {
  return (
    <>
      <SiteEntitySchema />
      <AudienceLandingPage page={page} icon={Stethoscope} extra={<PatientWords />} />
    </>
  );
}
