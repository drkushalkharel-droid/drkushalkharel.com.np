import { Brain, Building2, ClipboardCheck, HeartHandshake, HeartPulse, Laptop, Leaf, MessageSquareText, Pill, Users } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: "General Adult Psychiatry",
      description:
        "Comprehensive psychiatric assessment, diagnosis and evidence-based treatment for adults experiencing mental health concerns.",
    },
    {
      icon: Users,
      title: "Child & Adolescent Mental Health",
      description:
        "General psychiatric evaluation and treatment of ADHD, autism spectrum disorder, behavioural difficulties, emotional problems and developmental concerns.",
    },
    {
      icon: Pill,
      title: "Medication Management",
      description:
        "Safe, individualized medication treatment with regular monitoring and long-term follow-up.",
    },
    {
      icon: MessageSquareText,
      title: "Psychotherapy & Counselling",
      description:
        "Supportive counselling, cognitive behavioural therapy (CBT)-based interventions, psychoeducation and family counselling.",
    },
    {
      icon: Leaf,
      title: "De-addiction Services",
      description:
        "Assessment and treatment of alcohol, nicotine and substance use disorders with relapse prevention strategies.",
    },
    {
      icon: Laptop,
      title: "Online Consultation",
      description:
        "Secure telepsychiatry consultations for patients throughout Nepal and internationally.",
    },
    {
      icon: ClipboardCheck,
      title: "Mental Health Screening",
      description:
        "Comprehensive psychiatric evaluations, psychological screening and early detection of mental health disorders.",
    },
    {
      icon: HeartPulse,
      title: "Geriatric Psychiatry",
      description:
        "Assessment and management of dementia, memory disorders, depression and anxiety in older adults.",
    },
    {
      icon: HeartHandshake,
      title: "Personalized Treatment Plans",
      description:
        "Every treatment plan is tailored to the patient's symptoms, lifestyle, family circumstances and recovery goals.",
    },
    {
      icon: Building2,
      title: "Corporate Mental Health Screening",
      description:
        "On-site mental health screening and stress management workshops for schools, offices, banks and corporate organizations to support employee and student wellbeing.",
    },
  ];

  return (
    <section id="services" className="py-14 md:py-16 bg-[#ebe9e1]/60">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-sage-700 uppercase tracking-[4px] font-semibold">
            Our Services
          </span>

          <h2 className="text-5xl font-bold text-stone-900 mt-4">
            Comprehensive Psychiatric Services
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            We provide compassionate, confidential and evidence-based
            psychiatric care for children, adolescents, adults and older
            adults through in-person and online consultations.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">

          {services.map((service) => (

            <div
              key={service.title}
              className="bg-white rounded-lg p-6 border border-stone-200"
            >

              <h3 className="text-xl font-bold text-sage-900">

                {service.title}

              </h3>

              <p className="mt-3 text-stone-700 leading-7">

                {service.description}

              </p>

            </div>

          ))}

        </div>

        {/* Bottom CTA */}

        <div className="mt-12 bg-sage-900 rounded-lg p-8 md:p-10 text-center text-white">

          <h3 className="text-3xl font-bold">Book a consultation</h3>

          <p className="mt-4 text-lg text-sage-100 max-w-2xl mx-auto">In person at the Kalanki clinic or by video, in Nepali or English.</p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <a
              href="tel:+9779861800547"
              className="inline-flex items-center gap-3 bg-white text-sage-900 px-8 py-4 rounded-lg font-semibold hover:bg-sage-100 transition"
            >
                            Call +977 9861800547
            </a>

            <a
              href="https://wa.me/9779861800547"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-white px-8 py-4 rounded-lg hover:bg-white hover:text-sage-900 transition"
            >
                            WhatsApp
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
