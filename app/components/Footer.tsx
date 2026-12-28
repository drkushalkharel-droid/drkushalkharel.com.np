import Link from "next/link";
import { Laptop, Mail, MapPin, Phone, Star } from "lucide-react";
import { googleReviewUrl } from "../data/googleReview";
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok, FaThreads, FaYoutube, FaLinkedin } from "react-icons/fa6";

const googleMapsUrl = "https://maps.app.goo.gl/2t5B2EqgDKYMRLE48";

export default function Footer() {
  const socialLinks = [
    {
      name: "Facebook",
      icon: FaFacebook,
      url: "https://facebook.com/cooshal.kharel",
      color: "hover:text-sage-600",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "https://www.instagram.com/cusalnova",
      color: "hover:text-pink-600",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      url: "https://www.youtube.com/@dr.kushalkharelpsychiatrist",
      color: "hover:text-red-600",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      url: "https://www.linkedin.com/in/dr-kushal-kharel-62b93b29a/",
      color: "hover:text-sky-400",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      url: "https://www.twitter.com/Drkushalpsych",
      color: "hover:text-sage-400",
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      url: "https://www.tiktok.com/@drkushalkharel",
      color: "hover:text-gray-300",
    },
    {
      name: "Threads",
      icon: FaThreads,
      url: "https://www.threads.net/@cusalnova",
      color: "hover:text-gray-200",
    },
  ];

  return (
    <footer id="contact" className="bg-sage-950 text-white">

      {/* Main Footer */}

      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-4 md:grid-cols-2 gap-10">

        {/* Clinic */}

        <div>

          <h2 className="text-3xl font-bold text-white">
            Dr. Kushal Kharel
          </h2>

          <p className="text-sage-400 mt-2 font-medium">
            Consultant Psychiatrist
          </p>

          <p className="mt-6 text-gray-400 leading-8">
            Psychiatry clinic in Kalanki, Kathmandu.
            Psychiatric care for children, adolescents and adults,
            in person and online.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="text-xl font-semibold mb-6">
            Quick Links
          </h3>

          <div className="space-y-0 text-gray-300 [&>a]:py-2.5">

            <Link href="/" className="block hover:text-white transition">
              Home
            </Link>

            <Link href="/about/" className="block hover:text-white transition">
              About
            </Link>

            <Link href="/#experience" className="block hover:text-white transition">
              Experience &amp; Training
            </Link>

            <Link href="/#services" className="block hover:text-white transition">
              Services
            </Link>

            <Link href="/#awards" className="block hover:text-white transition">
              Awards & Certificates
            </Link>

            <Link href="/appointment/" className="block hover:text-white transition">
              Book an Appointment
            </Link>

            <Link href="/#google-reviews" className="block hover:text-white transition">
              Google Reviews & Map
            </Link>

            <Link href="/#faq" className="block hover:text-white transition">
              FAQ
            </Link>

            <Link href="/#contact" className="block hover:text-white transition">
              Contact
            </Link>

          </div>

        </div>

        {/* Services */}

        <div>

          <h3 className="text-xl font-semibold mb-6">
            Our Services
          </h3>

          <div className="space-y-0 text-gray-300 [&>a]:py-2.5">

            <Link href="/psychiatry-clinic-kathmandu/" className="block hover:text-white transition">
              Psychiatrist in Kathmandu
            </Link>

            <Link href="/psychiatrist-kalanki-nagarjun-kathmandu/" className="block hover:text-white transition">
              Psychiatrist in Kalanki, Nagarjun
            </Link>

            <Link href="/psychiatrist-near/" className="block hover:text-white transition">
              Psychiatrist near you (west Kathmandu)
            </Link>

            <Link href="/how-to-reach-dr-kharel-clinic/" className="block hover:text-white transition">
              How to reach the clinic
            </Link>

            <Link href="/online-psychiatrist-nepal/" className="block hover:text-white transition">
              Online consultation
            </Link>

            <Link href="/home-visit-psychiatrist-nepal/" className="block hover:text-white transition">
              Home Visit Psychiatrist
            </Link>

            <Link href="/counselling-in-nepal/" className="block hover:text-white transition">
              Counselling Services
            </Link>

            <Link href="/couple-relationship-counseling/" className="block hover:text-white transition">
              Couple &amp; Relationship Counseling
            </Link>

            <Link href="/child-adolescent-psychiatry/" className="block hover:text-white transition">
              Child &amp; Adolescent Psychiatry
            </Link>

            <Link href="/psychiatrist-and-therapist-kathmandu/" className="block hover:text-white transition">
              Psychiatrist &amp; Therapist
            </Link>

            <Link href="/cbt-therapist-kathmandu/" className="block hover:text-white transition">
              CBT Therapy
            </Link>

            <Link href="/erp-therapy-ocd/" className="block hover:text-white transition">
              ERP Therapy for OCD
            </Link>

            <Link href="/depression-treatment-kathmandu/" className="block hover:text-white transition">
              Depression Treatment
            </Link>

            <Link href="/panic-attack-treatment-kathmandu/" className="block hover:text-white transition">
              Panic Attack Treatment
            </Link>

            <Link href="/adhd-treatment-kathmandu/" className="block hover:text-white transition">
              ADHD Assessment &amp; Treatment
            </Link>

            <Link href="/bipolar-disorder-treatment-kathmandu/" className="block hover:text-white transition">
              Bipolar Disorder Treatment
            </Link>

            <Link href="/schizophrenia-treatment-kathmandu/" className="block hover:text-white transition">
              Schizophrenia Treatment
            </Link>

            <Link href="/psychosis-treatment-kathmandu/" className="block hover:text-white transition">
              Psychosis Treatment
            </Link>

            <Link href="/iq-psychological-testing/" className="block hover:text-white transition">
              IQ &amp; Psychological Testing
            </Link>

            <Link href="/medical-fitness-certificate/" className="block hover:text-white transition">
              Medical &amp; Fitness Certificates
            </Link>

            <Link href="/female-counselor-kathmandu/" className="block hover:text-white transition">
              Female Counselor
            </Link>

          </div>

        </div>

        {/* Resources & Articles */}

        <div>

          <h3 className="text-xl font-semibold mb-6">
            Resources &amp; Articles
          </h3>

          <div className="space-y-0 text-gray-300 [&>a]:py-2.5">

            <Link href="/knowledge/" className="block hover:text-white transition">
              Mental Health Articles
            </Link>

            <Link href="/blog/" className="block hover:text-white transition">
              Blog
            </Link>

            <Link href="/ne/resources/" lang="ne" className="block hover:text-white transition">
              नेपाली जानकारी पत्र
            </Link>

            <Link href="/ne/bideshma-nepali/" lang="ne" className="block hover:text-white transition">
              विदेशका नेपालीका लागि
            </Link>

            <Link href="/calm-now/" className="block hover:text-white transition">
              Calm Now: Breathing &amp; Grounding Tools
            </Link>

            <Link href="/screening/" className="block hover:text-white transition">
              Mental Health Screening
            </Link>

            <Link href="/medications/" className="block hover:text-white transition">
              Medication Information
            </Link>

            <Link href="/resources/" className="block hover:text-white transition">
              Patient Resources & Leaflets
            </Link>

            <Link href="/best-psychiatrist-nepal/" className="block hover:text-white transition">
              How to Choose a Psychiatrist
            </Link>

            <Link href="/community-mental-health-programs/" className="block hover:text-white transition">
              Community Mental Health Programs
            </Link>

            <Link href="/media/" className="block hover:text-white transition">
              Talks and Media Requests
            </Link>

            <Link href="/psychology-internship-nepal/" className="block hover:text-white transition">
              Student Internship
            </Link>

          </div>

        </div>

        {/* International & Diaspora */}

        <div>

          <h3 className="text-xl font-semibold mb-6">
            For International Patients
          </h3>

          <div className="space-y-0 text-gray-300 [&>a]:py-2.5">

            <Link href="/nepalese-abroad/" className="block hover:text-white transition">
              Nepalese Abroad
            </Link>

            <Link href="/nepalese-abroad/gulf/" className="block hover:text-white transition">
              Nepalis in the Gulf
            </Link>

            <Link href="/nepalese-abroad/europe/" className="block hover:text-white transition">
              Nepalis in Europe
            </Link>

            <Link href="/nepali-psychiatrist-japan/" className="block hover:text-white transition">
              Nepali Psychiatrist in Japan
            </Link>

            <Link href="/nepalese-abroad/east-asia/" className="block hover:text-white transition">
              Nepalis in Japan &amp; South Korea
            </Link>

            <Link href="/nepalese-abroad/southeast-asia/" className="block hover:text-white transition">
              Nepalis in Malaysia &amp; Singapore
            </Link>

            <Link href="/nepalese-abroad/uk-ireland/" className="block hover:text-white transition">
              Nepalis in the UK &amp; Ireland
            </Link>

            <Link href="/nepalese-abroad/usa-canada/" className="block hover:text-white transition">
              Nepalis in the USA &amp; Canada
            </Link>

            <Link href="/nepalese-abroad/australia-new-zealand/" className="block hover:text-white transition">
              Nepalis in Australia &amp; New Zealand
            </Link>

            <Link href="/nepalese-abroad/south-asia/" className="block hover:text-white transition">
              Nepalis in India, Bangladesh &amp; Sri Lanka
            </Link>

            <Link href="/psychiatric-care-for-family-in-nepal/" className="block hover:text-white transition">
              Family Care in Nepal from Abroad
            </Link>

            <Link href="/help-relative-abroad-see-psychiatrist/" className="block hover:text-white transition">
              Help a Relative Abroad See a Psychiatrist
            </Link>

            <Link href="/patient-testimonials/" className="block hover:text-white transition">
              Patient Testimonials
            </Link>


            <Link href="/expatriates-in-nepal/" className="block hover:text-white transition">
              For Expatriates in Nepal
            </Link>

            <Link href="/english-speaking-psychiatrist/" className="block hover:text-white transition">
              English Speaking Psychiatrist
            </Link>

            <Link href="/tourists-in-nepal/" className="block hover:text-white transition">
              For Tourists in Nepal
            </Link>

          </div>

        </div>

        {/* Conditions */}

        <div>

          <h3 className="text-xl font-semibold mb-6">
            Conditions Treated
          </h3>

          <div className="space-y-3 text-gray-400">

            <Link href="/conditions/major-depressive-disorder/" className="block hover:text-white transition">
              Depression
            </Link>
            <Link href="/anxiety/" className="block hover:text-white transition">
              Anxiety Disorders
            </Link>
            <Link href="/conditions/ocd/" className="block hover:text-white transition">
              OCD
            </Link>
            <Link href="/conditions/bipolar-i-disorder/" className="block hover:text-white transition">
              Bipolar Disorder
            </Link>
            <Link href="/conditions/schizophrenia/" className="block hover:text-white transition">
              Schizophrenia
            </Link>
            <Link href="/conditions/adhd/" className="block hover:text-white transition">
              ADHD
            </Link>
            <Link href="/conditions/autism-spectrum-disorder/" className="block hover:text-white transition">
              Autism Spectrum Disorder
            </Link>
            <Link href="/knowledge/substance-use-disorder/" className="block hover:text-white transition">
              Addiction Treatment
            </Link>
            <Link href="/conditions/suicide-prevention/" className="block hover:text-white transition">
              Suicide Prevention &amp; Crisis Support
            </Link>

          </div>

        </div>

        {/* Contact */}

        <div>

          <h3 className="text-xl font-semibold mb-6">
            Contact Information
          </h3>

          <div className="space-y-5 text-gray-400">

            <address className="not-italic">
              <p className="font-semibold text-white">
                <MapPin size={16} className="mr-2 inline" aria-hidden="true" />Clinic
              </p>

              <p>Kalanki-14, Near Malpot Road</p>
              <p>Near Kalanki Bhatbhateni Supermarket</p>
              <p>Kathmandu 44600, Bagmati, Nepal</p>
              <p className="mt-2 text-sm text-gray-400">
                Roadside parking available nearby
              </p>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-sage-400 hover:text-white transition"
              >
                <MapPin size={16} aria-hidden="true" />
                Get Directions
              </a>

              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 font-semibold text-sage-400 hover:text-white transition"
              >
                <Star size={16} aria-hidden="true" />
                Review us on Google
              </a>
            </address>

            <div>
              <p className="font-semibold text-white">
                <Phone size={16} className="mr-2 inline" aria-hidden="true" />Phone
              </p>

              <a href="tel:+9779861800547" className="hover:text-white transition">
                +977 9861800547
              </a>
            </div>

            <div>
              <p className="font-semibold text-white">
                <Mail size={16} className="mr-2 inline" aria-hidden="true" />Email
              </p>

              <a href="mailto:drkushalkharel@gmail.com" className="hover:text-white transition">
                drkushalkharel@gmail.com
              </a>
            </div>

            <div>
              <p className="font-semibold text-white">
                <Laptop size={16} className="mr-2 inline" aria-hidden="true" />Consultation
              </p>

              <p>
                In-person & Online
              </p>
            </div>

          </div>

        </div>

        {/* Follow Us */}

        <div>

          <h3 className="text-xl font-semibold mb-6">
            Follow Us
          </h3>

          <p className="text-gray-400 mb-6">
            Connect with us on social media for mental health tips and updates.
          </p>

          <div className="flex flex-col">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 py-2.5 text-gray-300 hover:text-white transition group"
              >
                <social.icon size={18} className={social.color} aria-hidden="true" />
                <span>{social.name}</span>
              </a>
            ))}
          </div>

          {/* Google Preferred Sources button. Requires the publisher.js
              script loaded in app/layout.tsx. Lets a reader mark this
              site as a source they'd like to see more of in Google
              Search, Top Stories and AI Overviews/AI Mode. */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <p className="text-gray-300 text-sm mb-3">
              See more from us on Google
            </p>
            <div
              {...{ "google-add-preferred-source-btn": "" }}
              data-theme="dark"
            />
          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 pt-8 pb-28 md:pb-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400 text-sm">
            © 2026 Dr. Kushal Kharel Psychiatrist Clinic. All Rights Reserved.
          </p>

          <div className="flex flex-wrap gap-x-8 text-gray-300 text-sm mt-4 md:mt-0 md:pr-24 [&>a]:py-2.5">

            <Link href="/privacy-policy/" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/medical-disclaimer/" className="hover:text-white">
              Medical Disclaimer
            </Link>

            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}
