import {
  Brain,
  CalendarCheck,
  ClipboardList,
  HeartPulse,
  Lightbulb,
  MessageCircle,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";

// Visual building blocks for the condition articles under /blog. Everything here is
// presentational: the words come from app/data/plainLanguage.ts and the article itself.

const signIcons: LucideIcon[] = [Brain, Moon, HeartPulse, Users, MessageCircle, Sparkles];
const sectionIcons: LucideIcon[] = [Search, Lightbulb, ClipboardList, Stethoscope, Users, Sparkles];

export function PlainWords({ plain, signs, lang = "en" }: { plain: string; signs: string[]; lang?: string }) {
  const ne = lang === "ne";
  return (
    <section aria-labelledby="plain-words" className="mt-8">
      <div className="rounded-2xl border border-clay-200 bg-white p-6 shadow-sm md:p-7">
        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay-100 text-clay-700">
            <MessageCircle size={22} aria-hidden="true" />
          </span>
          <div>
            <h2 id="plain-words" className="text-xl font-bold text-stone-950">
              {ne ? "सरल भाषामा" : "In plain words"}
            </h2>
            <p className="mt-2 text-lg leading-8 text-stone-800">{plain}</p>
          </div>
        </div>
      </div>
      <h2 className="mt-8 text-xl font-bold text-stone-950">{ne ? "तपाईंले यस्तो महसुस गर्न सक्नुहुन्छ" : "You might notice"}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {signs.map((sign, i) => {
          const Icon = signIcons[i % signIcons.length];
          return (
            <li key={sign} className="flex items-start gap-3 rounded-xl border border-sage-200 bg-sage-50 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sage-700 shadow-sm">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="leading-7 text-stone-800">{sign}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm leading-6 text-stone-500">
        {ne
          ? "यी लक्षण सबैमा एकै खालका हुँदैनन्। यी देखिए पनि निदान आफैं गर्नुपर्दैन; विशेषज्ञको जाँचले स्पष्ट पार्छ।"
          : "Not everyone has all of these, and having some does not mean you have the condition. An assessment is how you find out."}
      </p>
    </section>
  );
}

export function SectionBadge({ index }: { index: number }) {
  const Icon = sectionIcons[index % sectionIcons.length];
  return (
    <span className="mr-3 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-100 align-middle text-sage-800">
      <Icon size={18} aria-hidden="true" />
    </span>
  );
}

const stepsNe = [
  { Icon: MessageCircle, title: "कुराकानी", text: "तपाईंले भोगेको कुरा शान्त र गोप्य वातावरणमा सुनिन्छ।" },
  { Icon: ClipboardList, title: "जाँच", text: "तपाईंको इतिहास, निद्रा, स्वास्थ्य र दैनिक जीवन सँगै हेरिन्छ।" },
  { Icon: ShieldCheck, title: "तपाईंका लागि योजना", text: "कुराकानी उपचार, औषधि वा दुवै, सरल भाषामा बुझाइन्छ।" },
  { Icon: CalendarCheck, title: "फलोअप", text: "सुधारसँगै योजना मिलाउन नियमित समीक्षा गरिन्छ।" },
];

const steps = [
  { Icon: MessageCircle, title: "You talk", text: "A calm, private conversation about what you have been going through." },
  { Icon: ClipboardList, title: "Assessment", text: "Your history, sleep, health and daily life are looked at together." },
  { Icon: ShieldCheck, title: "A plan for you", text: "Talking therapy, medicine, or both, explained in simple words." },
  { Icon: CalendarCheck, title: "Follow-up", text: "Regular reviews so the plan changes as you get better." },
];

export function CareSteps({ lang = "en" }: { lang?: string }) {
  const ne = lang === "ne";
  const list = ne ? stepsNe : steps;
  return (
    <section className="mb-6 rounded-2xl bg-white p-7 shadow-sm" aria-labelledby="what-to-expect">
      <h2 id="what-to-expect" className="text-2xl font-bold">
        {ne ? "परामर्श कस्तो हुन्छ" : "What a visit looks like"}
      </h2>
      <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(({ Icon, title, text }, i) => (
          <li key={title} className="rounded-xl border border-stone-200 bg-stone-50 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-800 text-white">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold uppercase tracking-wide text-sage-700">{ne ? "चरण" : "Step"} {i + 1}</span>
            </div>
            <h3 className="mt-3 font-bold text-stone-900">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-stone-600">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
