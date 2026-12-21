import type { Metadata } from "next";
import RedirectNotice from "../components/RedirectNotice";
import { googleReviewUrl } from "../data/googleReview";

// Short link for patients: drkushalkharel.com.np/review/ goes straight to the clinic's
// Google listing. Hand it out in WhatsApp follow-ups or print it. noindex so it stays
// out of search results. To change where it points, edit app/data/googleReview.ts.
export const metadata: Metadata = {
  title: "Review Dr. Kushal Kharel on Google",
  robots: { index: false, follow: true },
};

export default function ReviewShortLink() {
  return <RedirectNotice to={googleReviewUrl} label="Google reviews" />;
}
