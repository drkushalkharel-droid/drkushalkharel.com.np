export type DocArticleSection = {
  heading: string;
  body: string;
};

export type DocArticle = {
  slug: string;
  title: string;
  category: string;
  language: "Nepali" | "Bilingual";
  sourceFile: string;
  description: string;
  sections: DocArticleSection[];
  // Article-specific FAQs, shown on the page and emitted as FAQPage JSON-LD. Without this,
  // the knowledge page falls back to a short generic English set.
  faqs?: { question: string; answer: string }[];
  // Short, clean English condition name (e.g. "dementia", "PTSD") used to
  // build SEO/AEO-friendly section headings for articles that still use
  // generic clinical section labels ("Causes", "Diagnosis", etc.) instead
  // of bespoke headings. Only needed where such generic labels are used.
  topic?: string;
  // Short bilingual definition shown near the top of the page for terms
  // people search as "X meaning in Nepali" — only populated where that
  // search pattern is confirmed (Search Console), not for every article.
  nepaliMeaning?: { term: string; meaning: string };
  // Optional explanatory diagram shown right after the "How Dr. Kharel
  // approaches this" section. Only set where a genuine, informative diagram
  // exists among the site's existing clinical diagram set — not generic
  // decoration.
  diagram?: { src: string; alt: string; caption: string };
};

import { aiNepaliArticles } from "./aiNepaliArticles";
import { sexualHealthArticles } from "./sexualHealthArticles";
import { nepaliTwinArticles } from "./nepaliTwinArticles";
import { nepaliTwinArticles2 } from "./nepaliTwinArticles2";
import { nepaliTwinArticles3 } from "./nepaliTwinArticles3";
import { nepaliTwinArticles4 } from "./nepaliTwinArticles4";
import { nepaliTwinArticles5 } from "./nepaliTwinArticles5";
import { nepaliTwinArticles6 } from "./nepaliTwinArticles6";
import { nepaliTwinArticles7 } from "./nepaliTwinArticles7";
import { nepaliTwinArticles8 } from "./nepaliTwinArticles8";
import { nepaliTwinArticles9 } from "./nepaliTwinArticles9";
import { nepaliTwinArticles10 } from "./nepaliTwinArticles10";
import { nepaliTwinArticles11 } from "./nepaliTwinArticles11";
import { nepaliTwinArticles12 } from "./nepaliTwinArticles12";
import { nepaliTwinArticles13 } from "./nepaliTwinArticles13";
import { nepaliTwinArticles14 } from "./nepaliTwinArticles14";

const baseDocArticles = [
  {
    "slug": "boost-mental-health",
    "faqs": [
      {"question": "What are simple daily habits that improve mental health?", "answer": "Protect your sleep with a consistent schedule, move your body regularly, stay connected with someone you trust, make stress manageable by breaking tasks into small steps, and be careful with alcohol, tobacco and drugs. Small, repeatable habits work best."},
      {"question": "Does good mental health mean being happy all the time?", "answer": "No. Mental health means having enough emotional balance, energy and support to cope with daily life, work, study and setbacks, not feeling happy every moment."},
      {"question": "When should I see a psychiatrist instead of relying on self-help?", "answer": "Seek a professional assessment if sadness, worry, panic, anger, sleep problems, substance use or loss of interest lasts two weeks or more, gets worse, or affects work, study, relationships or self-care."},
      {"question": "What should I do if I am thinking of harming myself?", "answer": "Seek urgent help now: tell a trusted person, go to the nearest emergency department, or contact local emergency services. Do not stay alone."},
    ],
    "title": "How to Boost Mental Health: Practical Daily Habits | मानसिक स्वास्थ्य कसरी सुधार्ने",
    "category": "Mental Wellness",
    "language": "Bilingual",
    "sourceFile": "website-original",
    "description": "A practical English and Nepali guide by Dr. Kushal Kharel on improving mental health with sleep, movement, connection, stress management and timely professional support in Kathmandu, Nepal.",
    "sections": [
      {
        "heading": "What does boosting mental health mean? | मानसिक स्वास्थ्य सुधार्नु भनेको के हो?",
        "body": "Mental health is not about feeling happy every moment. It means having enough emotional balance, energy and support to cope with daily life, work, study, relationships and setbacks. Small, repeatable habits can protect wellbeing and can support treatment when someone is living with anxiety, depression or another mental-health condition.\n\nमानसिक स्वास्थ्य राम्रो हुनु भनेको सधैं खुसी रहनु मात्र होइन। दैनिक जीवन, काम, पढाइ, सम्बन्ध र तनावसँग सामना गर्न सक्ने भावनात्मक सन्तुलन, ऊर्जा र सहयोग हुनु हो। साना तर नियमित बानीले मानसिक स्वास्थ्य जोगाउन मद्दत गर्छन् र चिन्ता, डिप्रेसन वा अन्य मानसिक समस्या हुँदा उपचारसँगै उपयोगी हुन्छन्।"
      },
      {
        "heading": "How Dr. Kharel approaches this | डा. खरेलको सहयोग गर्ने तरिका",
        "body": "When patients come in feeling generally low or overwhelmed rather than with one specific diagnosis, I first ask about the basics -- sleep, meals, movement, and who they can talk to -- before reaching for a label. Small, sustainable changes in these areas often bring real relief on their own, and for some patients that is most of the plan. When symptoms run deeper, at the Kalanki clinic or over a Google Meet video consultation I build on that same foundation with talk therapy or medication, reviewing what is actually helping at each follow-up.\n\nबिरामी कुनै एउटै किटानी लक्षणभन्दा सामान्यतया थाकेको वा गह्रुँगो महसुस लिएर आउँदा, म पहिले निद्रा, खाना, हिँडडुल र कुरा गर्न सक्ने मान्छे कोसँग छ भनेर सोध्छु, तुरुन्तै लेबल नलगाई। यी सामान्य कुरामा सानो तर दिगो परिवर्तनले नै धेरैलाई साँच्चै राहत दिन्छ, र कतिपयका लागि यही नै मुख्य उपचार बन्छ। लक्षण अझ गहिरो भएमा, कालंकीको क्लिनिकमा वा गुगल मिट भिडियो परामर्शबाट सोही आधारमा कुराकानी-उपचार वा औषधि थप्छु, र हरेक फलोअपमा साँच्चै के काम गरिरहेको छ भनेर पुनरावलोकन गर्छु।"
      },
      {
        "heading": "1. Protect your sleep | निद्रालाई प्राथमिकता दिनुहोस्",
        "body": "Aim for a consistent sleep and wake time, including on most weekends. Reduce caffeine late in the day, keep screens away for the last hour before bed when possible, and create a quiet wind-down routine. Poor sleep can make low mood, irritability, anxiety and concentration problems feel stronger.\n\nहरेक दिन सम्भव भएसम्म एउटै समयमा सुत्ने र उठ्ने बानी बनाउनुहोस्। साँझपख चिया, कफी वा अन्य क्याफिन कम गर्नुहोस्, सुत्नुअघि एक घण्टा मोबाइल वा स्क्रिनबाट टाढा रहने प्रयास गर्नुहोस् र शान्त दिनचर्या बनाउनुहोस्। निद्रा बिग्रिँदा उदासी, चिडचिडापन, चिन्ता र ध्यान केन्द्रित गर्न गाह्रो हुने समस्या बढ्न सक्छ।"
      },
      {
        "heading": "2. Move your body regularly | शरीरलाई नियमित चलायमान राख्नुहोस्",
        "body": "Choose movement you can sustain: a brisk walk, cycling, yoga, dancing, stretching or a sport. Even short sessions are useful when done regularly. Start gently if you have been inactive, and speak with a clinician before major changes if you have a medical condition.\n\nतपाईंले निरन्तर गर्न सक्ने गतिविधि छान्नुहोस्: छिटो हिँड्ने, साइकल चलाउने, योग, नाच्ने, स्ट्रेचिङ वा खेलकुद। छोटो समयको व्यायाम पनि नियमित भयो भने उपयोगी हुन्छ। लामो समयदेखि निष्क्रिय हुनुहुन्छ भने बिस्तारै सुरु गर्नुहोस्; शारीरिक रोग छ भने ठूलो परिवर्तनअघि स्वास्थ्यकर्मीसँग सल्लाह लिनुहोस्।"
      },
      {
        "heading": "3. Stay connected and ask for support | सम्बन्धमा जोडिनुहोस् र सहयोग माग्नुहोस्",
        "body": "Talk honestly with a trusted friend, family member, colleague or community member. Connection does not require solving every problem; being heard can reduce isolation. If speaking feels difficult, begin with a simple message such as, “I have been stressed lately and could use someone to listen.”\n\nविश्वासिलो साथी, परिवारका सदस्य, सहकर्मी वा समुदायका व्यक्तिसँग खुलेर कुरा गर्नुहोस्। हरेक समस्या तुरुन्त समाधान गर्नुपर्छ भन्ने छैन; कसैले सुन्नु मात्रले पनि एक्लोपन घटाउन सक्छ। बोल्न गाह्रो लागेमा “मलाई पछिल्लो समय धेरै तनाव भएको छ, कसैले सुनीदिए हुन्थ्यो” जस्तो सानो सन्देशबाट सुरु गर्न सक्नुहुन्छ।"
      },
      {
        "heading": "4. Make stress manageable | तनावलाई व्यवस्थित बनाउनुहोस्",
        "body": "Break large tasks into the next small step, take brief pauses, and write down what is within your control today. Slow breathing, prayer or meditation, time outdoors, music and journaling can help some people settle their nervous system. Choose what is safe, practical and meaningful for you.\n\nठूला कामलाई सानो अर्को कदममा बाँड्नुहोस्, बीचबीचमा छोटो विश्राम लिनुहोस् र आज तपाईंको नियन्त्रणमा के छ भनेर लेख्नुहोस्। बिस्तारै सास फेर्ने अभ्यास, प्रार्थना वा ध्यान, बाहिर समय बिताउने, संगीत सुन्ने र डायरी लेख्ने बानीले कतिपयलाई मन शान्त पार्न मद्दत गर्छ। तपाईंका लागि सुरक्षित, व्यवहारिक र अर्थपूर्ण उपाय छान्नुहोस्।"
      },
      {
        "heading": "5. Be careful with alcohol, tobacco and drugs | रक्सी, सुर्ती र लागूपदार्थमा सावधानी अपनाउनुहोस्",
        "body": "Alcohol, cannabis and other substances may seem to provide short-term relief, but they can worsen sleep, anxiety, mood symptoms and decision-making. Nicotine and excess caffeine can also heighten physical symptoms of anxiety. Support is available if cutting down feels hard; needing help is not a personal failure.\n\nरक्सी, गाँजा वा अन्य लागूपदार्थले केही समय राहत दिएको जस्तो लाग्न सक्छ, तर निद्रा, चिन्ता, मुड र निर्णय गर्ने क्षमतामा नकारात्मक असर पर्न सक्छ। सुर्ती र धेरै क्याफिनले पनि चिन्ताका शारीरिक लक्षण बढाउन सक्छन्। कम गर्न गाह्रो भइरहेको छ भने सहयोग उपलब्ध छ; सहयोग चाहिनु व्यक्तिगत कमजोरी होइन।"
      },
      {
        "heading": "When should you see a psychiatrist? | कहिले मनोचिकित्सकसँग भेट्ने?",
        "body": "Please seek a professional assessment if sadness, worry, panic, anger, sleep problems, substance use or loss of interest lasts for two weeks or more, worsens, or affects work, study, relationships or self-care. A psychiatrist can assess possible causes and discuss therapy, lifestyle support and medication only when appropriate.\n\nउदासी, अत्यधिक चिन्ता, आत्तिने समस्या, रिस, निद्राको समस्या, लागूपदार्थको प्रयोग वा रुचि हराउने अवस्था दुई हप्ता वा बढी रह्यो, झन् बढ्दै गयो, वा काम, पढाइ, सम्बन्ध तथा आफ्नो हेरचाहमा असर गर्‍यो भने पेशेवर मूल्याङ्कन लिनुहोस्। मनोचिकित्सकले सम्भावित कारण बुझेर थेरापी, जीवनशैली सहयोग र आवश्यक परेमा मात्र औषधिबारे सल्लाह दिन सक्छन्।"
      },
      {
        "heading": "Urgent safety support | आकस्मिक सुरक्षाका लागि सहयोग",
        "body": "If you are thinking about harming yourself or someone else, feel unable to stay safe, or are experiencing severe confusion, seek urgent help now. Tell a trusted person, go to the nearest emergency department, or contact local emergency services. Do not stay alone with an immediate safety risk.\n\nआफूलाई वा अरूलाई हानि पुर्‍याउने सोच आइरहेको छ, आफू सुरक्षित रहन नसक्ने जस्तो लागिरहेको छ, वा गम्भीर अलमल भएको छ भने तुरुन्त सहयोग खोज्नुहोस्। विश्वासिलो व्यक्तिलाई भन्नुहोस्, नजिकको आकस्मिक सेवा भएको अस्पताल जानुहोस् वा स्थानीय आपतकालीन सेवामा सम्पर्क गर्नुहोस्। तत्काल जोखिममा एक्लै नबस्नुहोस्।"
      },
      {
        "heading": "A realistic first step today | आजको व्यवहारिक पहिलो कदम",
        "body": "Pick one action for today: take a 10-minute walk, drink water and eat a regular meal, message someone you trust, or set a bedtime reminder. Improvement is usually gradual. If you need personalised mental-health support in Kathmandu or through an online consultation in Nepal, Dr. Kushal Kharel can help you make a treatment plan.\n\nआजका लागि एउटा मात्र कदम छान्नुहोस्: १० मिनेट हिँड्नुहोस्, पानी पिउनुहोस् र नियमित खाना खानुहोस्, विश्वासिलो व्यक्तिलाई सन्देश पठाउनुहोस्, वा सुत्ने समयको सम्झना राख्नुहोस्। सुधार प्रायः बिस्तारै हुन्छ। काठमाडौंमा वा नेपालभित्र अनलाइन व्यक्तिगत मानसिक स्वास्थ्य सहयोग चाहिन्छ भने डा. कुशल खरेलसँग परामर्श गरेर उपचार योजना बनाउन सक्नुहुन्छ।"
      }
    ]
  },
  {
    "slug": "adhd",
    "title": "Attention-Deficit/ Hyperactivity Disorder",
    "nepaliMeaning": { "term": "एडीएचडी / अत्यधिक चञ्चलता र ध्यान केन्द्रित गर्न नसक्ने समस्या", "meaning": "ध्यान केन्द्रित गर्न गाह्रो हुने, अत्यधिक चञ्चल हुने र आवेगमा आई काम गर्ने बालबालिका र वयस्कमा देखिने विकासात्मक मानसिक अवस्था।" },
    "topic": "attention-deficit/hyperactivity disorder (ADHD)",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "adhd.docx",
    "description": "Attention-Deficit/ Hyperactivity Disorder सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "ADHD (ध्यानको कमी र अति सक्रियताको विकार) बाल्यकालमा सुरु हुने, मस्तिष्कको विकाससँग सम्बन्धित अवस्था हो। यसमा कुनै काममा ध्यान केन्द्रित गर्न गाह्रो हुन्छ, आवेगमा तुरुन्त प्रतिक्रिया दिइन्छ र अत्यधिक सक्रियता देखिन्छ।"
      },
      {
        "heading": "डा. खरेलले ADHD लाई कसरी उपचार गर्नुहुन्छ",
        "body": "ADHD भएका धेरै बिरामी वा तिनका अभिभावक पहिलोपटक आउँदा 'यो अल्छी हो कि साँच्चै समस्या' भनेर अलमलिएका हुन्छन्। म पहिले बच्चा वा वयस्कको दैनिक व्यवहार, स्कुल वा कामको अवस्था र घरको वातावरणबारे विस्तृत कुरा गर्छु, अनि हरेकको लक्षण अनुसार फरक योजना बनाउँछु -- कसैलाई औषधि (जस्तै मिथाइलफेनिडेट) मात्रैले धेरै सुधार हुन्छ भने कसैलाई व्यवहार व्यवस्थापन सिकाउने थेरापी र स्कुलसँगको समन्वय बढी आवश्यक पर्छ। कालंकीको क्लिनिकमा वा अनलाइन फलोअपमा औषधिको मात्रा र असर नियमित समीक्षा गर्छु।"
      },
      {
        "heading": "Causes",
        "body": "ADHD मा मस्तिष्कको डोपामिन नामक रसायनको भूमिका हुन्छ। यो रसायनले शरीरको चालचलन, भावनाको उतारचढाव, ध्यान केन्द्रित गर्ने क्षमता र काम सम्पादन गर्ने सीपलाई असर गर्छ। त्यसैले ADHD भएका व्यक्तिमा देखिने ध्यानको कमी, आवेग र योजना बनाउन हुने कठिनाइ डोपामिनसँग जोडिएको मानिन्छ।\nवंशाणुगत अध्ययनले यो अवस्था जिनमार्फत परिवारमा सर्न सक्ने पनि देखाएका छन्।"
      },
      {
        "heading": "Transmission",
        "body": "ADHD सरुवा रोग होइन। सामाजिक, वातावरणीय र वंशाणुगत कारणहरूले यसको जोखिम बढाउन सक्छन्।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "पहिलो लक्षण अतिसक्रियता हो: उद्देश्यविना अत्यधिक चलिरहने। यस्ता बच्चा धेरै दौडिने, धेरै बोल्ने, एकै ठाउँमा बस्न नसक्ने र निरन्तर चलिरहने हुन्छन्।\nदोस्रो लक्षण आवेगशीलता हो: सोचविचारविना तुरुन्तै प्रतिक्रिया दिनु। अरूले कुरा गरिरहेका बेला बीचमै बोल्ने, पालो पर्खन नसक्ने, काम सुरु गर्नुअघि पर्याप्त योजना नबनाउने र सामाजिक अवस्थालाई ध्यान नदिई आफ्नो विचार भन्ने यसका उदाहरण हुन्।\nतेस्रो लक्षण ध्यान दिन नसक्नु हो: काम अधुरै छोड्ने, एउटा काम पूरा नगरी अर्कोमा सर्ने, कामको मुख्य कुरामा ध्यान नदिने, गल्ती सुधार्न नसक्ने र सजिलै विचलित हुने।"
      },
      {
        "heading": "Types",
        "body": "ADHD का प्रकार यी हुन्:\n१. ध्यानको कमी बढी भएको प्रकार\n२. आवेग र अतिसक्रियता बढी भएको प्रकार\n३. मिश्रित प्रकार"
      },
      {
        "heading": "Risk Factors",
        "body": "धेरै अध्ययनअनुसार ADHD वंशाणुगत पनि हुन्छ। यसका अतिरिक्त वातावरणले पनि जोखिममा असर पार्छ, जस्तै अभिभावकको व्यवहार, साथीभाइको प्रभाव, विद्यालयको वातावरण, मस्तिष्कको संरचना र मस्तिष्कले काम गर्ने तरिका।"
      },
      {
        "heading": "Diagnosis",
        "body": "ADHD को मूल्याङ्कनका लागि मूल्याङ्कन फारमहरू प्रयोग गर्न सकिन्छ, जुन अभिभावकले पनि भर्न सक्छन्। यसले रोग पहिचान गर्न र रोग कसरी अघि बढिरहेको छ भन्ने थाहा पाउन मद्दत गर्छ। हेरचाहकर्ता वा अभिभावकसँग बच्चाबारे विस्तृत कुराकानी गर्ने र लक्षणहरू नियालेर हेर्ने काम पनि पहिचानमा सहयोगी हुन्छ।"
      },
      {
        "heading": "Treatment",
        "body": "ADHD को उपचार एउटै तरिकाले हुँदैन; यो बहुआयामिक हुन्छ। औषधिमा सबैभन्दा धेरै प्रयोग हुने मिथाइलफेनिडेट, डेक्सामफेटामिन र एम्फेटामिन समूहका औषधि हुन्। एटोमोक्सेटिन र ग्वानफासिन जस्ता अन्य औषधि पनि प्रयोग हुन्छन्। साथै थेरापीको सहयोगबाट व्यवहार सुधार्ने सीप सिकाउन सकिन्छ।"
      }
    ],
    "diagram": { "src": "/images/diagrams/adhd-executive-function.webp", "alt": "Diagram of the five ADHD executive function domains: attention, impulse control, working memory, emotional regulation, and time management and organization", "caption": "ADHD affects five distinct executive function domains, each with its own struggles and impact — not just “difficulty paying attention.”" }
  },
  {
    "slug": "alcohol-dependence-syndrome",
    "faqs": [
      { "question": "रक्सीको निर्भरता (Alcohol Dependence Syndrome) भनेको के हो?", "answer": "रक्सी धेरै खाने, पहिलेको मात्राले नपुग्ने, नखाँदा हात काम्ने वा बेचैनी हुने र छोड्न खोज्दा पनि नसक्ने अवस्था हो। यो इच्छाशक्तिको कमजोरी होइन, दिमागमा आएको परिवर्तन हो र उपचार सम्भव छ।" },
      { "question": "लामो समय खाएको रक्सी एक्कासि छोड्दा के हुन्छ?", "answer": "हात काम्ने, पसिना आउने, निद्रा नलाग्ने, दौरा पर्ने र भ्रम (Delirium Tremens) जस्ता खतरनाक लक्षण हुन सक्छन्, जसले ज्यानै जोखिममा पार्न सक्छ। त्यसैले चिकित्सकको निगरानीमा सुरक्षित डिटक्स चाहिन्छ।" },
      { "question": "रक्सीको लतको उपचार रिहेब मात्र हो?", "answer": "होइन। पहिले परामर्शबाट सुरु हुन्छ, र धेरैजसोलाई औषधि, काउन्सिलिङ र परिवारको सहयोगसहितको बाह्य उपचारले सघाउँछ। गम्भीर लक्षण, पहिले दौरा परेको वा पटक-पटक असफल भएमा अस्पताल वा रिहेब सिफारिस गरिन्छ।" },
      { "question": "परिवारले रक्सी खाने मान्छेलाई कसरी सघाउने?", "answer": "होसमा हुँदा शान्त भई कुरा गर्नुहोस्, दोष नदिनुहोस्, र डाक्टरसँग सँगै जाने प्रस्ताव गर्नुहोस्। व्यक्ति तयार नभए पनि परिवारले आफैँ पहिले मनोचिकित्सकसँग सल्लाह लिन सक्छ।" },
      { "question": "विदेशबाट रक्सीको लतका लागि परामर्श लिन सकिन्छ?", "answer": "सकिन्छ। फोन, WhatsApp वा भिडियोबाट गोप्य परामर्श लिन सकिन्छ। परामर्श पहिले हुन्छ, र रिहेब आवश्यक परे मात्र पछि सिफारिस गरिन्छ।" },
    ],
    "title": "Alcohol Dependence Syndrome",
    "topic": "alcohol dependence syndrome",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "ALCOHOL DEPENDENCE SYNDROME (ADS) copy.docx",
    "description": "Alcohol Dependence Syndrome सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "अल्कोहोल डिपेनडेन्स सिन्ड्रोम  भन्नाले रक्सि लगाएत रक्सि जन्य पदार्थ  मा निर्भरता हो।यो अवस्था को लक्ष्यण भनेको रक्सि धेरै  खाने , पैले खाइराखेको  मात्रा ले नपुग्ने , रक्सि केहि समय नाखादा तल तल लाग्ने र धेरै खान मन लाग्ने , नखाएमा सरिरिक लक्ष्यण हरु देखिने हो , त्यस्तै जिबन मा अरु कुरालाई भन्दा पनि रक्सि लाइ प्राथमिकता राख्नु , रक्सि र त्यो संग जोडिएको कुरामा मात्र ध्यान दिनु पनि यो अवस्था को लक्ष्यण हुन्। यो यौटा दिमाग को रोग र येस्मा दिर्घकालिन रुपमा देखिने , बारम्बार देखिने ,र यो बंशानुगत तथा सामाजिक अनि बातबरणिय कारण ले देखिन्छ"
      },
      {
        "heading": "डा. खरेलले रक्सी निर्भरताको उपचार कसरी गर्नुहुन्छ",
        "body": "रक्सीको धेरै मात्रा र लामो समयदेखि सेवन गरेका बिरामीलाई म सबैभन्दा पहिले एक्कासि छोड्दा हुन सक्ने खतरनाक withdrawal बारे स्पष्ट पार्छु -- त्यसैले घरमै जबरजस्ती छोड्नुभन्दा निगरानीमा सुरक्षित डिटक्स (आवश्यक परे बेन्जोडाइजेपिन र थायमिन सहित) सुझाव दिन्छु। त्यसपछि दीर्घकालीन रूपमा रक्सी चाहने इच्छा घटाउन सघाउने औषधि र काउन्सिलिङलाई व्यक्तिको अवस्था हेरी मिलाउँछु। परिवारलाई पनि यसलाई कमजोरी नभई स्वास्थ्य समस्याको रूपमा बुझाउने प्रयास गर्छु, र फलोअपमा प्रगति नियमित हेर्छु।"
      },
      {
        "heading": "Causes",
        "body": "अल्कोहोल निर्भरता सिन्ड्रोमको कारण जैविक, शारीरिक र वातावरणीय र सामाजिक कारकहरू सहित विभिन्न कारकहरूसँग जटिल छ। जैविक कारकहरू जसमा मस्तिष्कको भेन्ट्रल टेगमेन्टल क्षेत्रमा डोपामाइनको रिलीज समावेश छ जसले इनाम बढाउँछ र आनन्द दिन्छ। अन्य कारकहरू सहित, अल्कोहोलको दीर्घकालीन प्रयोगले सिन्याप्टिक प्लास्टिसिटी, स्नायु भिन्नता सहित लामो समयसम्म चल्ने मस्तिष्क परिवर्तनहरू निम्त्याउँछ। मानिसहरूको दीर्घकालीन प्रयोग सहित अन्य कारकहरूले व्यक्तिलाई निकासी संकेतहरूबाट राहत भन्दा आनन्द प्राप्त गर्न बढी पिउन बाध्य पार्छ। समयसँगै प्रिफ्रन्टल कोर्टेक्समा नियन्त्रण कम हुन थाल्यो, जसले रक्सीको प्रयोगमा नियन्त्रणलाई पनि रोक्छ। एमिग्डाला सहित विभिन्न मस्तिष्क भागहरूले निकासी संकेतहरू उत्पादन गर्दछ र हिप्पोक्याम्पसले संकेतहरूमा निर्भर मेमोरी दिन"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "अल्कोहल डिपेन्डेन्स सिन्ड्रोमका लक्षण र लक्षणहरू, अत्यधिक मात्रामा अल्कोहलको प्रयोग, अल्कोहल घटाउन असमर्थ, अल्कोहल छोड्न धेरै पटक असफल प्रयास, अल्कोहल सेवन छुटाउँदा फिर्ता लिने लक्षणहरू र अन्यमा अन्य रमाइलो स्रोतहरू भन्दा अल्कोहलको प्रयोगलाई प्राथमिकता दिने, र अल्कोहल पिउन चाहने समावेश छन्। यसको गम्भीरताका तीन स्तरहरू पनि छन्। हल्का संस्करणमा ११ मापदण्डहरू मध्ये दुई देखि तीन लक्षणहरू छन्, मध्यममा ११ मापदण्डहरू मध्ये ४-५ समावेश छन् र गम्भीरमा ११ मापदण्डहरू मध्ये ६ भन्दा बढी छन्।"
      },
      {
        "heading": "Types",
        "body": "अल्कोहोल प्रयोग विकारलाई हल्का, मध्यम र गम्भीर लक्षणहरूको गम्भीरता अनुसार वर्गीकृत गरिएको छ। यो ११ मापदण्डहरू मध्ये तिनीहरूमा भएका लक्षणहरूको संख्या अनुसार हो। त्यहाँ अर्को अवधारणा छ जुन मदिराको प्रयोगको हानिकारक ढाँचाद्वारा दिइएको छ, जहाँ मदिरा शरीरलाई शारीरिक हानि पुर्‍याउने तरिकाले लिइन्छ।"
      },
      {
        "heading": "Diagnosis",
        "body": "अल्कोहल डिपेन्डेन्स सिन्ड्रोमको निदान गर्न, अल्कोहलको प्रयोग र यसको ढाँचाको बारेमा बिरामीहरूको इतिहास लिनु आवश्यक छ। icd 11 र dsm 5 अनुसार, हामी उपस्थित लक्षणहरूको लागि जाँच गर्न सक्छौं र निष्कर्षमा पुग्न सक्छौं। mcv र ggt सहित प्रयोगशाला परीक्षणहरू द्वारा सहायक निदान गर्न सकिन्छ।"
      },
      {
        "heading": "Treatment",
        "body": "एक्लोहोल डिपेन्डेन्स सिन्ड्रोमको उपचार बेन्जोडाइजापिन हो, यसको कार्य संयन्त्र मस्तिष्कमा GABA एगोनिस्टको सहजीकरण हो। दोस्रोमा थायामिन ट्याब्लेट हो। दीर्घकालीन उपचारमा औषधि लाइन एक्याम्प्रोसेट, बालकोफेन, टोपिरामेट, नाल्टेक्सोन, नेमफेन समावेश छन् जुन एन्टी क्र्याभिंग एजेन्टको रूपमा काम गर्छन्।"
      }
    ],
    "diagram": { "src": "/images/diagrams/alcohol-craving-relapse-cycle.webp", "alt": "Diagram of the alcohol craving-relapse cycle: trigger or stress, craving, drinking to cope, and guilt and withdrawal looping back", "caption": "The craving-relapse cycle: stress or triggers produce craving, drinking relieves it temporarily, and the guilt and withdrawal that follow feed the next stressor — an unacted craving typically passes within 15-20 minutes." }
  },
  {
    "slug": "autism-spectrum-disorder",
    "title": "Autism Spectrum Disorder",
    "topic": "autism spectrum disorder",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "autismspectrumdisorder.docx",
    "description": "Autism Spectrum Disorder सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "अटिजम स्पेक्ट्रम डिसअर्डर (अटिजम) बाल्यकालमा सुरु हुने, मस्तिष्कको विकाससँग सम्बन्धित अवस्था हो। यस्तो अवस्था भएका बच्चालाई अरूसँग कुराकानी गर्न, सामाजिक सम्बन्ध बनाउन र उमेरअनुसारको व्यवहार गर्न गाह्रो हुन सक्छ।\nयसलाई 'स्पेक्ट्रम' भनिनुको कारण सबै बच्चामा यो एकै किसिमले देखा नपर्नु हो। कसैमा लक्षण धेरै र कसैमा कम हुन्छन्।"
      },
      {
        "heading": "डा. खरेलले अटिजम भएका बच्चालाई कसरी हेर्नुहुन्छ",
        "body": "अटिजम 'स्पेक्ट्रम' भएकाले एउटै बच्चामा देखिने लक्षण अर्कोमा नमिल्न सक्छ, त्यसैले म पहिले अभिभावकसँग बच्चाको बोलचाल, आँखा जुधाइ, र दोहोरिने बानीबारे विस्तृत कुरा गर्छु। सामान्य मनोचिकित्सकको हैसियतले म प्रारम्भिक मूल्याङ्कन र अभिभावकलाई घरमै घुलमिल हुन सघाउने तरिका सिकाउँछु, र बढी जटिल वा विशेष सेवा चाहिने अवस्थामा उपयुक्त विशेषज्ञकहाँ रेफर गर्छु। लक्षण जति चाँडो पहिचान भयो त्यति नै राम्रो सुधार देखिने भएकाले, शंका लागेमा ढिलो नगरी मूल्याङ्कन गराउन सुझाव दिन्छु।"
      },
      {
        "heading": "Causes",
        "body": "अटिजम कुनै एउटा कारणले मात्र हुँदैन। धेरै अध्ययनले गर्भावस्थासँग जोडिएका केही कुरालाई जोखिमसँग जोडेका छन्, जस्तै आमालाई संक्रमण हुनु, गर्भावस्थामा मधुमेह हुनु, गर्भावस्थामा केही औषधि प्रयोग गर्नु, प्रदूषण, र जन्मिँदा बच्चामा अक्सिजनको कमी हुनु।\nजिन (वंशाणु) सँग सम्बन्धित परिवर्तनले पनि भूमिका खेल्छन्।\nउमेरले पनि केही जोखिम थप्छ: बुबाको उमेर ५० वर्षभन्दा माथि हुँदा र आमाको उमेर ४० वर्षभन्दा माथि हुँदा जोखिम अलि बढ्न सक्छ। केही अध्ययनमा २० वर्षभन्दा कम उमेरकी आमामा पनि जोखिम बढी देखिएको छ। यी जोखिम थोरै मात्र बढाउने कुरा हुन्; यस्तो अवस्थामा जन्मेका सबै बच्चामा अटिजम हुँदैन।"
      },
      {
        "heading": "Transmission",
        "body": "अटिजम सरुवा रोग होइन। यो एक व्यक्तिबाट अर्कोमा सर्दैन।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "DSM-5 अनुसार अटिजमका लक्षण दुई मुख्य समूहमा पर्छन्।\n१. सामाजिक सम्पर्क र सञ्चारमा कठिनाइ: आँखा जुधाएर कम बोल्ने, नाम बोलाउँदा कम प्रतिक्रिया दिने, भावना बाँड्न गाह्रो हुने, साथी बनाउन कठिन हुने, उमेरअनुसारको सामाजिक व्यवहार नदेखाउने, र हाउभाउबाट सम्पर्क गर्न वा अरूको हाउभाउ बुझ्न नसक्ने।\n२. दोहोरिने र सीमित व्यवहार र रुचि: एउटै काम बारम्बार गर्ने, हात हल्लाउने, गोलो घुम्ने, खेलौना वा वस्तु लाइनमा मिलाएर राख्ने, एउटै दैनिकी पछ्याउने, दैनिकीमा परिवर्तन भए मन नपराउने, कुनै एउटा वस्तु वा विषयमा अत्यधिक रुचि देखाउने।"
      },
      {
        "heading": "Types",
        "body": "पहिले बाल्यकालीन अटिजम, एस्पर्जर सिन्ड्रोम र बाल्यकालीन विघटनकारी विकार (childhood disintegrative disorder) जस्ता अलग नाम प्रयोग हुन्थे। अहिले DSM-5 मा यी सबैलाई एउटै 'अटिजम स्पेक्ट्रम डिसअर्डर' भित्र राखिएको छ।"
      },
      {
        "heading": "Risk Factors",
        "body": "जोखिम बढाउन सक्ने कुराहरू: बुबाको उमेर ५० वर्षभन्दा माथि हुनु, आमाको उमेर ४० वर्षभन्दा माथि वा २० वर्षभन्दा कम हुनु, गर्भावस्थामा संक्रमण हुनु (जस्तै रुबेला)। यी कारक भएमा अटिजम हुन्छ नै भन्ने होइन।"
      },
      {
        "heading": "Diagnosis",
        "body": "अटिजम रगत जाँच वा मस्तिष्कको इमेजिङ (MRI, CT) बाट पत्ता लाग्दैन। निदान क्लिनिकल मूल्याङ्कनबाट हुन्छ: बच्चाको व्यवहार हेर्ने, बच्चालाई हेरचाह गर्ने मानिससँग बच्चाको हाउभाउबारे कुरा गर्ने, र मान्य मूल्याङ्कन प्रश्नावलीहरू प्रयोग गर्ने।"
      },
      {
        "heading": "Treatment",
        "body": "अटिजम पूर्ण रूपले निको पार्ने उपाय छैन। तर चाँडै पहिचान गरेर चाँडै उपचार सुरु गरेमा धेरै सुधार देखिन्छ। केही उपायहरू: अभिभावकलाई बच्चासँग कसरी घुलमिल हुने भनेर सिकाउने, सामाजिक व्यवहार सिकाउने कार्यक्रम, राम्रो व्यवहार र सीप विकास गराउने संरचित कार्यक्रम, र बोलीभाषा तथा कुराकानी सिकाउने कार्यक्रम।"
      }
    ]
  },
  {
    "slug": "delirium",
    "title": "Delirium",
    "nepaliMeaning": { "term": "डेलिरियम / होस हराउने-भ्रम हुने अस्थायी अवस्था", "meaning": "प्रायः शारीरिक बिरामीपछि छोटो समयमै देखा पर्ने भ्रम, अस्पष्ट सोच र होसमा उतारचढाव हुने अस्थायी मानसिक अवस्था।" },
    "topic": "delirium",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "delerium.docx",
    "description": "Delirium सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "डेलिरियम भनेको अचानक सुरु हुने मस्तिष्कको सन्तुलन बिग्रिएको अवस्था हो। यसमा होसको स्तर, ध्यान केन्द्रित गर्ने क्षमता, सोच्ने र सम्झने क्षमता तथा व्यवहारमा नकारात्मक परिवर्तन आउँछ।\nपहिले ज्वरो वा संक्रमण हुँदा देखिने भएकाले यसलाई छोटो समय मात्र रहने अवस्था भनेर चिनिन्थ्यो। तर अहिले सबै डेलिरियम चाँडै निको हुँदैन भन्ने बुझिएको छ। यो विशेषगरी अस्पतालमा भर्ना भएका बिरामी, सघन उपचार कक्षमा उपचार गराएका बिरामी र वृद्ध व्यक्तिमा हुन्छ।"
      },
      {
        "heading": "डा. खरेलले डेलिरियम भएका बिरामीलाई कसरी उपचार गर्नुहुन्छ",
        "body": "प्रायः अस्पतालमा भर्ना भएका वा बृद्ध बिरामीमा अचानक अलमल वा भ्रम देखिँदा, म सबैभन्दा पहिले यसको मूल कारण (संक्रमण, दुखाइ, वा औषधिको असर जस्ता) पत्ता लगाउन प्राथमिकता दिन्छु, किनभने त्यो निको नपारी लक्षण मात्र थुनेर हुँदैन। परिवारलाई बिरामीसँग ठाउँ र समय सम्झाइराख्न, शान्त वातावरण बनाइराख्न सुझाव दिन्छु, र आवश्यक परेमा मात्र कम मात्रामा औषधि (जस्तै ह्यालोपेरिडोल) थप्छु। यो अस्थायी अवस्था भएकाले परिवारलाई धैर्य र सहयोगको महत्त्व पनि बुझाउँछु।"
      },
      {
        "heading": "Causes",
        "body": "डेलिरियमका विभिन्न कारण हुन्छन्, जसमा जैविक र वातावरणसँग सम्बन्धित कारण पर्छन्। एउटा सिद्धान्त ऑक्सिडेटिभ स्ट्रेसको हो, जसमा मस्तिष्कमा ऑक्सिडेटिभ स्ट्रेसले क्षति पुर्‍याएर मस्तिष्कका रसायनमा गडबडी ल्याउँछ र मस्तिष्कको काम बिग्रन सक्छ।\nदोस्रो, उमेर बढ्दै जाँदा मस्तिष्कको तनाव सहन सक्ने क्षमता घट्दै जान्छ र HPA axis भनिने तनावसँग जुध्ने प्रणालीमा असर पर्छ।\nअर्को सिद्धान्तअनुसार एसिटाइलकोलिन नामक रसायनको मात्रामा घटबढ हुँदा, वा मेलाटोनिनको मात्रा असन्तुलित हुँदा पनि डेलिरियम देखिन सक्छ।"
      },
      {
        "heading": "Transmission",
        "body": "डेलिरियम सरुवा रोग होइन।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "डेलिरियमको प्रमुख लक्षण यसको अचानक सुरु हुने स्वभाव हो: केही घण्टा वा दिनभित्रै सुरु हुन्छ र दिनभरि लक्षणमा धेरै उतारचढाव देखिन्छ, जस्तै एकछिन ठीक भएजस्तो हुने र केही समयपछि फेरि उस्तै हुने।\nबिरामीले कुरा र दिइएको काम बुझ्न र गर्न सक्दैनन्, बेलाबेला झस्किन्छन्, वरिपरिको वातावरण बुझ्दैनन् र भ्रमका कुरा गर्न सक्छन्। कोही बिरामी अत्यधिक बोल्छन्, कोही धेरै कम बोल्ने वा चुप हुन्छन्।"
      },
      {
        "heading": "Types",
        "body": "डेलिरियमका प्रकार:\n१. हाइपोएक्टिभ डेलिरियम: बिरामी धेरै शान्त हुने, निदाएजस्तो हुने, कम बोल्ने र सुस्त हुने।\n२. हाइपरएक्टिभ डेलिरियम: धेरै हल्ला गर्ने, चिच्याउने, उठिरहने र आक्रामक व्यवहार देखाउने।\n३. मिश्रित डेलिरियम: दुवै प्रकारका लक्षण हुन्छन्; कहिले धेरै सुस्त र कहिले धेरै उत्तेजित हुने।"
      },
      {
        "heading": "Risk Factors",
        "body": "डेलिरियमको जोखिम बढाउने अवस्थाहरू: पहिल्यैदेखि भएको मानसिक रोग (जस्तै डिमेन्सिया वा जन्मजात कमजोर स्मरणशक्ति, डिप्रेसन), अस्पतालको अवस्था (लामो समय अस्पतालमा बस्नु, विशेषगरी सघन उपचार कक्षमा भर्ना हुनु), अत्यधिक मादक पदार्थको सेवन, वृद्ध उमेर र टाउकोमा चोट।"
      },
      {
        "heading": "Diagnosis",
        "body": "रोग पहिचान गर्न सबैभन्दा पहिले रोगको विस्तृत मूल्याङ्कन गर्नुपर्छ: लक्षण के हुन्, कहिले सुरु भयो, कसरी बढ्दै वा घट्दै छन् र दिनभरमा कसरी बदलिन्छन् भन्ने बुझ्नुपर्छ। 4AT र CAM जस्ता धेरै मापन स्केल प्रयोग गरिन्छन्।"
      },
      {
        "heading": "Treatment",
        "body": "डेलिरियमको उपचारको मुख्य सिद्धान्त यो अवस्था ल्याउने कारण भेट्टाएर त्यसको उपचार गर्नु हो। यसको उपचार एउटै तरिकाको नभएर बहुआयामिक हुन्छ: परिवारसँग कुराकानी गराइराख्ने, बिरामीलाई ठाउँ र समय सम्झाइराख्ने, दुखाइ नियन्त्रणमा राख्ने।\nआवश्यक परे औषधि पनि प्रयोग गरिन्छ, जस्तै ह्यालोपेरिडोल। बेन्जोडाइजेपिन र मेलाटोनिन जस्ता सहयोगी औषधि पनि कहिलेकाहीँ प्रयोग हुन्छन्।"
      }
    ]
  },
  {
    "slug": "dementia",
    "title": "Dementia",
    "topic": "dementia",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "dementia.docx",
    "description": "Dementia सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "डिमेन्सिया मस्तिष्कको काम गर्ने क्षमता क्रमशः घट्दै जाने अवस्था हो, जसले सम्झने र सोच्ने शक्तिमा असर पार्छ। डिमेन्सिया एउटै रोग होइन; यो अल्जाइमर रोग, पार्किन्सन्स रोग, हन्टिङ्टन रोग र फ्रन्टोटेम्पोरल रोग जस्ता धेरै रोगले हुन्छ।"
      },
      {
        "heading": "डा. खरेलले डिमेन्सिया भएका बिरामी र परिवारलाई कसरी सघाउनुहुन्छ",
        "body": "डिमेन्सियाको लक्षण पूर्ण रूपमा उल्टाउन नसकिने भए पनि, म बिरामीको सम्झना र दैनिक व्यवहारको अवस्था हेरी उपयुक्त औषधि (जस्तै डोनेजेपील) सुरु गर्ने वा नगर्ने निर्णय गर्छु, र यसैसँगै परिवारलाई घरमा स्थिर दिनचर्या बनाउन, सम्झना अभ्यास गराउन र सुरक्षा जोखिम (जस्तै एक्लै बाहिर निस्कने) कम गर्न व्यावहारिक सुझाव दिन्छु। हरेक बिरामीको अवस्था र परिवारको क्षमता फरक हुने भएकाले योजना पनि सोहीअनुसार मिलाउँछु, र फलोअपमा बिस्तारै आउने परिवर्तन नियाल्छु।"
      },
      {
        "heading": "Causes",
        "body": "डिमेन्सियाको मुख्य कारण मस्तिष्कका कोषहरू बिस्तारै बिग्रँदै जानु हो। मुख्य रूपमा मस्तिष्कमा दुई परिवर्तन हुन्छन्: एमाइलोइड बिटा प्लाक जम्मा हुनु र ताउ प्रोटिनको गाँठो बन्नु। यसले स्मरणशक्तिमा असर पार्छ, व्यवहारमा परिवर्तन ल्याउँछ र सोच्ने क्षमता क्रमशः घट्दै जान्छ।\nपार्किन्सन्स रोगमा अल्फा-साइन्युक्लिन प्रोटिन भेटिन्छ, जसले शरीरको चाल सुस्त बनाउँछ र मानसिक क्षमता घटाउँछ।"
      },
      {
        "heading": "Transmission",
        "body": "डिमेन्सिया सरुवा रोग होइन।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "डिमेन्सियाको मुख्य लक्षण कुरा बिर्सनु हो: मानिस र वस्तुको नाम सम्झन गाह्रो हुने, नयाँ कुरा सिक्न कठिन हुने, ठाउँ बिर्सने, अलमल हुने र कतिपय अवस्थामा अरूसँग घुलमिल हुन गाह्रो हुने।\nरोग गम्भीर हुँदै जाँदा धेरै कुरा बिर्सिने, बोलीचाली कम हुँदै जाने, बोली सरल हुँदै जाने, निर्णय गर्ने क्षमता घट्ने र दैनिक काम गर्न गाह्रो हुने हुन्छ। कतिपयमा मुड परिवर्तन, चिडचिडापन, मानिस चिन्न नसक्ने, भ्रम वा नदेखिएको कुरा देख्ने जस्ता समस्या पनि देखिन्छन्।"
      },
      {
        "heading": "Types",
        "body": "डिमेन्सिया देखिने तरिकाअनुसार यस्ता हुन सक्छ:\n१. स्मरणशक्ति बढी बिग्रने प्रकार\n२. वस्तु देखेर चिन्न गाह्रो हुने प्रकार\n३. भाषासँग सम्बन्धित: शब्द भेट्न र बोल्न कठिन हुने प्रकार\n४. कार्यकारी (executive) प्रकार: योजना बनाउन, निर्णय गर्न र व्यवस्थापन गर्न गाह्रो हुने"
      },
      {
        "heading": "Risk Factors",
        "body": "डिमेन्सियाका जोखिम कारक धेरै छन्: उमेर बढ्नु, केही जिनसम्बन्धी कारण, महिला लिङ्ग र APOE ε4 जिन। यो जिन एउटा भए जोखिम लगभग ३ गुणा बढ्छ र दुईवटा भए झन्डै ९ गुणा बढ्छ।\nत्यस्तै उच्च रक्तचाप, मधुमेह, मोटोपन, धूमपान र अत्यधिक रक्सीको सेवनले पनि जोखिम बढाउँछ।"
      },
      {
        "heading": "Diagnosis",
        "body": "डिमेन्सिया पहिचान गर्न पहिले रोगको सम्पूर्ण इतिहास लिनुपर्छ: लक्षण अचानक सुरु भएको हो कि बिस्तारै, पहिलेभन्दा मस्तिष्कको क्षमता घटेको हो कि होइन, र अरू कुनै रोगले गर्दा हो कि होइन भन्ने बुझ्नुपर्छ।\nAPOE ε4 जिन जस्ता जैविक सूचकको जाँच पनि छ, तर यो प्रविधि सबैका लागि सहजै उपलब्ध छैन।"
      },
      {
        "heading": "Treatment",
        "body": "डिमेन्सिया पूर्ण रूपले निको पार्ने प्रविधि छैन, तर लक्षण कम गर्न सकिन्छ। लक्षण हल्का हुँदा सबैभन्दा बढी प्रयोग हुने औषधि डोनेपेजिल, रिभास्टिग्मिन र गालान्टामिन हुन्, र मध्यम अवस्थामा पनि औषधि प्रयोग हुन्छ।\nऔषधिबाहेक व्यावहारिक सहयोग पनि दिइन्छ: दैनिक दिनचर्या बनाउने, पारिवारिक सहयोग जुटाउने, स्मरण अभ्यास गराउने र जटिल व्यवहारको व्यवस्थापन गर्ने।"
      }
    ],
    "diagram": { "src": "/images/diagrams/aging-mci-dementia-spectrum.webp", "alt": "Diagram comparing normal aging, mild cognitive impairment and dementia across memory, daily functioning, insight and progression risk", "caption": "Normal aging, MCI and dementia sit on a continuum — this compares memory, daily functioning, insight and progression risk across all three." }
  },
  {
    "slug": "mania",
    "title": "MANIA",
    "topic": "mania",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "MANIA.docx",
    "description": "MANIA सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "म्यानिया एक किसिमको मानसिक अवस्था हो जसमा केही समयसम्म, सामान्यभन्दा धेरै समयका लागि, व्यक्तिको मुड अत्यधिक खुसी वा अत्यधिक रिसाहा हुन्छ। यसका अन्य लक्षण: धेरै हिँडडुल वा काम गर्ने, रिसमा सामान फाल्ने वा झगडा गर्ने, निद्रा नलाग्ने (सुत्न नपर्ने जस्तो लाग्ने), अत्यधिक आत्मविश्वास बढ्ने र आफूमा ठूलो शक्ति भएको वा ठूलो व्यक्ति भएको भ्रम हुने। यस्तो अवस्थामा आफ्ना गतिविधिले आसपासका मानिसलाई प्रभावित गर्ने गरी देखिन्छ।\nयी लक्षणले काम र दैनिक गतिविधिमा असर पार्छन्, र आफू तथा अरूलाई हानि नहोस् भनेर अस्पताल भर्ना गर्नुपर्ने अवस्था पनि आउन सक्छ।\nकेही लक्षण लागूपदार्थ सेवन गरेको वा छाडेको अवस्था तथा शारीरिक रोगसँग मिल्दाजुल्दा हुन्छन्, त्यसैले ती कारण होइनन् भनेर छुट्याउनु आवश्यक छ।"
      },
      {
        "heading": "डा. खरेलले म्यानिया भएका बिरामीलाई कसरी उपचार गर्नुहुन्छ",
        "body": "अत्यधिक उत्साहित, थोरै निद्रामा पनि चलिरहने वा जोखिमपूर्ण निर्णय लिइरहेको बिरामी ल्याउँदा परिवार प्रायः डराएका हुन्छन्। म पहिले बिरामीको र आफ्नो तथा अरूको सुरक्षा हेर्छु -- गम्भीर अवस्थामा अस्पताल भर्ना र मुड स्थिर पार्ने औषधि (जस्तै लिथियम) आवश्यक हुन सक्छ भने हल्का अवस्थामा नियमित फलोअप र औषधि समायोजन नै पुग्छ। लक्षण शान्त भएपछि परिवारलाई फेरि आउन सक्ने प्रारम्भिक संकेत चिन्न सिकाउँछु, ताकि भोलि छिटो सहयोग लिन सकियोस्।"
      },
      {
        "heading": "Causes",
        "body": "म्यानिया एउटै कारणले हुँदैन; यसमा वंशाणुगत, सामाजिक र मानसिक कारण हुन्छन्। पारिवारिक र जुम्ल्याहा अध्ययनले यो अवस्था ८०% सम्म वंशाणुगत हुन सक्ने देखाएका छन्। वंशाणुगत अध्ययनमा क्याल्सियम च्यानलसँग सम्बन्धित CACNA1C जस्ता जिनहरू पर्छन्। मस्तिष्कका विभिन्न भाग र तिनीहरूबीचको स्नायु जडानमा समस्या भएर पनि यो अवस्था हुन्छ। त्यस्तै मस्तिष्कका रसायन, जस्तै डोपामिन र सेरोटोनिनको मात्रा असन्तुलित हुँदा पनि यो देखिन्छ।\nलागूपदार्थको प्रयोग, निद्राको अनियमितता, जीवनमा भोगेका अप्रिय घटना र तनावले पनि यो अवस्था ल्याउन सक्छन्।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "यो एक निश्चित समयसम्म निरन्तर रूपमा असामान्य रूपले धेरै रिसाउने वा खुसी हुने, धेरै हिँडडुल गर्ने र शरीरमा धेरै ऊर्जा भएको अवस्था हो। यसमा निम्न लक्षणमध्ये ३–४ वटा हुनुपर्छ: अत्यधिक आत्मविश्वास, थोरै निद्राले पुग्ने, धेरै रिस उठ्ने, दिमागमा अनावश्यक कुरा धेरै चल्ने, र आफू वा अरूलाई हानि पुर्‍याउने हाउभाउ।\nयी लक्षण कम्तीमा १ हप्ता रहेको हुनुपर्छ, वा अस्पताल भर्ना गर्नुपर्ने अवस्था भएको हुनुपर्छ। साथै यी लक्षण कुनै लागूपदार्थको प्रयोग, त्यो छाड्दाको अवस्था वा शारीरिक रोगका कारण भएका हुनु हुँदैन।"
      },
      {
        "heading": "Types",
        "body": "बाइपोलार रोग गम्भीरताको आधारमा अलग-अलग प्रकारको हुन्छ। म्यानिया र डिप्रेसन एक पक्ष हुन् भने हाइपोम्यानिया अर्को पक्ष हो। अहिलेको मापदण्डअनुसार बाइपोलार १ हुन एउटा म्यानिया एपिसोड मात्र भए पनि पुग्छ। बाइपोलार २ मा हाइपोम्यानिया र डिप्रेसनको उतारचढाव हुन्छ। साइक्लोथाइमिया भनेको मुड निरन्तर रूपमा तलमाथि भइरहने र एकपछि अर्को आइरहने अवस्था हो।"
      },
      {
        "heading": "Risk Factors",
        "body": "म्यानियाका जोखिम कारकमा वंशाणुगत कारण र परिवारमा यस्तै लक्षण भएको इतिहास पर्छन्। वातावरणीय जोखिम पनि छन्, जस्तै बाल्यकालमा भोगेको तनाव, पारिवारिक सम्बन्धको समस्या, निरन्तर बिग्रेको निद्रा, र गाँजा तथा उत्तेजक पदार्थजस्ता लागूपदार्थ जसले म्यानिया ल्याउन सक्छन्।\nमहिलामा यो धेरै देखिन सक्छ, बारम्बार दोहोरिन सक्छ र लक्षण बढी आक्रामक रूपमा देखिन सक्छन्।"
      },
      {
        "heading": "Diagnosis",
        "body": "म्यानिया पहिचान गर्न भएका लक्षण र तिनको गम्भीरतालाई राम्ररी नियालेर हेरिन्छ। ३–४ वटा लक्षण मिल्यो भने, ती लक्षणले सामाजिक र पारिवारिक जीवनमा कस्तो असर पारेका छन् भनेर पनि गम्भीरता हेरिन्छ। साथै, परिवारसँग पनि रोगको अवस्थाबारे विस्तृत रूपमा बुझिन्छ।"
      },
      {
        "heading": "Treatment",
        "body": "म्यानियाको उपचारमा पहिलो छनोट प्रायः मुड स्टेबिलाइजर हुन्, जस्तै लिथियम र भाल्प्रोएट। आकस्मिक अवस्थामा साइकोसिसविरुद्धका औषधि ओलान्जापिन र रिसपेरिडोन पनि प्रयोग गर्न सकिन्छ। औषधिले नछोए वा रोग धेरै गम्भीर भए बिजुलीको तरङ्गबाट गरिने उपचार (ECT) पनि गर्न सकिन्छ।\nअन्य उपचार पद्धति, जस्तै पारिवारिक थेरापी, सोसियल रिदम थेरापी र इन्टरपर्सनल थेरापीले उपचारलाई सहज बनाउन र रोग फर्किने सम्भावना घटाउन मद्दत गर्छन्।"
      }
    ],
    "diagram": { "src": "/images/diagrams/bipolar-mood-cycle.webp", "alt": "Diagram of the bipolar mood cycle showing mania, hypomania, euthymia and depressive episodes over time", "caption": "Mood severity in bipolar disorder over time, from manic and hypomanic episodes through stable euthymia to depressive episodes." }
  },
  {
    "slug": "intellectual-development-disorder",
    "title": "Intellectual Development Disorder",
    "topic": "intellectual development disorder",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "intellectualdevelopment disorder.docx",
    "description": "Intellectual Development Disorder सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "बौद्धिक असक्तता बाल्यकालमा सुरु हुने अवस्था हो, जसमा सिक्ने क्षमता, कार्यशैली तथा व्यावहारिक ज्ञान र सीपमा सीमितता हुन्छ। यसको मुख्य लक्षण औसतभन्दा कम बौद्धिक क्षमता हो; मानक जाँचमा IQ ७० भन्दा कम आउनु यसको परिभाषाको एक भाग हो।"
      },
      {
        "heading": "डा. खरेलले बौद्धिक असक्षमता भएका बिरामीलाई कसरी हेर्नुहुन्छ",
        "body": "बौद्धिक असक्षमता भएका बिरामीमा म औषधिलाई सधैं पहिलो विकल्प मान्दिन -- सक्दो धेरै व्यवहारिक र सिप विकास सहयोगबाट सुरु गर्छु, र आक्रामकता वा गम्भीर मुड समस्या साथमा भएमा मात्र न्यूनतम औषधि थप्छु। हरेक बिरामीको खास कारण (जस्तै डाउन सिन्ड्रोम वा अन्य) र क्षमता फरक हुने भएकाले योजना पनि व्यक्तिगत बनाउँछु, र परिवारलाई घरमा कसरी सघाउने भनेर स्पष्ट पार्छु। जटिल वा विशेष शिक्षा सेवा चाहिने अवस्थामा उपयुक्त ठाउँमा रेफर गर्न पनि सघाउँछु।"
      },
      {
        "heading": "Causes",
        "body": "बौद्धिक असक्ततासँग जोडिएका मुख्य कारण क्रोमोजोमसम्बन्धी गडबडी हुन्, जस्तै डाउन सिन्ड्रोम, पाटाउ सिन्ड्रोम, एडवर्ड्स सिन्ड्रोम, क्राई-डु-च्याट सिन्ड्रोम, विलियम्स सिन्ड्रोम, प्राडर–विली सिन्ड्रोम, एन्जेलम्यान सिन्ड्रोम र फ्र्याजाइल एक्स सिन्ड्रोम। त्यस्तै अटोसोमल र सेक्स-लिङ्क्ड अवस्था पनि कारण हुन्, जस्तै फेनाइलकेटोन्युरिया, होमोसिस्टिन्युरिया, ग्यालाक्टोसेमिया, टे–स्याक्स रोग र म्युकोपोलिस्याकाराइडोसिस।\nगर्भावस्थासँग सम्बन्धित कारण पनि हुन्छन्, जस्तै औषधि, विषाक्त पदार्थ, संक्रमण र भ्रूणको वृद्धिमा अवरोध। प्रसूतिकालीन कारण पनि छन्, जस्तै जन्मका बेला लागेको चोट, र नवजात अवस्थामा देखिने जन्डिस।"
      },
      {
        "heading": "Transmission",
        "body": "बौद्धिक असक्तता सरुवा रोग होइन। तर कारण वंशाणुगत भएमा यो एउटा पुस्ताबाट अर्कोमा सर्न सक्छ; वंशाणुगत नभएका कारणले पनि यो हुन सक्छ।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "बौद्धिक असक्ततामा आत्म-हानि र आक्रामक व्यवहार देखिन सक्छन्, र मूल कारणअनुसार अरू लक्षण पनि देखिन्छन्। जस्तै: प्राडर–विली सिन्ड्रोममा अत्यधिक खाने व्यवहार र मनोवैज्ञानिक समस्या हुने जोखिम; डाउन सिन्ड्रोम भएका व्यक्तिमा अल्जाइमर रोगको उच्च दर; विलियम्स सिन्ड्रोममा चिन्ता विकार; र लेश–न्याहन तथा स्मिथ–म्याजेनिस सिन्ड्रोममा गम्भीर आत्म-हानिकारक व्यवहार।"
      },
      {
        "heading": "Types",
        "body": "यो दुई समूहमा बाँडिन्छ:\n१. जैविक समूह: स्पष्ट जैविक कारणले विकासमा असर गर्छ र प्रायः मध्यम देखि गम्भीर बौद्धिक असक्तता हुन्छ।\n२. उपसांस्कृतिक समूह: विकास ढिलो हुनुको स्पष्ट कारण भेटिँदैन। यसमा जिनको भूमिका कम हुन्छ तर सामाजिक कारण धेरै र महत्त्वपूर्ण हुन्छन्।"
      },
      {
        "heading": "Risk Factors",
        "body": "जोखिमका कारणमा जैविक कारण धेरै छन्, जस्तै क्रोमोजोमको असामान्यता, अटोसोमल अवस्था र विषाक्त पदार्थ। कहिलेकाहीँ समयअगावै जन्मनु र गर्भावस्थामा मादक पदार्थको सेवन गर्नु पनि जोखिम हो।"
      },
      {
        "heading": "Diagnosis",
        "body": "यो अवस्था पहिचान गर्न बिरामी र उसको हेरचाह गर्ने व्यक्तिसँग लक्षणको इतिहास लिइन्छ। बिरामीको मानसिक अवस्थाको जाँच गरिन्छ। लक्षणलाई समयअनुसार नियालेर हेर्ने काम दोहोर्‍याउन पनि सकिन्छ।"
      },
      {
        "heading": "Treatment",
        "body": "यो अवस्थामा औषधि सकेसम्म कम प्रयोग गरिन्छ। लक्षण सुधार भएपछि औषधि घटाउने र औषधिका नकारात्मक असरबारे पुनर्विचार गर्न सकिन्छ। यससँग मिसिएर आउने रिस वा आक्रामकतामा डोपामिन अवरोधक औषधि प्रयोग गरिन्छ भने, साथमा रहेको डिप्रेसन र चिन्तामा SSRI औषधि प्रयोग गर्न सकिन्छ। भावनात्मक अस्थिरताका लागि लिथियमजस्तो औषधि प्रयोग गर्न सकिन्छ।"
      }
    ]
  },
  {
    "slug": "insomnia",
    "title": "Insomnia",
    "nepaliMeaning": { "term": "अनिद्रा / निद्रा नलाग्ने समस्या", "meaning": "रातभर सजिलै निदाउन नसक्ने, बारम्बार ब्युँझने वा चाँडै ब्युँझेर फेरि निदाउन नसक्ने समस्या।" },
    "topic": "insomnia",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "INSOMNIA copy.docx",
    "description": "Insomnia को नेपाली अर्थ अनिद्रा (निद्रा नलाग्ने समस्या) हो। अनिद्राको अर्थ, लक्षण, कारण, निदान, उपचार र कहिले डाक्टरलाई देखाउने भन्ने बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "अनिद्रा (Insomnia) भनेको के हो?",
        "body": "Insomnia को नेपाली अर्थ अनिद्रा हो, अर्थात् निद्रा नलाग्ने समस्या। यसको मतलब रातभर सजिलै निदाउन नसक्नु, बारम्बार ब्युँझनु वा बिहान चाँडै ब्युँझेर फेरि निदाउन नसक्नु हो।\n\nचिकित्सकीय रूपमा, अनिद्रा विकार भनेको निद्रा सुरु गर्न र कायम राख्न कठिनाइ हुनु वा बिहान चाँडै उठ्नु र फेरि निदाउन नसक्नु, हप्तामा कम्तिमा तीन रात र कम्तिमा तीन महिनासम्म रहनु, र दिनको कामकाजमा समस्या वा कमजोरी हुनु हो।"
      },
      {
        "heading": "डा. खरेलले अनिद्राको उपचार कसरी गर्नुहुन्छ",
        "body": "धेरै महिनादेखि राति सजिलै निदाउन नसक्ने बिरामीलाई म तुरुन्तै निद्राको औषधि दिनुभन्दा पहिले सुत्ने बानी, चिन्ता र दिनचर्याबारे विस्तृत कुरा गर्छु, किनभने अनिद्राको कारण फरक-फरक हुन सक्छ। धेरैलाई निद्रा-केन्द्रित व्यवहारिक थेरापी (सुत्ने समय व्यवस्थापन, उत्तेजना नियन्त्रण) ले नै राम्रो सुधार गर्छ, र औषधि चाहिएमा पनि छोटो समयका लागि मात्र प्रयोग गर्छु। कालंकीको क्लिनिकमा वा अनलाइन परामर्शमार्फत यो योजना फलोअपमा पुनरावलोकन गर्छु।"
      },
      {
        "heading": "अनिद्राका लक्षण के-के हुन्?",
        "body": "अनिद्राका मुख्य लक्षणहरूमा निद्रा सुरु गर्न र कायम राख्न गाह्रो हुनु, बिहान सबेरै उठ्नु र फेरि निदाउन नसक्नु समावेश छ। अन्य लक्षणहरूमा सुत्ने समयमा निदाउन गाह्रो हुनु, रातमा बारम्बार उठ्नु र दिनभरि थकान, चिडचिडापन, चिन्ता गर्न कठिनाइ र मुडमा समस्या जस्ता समस्याहरू समावेश छन्।"
      },
      {
        "heading": "अनिद्राका प्रकार कस्ता छन्?",
        "body": "अनिद्रा विकारलाई तीव्र वा दीर्घकालीन रूपमा वर्गीकृत गर्न सकिन्छ। तीव्र अनिद्रा तीन महिनाभन्दा कम समयसम्म रहन्छ र मुख्यतया यसका साथ आउने तनावका कारणले हुन्छ। दीर्घकालीन अनिद्रा ३ महिनाभन्दा बढी समयसम्म रहन्छ र यो प्राथमिक कारण वा अन्य अवस्थाहरूसँग मिलेर हुन सक्छ। अन्य वर्गीकरणहरू पनि प्रयोग गर्न सकिन्छ जस्तै निद्राको सुरुवातको आधार, निद्राको मर्मतसम्भार र बिहान सबेरै उठ्ने अनिद्राका उपप्रकारहरू।"
      },
      {
        "heading": "अनिद्राका कारण के-के हुन्?",
        "body": "अनिद्राको कारणमा जटिल अन्तरक्रिया समावेश हुन्छ जसमा पूर्वनिर्धारित कारक, अवक्षेपणकारी कारक र निरन्तर कारक समावेश हुन्छ। तनावपूर्ण जीवन, आनुवंशिक जोखिम, पूर्णतावाद र चिन्ता जस्ता व्यक्तित्वका विशेषताहरूले पूर्वनिर्धारित कारकहरूको रूपमा काम गर्छन्। मानिसहरूले तनावपूर्ण परिस्थितिहरूको सामना कसरी गर्छन्, ओछ्यानमा धेरै समय बिताउने र निद्राको बारेमा चिन्ता गर्ने जस्ता केही बानीहरू अवक्षेपणकारी कारकहरूमा समावेश छन्। जैविक कारकहरूमा, यसमा GABA, सेरोटोनिन, नोराड्रेनालाईन र ओरेक्सिन जस्ता न्यूरोट्रान्समिटरहरू समावेश छन्|"
      },
      {
        "heading": "अनिद्राका जोखिम कारक के-के हुन्?",
        "body": "केही जोखिम कारकहरूमा वृद्ध उमेर, महिला लिङ्ग, कम सामाजिक आर्थिक स्थिति समावेश छ। विशेष मानसिक रोगको अवस्थामा, जस्तै चिन्ता र डिप्रेसनले पनि इस्नोमनिया निम्त्याउँछ। मुटुको जोखिम, श्वासप्रश्वास रोग सहित केही चिकित्सा अवस्थाहरूले पनि निद्रा विकारहरूमा योगदान पुर्‍याउँछन्। तनाव, क्याफिन, एल्कोहोल, निकोटिन केही कारकहरू हुन् जसले निद्रामा बाधा पुर्‍याउन सक्छ। शिफ्टमा काम गर्दा, रातको ड्युटीले पनि अनिद्रा निम्त्याउन सक्छ।"
      },
      {
        "heading": "अनिद्रा सर्छ कि सर्दैन?",
        "body": "अनिद्रा सरुवा रोग होइन। यो एक व्यक्तिबाट अर्को व्यक्तिमा सर्दैन, तर परिवारमा निद्रासम्बन्धी समस्या, चिन्ता वा अन्य जोखिम कारक देखिन सक्छन्।"
      },
      {
        "heading": "अनिद्राको निदान कसरी गरिन्छ?",
        "body": "अनिद्राको निदान विस्तृत निद्राको इतिहास लिएर गरिन्छ। यसमा कम्तिमा दुई हप्ताको निद्राको डायरी (कति बजे सुत्ने, कति बजे उठ्ने, रातमा कतिपटक ब्युँझने), Insomnia Severity Index प्रश्नावली, साथमा डिप्रेसन वा चिन्ता छ कि छैन भन्ने जाँच, र घुर्ने, सास रोकिने वा खुट्टामा असजिलो हुने जस्ता अन्य निद्रा समस्याबारे सोधपुछ समावेश हुन्छ।\n\nपोलिसोम्नोग्राफी (निद्राको अध्ययन) सामान्य अनिद्रामा नियमित रूपमा गरिँदैन; स्लिप एपनिया जस्तो अर्को निद्रा समस्याको शंका भएमा मात्र गरिन्छ।"
      },
      {
        "heading": "निद्रा नपरेको उपचार: अनिद्राको उपचार कसरी गरिन्छ?",
        "body": "अनिद्राको लागि औषधीय र गैर-औषधि दुवै उपचार विधि प्रयोग गरिन्छ। पहिलो लाइन उपचार अनिद्राको लागि संज्ञानात्मक बाह्वियरल थेरापी हो, जसमा निद्रा प्रतिबन्ध थेरापी, उत्तेजना नियन्त्रण, संज्ञानात्मक थेरापी र निद्रा नियन्त्रण जस्ता प्रविधिहरू छन्। औषधीय थेरापीमा बेन्जोडायजेपाइनहरू, जोल्पिडम, जोपिक्लोन सहित गैर-बेन्जोडायजापाइनहरू जस्ता औषधिहरू समावेश छन् र अन्य औषधिहरूमा रामेल्टन जस्ता मेलाटोनिन रिसेप्टर एगोनिस्टहरू समावेश छन्। केही अन्य औषधिहरूमा एन्टीहिस्टाइम, सेडेटिभ एन्टिडिप्रेसन्ट औषधिहरूको समूह समावेश छ।\n\nधेरैजसो मार्गनिर्देशनमा CBT-I लाई औषधिभन्दा पहिले सिफारिस गरिन्छ, किनकि यसले औषधिको साइड इफेक्ट वा निर्भरताको जोखिमबिना तुलनात्मक वा राम्रो दीर्घकालीन प्रभाव दिन्छ। तर छोटो समयका लागि, वा CBT-I उपलब्ध नभएमा वा एक्लै पर्याप्त नभएमा, औषधि पनि प्रयोग गर्न सकिन्छ।"
      },
      {
        "heading": "अनिद्रामा कहिले डाक्टरलाई देखाउने?",
        "body": "निद्राको समस्या धेरै महिनासम्म रहेमा, वा दिनको कामकाज, पढाइ वा सुरक्षामा असर पारेमा मनोचिकित्सकसँग परामर्श गर्नुहोस्।\n\nअनिद्रा आफैँमा प्रायः आकस्मिक मानसिक अवस्था होइन, तर साथमा गम्भीर डिप्रेसन वा आत्महत्याको सोच भएमा तुरुन्तै जाँच गराउनुहोस्। त्यसैगरी सुत्दा सास रोकिने, निसास्सिने वा हाँफ्ने जस्तो लक्षण, वा गाडी चलाउँदा जस्ता अवस्थामा सुरक्षामा असर पर्ने गरी दिनभर अत्यधिक निद्रा लाग्ने समस्या (स्लिप एपनियाको सङ्केत हुन सक्छ) भएमा पनि पर्खिनु हुँदैन।"
      }
    ],
    "diagram": { "src": "/images/diagrams/circadian-sleep-cycle.webp", "alt": "Diagram of the circadian rhythm and sleep cycle showing alertness and melatonin balance across a 24-hour day and REM/light/deep sleep stages across the night", "caption": "The 24-hour circadian rhythm and nightly sleep-stage cycle that insomnia and poor sleep hygiene disrupt." }
  },
  {
    "slug": "gender-dysphoria",
    "title": "Gender Dysphoria",
    "topic": "gender dysphoria",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "GENDER DYSPHORIA copy.docx",
    "description": "Gender Dysphoria सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "लिङ्ग डिस्फोरिया भनेको तोकिएको लिङ्ग भएको व्यक्तिलाई सहज नहुनु र उनीहरूले आफ्नो लिङ्गको अभिव्यक्ति कसरी देखाउँछन् भन्ने कुरा परिवर्तन हुन सक्छ भनेर परिभाषित गरिएको छ। निदानको निष्कर्ष निकाल्नको लागि, मुडमा असंगति कम्तिमा छ महिनासम्म रहनुपर्छ। प्रमुख मापदण्डहरूमा अनुभवी लिङ्ग र तोकिएको लिङ्ग बीचको उल्लेखनीय असंगति, तोकिएको प्राथमिक र माध्यमिक यौन विशेषताहरूबाट उम्कने तीव्र इच्छा, अन्य लिङ्गको हुने तीव्र इच्छा, दोस्रो लिङ्गको रूपमा व्यवहार गरिनु समावेश छ। यो अवस्थाले सामाजिक, व्यावसायिक कार्यमा हानि पुर्‍याएको हुनुपर्छ।"
      },
      {
        "heading": "डा. खरेलले लिङ्ग डिस्फोरियाका बिरामीलाई कसरी सघाउनुहुन्छ",
        "body": "आफ्नो लिङ्ग पहिचानबारे द्वन्द्व वा पीडा लिएर आउने बिरामीलाई म सबैभन्दा पहिले सम्मानजनक र गैर-न्यायिक ठाउँ दिन्छु, जहाँ उनीहरूले आफ्नो अनुभव खुलेर भन्न सक्छन्। सहायक मनोचिकित्सा र परिवारसँगको सहज कुराकानीबाट सुरु गरेर, आवश्यक परेमा हर्मोन थेरापी वा अन्य विशेष सेवाका लागि उपयुक्त विशेषज्ञकहाँ रेफर गर्छु। उपचार हरेक बिरामीको आफ्नै आवश्यकता र गतिअनुसार व्यक्तिगत रूपमा मिलाउँछु, जबरजस्ती वा तयारी नभई कुनै निर्णयमा धकेल्दिन।"
      },
      {
        "heading": "Causes",
        "body": "लिङ्ग डिस्फोरियाको कारण जैविक, मनोवैज्ञानिक र सामाजिक कारकहरू मिलेर बनेको हुन्छ। आनुवंशिक कारकहरू, प्रसवपूर्व हर्मोनको जोखिम र मस्तिष्कको संरचना भिन्नताहरू सहित जैविक कारणहरू छन्। लिङ्ग डिस्फोरिया भएका व्यक्तिहरूको मस्तिष्कले पनि देखाउँछ कि मस्तिष्क उनीहरूको अनुभवी लिङ्गसँग नजिकको सम्बन्ध राख्छ जुन तोकिएको थियो। यद्यपि यो मानसिक रोग होइन र निदान गर्नको लागि समस्याको भागलाई बढी हाइलाइट गरिएको छ।"
      },
      {
        "heading": "Transmission",
        "body": "लिङ्ग डिस्फोरिया सरुवा रोग होइन। यो एक व्यक्तिबाट अर्को व्यक्तिमा सर्दैन; सम्मानजनक सहयोग र आवश्यक परे मानसिक स्वास्थ्य परामर्श उपयोगी हुन सक्छ।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "किशोरकिशोरी र वयस्कहरूमा डिस्फोरियाको संकेत र लक्षणहरूको लागि कसैको अनुभवी/व्यक्त लिङ्ग र तोकिएको लिङ्ग बीच उल्लेखनीय असंगति आवश्यक पर्दछ, : कसैको अनुभवी/व्यक्त लिङ्ग र प्राथमिक र/वा माध्यमिक यौन विशेषताहरू बीच उल्लेखनीय असंगति; कसैको प्राथमिक र/वा माध्यमिक यौन विशेषताहरूबाट छुटकारा पाउने बलियो इच्छा; अर्को लिङ्गको प्राथमिक र/वा माध्यमिक यौन विशेषताहरूको लागि बलियो इच्छा; अर्को लिङ्गको हुनको लागि बलियो इच्छा; अर्को लिङ्गको रूपमा व्यवहार गरिने बलियो इच्छा; वा कसैमा अर्को लिङ्गको विशिष्ट भावना र प्रतिक्रियाहरू छन् भन्ने बलियो विश्वास। यो अवस्था सामाजिक, व्यावसायिक, वा कार्यका अन्य महत्त्वपूर्ण क्षेत्रहरूमा क्लिनिक रूपमा महत्त्वपूर्ण संकट वा हानिसँग सम्बन्धित हुनुपर्छ।"
      },
      {
        "heading": "Types",
        "body": "एलिमिनेशन डिसअर्डर सरुवा रोग होइन। बारम्बार दिसा वा पिसाबको समस्या देखिएमा संक्रमण वा अन्य शारीरिक कारण छुट्याउन स्वास्थ्यकर्मीको मूल्याङ्कन आवश्यक हुन सक्छ।"
      },
      {
        "heading": "Risk Factors",
        "body": "लिङ्ग डिस्फोरियाको जोखिममा आनुवंशिक, वातावरणीय र व्यवहारिक घटक समावेश छन्।"
      },
      {
        "heading": "Diagnosis",
        "body": "लिङ्ग डिस्फोरियाको निदान बिरामी र परिवारका सदस्यहरूसँग इतिहास लिने र DSM5 बाट मानकीकृत निदान मापदण्डको प्रयोगको साथसाथै गर्न सकिन्छ। त्यसैले सबैभन्दा महत्त्वपूर्ण लक्षणहरू तोकिएको लिङ्ग र अनुभवी वा व्यक्त लिङ्ग बीचको चिह्नित तनाव हो र अवधि कम्तिमा छ महिनासम्म रहनुपर्छ। बच्चाहरूमा, आठ मध्ये छ मापदण्डहरू पूरा गर्न आवश्यक छ। निदानको लागि सामाजिक र व्यावसायिक तनाव पनि हुनुपर्छ।"
      },
      {
        "heading": "Treatment",
        "body": "लिङ्ग डिस्फोरियाको उपचार मनोसामाजिक हस्तक्षेप हो, जुन सबैभन्दा प्रभावकारी र समर्थित छ। सहायक मनोचिकित्सा, पारिवारिक उपचार र समर्थन समूहहरू सबैभन्दा प्रभावकारी छन्। हार्मोन थेरापी पनि प्रभावकारी देखाइएको छ, जसले विशेष गरी इच्छित लिङ्ग जस्तै परिवर्तनहरू देखाएर मद्दत गर्दछ। लिङ्ग पुष्टि गर्ने निश्चितताहरू जननांग शल्यक्रिया, छाती शल्यक्रिया सहित पनि उद्देश्य पुष्टि गर्न प्रयोग गरिन्छ। यद्यपि उपचार व्यक्तिगत आवश्यकता र प्राथमिकताहरू अनुसार अनुकूलित गर्न सकिन्छ।"
      }
    ]
  },
  {
    "slug": "elimination-disorder",
    "title": "Elimination Disorder",
    "topic": "elimination disorder",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "ELIMINATION DISORDER copy.docx",
    "description": "Elimination Disorder सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "एन्कपेरेसिस र एन्युरेसिस एलिमिनेशन डिसअर्डर अन्तर्गत पर्छन्। एलिमिनेशन डिसअर्डरलाई सामान्यतया बाल्यकालमा पिसाब वा दिसाको अनुपयुक्त निष्कासन सहितको अवस्थाको रूपमा परिभाषित गरिएको छ। एन्युरेसिस भनेको अनुपयुक्त ठाउँहरूमा पिसाब फेर्नु हो, चाहे स्वैच्छिक होस् वा अनैच्छिक वा जानाजानी, हप्तामा कम्तिमा दुई पटक कम्तिमा ३ हप्ता लगातार हुने। एन्कोपेरेसिसलाई उपयुक्त ठाउँहरूमा बारम्बार दिसाको पास हुनु हो, चाहे अनैच्छिक होस् वा जानाजानी, जुन महिनामा कम्तिमा एक पटक कम्तिमा ३ महिनासम्म हुन्छ र यो अवस्था कुनै पदार्थको शारीरिक प्रभाव वा अन्य चिकित्सा अवस्थाको कारणले हुनु हुँदैन|"
      },
      {
        "heading": "डा. खरेलले एन्युरेसिस/एन्कोपेरेसिस भएका बच्चालाई कसरी सघाउनुहुन्छ",
        "body": "राति पिसाब हुने वा दिसा नियन्त्रणमा समस्या भएका बच्चा ल्याउँदा अभिभावक प्रायः लाजमा परेका हुन्छन्, तर म पहिले यो सामान्य र उपचारयोग्य समस्या हो भनेर आश्वस्त पार्छु। म पहिले शारीरिक कारण (जस्तै दीर्घकालीन कब्जियत) छुट्याउँछु, अनि सकारात्मक तालिम, मूत्राशय अभ्यास वा अलार्म जस्ता व्यवहारिक उपायबाट सुरु गर्छु, र मनोवैज्ञानिक तनाव साथमा भएमा त्यसलाई पनि सम्बोधन गर्छु। अभिभावकलाई धैर्य र नियमित दिनचर्याको महत्त्व बुझाउनु यो योजनाको अभिन्न हिस्सा हो।"
      },
      {
        "heading": "Causes",
        "body": "यो जैविक, मनोवैज्ञानिक र विकासात्मक कारकहरूको संयोजनको कारण हुन्छ। यद्यपि, मूत्राशय नियन्त्रणको विकासमा ढिलाइ, मूत्राशयको क्षमतामा कमी, रात्रि पोलियुरिया र निद्राबाट कमजोर उत्तेजनाका कारण पनि एन्युरेसिस हुन सक्छ। आनुवंशिक कारकहरूले पनि यहाँ महत्त्वपूर्ण भूमिका खेल्छ। र encoparesis मा पुरानो कब्जियत र मल प्रभाव संग सम्बन्धित छ। मनोवैज्ञानिक कारकहरू जस्तै तनाव, चिन्ता, व्यवहारिक समस्याहरूले पनि भूमिका खेल्छ।"
      },
      {
        "heading": "Transmission",
        "body": "खाने विकार सरुवा रोग होइन। यो एक व्यक्तिबाट अर्को व्यक्तिमा सर्दैन, तर परिवार, सामाजिक दबाब, तनाव र मानसिक स्वास्थ्यका कारकहरूले जोखिममा प्रभाव पार्न सक्छन्।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "एन्युरेसिसलाई उपयुक्त ठाउँमा बारम्बार दिसा निस्कने रूपमा परिभाषित गरिएको छ भने एन्कोपेरेसिसलाई उपयुक्त ठाउँमा बारम्बार दिसा निस्कने रूपमा परिभाषित गरिएको छ। जबकि एन्कोपेरेसिसलाई अनुपयुक्त ठाउँमा बारम्बार दिसा निस्कने रूपमा परिभाषित गरिएको छ जुन अनैच्छिक वा जानाजानी हुन सक्छ र दुवैको सामाजिक, शैक्षिक र/वा कार्यका महत्त्वपूर्ण क्षेत्रहरूमा यसको प्रभाव हुन्छ।"
      },
      {
        "heading": "Types",
        "body": "यसका प्रकारहरूमा एन्युरेसिस र एक्नोपरेसिस समावेश थिए। एन्युरेसिसलाई नोक्चरल एन्युरेसिस, डायर्नल एन्युरेसिस, वा दुवै जस्ता लक्षणहरूको समय अनुसार थप विभाजन गरिएको छ। यसलाई प्राथमिक रूपमा पनि वर्गीकृत गर्न सकिन्छ, जब बच्चाले कहिल्यै कन्टिनन्स प्राप्त गर्दैन वा माध्यमिक रूपमा, जुन पूर्व कन्टिनन्स इतिहासको साथ हुन्छ। त्यस्तै गरी एन्कोपेरेसिसको साथ, प्राथमिक र माध्यमिक, यो विकास हुने अवधि अनुसार।"
      },
      {
        "heading": "Risk Factors",
        "body": "उन्मूलन विकारका लागि केही जोखिम कारकहरूमा परिवारको कसैलाई उन्मूलन विकार छ भने, विकासात्मक ढिलाइ भएको कसैलाई र विशेष गरी पुरुष लिङ्गको लागि एन्युरेसिस समावेश छ। दीर्घकालीन कब्जियतले एन्कोपेरेसिसको उच्च जोखिममा राख्छ। सामाजिक र मनोवैज्ञानिक तनाव पनि यसको एक कारण हो।"
      },
      {
        "heading": "Diagnosis",
        "body": "निदानको लागि क्लिनिकल मूल्याङ्कन DSM-5 को लागि मानकीकृत मापदण्ड प्रयोग गरेर गर्न सकिन्छ। एन्युरेसिसको अवस्थामा, अनुपयुक्त ठाउँमा बारम्बार मल त्याग्नु, कम्तिमा लगातार तीन महिनासम्म हप्तामा कम्तिमा दुई पटक हुने। एन्कोपेरेसिसको अवस्थामा र बच्चा कम्तिमा ४ वर्षको हुनुपर्छ, कम्तिमा तीन महिनासम्म महिनामा कम्तिमा एक पटक अनुपयुक्त ठाउँमा बारम्बार दिसा निस्कनु र बच्चा कम्तिमा ४ वर्षको हुनुपर्छ।"
      },
      {
        "heading": "Treatment",
        "body": "व्यवहारिक, औषधीय र मनोसामाजिक हस्तक्षेपहरू सहित बहु-विशिष्ट दृष्टिकोणमा उन्मूलन विकारहरूको उपचार। एन्युरेसिसको लागि, पहिलो उपचार सकारात्मक पुन: प्राप्ति, मूत्राशय प्रशिक्षण र ओसिलोपन अलार्म हो। नोक्चुरल एन्युरेसिसको लागि डेस्मोप्रेसिन सहितको चिकित्सा व्यवस्थापन। एन्कोपेरेसिसको अवस्थामा, तुरुन्तै डिसिमेप्शन गर्नुपर्छ, नियमित आन्द्रा बानी सिकाउनुपर्छ र मनोवैज्ञानिक कारणलाई सम्बोधन गर्नुपर्छ। पारिवारिक शिक्षा र समर्थन महत्त्वपूर्ण घटक हुन्।"
      }
    ]
  },
  {
    "slug": "eating-disorder",
    "title": "Eating Disorder",
    "topic": "eating disorder",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "EATING DISORDER copy.docx",
    "description": "Eating Disorder सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "खाने विकार भनेको खाने व्यवहारमा निरन्तर प्रभावको ढाँचाद्वारा परिभाषित गरिन्छ जुन व्यवहारबाट थाहा हुन्छ जहाँ बिरामी तौल बढ्ने र आफ्नो शरीरको आकारको बारेमा पनि व्यस्त हुन्छ र यदि तिनीहरू मोटा छन् भने सधैं चिन्तित हुन्छ; यो एनोरेक्सिया नर्भोइसा हो, त्यस्तै गरी, बुलिमिया नर्भोइसमा बारम्बार धेरै खाने अवधि हुन्छ, त्यसपछि तौल बढ्नबाट रोक्नको लागि क्षतिपूर्ति बान्ताको अवधि हुन्छ।"
      },
      {
        "heading": "डा. खरेलले खाने विकारको उपचार कसरी गर्नुहुन्छ",
        "body": "तौल र आकारको बारेमा अत्यधिक चिन्तित भई खाना घटाउने वा बान्ता गर्ने बानी भएका बिरामीलाई म पहिले शारीरिक स्वास्थ्य कति जोखिममा छ भनेर हेर्छु, किनभने गम्भीर अवस्थामा अस्पताल भर्ना चाहिन सक्छ। स्थिर भएपछि तौल पुनर्स्थापनासँगै CBT जस्तो थेरापी र परिवारको सहभागिता मिलाएर योजना बनाउँछु, किनभने यो समस्या एक्लै औषधिले मात्र सप्रँदैन। हरेक बिरामीको खानासँगको सम्बन्ध फरक हुने भएकाले, म लेबल भन्दा उनीहरूको आफ्नै अनुभवमा बढी ध्यान दिन्छु।"
      },
      {
        "heading": "Causes",
        "body": "खाने विकारको विकासमा भूमिका खेल्ने कारक मात्र नभई, यो आनुवंशिक, जैविक, मनोवैज्ञानिक र सामाजिक-सांस्कृतिक कारकहरूको अन्तरक्रियाको कारणले हुन्छ। इनाम प्रणालीले कसरी खेल्छ र शरीर भित्र भोक कसरी नियमन गरिन्छ भन्ने कुरामा मस्तिष्कले कसरी प्रतिक्रिया दिन्छ भन्ने कुरामा विचलित ढाँचा छ। पूर्णतावाद, हानिबाट बच्ने र नकारात्मक प्रभाव सहित अन्य कारकहरू छन्। परिवार र जुम्ल्याहा अध्ययनहरूले आनुवंशिक प्रभाव र जीनोम सम्बन्धित अध्ययनहरूले विशिष्ट स्थानलाई पनि देखाउँछन्। र वातावरणीय कारकहरूमा बालबालिकामा दुर्व्यवहार हुनु र बाल्यकालको आघातको उपस्थिति समावेश छ।"
      },
      {
        "heading": "Transmission",
        "body": "PTSD सरुवा रोग होइन। आघातपूर्ण अनुभवपछि केही मानिसमा लक्षण देखिन सक्छन्, तर यो एक व्यक्तिबाट अर्को व्यक्तिमा सर्दैन।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "एनोरेक्सिया नर्भोसामा बिरामीले आफ्नो क्यालोरीलाई न्यूनतम मात्रामा सीमित गर्छ, यसको खास कारण तौल बढ्ने डर र आफ्नो तखताहरूप्रतिको उनीहरूको भावनामा बाधा हुनु हो। बुलिमिया नर्भोसा भनेको बारम्बार खानेकुरा खाने, त्यसपछि तौल घटाउनको लागि पखाल्ने र बान्ता गर्ने, र जुलाब प्रयोग गर्ने वा उपवास बस्ने वा अत्यधिक व्यायाम गर्ने जस्ता क्षतिपूर्ति व्यवहारद्वारा विशेषता हो। बुलिमिया नर्भोसामा घृणा, दोषी र अत्यधिक खाने भावना पनि हुन्छ।"
      },
      {
        "heading": "Types",
        "body": "प्रमुख प्रकारको खाने विकारमा एनोरेक्सिया नर्भोसा, बुलिमिया नर्भोसा, बिन्ज इटिंग डिसअर्डर समावेश छन्। एनोरेक्सिया नर्भोसालाई थप प्रतिबन्धात्मक प्रकारमा विभाजन गरिएको छ, जसको समयमा मानिसहरू उपवास बस्छन्, डाइटिङ गर्छन् र अत्यधिक व्यायाम गर्छन् र बिन्ज इटिंग/पर्जिङ उपप्रकारहरूमा, जहाँ बिरामी बिन्ज इटिंगको दोहोरिने ढाँचा र अनुपयुक्त कम्पेम्सेट्री व्यवहारमा संलग्न हुन्छन्। असामान्य एनोरेक्सिया नर्भोसा, बुलिमिया नर्भोसा सहित अन्य प्रकारहरू।"
      },
      {
        "heading": "Risk Factors",
        "body": "खाने विकारको जोखिम कारकमा आनुवंशिक पूर्वाग्रह, महिला हुनु र किशोरावस्था वा युवावस्थाको बढ्दो चरणमा समावेश छ। हानिबाट बच्न र नकारात्मक प्रभावबाट बच्नको लागि उत्तम व्यक्तित्व हुनु जस्ता व्यक्तित्व विशेषताहरू पनि छन्। सांस्कृतिक प्रभाव र सामाजिक दबाब जसले पातलोपनलाई प्राथमिकता दिन्छ। ब्याले डान्सर, एयर होस्टेस, फिल्म उद्योग जस्ता पेशामा पनि र पश्चिमी संस्कृतिबाट प्रभावित हुने प्रयास गर्दा पनि। यो परिवार मार्फत सन्तानमा पनि वंशाणुगत हुन्छ।"
      },
      {
        "heading": "Diagnosis",
        "body": "खाने विकारको निदान क्लिनिकल मूल्याङ्कन र DSM-5 बाट मापदण्डमा आधारित निदान प्रयोग गरेर गरिन्छ। एनोरेक्सिया नर्भोसामा, मापदण्डहरूमा ऊर्जाको प्रतिबन्ध, शरीरको आवश्यकता भन्दा धेरै कम खाना, तौल बढ्ने गम्भीर डर, तौल बढ्ने डर र आफूलाई सेल्फमा राख्ने तरिकामा बाधा समावेश छ। त्यसैगरी बुलिमिया नर्भोसाको लागि, मानिसहरूले दोहोरिने कुरामा बढी खान्छन्, जस्तै लज्जाको कारणले एक्लै खाना खाने, बान्ता सहित क्षतिपूर्ति व्यवहार सहित। यसमा बिरामी र परिवारका सदस्यहरूसँग अन्तर्वार्ता, प्रयोगशाला परीक्षण पनि समावेश छ।"
      },
      {
        "heading": "Treatment",
        "body": "एनोरेक्सिया नर्भोसाको उपचारमा बहु-अनुशासनात्मक दृष्टिकोण, औषधि विभाग, मनोचिकित्सक, मनोवैज्ञानिकको संयोजन समावेश छ। पहिलो, उपचार स्वस्थ ढाँचामा तौल पुनर्स्थापनामा केन्द्रित छ। परिवारमा आधारित उपचार सहितको साइकोथेरापी पनि प्रभावकारी देखाइएको छ। संज्ञानात्मक व्यवहार थेरापी र पारिवारिक हस्तक्षेप पनि प्रयोग गर्न सकिन्छ। बुलिमिया नर्भोसाको लागि पहिलो लाइन थेरापीमा संज्ञानात्मक व्यवहार थेरापी, र SSRI, fluoxtine, sertaline भनिने औषधिहरूको समूह समावेश छ। अन्तरव्यक्तिगत थेरापी पनि प्रभावकारी उपचार विधि हो। केही अवसरहरूमा चिकित्सा जटिलताहरू व्यवस्थापन गर्न अस्पताल भर्ना आवश्यक पर्न सक्छ।"
      }
    ],
    "diagram": { "src": "/images/diagrams/binge-shame-cycle.webp", "alt": "Diagram of the binge-shame cycle: restriction or stress, loss of control, shame and guilt, and renewed restriction looping back", "caption": "The binge-shame cycle: restriction or emotional stress leads to a loss-of-control binge, followed by shame and guilt that prompt renewed restriction — setting up the next binge." }
  },
  {
    "slug": "motor-disorder",
    "title": "Motor Disorder",
    "topic": "motor disorder",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "motordisorder.docx",
    "description": "Motor Disorder सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "मोटर डिसअर्डर मस्तिष्कको विकाससँग सम्बन्धित अवस्था हो, जसमा शरीरको चाल सुरु गर्न, सिक्न, नियन्त्रण गर्न र सही तरिकाले चलाउन गाह्रो हुन्छ। यसले लेख्ने, बटन लगाउने, चित्र बनाउने जस्ता साना चालमा, र हिँड्ने, दौडिने जस्ता ठूला चालमा तथा दैनिक कार्यमा कठिनाइ ल्याउँछ। कहिलेकाहीँ बच्चाले नचाहेरै शरीरका चालहरू र आवाजहरू दोहोर्‍याउँछ।"
      },
      {
        "heading": "डा. खरेलले टिक (Motor Disorder) भएका बिरामीलाई कसरी हेर्नुहुन्छ",
        "body": "आँखा झिम्काइरहने, घाँटी झट्काउने वा अनौठो आवाज दोहोर्‍याइरहने बच्चा ल्याउँदा अभिभावक प्रायः यो जानाजानी गरेको व्यवहार हो कि भनेर अलमलिएका हुन्छन्, तर म पहिले यो अनैच्छिक र सामान्यतया आफैं घटबढ हुने अवस्था हो भनेर स्पष्ट पार्छु। हल्का टिकमा व्यवहार व्यवस्थापन सिकाउने थेरापी नै पुग्छ, दैनिक कामकाजमा ठूलो असर परेमा मात्र औषधि (जस्तै रिसपेरिडोन) थप्छु। परिवारलाई टिकलाई बढी ध्यान नदिई सहज व्यवहार गर्न सुझाव दिन्छु, किनभने चाप दिँदा टिक झन् बढ्न सक्छ।"
      },
      {
        "heading": "Causes",
        "body": "मोटर डिसअर्डरको कारण अहिलेसम्म पूर्ण रूपमा थाहा छैन। यो मुख्यतः मस्तिष्कका जडानमा गडबडीले हुने मानिन्छ, विशेषगरी Cortico–Striato–Thalamo–Cortical (CSTC) सर्किटमा। यो भागले शरीरको चाल र बानीको प्रकारलाई नियन्त्रण गर्छ। गाबा (GABA) र कोलिनर्जिक स्नायुका रसायनको पनि भूमिका हुन सक्छ।"
      },
      {
        "heading": "Transmission",
        "body": "यो सर्ने रोग होइन। तर परिवारका सदस्यमा केही वंशाणुगत प्रभाव हुन सक्छ। लगभग ४७–५९% जोखिम जिनसँग सम्बन्धित हुन्छ। एउटा मात्र जिनले होइन, धेरै जिन मिलेर असर गर्ने सम्भावना हुन्छ।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "मोटर रोगको मुख्य लक्षण 'टिक' हो। टिक अचानक आउँछ, नचाहिने बेलामा आउँछ, दोहोरिन्छ र आफ्नो नियन्त्रणमा हुँदैन। जस्तै: आँखा झिम्किरहने, घाँटी झट्कारिरहने, अनुहारको हाउभाउ देखाउने वा अनुहार खुम्च्याउने, अनौठो आवाज निकाल्ने र घाँटी सफा गरिरहने।\nटिक बारम्बार हुन्छ, समयअनुसार फेरिन्छ, केही समय रोक्न सकिन्छ तर केही समयपछि आफैँ आउँछ। टिक आउनुअघि अलि असहज महसुस हुन्छ: भित्री असहजता, शरीरभित्र तनावको अवस्था, र केही पूरा नभएजस्तो अनुभूति।"
      },
      {
        "heading": "Types",
        "body": "टिकका ३ प्रकार छन्:\n१. टुरेट सिन्ड्रोम: दुईभन्दा बढी मोटर टिक र कम्तीमा एउटा आवाजसम्बन्धी टिक हुन्छ। यो १ वर्षभन्दा बढी निरन्तर रहनुपर्छ र १८ वर्षअगावै सुरु भएको हुनुपर्छ।\n२. स्थायी (क्रोनिक) मोटर वा भोकल टिक डिसअर्डर: मोटर टिक वा आवाज टिकमध्ये एउटा मात्र हुन्छ र १ वर्षभन्दा बढी रहन्छ।\n३. अस्थायी (प्रोभिजनल) टिक डिसअर्डर: टिक हुन्छ तर अवधि १ वर्षभन्दा कम हुन्छ।"
      },
      {
        "heading": "Risk Factors",
        "body": "टिकको जोखिम बढाउने कारणमा गर्भधारणअघि र गर्भावस्थामा आउने वंशाणुगत प्रभाव, गर्भावस्थामा रक्सी वा लागूपदार्थ सेवन, र तोकिएको समयभन्दा धेरै अगाडि जन्मनु पर्छन्। जन्मपछि सीसा जस्ता हानिकारक रसायनको सम्पर्क आउनु र आइरनको कमी हुनु पनि जोखिम हुन्।"
      },
      {
        "heading": "Diagnosis",
        "body": "यो रोग पत्ता लगाउन रोगबारे विस्तृत रूपमा बुझ्नुपर्छ: लक्षण कहिलेदेखि सुरु भयो, चालहरू दोहोरिन्छन् कि दोहोरिँदैनन्, र तिनले दैनिक जीवनमा कस्तो असर पार्छन्। बच्चाको चाल, हिँडाइ, लेखाइ र हातको गतिविधिको मूल्याङ्कनले पनि निष्कर्षमा पुग्न मद्दत गर्छ।"
      },
      {
        "heading": "Treatment",
        "body": "टिकको उपचार रोगको गम्भीरताअनुसार फरक पर्छ। व्यवहारात्मक उपचारमा बिरामीलाई टिक व्यवस्थापन गर्न सिकाइन्छ र परिवारलाई पनि व्यवस्थापन गर्न सिकाइन्छ। केही औषधि पनि छन्, जस्तै ह्यालोपेरिडोल, पिमोजाइड र रिसपेरिडोन।"
      }
    ]
  },
  {
    "slug": "ptsd",
    "title": "Post-Traumatic Stress Disorder",
    "topic": "PTSD",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "PTSD copy.docx",
    "description": "Post-Traumatic Stress Disorder सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "पोस्ट ट्रमाटिक स्ट्रेस डिसअर्डर एक मानसिक विकार हो जुन कुनै व्यक्तिलाई गम्भीर दर्दनाक घटना, पारस्परिक हिंसा, लडाई, जीवनलाई खतरामा पार्ने दुर्घटना, वा प्राकृतिक प्रकोपको सामना गरेपछि, देखेपछि वा घटेपछि अचानक हुन्छ। लक्षणहरूलाई व्यापक रूपमा घुसपैठका लक्षणहरूमा विभाजन गरिएको छ, समान परिस्थितिहरूबाट बच्न, मुडमा नकारात्मक परिवर्तन र प्रतिक्रियाशीलतामा परिवर्तन, यस पीडाको कारणले गर्दा यसले व्यक्तिको जीवनको सामाजिक व्यावसायिक पक्षहरूलाई असर गर्छ।"
      },
      {
        "heading": "डा. खरेलले PTSD (आघातपछिको मानसिक तनाव) को उपचार कसरी गर्नुहुन्छ",
        "body": "कुनै डरलाग्दो घटना भोगेपछि बारम्बार त्यही सम्झना आइरहने, झस्किने वा उदेकलाग्दो सतर्क भइरहने बिरामीलाई म पहिले सुरक्षित र भरोसायोग्य वातावरणमा आफ्नो गतिमा कुरा गर्न दिन्छु -- घटनाको विवरण जबरजस्ती सोध्दिन। आघातमा केन्द्रित थेरापी र आवश्यक परेमा SSRI समूहका औषधिलाई मिलाएर उपचार गर्छु, र निद्रा तथा दैनिक कामकाजमा भएको सुधार हरेक फलोअपमा हेर्छु। बिरामीको आफ्नै गति र तयारीलाई सम्मान गर्नु यो उपचारको मुख्य आधार हो।"
      },
      {
        "heading": "Causes",
        "body": "पोस्ट ट्रमाटिक स्ट्रेस डिसअर्डर सामान्यतया दर्दनाक घटनाहरूको सामना गरेपछि देखा पर्दछ, र यसको कारण जटिल छ जसले जैविक, मनोवैज्ञानिक र सामाजिक कारकहरू समावेश गर्दछ। विशेष गरी यस अवस्थामा, HPA AXIS ले प्रमुख भूमिका खेल्छ र तनावपूर्ण अवस्थामा ऊर्जावान स्नायु प्रणालीलाई सक्रिय गर्दछ। जेन्टिक लोडिङको भूमिका हुन्छ र यदि आमाबाबुलाई समान अवस्थाहरू छन् भने शंकास्पद हुन्छ। अन्यमा हिप्पोक्याम्पस, एमिग्डाला, प्रिफ्रन्टल कोर्टेक्स जस्ता मस्तिष्क क्षेत्रहरूको भूमिका समावेश छ। केही न्यूरोट्रान्समिटरले सेरोटोनिन, न त एड्रेनालाईन, डोपामाइन सहित भूमिका खेल्छ। केही हार्मोनको कोर्टिसोल सम्बन्धित हार्मोन सहित भूमिका हुन्छ।"
      },
      {
        "heading": "Transmission",
        "body": "रेस्टलेस लेग सिन्ड्रोम सरुवा रोग होइन। यो एक व्यक्तिबाट अर्को व्यक्तिमा सर्दैन, यद्यपि परिवारमा यस्तो समस्या हुने प्रवृत्ति केही मानिसमा देखिन सक्छ।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "पोस्ट-ट्रामाटिक डिस्कर्डर (PTSD) का लक्षणहरू र लक्षणहरू लक्षणहरूको घुसपैठ, परिस्थितिको सामना नगर्ने जसले व्यक्तिको अनुभूति र मुडमा नकारात्मक प्रभाव देखाउँछ। घटनासँग सम्बन्धित बारम्बार पीडादायी सपना, र फ्ल्यासब्याक, तीव्र शारीरिक पीडा, विचार र भावनाहरू जस्ता विच्छेदन प्रतिक्रियाहरू सहित अन्य सुविधाहरू। मानिसहरूले दबाबपूर्ण सम्झनाहरू, विचारहरू, मानिसहरू, ठाउँ वा परिस्थितिहरूबाट पनि बच्ने प्रवृत्ति राख्छन्। र तिनीहरूले दर्दनाक घटनाहरूको संकेत दिने कुराहरू पनि बिर्सने गर्छन्। यो रोग भएका मानिसहरूलाई सकारात्मक भावनाहरू अनुभव गर्न गाह्रो हुन्छ किनकि उनीहरू धेरैजसो समय दुःखी र चिडचिडा हुन्छन्। निद्रामा गडबडी, आत्म-हानि गर्ने व्यवहार जस्ता समस्याहरू पनि सामान्यतया देखिन्छन्।"
      },
      {
        "heading": "Types",
        "body": "सामान्यतया दुई प्रकारका हुन्छन्, आघात सम्बन्धित र तनाव सम्बन्धित। DSM-5 मा तीव्र तनाव विकारको अवधारणा पनि दिइएको छ जुन सामान्यतया एक महिनासम्म रहन्छ र दर्दनाक घटनाहरूको सम्पर्कमा आएको ३ दिन पछि सुरु हुन्छ। त्यहाँ एउटा विघटनकारी उपप्रकार छ, जुन वास्तविक महसुस नगर्ने र एउटै व्यक्ति जस्तो महसुस नगर्ने भावनासँगै हुन्छ।"
      },
      {
        "heading": "Risk Factors",
        "body": "PTSD का केही जोखिम कारकहरूमा, पहिले नै मानसिक रोग भएका व्यक्तिहरूमा बढी जोखिम, ज्ञात पारिवारिक मनोचिकित्सा रोग, कठिन बाल्यकाल भएको, पहिले नै दर्दनाक घटनाहरूको सम्पर्कमा आएको समावेश छ। महिला, कम सामाजिक आर्थिक स्थिति भएका व्यक्तिहरू, कम शिक्षा स्तर भएका व्यक्तिहरू पनि उच्च जोखिममा रहन्छन्। अन्य कारकहरूमा मनोवैज्ञानिक कारकहरू, व्यक्तिले तनाव कसरी बुझ्छ, रोगसँग सामना गर्ने उनीहरूको पहिलेको शैलीहरू समावेश छन्।"
      },
      {
        "heading": "Diagnosis",
        "body": "निदान सामान्यतया dsm-5 वा icd-11 को मानकीकृत निदान मापदण्ड प्रयोग गरेर गरिन्छ। यसमा जीवनलाई खतरामा पार्ने दर्दनाक घटनाहरूको जोखिम समावेश छ जुन आफैंमा वा बन्द छ, त्यसपछि घटनाहरूको अनुभव, ती घटनाहरूको फ्ल्यासब्याक समावेश छ। यसले उनीहरूले भावना, उनीहरूको मुडमा परिवर्तन कसरी महसुस गर्छन् भन्ने कुरामा पनि प्रभाव पार्नु पर्छ र सामाजिक र व्यावसायिक अशक्तता हुनुपर्छ।"
      },
      {
        "heading": "Treatment",
        "body": "PTSD उपचारमा SSRI भनेर चिनिने औषधिहरूको प्रयोग समावेश छ, जसमा sertraline, fluoxetine, paroxetine जस्ता औषधिहरू समावेश छन्। केही अन्य औषधिहरूमा prazosin, antispsychotic समूहको औषधिहरू र मुडलाई स्थिर बनाउने औषधिहरू समावेश छन्। लक्षणहरूको तुरुन्तै राहतको लागि, benzodiazapine, तथापि, सामान्यतया सिफारिस गरिँदैन। मनोवैज्ञानिक उपचारमा समावेश छ, आघात केन्द्रित व्यवहार थेरापी, र आँखाको चाल डिसेन्टाइजेशन र पुन: प्रशोधन थेरापी पनि प्रयोग गरिन्छ। औषधिहरू भन्दा पहिलो लाइनमा थेरापी बढी रुचाइन्छ।"
      }
    ],
    "diagram": { "src": "/images/diagrams/trauma-response-cycle.webp", "alt": "Diagram of the PTSD trauma response cycle: a reminder or trigger, intrusive memory, avoidance, and hyperarousal looping back", "caption": "The trauma response cycle: reminders trigger intrusive memories and hyperarousal, which lead to avoidance — narrowing life without resolving the underlying trauma memory." }
  },
  {
    "slug": "restless-legs-syndrome",
    "title": "Restless Legs Syndrome",
    "topic": "restless legs syndrome",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "RESTLESS LEG SYNDROME copy.docx",
    "description": "Restless Legs Syndrome सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "रेस्टलेस लेग सिन्ड्रोम भनेको खुट्टा वा पाखुरामा अप्रिय संवेदना हुने अवस्था हो, सामान्यतया आरामको समयमा, जसले खुट्टा वा पाखुरा चलाउन मन लाग्छ। यो पनि एक प्रकारको निद्रा विकार हो किनकि यसले निद्रामा पनि बाधा पुर्‍याउँछ। यस अवस्थामा साँझ वा रातमा निद्रा खराब हुन्छ।"
      },
      {
        "heading": "डा. खरेलले Restless Legs Syndrome को उपचार कसरी गर्नुहुन्छ",
        "body": "राति खुट्टा बेचैन भई निद्रा बिग्रिएको गुनासो लिएर आउने बिरामीलाई म पहिले रगतमा आइरनको कमी वा अन्य शारीरिक कारण जाँच्न सुझाव दिन्छु, किनभने यसको उपचार मूल कारणमा भर पर्छ। आइरनको कमी भेटिएमा त्यो सुधार्छु, अनि आवश्यक परेमा मात्र गाबापेन्टिन जस्ता औषधि थप्छु, साथमा क्याफिन घटाउने र निद्राको दिनचर्या सुधार्ने सुझाव पनि दिन्छु। हरेक बिरामीको लक्षण फरक हुने भएकाले योजना पनि व्यक्तिगत रूपमा मिलाउँछु।"
      },
      {
        "heading": "Causes",
        "body": "यो अवस्थाको लागि धेरै कारकहरू अन्तरक्रिया गर्छन्। आनुवंशिक कारकहरूको पनि महत्त्वपूर्ण भूमिका हुन्छ। रगतमा आइरन सूक्ष्म पोषक तत्वहरूको कमी, डोपामाइन सम्बन्धी विकारहरूले पनि यो अवस्था निम्त्याउन सक्छ। केही हार्मोनल र वातावरणीय कारकहरूलाई पनि विचार गर्न सकिन्छ।"
      },
      {
        "heading": "Transmission",
        "body": "रेस्टलेस लेग सिन्ड्रोम सरुवा रोग होइन। यो एक व्यक्तिबाट अर्को व्यक्तिमा सर्दैन, यद्यपि परिवारमा यस्तो समस्या हुने प्रवृत्ति केही मानिसमा देखिन सक्छ।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "मुख्ये लक्ष्य भनेको खुट्टा हालौना धेरै मन लाग्नु हो अनि खुट्टा मा तपाईंको छाला मुनि जलन, झनझनाउने, चिलाउने, बिजुलीको किरण वा किराहरू घस्रने अनुभूति हुन्छ। बिरामीले सामान्यतया घस्रने, घस्रने वा खुट्टा तान्ने अनुभूतिको रूपमा उल्लेख गर्छन् र लगभग कहिल्यै पनि ऐंठन वा सुन्नताको रूपमा उल्लेख गर्दैनन्। यो सामान्यतया रातमा हुन्छ र निद्रामा गडबडी पनि निम्त्याउँछ। यद्यपि यो आराम वा बसेको स्थितिमा बिग्रन्छ र हिँड्दा, हिँड्दा वा तन्काउँदा सुधार हुन थाल्छ।"
      },
      {
        "heading": "Types",
        "body": "यसलाई प्राथमिक वा इडियोप्याथिक प्रकारहरूमा वर्णन गरिएको छ। कहिलेकाहीँ यो मिर्गौला रोग, फलामको कमी र मल्टिपल स्क्लेरोसिस जस्ता स्नायु रोग जस्ता अन्तर्निहित कारणहरूको कारणले हुन सक्छ र गर्भावस्थाको तेस्रो त्रैमासिकमा पनि हुन सक्छ।"
      },
      {
        "heading": "Risk Factors",
        "body": "रगतमा आइरनको कमी, हाइपर वा हाइपो थाइराइड, दीर्घकालीन मिर्गौला रोग, पार्किन्सन रोग, मेरुदण्डको रोग आदि जस्ता विभिन्न जोखिम कारकहरू छन्। कहिलेकाहीं यो तेस्रो त्रैमासिक गर्भावस्थामा पनि हुन सक्छ। यो पेरिमेनोपजल लक्षणको रूपमा पनि हुन सक्छ। एन्टीडिप्रेसेन्ट, सेडेटिंग एन्टिहिस्टामाइन, एन्टिसाइकोटिक जस्ता केही औषधिहरूले पनि जोखिम बढाउँछन्।"
      },
      {
        "heading": "Diagnosis",
        "body": "मुख्यतया मापदण्ड आधारित निदान अन्तर्राष्ट्रिय RLS अध्ययन र क्लिनिकल मूल्याङ्कन द्वारा प्रयोग गरिन्छ। एक निदान गरिन्छ जब कसैलाई खुट्टा सार्नको लागि बलियो आग्रह हुन्छ, खुट्टामा असहज सनसनी उत्पन्न हुन्छ र आराम गर्दा वा सुत्दा ती खराब देखिन्छ। यो symtpms सामान्यतया गतिमा हुँदा राम्रो हुन्छ। थप रूपमा, फलामको कमी वा पुरानो किन्डी रोगको उपस्थितिले पनि यो लक्षण वर्णन गर्न सक्छ।"
      },
      {
        "heading": "Treatment",
        "body": "व्यक्तिगत रूपमा उपचार गर्दा र धेरै हदसम्म अन्तर्निहित एटियोलोजीबाट प्रभावित हुन्छ। निद्राको स्वच्छता, शारीरिक गतिविधि, क्याफिन प्रतिबन्धहरू सहित केही व्यवहारिक परिमार्जनहरू लागू गर्न सकिन्छ। फलामको कमी भएको रक्तअल्पता, पुरानो किन्डे रोग जस्ता अन्तर्निहित रोगविज्ञानको अवस्थामा, अन्तर्निहित कारणको व्यवस्थापन गर्न सकिन्छ।\nऔषधि व्यवस्थापनमा, गाबापेन्टिन, प्रिगाबालिन जस्ता औषधिहरू पहिलो लाइन एजेन्ट हुन्। केहीलाई ओपियोइड एगोनिस्ट समूहको औषधिबाट फाइदा हुन सक्छ र आवश्यकता अनुसार कार्बिडोपा-लेभोडोपा दिन सकिन्छ।"
      }
    ]
  },
  {
    "slug": "schizophrenia",
    "title": "Schizophrenia",
    "topic": "schizophrenia",
    "category": "Psychiatry",
    "language": "Nepali",
    "sourceFile": "schizophrenia.docx",
    "description": "Schizophrenia सम्बन्धी लक्षण, कारण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली जानकारी।",
    "sections": [
      {
        "heading": "Clinical Definition",
        "body": "स्किजोफ्रेनिया एउटा गम्भीर किसिमको मानसिक रोग हो। यसमा भावना, व्यवहार र अनुभूतिमा फरक देखिन्छ र महसुस गरिन्छ, जसले सामाजिक, आर्थिक र पेसागत जीवनमा समस्या ल्याउँछ। यस्ता लक्षण देखिएको ६ महिना भएमा यसलाई स्किजोफ्रेनिया भन्न सकिन्छ। यी लक्षण अन्य शारीरिक अवस्थाले गर्दा भएका हुनु हुँदैन।"
      },
      {
        "heading": "डा. खरेलले स्किजोफ्रेनिया भएका बिरामीलाई कसरी उपचार गर्नुहुन्छ",
        "body": "आवाज सुन्ने, शंका वा भ्रमको लक्षण लिएर आउने बिरामी र तिनका परिवारलाई म पहिले यो मस्तिष्कसम्बन्धी उपचारयोग्य अवस्था हो, चरित्रको कमजोरी होइन भनेर स्पष्ट पार्छु। एमडी साइकियाट्री गरेको मनोचिकित्सकको हैसियतले औषधिले लक्षण नियन्त्रणमा राख्न मुख्य भूमिका खेल्छ भन्ने कुरामा म ढुक्क छु, र यसैसँगै परिवारिक थेरापी र दैनिक कामकाजमा फर्किन सघाउने व्यवहारिक सहयोग पनि मिलाउँछु। यो दीर्घकालीन अवस्था भएकाले नियमित फलोअपमा औषधिको मात्रा र असर पुनरावलोकन गर्दै लैजान्छु।"
      },
      {
        "heading": "Causes",
        "body": "स्किजोफ्रेनियाको एउटै कारण हुँदैन। यो वंशाणुगत, सामाजिक र मानसिक कारणले हुन्छ। वंशाणुगत कारणमा, आमाबुबा वा नजिकको रगतको नाता भएका परिवारको सदस्यलाई यो रोग भएमा सन्तानमा पनि देखिने सम्भावना हुन्छ।\nसाथसाथै सामाजिक कारण, जस्तै सामाजिक जटिलता, सामाजिक एक्लोपन र आर्थिक तथा व्यावहारिक तनावले पनि रोग निम्त्याउन सक्छ। वातावरणीय कारण पनि हुन्छन्, जस्तै बसाइँसराइ र सहरमा धेरै बस्ने मानिसमा बढी देखिनु। गरिबीले पनि जोखिम बढाउँछ।"
      },
      {
        "heading": "Transmission",
        "body": "स्किजोफ्रेनिया सरुवा रोग होइन।"
      },
      {
        "heading": "Signs and Symptoms",
        "body": "स्किजोफ्रेनियाका लक्षण तीन समूहमा पर्छन्।\n१. सकारात्मक (पोजिटिभ) लक्षण: भ्रम, जस्तै कसैले हानि पुर्‍याउन लागेको महसुस हुनु; कानमा आवाज सुनिनु; अरूले नदेखेका कुरा देख्नु; अनौठा गन्ध महसुस गर्नु; आफ्नो सोच, व्यवहार र निर्णय अरूले चलाएको महसुस हुनु। केही बिरामीमा आफूमा ठूलो शक्ति भएको वा ठूलो र प्रभावशाली व्यक्ति भएको अनुभव पनि हुन्छ।\n२. नकारात्मक (नेगेटिभ) लक्षण: निराश हुनु, एक्लै बस्नु, कम बोल्नु वा नबोल्नु, कुनै कुरामा जाँगर नचल्नु। यस्ता लक्षण आउँदा आत्महत्याको सोच पनि आउन सक्छ।\n३. अस्तव्यस्त व्यवहार: केही बिरामीले दैनिकीमा ध्यान नदिने, सरसफाइलाई वास्ता नगर्ने गर्छन्; केही बिल्कुलै नबोल्ने वा अनौठो शारीरिक बनावट बनाउने गर्छन्।"
      },
      {
        "heading": "Types",
        "body": "हालको नयाँ वर्गीकरणमा पहिलेका उपप्रकार हटाइएका छन् र अहिले लक्षणको गम्भीरताअनुसार हल्का (माइल्ड), मध्यम (मोडरेट) र गम्भीर (सिभियर) गरी वर्गीकरण गरिन्छ। सकारात्मक लक्षण, नकारात्मक लक्षण र अस्तव्यस्त व्यवहारलाई प्राथमिकतामा राखिन्छ।"
      },
      {
        "heading": "Risk Factors",
        "body": "स्किजोफ्रेनियाको जोखिम बढाउने कुराहरूमध्ये वंशाणुगत भार सबैभन्दा ठूलो हो। जन्मिने बेलाका कठिनाइ, जस्तै समयअगावै जन्मनु वा जन्मिँदा धेरै समय अड्किनु, र सानैमा संक्रमण हुनुले पनि जोखिम बढाउँछ। त्यस्तै लागूपदार्थको सेवन, विशेषगरी गाँजाले पनि जोखिम बढाउँछ। गरिबी, बसाइँसराइ, सामाजिक र आर्थिक तनावले पनि जोखिम बढाउँछन्।"
      },
      {
        "heading": "Diagnosis",
        "body": "स्किजोफ्रेनिया थाहा पाउन मुख्यतः बिरामीसँग रोगबारे राम्ररी विस्तृत मूल्याङ्कन गरिन्छ। यो अवस्था रगत जाँच वा अन्य परीक्षणबाट थाहा पाउन सकिँदैन।"
      },
      {
        "heading": "Treatment",
        "body": "स्किजोफ्रेनियाको मूल उपचार मस्तिष्कको डोपामिन रसायनको असरलाई रोक्नु हो। ओलान्जापिन र एमिसुल्प्राइड जस्ता औषधिले राम्रो सुधार गरेका छन्। अध्ययनले व्यावहारिक र पारस्परिक थेरापी तथा पारिवारिक थेरापीले पनि राम्रो काम गरेको देखाएका छन्।"
      }
    ],
    "diagram": { "src": "/images/diagrams/schizophrenia-relapse-pathway.webp", "alt": "Diagram of the schizophrenia illness course: prodrome, acute episode, treatment and stabilization, and recovery and maintenance, with a relapse-risk arrow back to the acute stage", "caption": "Illness course and relapse pathway: from early prodromal changes through an acute episode to treatment and recovery — relapse risk rises sharply if maintenance medication is stopped without medical guidance." }
  },
  {
    "slug": "yati-sano-kurama",
    "title": "“यति सानो कुरामा ?”– सायद हामीले गलत प्रश्न सोधिरहेका छौँ",
    "category": "Suicide Prevention",
    "language": "Nepali",
    "sourceFile": "yati-sano-kurama.md",
    "description": "आत्मघाती व्यवहारलाई ‘सानो कुरा’ वा व्यक्तिगत कमजोरीका रूपमा होइन, व्यक्ति र समाजले बोक्ने जटिल पीडाको सन्दर्भमा बुझ्न आग्रह गर्ने लेख।",
    "sections": [
      {
        "heading": "के यो साँच्चिकै एउटा सानो कुरा मात्र थियो?",
        "body": "त्रिपुरेश्वरस्थित राहदानी विभागको तेस्रो गेट अगाडि एक नेपाली नागरिकले आफ्नै जीवन अन्त्य गर्ने प्रयास गरे। उपचारका लागि अस्पताल पुर्‍याइए पनि भोलिपल्ट उनले जीवनसँगको अन्तिम लडाइँ हारेर यो संसारबाट बिदा लिए।\n\nतुरुन्तै यो खबर फैलियो। सामाजिक सञ्जाल तातिए। केहीले सहानुभूति व्यक्त गरे, तर धेरैले उल्टै प्रश्न गरे।\n\n“जाबो हजार–दस हजार रुपैयाँको जरिवानाका लागि पनि मान्छेले यस्तो गर्छ ?”\n\n“नियम भनेको नियम हो, जरिवाना तिरेको भए भइहाल्थ्यो नि!”\n\n“यति सानो कुरामा पनि कसैले यस्तो गर्छ त ?”\n\n“कतै यो व्यक्ति मानसिक रोगी त थिएनन् ?”\n\nतर के हामीले सोधिरहेका प्रश्नहरू नै गलत छैनन् र?\n\nसायद सही प्रश्न यस्तो हुन सक्थ्यो: के यो साँच्चिकै एउटा सानो कुरा मात्र थियो?"
      },
      {
        "heading": "डा. खरेलले यस्तो संकटमा परेका बिरामीलाई कसरी हेर्नुहुन्छ",
        "body": "यस्तो पीडामा रहेको कोही मसँग आउँदा, म पहिले 'किन यति सानो कुरामा' भनेर प्रश्न सोध्दिन -- बरु उनको भित्री भार के हो, कति लामो समयदेखि थुप्रिँदै आएको हो भनेर सुन्छु। धेरैजसो अवस्थामा यो एउटै कारणले होइन, आर्थिक, पारिवारिक र भावनात्मक धेरै कुराको संचित नतिजाले हुन्छ, त्यसैले म दोष लगाउनुभन्दा उनको अनुभव बुझ्ने प्रयास गर्छु। आवश्यक परेमा तत्काल सुरक्षा योजना बनाउँछु, र त्यसपछि मात्र दीर्घकालीन उपचारको बाटोमा अघि बढ्छु।"
      },
      {
        "heading": "अन्तिम परालको भार",
        "body": "एउटा पुरानो उखान छ—“त्यो अन्तिम पराल, जसले ऊँटको ढाड भाँच्यो।” कल्पना गर्नुस्, एउटा ऊँट मरुभूमिमा भारी बोकेर हिँडिरहेको छ। एकपछि अर्को गर्दै त्यसको पिठ्युँमा पराल थपिँदै जान्छ। उसले पहिलो, दोस्रो, तेस्रो र चौथो भार सहँदै जान्छ। तर अन्त्यमा थपिएको एउटा सानो परालले उसको ढाड भाँचिदिन्छ।\n\nऊँटको ढाड वास्तवमा त्यो अन्तिम परालले मात्र भाँचिएको हुँदैन। त्यो त वर्षौँदेखि थुप्रिँदै गएको भारको परिणाम हुन्छ।\n\nमानिसको मन पनि कहिलेकाहीँ त्यस्तै हुन्छ। सायद स्वर्गीय गणेश नेपालीमा पनि त्यही भएको थियो होला, तर किन हाम्रो समाजले बुझ्ने कोसिस गरेन?\n\nके “चार जात छत्तीस वर्णको साझा फूलबारी” भन्ने हाम्रो पहिचान आज पनि जीवित छ त?\n\nआर्थिक भार, ऋण, जिम्मेवारी, बेरोजगारी, भविष्यप्रतिको निराशा, प्रशासनिक जटिलता, सामाजिक विभेद, तिरस्कार, अपमानको अनुभूति तथा अवसरबाट वञ्चित हुने अनुभव—यी सबै अदृश्य भारहरू हुन सक्छन्। समाजले सानो ठान्ने कुनै एउटा घटना कहिलेकाहीँ त्यही अन्तिम पराल बन्न पुग्छ।"
      },
      {
        "heading": "नियमसँगै करुणा",
        "body": "यसको अर्थ नियम आवश्यक छैनन् भन्ने होइन।\n\nनियम आवश्यक छन्। जरिवाना पनि आवश्यक हुन सक्छ। राज्य नियमबिना चल्न सक्दैन।\n\nतर एउटा समाजको सभ्यता केवल नियम कार्यान्वयनको कठोरताले मात्र मापन हुँदैन। त्यसको मापन पीडितप्रतिको सहानुभूति, करुणा र मानवीय संवेदनशीलताले पनि हुन्छ।\n\nकुनै व्यक्ति जीवन र मृत्युको सङ्घर्षमा छ भने हाम्रो पहिलो प्रश्न उपचार र उद्धारबारे हुनुपर्छ, कारणबारे होइन। भुइँमा ढलेको मानिसलाई हेरेर “उनले नियम किन तोडे?” भन्ने प्रश्नभन्दा पहिले “उनी यति निराश र पीडित किन भए कि यस्तो निर्णयको किनारासम्म पुगे?” भन्ने प्रश्न उठ्नुपर्छ।"
      },
      {
        "heading": "आत्मघाती व्यवहारलाई बुझ्ने दृष्टि",
        "body": "आधुनिक आत्महत्या सम्बन्धी सिद्धान्तहरूले पनि यही कुरा सम्झाउँछन्।\n\nविश्वप्रसिद्ध अमेरिकी मनोवैज्ञानिक थोमस जोइनरको Interpersonal Theory of Suicide अनुसार आत्मघाती व्यवहारको जोखिम तब बढ्न सक्छ जब व्यक्तिले आफू अरूका लागि बोझ भएको अनुभव गर्छ (perceived burdensomeness) र आफू समाज तथा सम्बन्धहरूबाट अलग भएको महसुस गर्छ (thwarted belongingness)।\n\nत्यसैगरी समाजशास्त्री एमिल डुर्खाइमले एक शताब्दीभन्दा अघि नै आत्महत्या केवल व्यक्तिगत वा मानसिक घटना मात्र नभई सामाजिक संरचना, सामाजिक सम्बन्ध तथा व्यक्तिको सामाजिक स्थानसँग पनि गहिरो रूपमा सम्बन्धित हुने बताएका थिए।\n\nयी सिद्धान्तहरूले हामीलाई एउटा महत्त्वपूर्ण कुरा सिकाउँछन्: आत्मघाती व्यवहार प्रायः एउटै कारणबाट उत्पन्न हुँदैन। यो धेरै जैविक, मनोवैज्ञानिक र सामाजिक कारणहरूको जटिल अन्तरक्रियाबाट उत्पन्न हुने घटना हो।\n\nत्यसैले आत्महत्या गर्ने व्यक्तिलाई “कमजोर मानसिकता भएको”, “हिम्मत नभएको” वा “सानो कुरामा ठूलो प्रतिक्रिया दिएको” भनेर व्याख्या गर्नु वैज्ञानिक दृष्टिले पनि गलत हुन्छ र मानवीय दृष्टिले पनि अपूर्ण हुन्छ।\n\nयति मात्र होइन, आत्मघाती व्यवहार भएका सबै व्यक्तिहरूमा अनिवार्य रूपमा मानसिक रोग नै हुन्छ भन्ने पनि होइन। मानसिक रोग जोखिम कारक हुन सक्छ, तर प्रत्येक घटना मानसिक रोगकै प्रत्यक्ष परिणाम हुन्छ भन्ने निष्कर्ष वैज्ञानिक रूपमा उचित हुँदैन।"
      },
      {
        "heading": "पीडालाई बुझ्ने प्रयास",
        "body": "मृतक गणेश नेपालीको सन्दर्भमा पनि हामीले कुनै मानसिक रोगको अनुमान गर्नु वा निष्कर्ष निकाल्नु भन्दा पहिले उनले जीवनमा भोगेका अस्थिरता, आर्थिक कठिनाइ, मनोसामाजिक तनाव, अपमानको अनुभूति, सामाजिक एक्लोपन वा निराशाजस्ता सम्भावित कारणहरूलाई बुझ्ने प्रयास गर्नुपर्छ।\n\nत्यसैले कसैले यति पीडादायी रूपमा आफ्नो जीवन गुमाएको अवस्थामा उसको पीडालाई नबुझी त्यसलाई केवल मानसिक रोग वा व्यक्तिगत कमजोरीको रूपमा व्याख्या गर्नु उचित हुँदैन। आवश्यक कुरा भनेको उसको भोगाइ, संघर्ष र पीडालाई बुझ्ने प्रयास गर्नु हो।\n\nके हामी नियम मान्ने समाजमा रूपान्तरण हुँदै जाँदा मानवता बिर्सिरहेको समाज त बनिरहेका छैनौँ?\n\nहो, कानुनले व्यवस्था दिन्छ।\n\nतर करुणाले समाजलाई सभ्य बनाउँछ।\n\nयदि एउटा मानिसको मृत्युको समाचार सुन्नासाथ हाम्रो पहिलो प्रतिक्रिया “उसले गल्ती गर्‍यो” भन्ने मात्र हुन्छ भने, सम्भवतः हामीले नियमको रक्षा गरेका छौँ, तर केही मानवता भने गुमाइरहेका छौँ।\n\nअन्ततः प्रश्न नियम सही थिए कि थिएनन् भन्ने मात्र होइन।\n\nप्रश्न यो हो: एउटा मानिसलाई कुन पीडा, कुन निराशा र कुन अदृश्य भारले यस्तो अवस्थामा पुर्‍यायो कि जीवनभन्दा पीडा ठूलो जस्तो महसुस भयो?\n\nडा. कुशल खरेल काठमाडौंमा कार्यरत एक मनोचिकित्सक हुन्। विशेष रुचि आत्महत्या रोकथाम, सामुदायिक मानसिक स्वास्थ्य तथा जनचेतनामूलक मानसिक स्वास्थ्य अभियानमा रहेको छ।"
      }
    ]
  },
  {
    "slug": "media-werther-effect-samuhik-jimmewari",
    "faqs": [
      {"question": "सञ्चारमाध्यमले आत्महत्याको खबर कसरी लेख्नुपर्छ?", "answer": "सनसनीपूर्ण, विस्तृत वा महिमामण्डित प्रस्तुतिबाट बच्नुपर्छ, तरिकाको विवरण दिनुहुँदैन, र तथ्यमा आधारित सम्वेदनशील भाषा प्रयोग गर्नुपर्छ। WHO ले यसका लागि सुरक्षित रिपोर्टिङ मार्गदर्शन तयार गरेको छ।"},
      {"question": "वेर्थर इफेक्ट भनेको के हो?", "answer": "आत्महत्यासम्बन्धी घटनाको सनसनीपूर्ण, विस्तृत वा महिमामण्डित प्रस्तुतिले संवेदनशील व्यक्तिमा नक्कल गर्ने प्रवृत्ति बढाउन सक्ने प्रभावलाई वेर्थर इफेक्ट भनिन्छ।"},
      {"question": "पापागेनो इफेक्ट भनेको के हो?", "answer": "सञ्चारमाध्यमले संकटबाट पार पाएका व्यक्तिका कथा, सहयोग खोज्ने तरिका र आशाका पक्षहरू जिम्मेवारीपूर्वक प्रस्तुत गर्दा आत्महत्या रोक्न मद्दत गर्ने प्रभावलाई पापागेनो इफेक्ट भनिन्छ।"},
      {"question": "आत्महत्या एउटै कारणले हुन्छ?", "answer": "हुँदैन। आर्थिक संकट, प्रणालीगत बेवास्ता, पारिवारिक र भावनात्मक कारणहरू मिलेर संचित हुन सक्छन्।"},
      {"question": "पाठक र लेखकले के गर्न सक्छन्?", "answer": "भावनात्मक भाषाभन्दा तथ्यमा आधारित भाषा प्रयोग गर्ने, आत्महत्यालाई कमजोरी होइन उपचारयोग्य र रोक्न सकिने स्वास्थ्य समस्या ठान्ने, र वरपर कोही संकटमा देखिए सोध्न नडराई निर्णय नगरी सुन्ने।"},
      {"question": "सहयोग कहाँ पाइन्छ?", "answer": "राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 (निःशुल्क, गोप्य, बिहान ८ देखि साँझ ८ बजेसम्म, नेपाल टेलिकम नेटवर्कबाट) मा सम्पर्क गर्नुहोस् वा नजिकको अस्पताल जानुहोस्।"},
    ],
    "title": "मानिस किन आत्महत्याको बाटो रोज्छ? मिडिया, वेर्थर इफेक्ट र हाम्रो सामूहिक जिम्मेवारी",
    "category": "Suicide Prevention",
    "language": "Nepali",
    "sourceFile": "media-werther-effect-samuhik-jimmewari.md",
    "description": "आत्महत्याका जटिल कारण, सञ्चारमाध्यमको जिम्मेवार भूमिका, वेर्थर इफेक्ट र आशा जगाउने पापागेनो इफेक्टबारे जानकारी।",
    "sections": [
      {
        "heading": "आत्महत्या कहिल्यै एउटै कारणले हुँदैन",
        "body": "हालैका दिनहरूमा नेपालमा आत्मदाह र आत्महत्याका घटनाहरूले फेरि एकपटक सार्वजनिक बहस सिर्जना गरेको छ। मुगुका २५ वर्षीय राइड-सेयर चालक गणेश नेपालीले काठमाडौंको त्रिपुरेश्वरस्थित राहदानी विभाग अगाडि आत्मदाह गरेपछि उपचारकै क्रममा उनको मृत्यु भयो। ट्राफिक जरिवाना र पुलिससँगको विवादबाट उत्पन्न त्यो पीडा पछि सामाजिक सञ्जाल र सञ्चारमाध्यमहरूमा व्यापक रूपमा छायो, र त्यसपछि थप यस्तै घटनाहरू दोहोरिएको चर्चा पनि चल्यो। यो घटनाले फेरि एउटा गम्भीर प्रश्न उठाएको छ—मानिस किन जीवनको यति चरम निर्णय लिन्छ, र यस्ता घटनाहरूको सार्वजनिक प्रस्तुतिकरणले समाजमा के असर पार्छ?\n\nयो लेखले कुनै व्यक्तिविशेषको घटनालाई सनसनीपूर्ण बनाउने उद्देश्यले लेखिएको होइन, बरु आत्महत्याका पछाडिका जटिल कारणहरू र जिम्मेवार सञ्चारको महत्त्व बुझ्ने प्रयास हो।\n\nआत्महत्या वा आत्मदाहजस्ता घटनालाई प्रायः एउटै तात्कालिक घटना (जस्तै जरिवाना, विवाद, वा कर्जा) सँग मात्र जोडेर हेर्ने प्रवृत्ति देखिन्छ। तर मनोविज्ञान र सार्वजनिक स्वास्थ्यका अध्ययनहरूले आत्महत्यालाई सधैं बहुकारणात्मक घटनाको रूपमा हेर्नुपर्ने देखाउँछन्।\n\nआर्थिक तनाव र संकट—ऋणको भार, बेरोजगारी वा कमाइको अनिश्चितता; मानसिक स्वास्थ्य समस्या—डिप्रेसन, चिन्ता वा उपचार नपाएका मानसिक अवस्था; सामाजिक विच्छिन्नता—साथ, परिवार वा समुदायबाट टाढिनु; संस्थागत वा प्रणालीगत असफलता—राज्यका निकायबाट अपमानित वा बेवास्ता गरिएको महसुस; अघिल्लो आघात वा दुर्व्यवहार; र तत्कालीन ट्रिगर घटना—यी कारकहरू एकसाथ जोडिएर व्यक्तिलाई असहाय महसुस गराउन सक्छन्।\n\nयीमध्ये कुनै एउटा मात्र कारण प्रायः पर्याप्त हुँदैन। यो लामो समयसम्म सञ्चित भएको पीडा र सहयोग नपाएको अवस्थाको संयोजन हो। त्यसैले कुनै एउटा घटनालाई मात्र “कारण” भनी सरलीकृत गर्दा वास्तविकता लुक्छ, र भोलि उस्तै अवस्थामा पर्ने अरू व्यक्तिलाई सही सहयोग पुर्‍याउने बाटो पनि साँघुरिन्छ।"
      },
      {
        "heading": "डा. खरेलले यस्ता संवेदनशील विषयमा कस्तो भूमिका खेल्नुहुन्छ",
        "body": "आत्महत्या वा आत्मदाह जस्ता घटनापछि थप संकटमा पर्न सक्ने बिरामीलाई भेट्दा, म घटनाको विवरणमा भन्दा उनको आफ्नै अहिलेको सुरक्षा र भावनामा बढी ध्यान दिन्छु। समाचार वा सामाजिक सञ्जालले कस्तो असर पारेको छ भनेर सोध्छु, र आवश्यक परेमा सामाजिक सञ्जालको प्रयोग सीमित गर्ने सुझाव पनि दिन्छु। सामुदायिक मानसिक स्वास्थ्य जनचेतनामा मेरो रुचि रहेकाले, व्यक्तिगत उपचारसँगै परिवार र समुदायलाई पनि जिम्मेवार र दयालु दृष्टिकोण अपनाउन प्रोत्साहित गर्छु।"
      },
      {
        "heading": "मिडियाको भूमिका: वेर्थर इफेक्ट के हो?",
        "body": "सन् १७७४ मा जर्मन लेखक गोएथेको उपन्यास The Sorrows of Young Werther प्रकाशन भएपछि युरोपभर धेरै युवाले उपन्यासको नायकले अपनाएकै तरिकाले आत्महत्या गरेको देखियो। यहींबाट “वेर्थर इफेक्ट” शब्द जन्मियो—अर्थात् आत्महत्यासम्बन्धी घटनाको सनसनीपूर्ण, विस्तृत वा महिमामण्डित प्रस्तुतिले संवेदनशील व्यक्तिहरूमा नक्कल गर्ने प्रवृत्ति बढाउन सक्छ भन्ने अवधारणा।\n\nविश्व स्वास्थ्य संगठन (WHO) लगायतका अनुसन्धानहरूले कुनै आत्महत्या वा आत्मदाहको घटनालाई हिरोइज्म वा बलिदानको रूपमा महिमामण्डन गर्दा, तरिका वा प्रक्रिया विस्तृत रूपमा वर्णन गर्दा, हेडलाइनमा आत्महत्यासम्बन्धी शब्द सनसनीपूर्ण ढंगले प्रयोग गर्दा, घटनालाई एउटै सरल कारणसँग मात्र जोड्दा, वा सामाजिक सञ्जालमा तस्बिर वा भिडियो व्यापक रूपमा फैलाउँदा जोखिम बढ्न सक्ने देखाउँछन्।\n\nगणेश नेपालीको घटनापछि केही टिप्पणीकारहरूले सामाजिक सञ्जालमा यसलाई विरोधको “प्रतीक” वा “बलिदान” को रूपमा प्रस्तुत गर्ने प्रवृत्तिप्रति चिन्ता व्यक्त गरेका छन्, किनभने यस्तो महिमामण्डनले संकटमा परेका अन्य व्यक्तिलाई त्यही बाटो अर्थपूर्ण प्रतिक्रिया जस्तो लाग्न सक्ने जोखिम रहन्छ।"
      },
      {
        "heading": "पापागेनो इफेक्ट: आशाको अर्को पाटो",
        "body": "वेर्थर इफेक्टको ठीक विपरीत अवधारणा हो “पापागेनो इफेक्ट”—जब सञ्चारमाध्यमले संकटबाट पार पाएका व्यक्तिका कथा, सहयोग खोज्ने तरिका, र आशाका पक्षहरूलाई जिम्मेवारीपूर्वक प्रस्तुत गर्छ, त्यसले बरु आत्महत्या रोक्न मद्दत गर्छ।\n\nयसैले WHO ले सञ्चारमाध्यमका लागि सुरक्षित रिपोर्टिङ मार्गदर्शन तयार गरेको हो। घटनालाई सनसनीपूर्ण नबनाउने, तरिका वा साधनको विस्तृत विवरण नदिने, घटनालाई एकल कारणमा सीमित नगरी सामाजिक, आर्थिक र मानसिक स्वास्थ्यसँग जोडिएको जटिल विषयको रूपमा प्रस्तुत गर्ने, पीडित र परिवारको मर्यादा र गोपनीयतालाई सम्मान गर्ने, र लेखको अन्त्यमा सहयोग लिन सकिने स्रोतहरू समावेश गर्ने यसका मुख्य सिद्धान्त हुन्।\n\nघटनालाई विरोध वा प्रतिरोधको “उदाहरण” वा “प्रेरणा” को रूपमा प्रस्तुत गर्नु हुँदैन।"
      },
      {
        "heading": "हामी पाठक र लेखकको हैसियतमा के गर्न सक्छौँ?",
        "body": "यस्ता घटनाबारे लेख्दा वा साझा गर्दा भावनात्मक भाषाभन्दा तथ्यमा आधारित र संवेदनशील भाषा प्रयोग गरौँ।\n\nआत्महत्यालाई कमजोरी वा व्यक्तिगत असफलता होइन, बरु उपचारयोग्य र रोकथाम गर्न सकिने सार्वजनिक स्वास्थ्य समस्याको रूपमा बुझौँ।\n\nवरपर कोही संकटमा देखिएमा प्रश्न सोध्न नडराऔँ, र निर्णय नगरी सुनौँ।\n\nराज्य र संस्थाहरूको जवाफदेहिताबारे बहस गर्दै गर्दा पनि, त्यो बहसले कमजोर मनस्थितिमा रहेका अरूलाई गलत सन्देश नदेओस् भन्ने ख्याल राखौँ।"
      },
      {
        "heading": "सहयोग उपलब्ध छ",
        "body": "गणेश नेपालीको मृत्यु र यस्तै अघिल्ला घटनाहरूले देखाउने कुरा एउटै हो—आर्थिक संकट, प्रणालीगत बेवास्ता र मानसिक पीडा एकसाथ जोडिँदा मानिस असाध्यै असहाय महसुस गर्न सक्छ। यस्तो पीडालाई सुन्ने, बुझ्ने र समयमै सहयोग पुर्‍याउने संरचना बलियो बनाउनु नै दीर्घकालीन समाधान हो। सँगै, सञ्चारमाध्यम र सामाजिक सञ्जाल प्रयोगकर्ताको रूपमा हामी सबैले जिम्मेवारीपूर्वक रिपोर्ट गर्ने र साझा गर्ने बानी बसाउनु उत्तिकै जरुरी छ।\n\nयदि तपाईं वा तपाईंको नजिकको कोही मानसिक पीडा वा आत्महत्याको विचारबाट गुज्रिरहनुभएको छ भने, कृपया एक्लै नरहनुहोस्—सहयोग उपलब्ध छ।\n\nराष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन: 1166 (नि:शुल्क, मानसिक अस्पताल, लगनखेल)\n\nTPO नेपाल: 1660-0102-005\n\nत्रिवि शिक्षण अस्पताल, महाराजगन्ज—आत्महत्या रोकथाम हेल्पलाइन: 9840021600\n\nतपाईंको जीवन बहुमूल्य छ, र यो पीडा सधैंभरि रहँदैन।"
      }
    ]
  },
  {
    "slug": "child-counselling-nepal",
    "title": "Child Counselling in Nepal: Where to Take Your Child for Help | बालबालिकाको काउन्सिलिङ",
    "category": "Parenting",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "मेरो छोरा/छोरीलाई काउन्सिलिङ चाहिन्छ जस्तो लाग्छ भने कहाँ लैजाने, कस्ता संकेतमा ध्यान दिने, र पहिलो भेटमा के हुन्छ भन्नेबारे अभिभावकका लागि नेपाली भाषामा जानकारी।",
    "sections": [
      {
        "heading": "मेरो छोरा/छोरीलाई काउन्सिलिङ चाहिन्छ जस्तो लाग्छ — कहाँ लैजाने?",
        "body": "बालबालिका वा किशोरकिशोरीलाई मानसिक वा भावनात्मक सहयोग चाहिएको लाग्छ भने मनोचिकित्सक (Psychiatrist) वा बाल मनोविज्ञानमा अनुभव भएको काउन्सिलर/मनोवैज्ञानिकसँग मूल्याङ्कन गराउन सकिन्छ। काठमाडौंका धेरै क्लिनिक र अस्पतालमा बालबालिकाका लागि मूल्याङ्कन र काउन्सिलिङ सेवा उपलब्ध छ।\n\nडा. कुशल खरेल जस्ता सामान्य मनोचिकित्सकले बालबालिका र किशोरकिशोरीलाई सामान्य मनोचिकित्सा अभ्यासकै भागको रूपमा मूल्याङ्कन गर्नुहुन्छ — यो छुट्टै बाल तथा किशोर मनोचिकित्सा उपविशेषज्ञता (subspecialty) होइन, र बढी जटिल वा गम्भीर अवस्थामा उपयुक्त विशेषज्ञकहाँ रेफर गर्न सकिन्छ। शंका लागेमा पहिले सामान्य मूल्याङ्कनबाट सुरु गर्न सकिन्छ, जहाँ थप विशेषज्ञ सहयोग चाहिने वा नचाहिने भन्ने पनि स्पष्ट हुन्छ।"
      },
      {
        "heading": "डा. खरेलले बालबालिकालाई कसरी मूल्याङ्कन गर्नुहुन्छ",
        "body": "आफ्नो छोराछोरीको व्यवहारमा परिवर्तन देखेर चिन्तित भई आउने अभिभावकलाई म पहिले बच्चा र अभिभावक दुवैसँग छुट्टाछुट्टै र सँगै कुरा गर्छु -- स्कुल, घर र साथीभाइको अवस्था बुझ्न। सामान्य मनोचिकित्सकको हैसियतले म ADHD, हल्का चिन्ता वा व्यवहारगत समस्याको मूल्याङ्कन गर्छु, र जटिल विकासात्मक अवस्था देखिएमा उपयुक्त विशेषज्ञकहाँ रेफर गर्छु। अभिभावकलाई घरमा कसरी सघाउने भनेर स्पष्ट, व्यावहारिक सुझाव दिनु मेरो प्राथमिकता हो।"
      },
      {
        "heading": "बालबालिकामा काउन्सिलिङ चाहिएको संकेत के के हुन्?",
        "body": "व्यवहारमा अचानक परिवर्तन (धेरै रिसाउने, एक्लै बस्ने, पढाइमा ध्यान नदिने), निद्रा वा भोकमा परिवर्तन, स्कुल जान अनिच्छा वा डर, साथीभाइबाट टाढा हुनु, धेरै रुनु वा उदास देखिनु, आत्मविश्वासमा कमी, आफूलाई हानि पुर्‍याउने कुरा गर्नु वा गर्नु, र पहिलेभन्दा बढी झगडा वा आक्रामकता देखिनु काउन्सिलिङ आवश्यक पर्न सक्ने संकेत हुन्।\n\nयी संकेत केही हप्तासम्म रहन्छन् वा बिग्रँदै जान्छन् भने ढिलो नगरी मूल्याङ्कन गराउनु उपयोगी हुन्छ। साना समस्या पनि समयमै हेरचाह गर्दा ठूलो समस्या बन्नबाट रोकिन सक्छ।"
      },
      {
        "heading": "पहिलो मूल्याङ्कनमा के हुन्छ?",
        "body": "पहिलो भेटमा सामान्यतया अभिभावक र बालबालिका/किशोरकिशोरी दुवैसँग कुराकानी हुन्छ। स्कुलको प्रदर्शन, घरको वातावरण, साथीभाइसँगको सम्बन्ध, विकासक्रम र हालका चिन्ताबारे जानकारी लिइन्छ। आवश्यक परेमा र अनुमति लिई स्कुलसँग पनि समन्वय गर्न सकिन्छ।\n\nमूल्याङ्कनपछि डाक्टरले समस्या के हो, कस्तो सहयोग उपयुक्त हुन्छ (काउन्सिलिङ, थेरापी, वा थप विशेषज्ञ मूल्याङ्कन), र अभिभावकले घरमा कसरी सहयोग गर्न सक्छन् भनेर बताउनुहुन्छ।"
      },
      {
        "heading": "कस्ता समस्याका लागि सामान्य मनोचिकित्सककहाँ जाने, कहिले विशेषज्ञकहाँ पठाइन्छ?",
        "body": "ADHD, हल्का चिन्ता वा डिप्रेसन, व्यवहारगत समस्या, स्कुल-सम्बन्धी डर, र सामान्य भावनात्मक कठिनाइका लागि सामान्य मनोचिकित्सकको मूल्याङ्कनबाट नै राम्रो सुरुवात हुन सक्छ। अटिजम स्पेक्ट्रम, जटिल विकासात्मक समस्या वा धेरै जटिल केसका लागि आवश्यक परेमा उपयुक्त विशेषज्ञ वा विशेष सेवामा रेफर गरिन्छ।\n\nयो निर्णय पहिलो मूल्याङ्कनपछि नै स्पष्ट हुन्छ, त्यसैले अभिभावकले अगावै कुन डाक्टरकहाँ जाने भनेर धेरै अलमलिनु पर्दैन — नजिकैको मनोचिकित्सकसँग सम्पर्क गरेर सुरु गर्न सकिन्छ।"
      },
      {
        "heading": "अभिभावकको भूमिका र स्कुलसँग समन्वय",
        "body": "उपचारमा अभिभावकको सहभागिता धेरै महत्त्वपूर्ण हुन्छ। घरमा शान्त र सहयोगी वातावरण बनाउने, बालबालिकाको भावनालाई गम्भीरतापूर्वक लिने, र सुझाव गरिएको योजना (जस्तै दिनचर्या, स्कुलसँगको समन्वय) पालना गर्नाले सुधार छिटो हुन्छ।\n\nअभिभावकको अनुमतिमा स्कुलका शिक्षक वा काउन्सिलरसँग समन्वय गर्दा कक्षाकोठामा थप सहयोग वा व्यवस्थापन मिलाउन सकिन्छ, विशेष गरी सिकाइ वा ध्यान केन्द्रित गर्ने समस्या भएमा।"
      },
      {
        "heading": "गोपनीयता सम्बन्धी चिन्ता",
        "body": "धेरै अभिभावकले आफ्नो बच्चाको कुरा अरूलाई थाहा हुने डरले काउन्सिलिङ लैजान हिचकिचाउनुहुन्छ। क्लिनिकल जानकारी गोप्य राखिन्छ र आवश्यक परेमा मात्र, अभिभावकको सहमति लिई (जस्तै स्कुलसँग समन्वयका लागि) साझा गरिन्छ।\n\nसमयमै मूल्याङ्कन गराउनु लाजको विषय होइन — यसले बालबालिकालाई सही समयमा सही सहयोग पाउन र भविष्यमा ठूलो समस्या बन्नबाट जोगाउन मद्दत गर्छ।"
      }
    ]
  },
  {
    "slug": "counselling-services-nepal",
    "title": "Counselling Services in Nepal (Online & In-Person) | नेपालमा काउन्सिलिङ सेवा (अनलाइन र प्रत्यक्ष)",
    "category": "Getting Treatment",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "काठमाडौं र नेपालभर अनलाइन र प्रत्यक्ष काउन्सिलिङ सेवा उपलब्ध छ। काउन्सिलिङ भनेको के हो, कसका लागि उपयोगी हुन्छ, र डा. कुशल खरेलसँग कसरी सम्पर्क गर्ने भन्नेबारे नेपाली भाषामा जानकारी।",
    "sections": [
      {
        "heading": "काउन्सिलिङ भनेको के हो?",
        "body": "काउन्सिलिङ भनेको तालिम प्राप्त व्यक्तिसँग आफ्ना भावना, समस्या वा तनावका बारेमा गोप्य रूपमा कुरा गर्ने संरचित प्रक्रिया हो। यसले औषधि दिँदैन, तर सुन्ने, बुझ्ने र व्यावहारिक समाधान खोज्ने ठाउँ दिन्छ। सम्बन्ध समस्या, तनाव, धेरै सोचिरहने बानी, शोक, कामको दबाब वा जीवनका अन्य कठिनाइका लागि काउन्सिलिङ उपयोगी हुन्छ।\n\nकाउन्सिलिङ र मनोचिकित्सा फरक हुन् — मनोचिकित्सकले औषधि लेख्न र निदान गर्न सक्छन्, काउन्सिलरले मुख्यतया कुराकानीमार्फत सहयोग गर्छन्। धेरै अवस्थामा दुवैको संयोजन उपयोगी हुन्छ, र डा. कुशल खरेलले आवश्यकता हेरी सही विकल्प सुझाव दिनुहुन्छ।"
      },
      {
        "heading": "डा. खरेलले काउन्सिलिङ र उपचार कसरी मिलाउनुहुन्छ",
        "body": "समस्या 'ठूलो' नभए पनि काउन्सिलिङका लागि सम्पर्क गर्नेलाई म पहिले उनको मुख्य चिन्ता के हो, कहिलेदेखि सुरु भयो भनेर सुन्छु, अनि सोहीअनुसार सामान्य काउन्सिलिङ नै पुग्छ कि पूर्ण मनोचिकित्सकीय मूल्याङ्कन चाहिन्छ भनेर छुट्याउँछु। एमडी साइकियाट्री गरेको र नेपाल मेडिकल काउन्सिलमा दर्ता (नं. २७१९९) भएको मनोचिकित्सकको हैसियतले म निदान र औषधि दुवै आवश्यक परेमा दिन सक्छु, जुन काउन्सिलरले गर्न सक्दैनन्। कालंकीको क्लिनिकमा प्रत्यक्ष र गुगल मिटमार्फत अनलाइन दुवै विकल्प उपलब्ध गराउँछु।"
      },
      {
        "heading": "काठमाडौं र नेपालभर अनलाइन तथा प्रत्यक्ष काउन्सिलिङ",
        "body": "डा. कुशल खरेलले कालंकी, काठमाडौंको क्लिनिकमा प्रत्यक्ष काउन्सिलिङ र मूल्याङ्कन उपलब्ध गराउनुहुन्छ। काठमाडौं बाहिर बस्नेहरू वा यात्रा गर्न गाह्रो हुनेहरूका लागि अनलाइन (फोन वा भिडियो कल मार्फत) काउन्सिलिङ पनि उपलब्ध छ, जुन नेपालभर र विदेशमा बस्ने नेपालीहरूका लागि पनि उपयुक्त हुन्छ।\n\nअनलाइन काउन्सिलिङ प्रत्यक्ष भेटजस्तै गोप्य र संरचित हुन्छ — फरक मात्र माध्यमको हो। गम्भीर लक्षण, सुरक्षा जोखिम वा शारीरिक जाँच आवश्यक भएमा भने प्रत्यक्ष भेट बढी उपयुक्त हुन्छ।"
      },
      {
        "heading": "धेरै सोचिरहने (Overthinking) बानीका लागि काउन्सिलिङ",
        "body": "बारम्बार एउटै कुरा सोचिरहने, भविष्यको चिन्ता लिइरहने, विगतका कुरा दोहोर्‍याइरहने वा निर्णय लिन गाह्रो हुने बानी 'overthinking' भनेर चिनिन्छ। यसले निद्रा, काम, पढाइ र सम्बन्धमा असर पार्न सक्छ। CBT (Cognitive Behavioural Therapy) मा आधारित काउन्सिलिङले यस्तो सोचाइको ढाँचा चिन्न, पुनःआश्वासन खोज्ने बानी घटाउन र अनिश्चितता सहन सक्ने क्षमता बढाउन मद्दत गर्छ।\n\nधेरै सोचिरहने बानी चिन्ता रोग, डिप्रेसन वा OCD सँग पनि जोडिन सक्छ, त्यसैले उपयुक्त मूल्याङ्कनपछि नै सही उपचार योजना बनाइन्छ।"
      },
      {
        "heading": "काउन्सिलिङ कसका लागि उपयोगी हुन्छ?",
        "body": "तनाव, चिन्ता, सम्बन्ध समस्या, शोक, कामको दबाब, निद्रा समस्या, वा जीवनमा ठूलो परिवर्तन (बसाइँसराइ, जागिर परिवर्तन, पारिवारिक द्वन्द्व) सँग जुधिरहेका जो कोहीका लागि काउन्सिलिङ उपयोगी हुन सक्छ। कुनै गम्भीर मानसिक समस्या नभए पनि काउन्सिलिङ लिन सकिन्छ — समस्या 'ठूलो' हुनैपर्छ भन्ने छैन।"
      },
      {
        "heading": "डा. कुशल खरेलसँग काउन्सिलिङका लागि कसरी सम्पर्क गर्ने?",
        "body": "फोन वा ह्वाट्सएपमार्फत +977 9861800547 मा सम्पर्क गरेर प्रत्यक्ष वा अनलाइन भेट मिलाउन सकिन्छ। पहिलो भेटमा तपाईंको मुख्य चिन्ता, त्यो कहिलेदेखि सुरु भएको र दैनिक जीवनमा कस्तो असर परिरहेको छ भन्नेबारे कुराकानी हुन्छ, र सोही आधारमा काउन्सिलिङ, थेरापी वा मनोचिकित्सकीय मूल्याङ्कन मध्ये कुन उपयुक्त हुन्छ भनेर सुझाव दिइन्छ।"
      },
      {
        "heading": "आकस्मिक अवस्थामा के गर्ने?",
        "body": "आफूलाई वा अरूलाई हानि पुर्‍याउने सोच, वा सुरक्षित रहन नसक्ने अवस्था भएमा काउन्सिलिङ भेटको पर्खाइ नगरी तुरुन्त नजिकको अस्पतालको आकस्मिक सेवामा जानुहोस् वा राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस्।"
      }
    ]
  },
  {
    "slug": "when-do-you-need-counselling",
    "faqs": [
      {"question": "Do I really need counselling or am I overreacting?", "answer": "There is no minimum threshold of suffering. Counselling is often most useful when a difficulty is still manageable but starting to wear you down."},
      {"question": "What situations bring people to counselling?", "answer": "Ongoing stress at work or study, relationship or family conflict, grief, adjusting to a big change such as migration or a new job, and persistent low mood or worry that has not reached a clinical level."},
      {"question": "What are signs I should not wait any longer?", "answer": "Noticeable changes in sleep or appetite, withdrawing from people, small tasks feeling overwhelming, or relying more on alcohol or other substances."},
      {"question": "When do I need a psychiatrist instead of counselling?", "answer": "When symptoms are severe or long-lasting, involve major changes in sleep, energy, thinking or perception, or include thoughts of self-harm. Counselling does not include medical diagnosis or medication."},
    ],
    "title": "When Do You Need Counselling? Signs and Situations | कस्तो अवस्थामा काउन्सिलिङ चाहिन्छ?",
    "category": "Getting Treatment",
    "language": "Bilingual",
    "sourceFile": "website-seo-content",
    "description": "Signs and situations where counselling can help — from everyday stress to relationship difficulty and overthinking — explained in English and Nepali, with guidance on when to see a psychiatrist instead.",
    "sections": [
      {
        "heading": "Do I really need counselling, or am I overreacting? | मलाई साँच्चै काउन्सिलिङ चाहिन्छ कि म बढी सोचिरहेको छु?",
        "body": "There is no minimum threshold of suffering required before counselling becomes appropriate. Many people wait until a problem feels unbearable before reaching out, but counselling is just as useful — often more useful — when a difficulty is still manageable but persistent, confusing or draining. If something has been bothering you for weeks, if you keep thinking about it, or if you simply don't have anyone else you can talk to about it honestly, that is reason enough to consider it.\n\nकाउन्सिलिङ लिनुअघि समस्या 'ठूलो' नै हुनुपर्छ भन्ने छैन। धेरैले समस्या असहनीय नभएसम्म पर्खिरहन्छन्, तर समस्या अझै व्यवस्थापन गर्न सकिने तर लगातार, अलमल्याउने वा थकाउने खालको हुँदा नै काउन्सिलिङ बढी उपयोगी हुन्छ। केही हप्तादेखि तपाईंलाई कुनै कुराले सताइरहेको छ, त्यही कुरा बारम्बार सोचिरहनुभएको छ, वा इमानदारीपूर्वक कुरा गर्ने कोही छैन भने, यो काउन्सिलिङ लिनका लागि पर्याप्त कारण हो।"
      },
      {
        "heading": "How Dr. Kharel approaches this | डा. खरेलको उपचार शैली",
        "body": "When someone isn't sure whether their situation is 'serious enough' for counselling, I don't ask them to prove it -- I simply listen to what has been bothering them and for how long. At the first conversation, I help figure out together whether talk-based support, structured therapy, or a fuller psychiatric assessment fits best, since these are different tools for different situations, not stages of severity. Whichever is right, I make it available in person at the Kalanki clinic or online, so people don't need to decide alone before reaching out.\n\nआफ्नो अवस्था काउन्सिलिङका लागि 'ठूलो' छ कि छैन भनेर अलमलिएर आउने व्यक्तिलाई म त्यो प्रमाणित गर्न भन्दिन -- बरु कति समयदेखि के कुराले सताइरहेको छ भनेर सुन्छु। पहिलो कुराकानीमै कुराकानीमा आधारित सहयोग, संरचित थेरापी, वा पूर्ण मनोचिकित्सकीय मूल्याङ्कन मध्ये कुन उपयुक्त हुन्छ भनेर सँगै टुंग्याउँछु, किनभने यी फरक-फरक अवस्थाका लागि फरक-फरक उपकरण हुन्, गम्भीरताको तह होइन। जुनसुकै उपयुक्त भए पनि कालंकीको क्लिनिकमा वा अनलाइन उपलब्ध गराउँछु, ताकि सम्पर्क गर्नुअघि नै निर्णय गरिसक्नु नपरोस्।"
      },
      {
        "heading": "Common situations that bring people to counselling | काउन्सिलिङमा मानिस ल्याउने सामान्य अवस्थाहरू",
        "body": "People commonly seek counselling for ongoing stress at work or in studies, relationship or family conflict, grief after a loss, difficulty adjusting to a big life change such as migration or a new job, persistent low mood or worry that hasn't reached a clinical diagnosis, overthinking and difficulty switching off, parenting stress, or simply feeling stuck and wanting an outside perspective. None of these require a formal mental illness to be a valid reason to seek support.\n\nकाम वा पढाइमा लगातार तनाव, सम्बन्ध वा पारिवारिक द्वन्द्व, कसैको मृत्युपछिको शोक, बसाइँसराइ वा नयाँ जागिर जस्तो ठूलो जीवन परिवर्तनसँग तालमेल मिलाउन गाह्रो हुनु, अझै औपचारिक निदान नभएको लगातार उदासी वा चिन्ता, धेरै सोचिरहने बानी, अभिभावकत्वको तनाव, वा जीवनमा अल्झिएको महसुस भई बाहिरी दृष्टिकोण चाहिनु — यी सबै कारणले मानिसहरू काउन्सिलिङमा जान्छन्। यीमध्ये कुनैलाई पनि औपचारिक मानसिक रोग हुनैपर्छ भन्ने छैन।"
      },
      {
        "heading": "Warning signs it's time to stop putting it off | ढिलो नगरी काउन्सिलिङ लिनुपर्ने संकेतहरू",
        "body": "Certain signs suggest counselling shouldn't wait much longer: sleep or appetite has changed noticeably, you're withdrawing from people you used to enjoy spending time with, small tasks feel overwhelming, you're relying more heavily on alcohol or other substances to cope, irritability or tearfulness is affecting your relationships, or the same difficult thoughts keep circling without resolution. None of these are emergencies on their own, but they are signs that self-managing alone has reached its limit.\n\nकेही संकेतले काउन्सिलिङ धेरै ढिलो नगर्नु राम्रो भएको देखाउँछन्: निद्रा वा भोकमा उल्लेखनीय परिवर्तन आएको छ, पहिले रमाइलो लाग्ने मानिससँग टाढा हुँदै जानुभएको छ, साना कामहरू पनि गाह्रो लाग्न थालेको छ, सामना गर्न रक्सी वा अन्य पदार्थमा बढी भर पर्नुभएको छ, चिडचिडापन वा रुने बानीले सम्बन्धमा असर परिरहेको छ, वा एउटै गाह्रो सोचाइ समाधान नभई बारम्बार दोहोरिरहेको छ। यी मध्ये कुनै पनि एक्लै आकस्मिक अवस्था होइन, तर यसले आफैं व्यवस्थापन गर्ने क्षमताको सीमा पुगेको संकेत गर्छ।"
      },
      {
        "heading": "When counselling isn't enough, and a psychiatrist is needed instead | कहिले काउन्सिलिङ मात्र पर्याप्त हुँदैन, मनोचिकित्सक चाहिन्छ?",
        "body": "Counselling is talk-based support and does not include medical diagnosis or medication. If symptoms are severe, have lasted a long time, involve major changes in sleep, energy, thinking or perception, or include any thoughts of self-harm, a psychiatric assessment is more appropriate, either instead of counselling or alongside it. A counsellor or psychiatrist can help you figure out which is the better starting point if you're unsure.\n\nकाउन्सिलिङ कुराकानीमा आधारित सहयोग हो र यसमा चिकित्सकीय निदान वा औषधि समावेश हुँदैन। लक्षण गम्भीर भएमा, लामो समयदेखि रहेमा, निद्रा, ऊर्जा, सोचाइ वा अनुभूतिमा ठूलो परिवर्तन भएमा, वा आफूलाई हानि पुर्‍याउने कुनै पनि सोच आएमा, काउन्सिलिङको सट्टा वा साथसाथै मनोचिकित्सकीय मूल्याङ्कन बढी उपयुक्त हुन्छ। अन्योल भएमा काउन्सिलर वा मनोचिकित्सकले नै कुन उपयुक्त सुरुवात बिन्दु हो भनेर टुंग्याउन मद्दत गर्न सक्छन्।"
      },
      {
        "heading": "Getting started in Kathmandu, in person or online | काठमाडौंमा सुरु गर्ने तरिका, प्रत्यक्ष वा अनलाइन",
        "body": "Dr. Kushal Kharel's clinic in Kalanki, Kathmandu offers both counselling-informed support and full psychiatric assessment, in person or online, so you don't need to have already decided which one you need before reaching out. Call or WhatsApp +977 9861800547 to describe what's going on, and the right starting point can be worked out together.\n\nकालंकी, काठमाडौंस्थित डा. कुशल खरेलको क्लिनिकमा काउन्सिलिङ-आधारित सहयोग र पूर्ण मनोचिकित्सकीय मूल्याङ्कन दुवै, प्रत्यक्ष वा अनलाइन उपलब्ध छ, त्यसैले सम्पर्क गर्नुअघि नै कुन चाहिन्छ भनेर टुंग्याइसक्नुपर्ने आवश्यकता छैन। +977 9861800547 मा फोन वा ह्वाट्सएप गरेर आफ्नो अवस्था बताउनुहोस्, र सही सुरुवात बिन्दु सँगै मिलाएर टुंग्याउन सकिन्छ।"
      }
    ]
  },
  {
    "slug": "home-visit-psychiatric-assessment-nepal",
    "title": "Can a Psychiatrist Visit Home for Assessment in Nepal? | घरमै मनोचिकित्सकको भ्रमण",
    "category": "Getting Treatment",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "नेपालमा मूल्याङ्कनका लागि मनोचिकित्सक घरमै आउन सक्छन् कि सक्दैनन्, कसका लागि उपयुक्त हुन्छ, र कसरी व्यवस्था मिलाउने भन्नेबारे नेपाली भाषामा जानकारी।",
    "sections": [
      {
        "heading": "के मनोचिकित्सक मूल्याङ्कनका लागि घरमा आउन सक्छन्?",
        "body": "हो, केही अवस्थामा मनोचिकित्सकले घरमै गएर मूल्याङ्कन गर्न सक्छन्। बिरामीलाई क्लिनिक पुग्न गाह्रो हुने अवस्था — जस्तै हिँडडुल गर्न असमर्थता, गम्भीर लक्षणका कारण बाहिर निस्कन नसक्ने अवस्था, वा हेरचाहसम्बन्धी अन्य कठिनाइ भएमा घर भ्रमण विचार गरिन्छ। तर हरेक अनुरोध पुष्टि हुनुअघि समीक्षा गरिन्छ, किनभने कुन सेटिङ (घर, क्लिनिक वा अनलाइन) सबैभन्दा सुरक्षित र उपयुक्त हुन्छ भन्ने कुरा व्यक्तिको अवस्थामा भर पर्छ।"
      },
      {
        "heading": "डा. खरेलले घर भ्रमणलाई कसरी व्यवस्थापन गर्नुहुन्छ",
        "body": "हिँडडुल गर्न वा क्लिनिक आउन साँच्चै गाह्रो भएका बिरामीका लागि म अनुरोधको विवरण हेरेर घर भ्रमण मिलाउने वा नमिलाउने निर्णय गर्छु -- हरेक अनुरोध स्वतः स्वीकार गर्दिन, किनभने कुनै बेला क्लिनिक वा अनलाइन नै बढी सुरक्षित हुन्छ। घर भ्रमणमा पनि क्लिनिकमा जस्तै लक्षण, निद्रा, औषधि र सुरक्षाबारे विस्तृत कुराकानी गर्छु, र परिवारका सदस्यको अवलोकन पनि सुन्छु। पछिल्ला फलोअप प्रायः अनलाइन वा क्लिनिकमा सारेर, हरेक पटक घर भ्रमणको आवश्यकता घटाउने प्रयास गर्छु।"
      },
      {
        "heading": "घर भ्रमण कसका लागि उपयुक्त हुन्छ?",
        "body": "हिँडडुलमा कठिनाइ भएका, दैनिक कामकाजमा ठूलो असर परेका, हेरचाहमा बाधा भएका बिरामी, वा घरमै रहेको आफन्तको मूल्याङ्कन चाहने परिवारका लागि घर भ्रमण उपयुक्त हुन सक्छ। यात्रा गर्दा बिरामीलाई थप तनाव वा असजिलो हुने अवस्थामा पनि यो विकल्प विचार गरिन्छ।\n\nतर घर भ्रमण सबैका लागि उपयुक्त हुँदैन — यो निर्णय अनुरोधको विवरण हेरेर मात्र गरिन्छ।"
      },
      {
        "heading": "घर भ्रमणमा के हुन्छ?",
        "body": "भ्रमणको सुरुवात लक्षण, निद्रा, मुड, चिन्ता, व्यवहार, दैनिक कामकाज, औषधि, शारीरिक स्वास्थ्य र सुरक्षाबारे विस्तृत कुराकानीबाट हुन्छ। अनुमति लिई परिवारका सदस्यले पनि आफ्नो अवलोकन साझा गर्न सक्छन्। उद्देश्य क्लिनिकमा जस्तै हो — समस्या स्पष्ट रूपमा बुझ्ने, र शिक्षा, थेरापी सिफारिस, औषधि समीक्षा, फलोअप वा रेफरल समावेश हुन सक्ने व्यक्तिगत योजना बनाउने।"
      },
      {
        "heading": "घर भ्रमण मिलाउने प्रक्रिया के हो?",
        "body": "घर भ्रमणको उपलब्धता स्थान, समय, यात्रा व्यवस्था र क्लिनिकल अवस्थामा भर पर्छ। काठमाडौं उपत्यकाभित्रका अनुरोधमा प्रायः सीधै छलफल गर्न सकिन्छ; उपत्यका बाहिरका अनुरोध व्यक्तिगत रूपमा विचार गरिन्छ। बिरामीको ठेगाना, मुख्य समस्या, र कुनै तत्काल जोखिम छ कि छैन भनेर क्लिनिकलाई फोन वा ह्वाट्सएपमार्फत जानकारी दिनुहोस्। शुल्क र भेटको विवरण यात्रा हुनुअघि नै टुंग्याइन्छ।"
      },
      {
        "heading": "आकस्मिक अवस्थामा घर भ्रमण उपयुक्त हुन्छ कि हुँदैन?",
        "body": "होइन। आफूलाई वा अरूलाई हानि पुर्‍याउने तत्काल जोखिम, अत्यधिक ओभरडोज, गम्भीर भ्रम, दौरा, गम्भीर withdrawal लक्षण, वा खान/पिउन नसक्ने अवस्थामा घर भ्रमणको पर्खाइ नगर्नुहोस्। यस्तो अवस्थामा तुरुन्त नजिकको अस्पतालको आकस्मिक सेवामा जानुहोस् वा आकस्मिक सेवामा सम्पर्क गर्नुहोस्।"
      },
      {
        "heading": "लागत र समय व्यवस्थापन",
        "body": "घर भ्रमणको शुल्क सामान्यतया क्लिनिक भेटभन्दा फरक हुन्छ, किनभने यात्रा समय र लजिस्टिक्स समावेश हुन्छ। सही शुल्क र उपलब्ध समय जान्न क्लिनिकसँग पहिल्यै सम्पर्क गर्नुहोस्। फलोअप भेट अनलाइन वा क्लिनिकमा गरेर पनि निरन्तरता कायम राख्न सकिन्छ, जसले हरेक पटक घर भ्रमणको आवश्यकता घटाउन सक्छ।"
      }
    ]
  },
  {
    "slug": "coping-with-anxiety",
    "faqs": [
      {"question": "What are common symptoms of anxiety?", "answer": "Racing thoughts, restlessness, tense muscles, heart palpitations, sleep problems and avoidance. Noticing your triggers and the time of day they occur helps target strategies."},
      {"question": "What can I do in the moment to reduce anxiety quickly?", "answer": "Grounding (5-4-3-2-1), slow diaphragmatic breathing (about 4 counts in and 6 out), progressive muscle relaxation and brief mindful observation can reduce acute symptoms within minutes."},
      {"question": "What daily habits lower anxiety?", "answer": "Regular sleep, moderate exercise, limiting caffeine and alcohol, structured routines and social connection. Small consistent changes build up over weeks."},
      {"question": "When should I seek professional help for anxiety?", "answer": "If anxiety severely limits daily life, causes panic attacks, or comes with substance use or suicidal thoughts. Effective treatments include CBT, medication and combined approaches."},
    ],
    "title": "Coping with Anxiety: 12 Evidence-Based Strategies",
    "category": "Anxiety",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Practical, evidence-based techniques to manage anxiety symptoms today and build long-term resilience.",
    "sections": [
      { "heading": "Recognizing anxiety symptoms", "body": "Anxiety can show as racing thoughts, restlessness, tense muscles, heart palpitations, sleep problems or avoidance. Identifying patterns—triggers, time of day, or situations—helps target strategies." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient tells me anxiety is showing up as racing thoughts, tense muscles or trouble sleeping, I first help them map their own specific triggers and patterns rather than handing over a generic list of tips. Simple techniques like paced breathing and grounding can bring quick relief, but for anxiety that keeps recurring I build a plan around CBT -- testing anxious thoughts against evidence and gradually approaching what's being avoided -- adding medication only when symptoms are more severe or persistent. I check at each follow-up whether the current approach is actually working before continuing it." },
      { "heading": "Immediate relief techniques", "body": "Grounding (5-4-3-2-1), slow diaphragmatic breathing (4-6 counts), progressive muscle relaxation and brief mindful observation can reduce acute symptoms within minutes." },
      { "heading": "Daily habits to lower baseline anxiety", "body": "Regular sleep, moderate exercise, limiting caffeine and alcohol, structured routines and social connection reduce vulnerability to anxiety. Small consistent changes compound over weeks." },
      { "heading": "Cognitive strategies and behavioural activation", "body": "Use CBT techniques: notice automatic negative thoughts, test them with evidence and plan small approach behaviours rather than avoidance. Behavioural activation restores mood and reduces anxiety over time." },
      { "heading": "When to seek help", "body": "If anxiety severely limits daily life, causes panic attacks, or is accompanied by substance use or suicidal thoughts, seek professional assessment. Effective treatments include CBT, medication and combined approaches." }
    ]
  },
  {
    "slug": "burnout-at-work",
    "faqs": [
      {"question": "What are the signs of burnout?", "answer": "Burnout has three core components: exhaustion that rest does not fix, cynicism or detachment from work, and a reduced sense of accomplishment."},
      {"question": "How is burnout different from ordinary tiredness or depression?", "answer": "Ordinary tiredness improves with rest or a break and usually lacks the cynicism and reduced accomplishment of burnout. Burnout is tied to a work or caregiving context, while depression affects mood across all areas of life."},
      {"question": "How do I recover from burnout?", "answer": "Recovery usually needs more than a holiday: clearer boundaries around working hours, a direct conversation with a manager about workload where possible, delegating tasks, and rest. Lasting prevention depends on structural changes such as manageable workload and some autonomy."},
      {"question": "When does burnout need professional mental health support?", "answer": "When exhaustion, cynicism and reduced functioning persist despite rest and practical changes, when mood problems spread into home life, when sleep or appetite change significantly, or when there are thoughts of hopelessness or self-harm."},
    ],
    "title": "Burnout at Work: How to Recognize It and Recover",
    "category": "Workplace",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "How to spot workplace burnout early and proven steps to recover and prevent relapse.",
    "sections": [
      { "heading": "The three recognised components of burnout", "body": "Burnout, as defined in occupational health research, has three core components. Exhaustion is the most familiar — a depleted, drained feeling that does not fully recover with rest or a weekend off. Cynicism or detachment involves growing distance from work, treating colleagues or clients as tasks rather than people, and a loss of the enthusiasm that used to be present. Reduced sense of accomplishment is the third component — a persistent feeling of ineffectiveness at work even when performance has not actually declined. Burnout is usually recognised when all three appear together over a sustained period, not from a single bad week." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient describes dreading work, feeling numb toward colleagues, or feeling ineffective despite working harder, I first check whether this is burnout tied specifically to their job, or whether low mood, sleep and interest have spread into the rest of their life too, since that distinction changes the treatment. For burnout, I focus on practical changes to workload and boundaries alongside rest that is genuinely restorative; if it has progressed into a depressive episode, I add structured therapy or medication as needed. I follow up over weeks rather than expecting a single conversation to fix it." },
      { "heading": "Burnout versus ordinary tiredness or depression", "body": "Ordinary tiredness typically improves with rest, a holiday or a change of pace, and does not usually come with the cynicism and reduced sense of accomplishment that define burnout. Burnout is also tied specifically to a work or caregiving context — someone with burnout may feel comparatively fine outside working hours, at least early on. Depression, by contrast, tends to affect mood, interest and functioning across all areas of life, not only work, and often includes symptoms burnout does not, such as pervasive hopelessness or thoughts of self-harm. The two can coexist, and unaddressed burnout can progress into a depressive episode, which is one reason the distinction matters clinically." },
      { "heading": "Early warning signs", "body": "Early signs are often dismissed as normal busyness: growing irritability with colleagues or family, dreading the work week well before Monday arrives, needing more effort to complete tasks that used to feel routine, withdrawing from work-related conversations, and physical symptoms such as headaches, poor sleep or frequent minor illness. Noticing these signs before exhaustion becomes entrenched makes recovery considerably easier." },
      { "heading": "Practical recovery steps", "body": "Recovery usually needs more than a single holiday, although rest is part of it. Useful steps include setting clearer boundaries around working hours, having a direct conversation with a manager about workload where possible, identifying tasks that can be delegated or postponed, scheduling time off that is genuinely restorative rather than still full of obligations, and rebuilding small sources of meaning at work if that is realistic. Improvement over weeks, rather than days, is a more realistic expectation." },
      { "heading": "Long-term prevention", "body": "Preventing burnout from recurring usually depends more on structural change than individual willpower alone — manageable workload, regular check-ins with a supervisor, some autonomy over how work is done, and a genuine sense that the work has meaning are all protective. Maintaining social support inside and outside work, and treating rest as a non-negotiable part of a sustainable routine rather than something to be earned, reduces the risk of falling back into the same pattern." },
      { "heading": "When burnout needs professional mental health support", "body": "If exhaustion, cynicism and reduced functioning persist despite rest and practical changes, if mood problems spread beyond work into home life, if sleep or appetite has changed significantly, or if there are thoughts of hopelessness or self-harm, this has moved beyond something a vacation can fix and needs psychiatric assessment. A clinician can determine whether what is happening is burnout, a depressive episode, an anxiety disorder, or some combination, and build a treatment plan accordingly — waiting until burnout is severe usually means a longer recovery." }
    ]
  },
  {
    "slug": "mindfulness-for-beginners",
    "faqs": [
      {"question": "What is mindfulness?", "answer": "Mindfulness means deliberately paying attention to the present moment, what you sense, think or feel, without judging it. It is not about clearing your mind or reaching total calm."},
      {"question": "How do I start a simple breathing exercise?", "answer": "Sit comfortably, breathe in slowly through the nose for a count of four, hold for two, and breathe out slowly through the mouth for six, making the out-breath longer than the in-breath."},
      {"question": "My mind keeps wandering during mindfulness. Am I doing it wrong?", "answer": "No. A wandering mind is the normal experience for everyone, including long-term practitioners. Noticing it and returning your attention is the practice."},
      {"question": "Can mindfulness replace therapy or medication?", "answer": "No. It can complement treatment and support recovery from anxiety, depression and stress, but it is not a replacement for diagnosis or treatment of a clinical condition."},
    ],
    "title": "Mindfulness & Meditation for Beginners: A Simple Guide",
    "category": "Wellness",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Easy mindfulness practices to reduce stress and improve focus—no experience required.",
    "sections": [
      { "heading": "What mindfulness actually is", "body": "Mindfulness is often misunderstood as “clearing your mind” or reaching a state of total calm. In practice, it means deliberately paying attention to the present moment — what you are sensing, thinking or feeling right now — without immediately judging it as good or bad. Thoughts are expected to keep arising during practice; the skill being built is not the absence of thoughts but the ability to notice a thought, let it pass, and gently return attention to the present, again and again. With regular practice, this can improve concentration, reduce reactivity to stress, and increase awareness of emotional and physical states before they escalate." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient asks whether mindfulness could help instead of therapy or medication, I explain that it works best as a complement to treatment, not a replacement, particularly for moderate to severe depression, anxiety or PTSD. I encourage patients already in treatment with me to mention any mindfulness or meditation practice they're using, so I can build it into the overall plan rather than treating it as separate from what we're doing together. For milder stress, I'm glad to suggest simple techniques like grounding or breathing exercises as a starting point before deciding whether more structured treatment is needed." },
      { "heading": "A simple breathing exercise to start with", "body": "Sit comfortably with your feet on the floor and your eyes open or gently closed. Breathe in slowly through the nose for a count of four, hold briefly for a count of two, and breathe out slowly through the mouth for a count of six, making the out-breath longer than the in-breath. Repeat for two to three minutes. When your attention drifts to a thought, a sound or a worry — which it will — simply notice this has happened and bring your attention back to the sensation of breathing, without criticising yourself for having wandered." },
      { "heading": "A short body scan", "body": "Lie down or sit comfortably and close your eyes if that feels safe. Bring your attention slowly to your feet, noticing any sensation — warmth, tingling, tension or nothing in particular — without trying to change it. Gradually move your attention upward through the legs, torso, arms, shoulders, neck and face, spending ten to twenty seconds on each area. The purpose is not relaxation itself, although it often follows, but building the habit of noticing physical sensation with curiosity rather than judgement. A full body scan can take five to fifteen minutes; shorter versions are equally valid when starting out." },
      { "heading": "A 5-senses grounding technique", "body": "This is a quick technique useful during a stressful or anxious moment, not only as a formal practice. Notice five things you can see, four things you can touch, three things you can hear, two things you can smell, and one thing you can taste. This deliberately shifts attention from anxious or racing thoughts to concrete sensory information in the present environment, which can reduce the intensity of anxiety within a few minutes and needs no special setting or equipment." },
      { "heading": "Common beginner obstacles", "body": "The most common complaint from beginners is, “I can't do it — my mind keeps wandering.” This is not a sign of doing mindfulness wrong; a wandering mind is the normal, expected experience for everyone who practises, including people who have meditated for years. The practice is the noticing and returning, not maintaining unbroken focus. Other common obstacles include impatience for quick results, discomfort with sitting still, or finding that difficult emotions surface once distractions are removed. None of these mean mindfulness is not working; they are part of the process and usually ease with continued, non-judgemental practice." },
      { "heading": "Where mindfulness fits alongside treatment", "body": "Mindfulness can be a helpful addition to daily life and can support recovery from anxiety, depression and stress-related conditions, but it is not a replacement for diagnosis or treatment when someone has a clinical condition. For moderate to severe depression, anxiety disorders, PTSD or psychosis, mindfulness works best as a complement to therapy and, when appropriate, medication — not as a substitute for either. If you are already engaged in psychiatric treatment, mindfulness practice is worth mentioning to your clinician so it can be incorporated into the overall plan rather than used in isolation." }
    ]
  },
  {
    "slug": "teen-mental-health-parents",
    "faqs": [
      {"question": "What are normal teen mood swings versus warning signs?", "answer": "Mood swings, irritability and wanting privacy are normal. Warning signs include a low or irritable mood lasting most of the day for weeks, a sustained drop in grades, skipping school, losing interest in friends, and isolation."},
      {"question": "How can parents start a conversation with a teenager?", "answer": "Use low-pressure settings such as a car ride or walk, ask open questions, and listen without interrogating or lecturing."},
      {"question": "What are signs of self-harm parents should know?", "answer": "Unexplained cuts, scratches or burns, long sleeves in warm weather, secrecy around bathroom or bedroom time, and sharp objects found among belongings. Any talk of suicide needs an urgent assessment."},
      {"question": "When should I involve a psychiatrist?", "answer": "If warning signs persist for two weeks or more, worsen, affect school or friendships significantly, or involve self-harm or talk of suicide."},
    ],
    "title": "Teen Mental Health: How Parents Can Help",
    "category": "Parenting",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Practical, compassionate guidance for parents supporting teen mental health and wellbeing.",
    "sections": [
      { "heading": "Normal teen mood swings versus warning signs", "body": "Adolescence normally involves mood swings, irritability, wanting more privacy and pulling away from parents toward friends — this alone is not cause for alarm. Warning signs that go beyond typical teenage moodiness include a low or irritable mood lasting most of the day for two weeks or more, a marked loss of interest in activities the teen used to enjoy, significant changes in sleep or appetite, frequent tearfulness, expressions of hopelessness, or a sudden drop in how they are functioning at school or with friends. The distinguishing feature is not the presence of difficult emotions, which are normal, but their persistence, intensity and impact on daily functioning." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a worried parent brings in a teenager who is withdrawn or irritable, I spend time first with the parent understanding what has actually changed, and then, separately, with the teenager in a way that doesn't feel like an interrogation. I don't need a teen's full enthusiasm to begin -- many arrive reluctant, and part of my approach is framing the appointment as support rather than punishment so they're more willing to engage over time. Where school, sleep or friendships are involved, I work out with the family what practical support at home can do alongside anything we address in sessions." },
      { "heading": "Starting a conversation without triggering defensiveness", "body": "Teens are often more willing to talk when a conversation does not feel like an interrogation. A low-pressure setting — a car ride, a walk or a shared activity rather than sitting face to face — can make it easier. Open questions (“how have things been feeling lately”) tend to work better than yes/no questions, and reflecting back what you hear (“it sounds like school has felt really overwhelming”) shows you are listening rather than preparing a response. Avoid leading with punishment, blame or comparisons to siblings or peers, even if you are frightened; a teen who feels judged is less likely to open up next time." },
      { "heading": "Red flags in school, withdrawal and sleep", "body": "A sudden, sustained drop in grades, skipping school, losing interest in friendships that used to matter, or spending significantly more time isolated in their room are worth taking seriously, particularly when they appear together or represent a real change from how the teen used to behave. Sleep is an especially useful marker: teens naturally shift toward later sleep and wake times, but severe insomnia, sleeping far more than usual, or a reversed day-night schedule can be an early sign of depression, anxiety or another difficulty rather than simple laziness." },
      { "heading": "Self-harm warning signs parents should know", "body": "Signs that may indicate self-harm include unexplained cuts, scratches or burns, particularly on the arms or thighs, wearing long sleeves in warm weather to cover the skin, secrecy around bathroom or bedroom time, and finding sharp objects such as blades among a teen's belongings. Direct or indirect statements about wanting to disappear, being a burden, or not wanting to be alive should always be taken seriously rather than dismissed as attention-seeking. Asking directly and calmly whether your teen has thought about hurting themselves does not plant the idea; it opens a door and shows you are willing to hear a difficult answer." },
      { "heading": "Supporting healthy daily habits", "body": "Consistent sleep, regular meals, some physical activity, and a workable balance with screen time all support a teen's emotional stability, even though enforcing these can be a source of conflict. Encouraging connection with friends and, where possible, involving the school counsellor or a trusted teacher can extend support beyond what happens at home. These habits will not resolve a clinical mental health condition on their own, but they create a more stable foundation alongside any professional treatment that is needed." },
      { "heading": "When and how to involve a psychiatrist", "body": "Seek a psychiatric assessment if warning signs persist for two weeks or more, are getting worse, are affecting school or friendships significantly, or involve any signs of self-harm or talk of suicide — the last of these should prompt an urgent assessment, not a wait-and-see approach. You do not need a teen's full cooperation to book an initial appointment; a psychiatrist experienced with adolescents can help engage a reluctant teen gently. Involving your teen in the decision where possible, and framing the appointment as support rather than punishment, generally leads to better engagement with treatment." }
    ]
  },
  {
    "slug": "social-media-mental-health",
    "faqs": [
      {"question": "How does social media affect mental health?", "answer": "Through social comparison with curated highlights, sleep disruption from late-night scrolling, and fear of missing out, which can worsen mood and anxiety."},
      {"question": "Who is most vulnerable?", "answer": "Adolescents and young adults are particularly vulnerable to social comparison and FOMO."},
      {"question": "How can I use social media in a healthier way?", "answer": "Mute or unfollow accounts that leave you feeling worse, turn off non-essential notifications so checking is a deliberate choice, and keep the pre-sleep hour screen-free."},
      {"question": "What are warning signs that use has become a problem?", "answer": "Being unable to cut down despite wanting to, using it to escape distressing feelings and feeling worse afterwards, significant sleep loss, or neglecting responsibilities."},
    ],
    "title": "Social Media and Mental Health: Protect Your Wellbeing",
    "category": "Digital Wellbeing",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "How to use social media without it harming your mental health—practical tips and a 7-day detox plan.",
    "sections": [
      { "heading": "Social comparison and mood", "body": "One of the best-studied mechanisms linking social media to low mood is social comparison: constantly seeing curated highlights of other people's lives — achievements, appearances, holidays, relationships — while comparing them to your own ordinary, unfiltered day. This kind of upward comparison is associated with lower self-esteem, body dissatisfaction and increased symptoms of depression and anxiety, particularly among people who already compare themselves unfavourably to others. The comparison is rarely fair, since most people share an edited version of their life rather than the difficult parts." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient's anxiety or low mood seems tangled up with heavy phone or social media use, I don't just tell them to 'use it less' -- I ask which specific accounts or habits leave them feeling worse, and build a few concrete, practical changes around that, like notification limits or phone-free windows. If use has become something they feel unable to control despite wanting to, or if it's clearly worsening an underlying anxiety or depression, I treat the underlying condition directly rather than treating the habit in isolation. Progress here is usually gradual, and I check in on both the habit and the mood at follow-up." },
      { "heading": "Sleep disruption and algorithmic design", "body": "Late-night scrolling delays sleep onset directly, through screen light and mental stimulation, and indirectly, by displacing the wind-down time the brain needs before sleep. Poor sleep in turn worsens mood, concentration and anxiety the next day, creating a cycle where a bad night makes a person more likely to scroll again the following night for distraction or comfort. Platforms are also designed to maximise time spent in the app, and recommendation algorithms often favour emotionally intense or negative content because it drives more engagement than neutral content, which can leave users feeling more anxious or agitated than when they started." },
      { "heading": "FOMO and who is most vulnerable", "body": "Fear of missing out — the anxious sense that others are having better experiences, or that you might miss important social information if you disengage — keeps many people checking apps compulsively even when it makes them feel worse. Adolescents and young adults, people already experiencing depression or anxiety, and people going through a period of isolation or low self-esteem tend to be more vulnerable to the negative effects of heavy use, though this varies between individuals and depends heavily on how the platforms are used, not just how much time is spent." },
      { "heading": "A practical approach to healthier use", "body": "Simply telling someone to “use it less” rarely works on its own. A more structured approach includes reviewing which accounts consistently leave you feeling worse and unfollowing or muting them, turning off non-essential notifications so checking becomes a deliberate choice rather than a reflex, setting specific phone-free windows such as the first hour after waking and the last hour before bed, and replacing some passive scrolling with active use, such as messaging a specific friend rather than browsing feeds. Tracking actual daily use for a few days, since most people underestimate it substantially, is often a clarifying first step." },
      { "heading": "Warning signs that use has become a genuine problem", "body": "Signs that social media use has moved from a habit to a genuine problem include feeling unable to cut down despite wanting to, using it to escape distressing feelings and feeling worse afterward, significant sleep loss directly caused by night-time use, neglecting responsibilities or self-care because of time spent online, and persistent low mood or anxiety clearly worsened by specific platforms or comparisons. If these patterns persist despite practical changes, or occur alongside symptoms of depression or anxiety, a psychiatric assessment can help address both the underlying mood difficulty and the habits reinforcing it." }
    ]
  },
  {
    "slug": "building-resilience",
    "faqs": [
      {"question": "What is resilience?", "answer": "Resilience is the capacity to bend under stress without breaking and to recover functioning after a setback. It does not mean never feeling overwhelmed or simply toughing it out."},
      {"question": "What helps build resilience?", "answer": "Having one or two people you can be honest with, a sense of purpose, regular sleep, movement and stable eating, and breaking overwhelming problems into manageable steps."},
      {"question": "How do I start building resilience?", "answer": "Begin gradually: in the first week, protect sleep and reconnect with one person, then add one small, valued activity at a time rather than trying to change everything at once."},
      {"question": "Is resilience-building enough if I have depression or anxiety?", "answer": "No. Self-directed habits help with everyday stress but are not a substitute for treatment of a diagnosable condition such as depression, an anxiety disorder or PTSD."},
    ],
    "title": "Building Resilience: Habits That Make You More Mentally Strong",
    "category": "Resilience",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Evidence-based habits and a 30-day plan to strengthen resilience and bounce back from life’s challenges.",
    "sections": [
      { "heading": "What resilience actually is", "body": "Resilience is often misunderstood as never feeling overwhelmed, never struggling, or simply “toughing it out.” In reality, it is the capacity to bend under stress without breaking, and to recover functioning after a setback rather than avoid setbacks altogether. Resilient people still feel fear, sadness, grief and frustration; the difference is that these emotions do not permanently derail their ability to function, and they tend to recover a working level of stability sooner. Resilience is also not a fixed trait some people are born with and others are not — research consistently shows it can be built through specific, learnable habits over time." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient wants to feel more able to cope with setbacks generally, rather than dealing with one specific crisis, I focus on a few concrete, learnable habits -- protecting sleep, maintaining at least one honest relationship, and breaking overwhelming problems into smaller steps -- rather than vague encouragement to 'be stronger.' I'm clear that resilience-building is not a substitute for treatment if someone is actually living with depression, an anxiety disorder or PTSD, and I look for that distinction directly rather than assuming ordinary stress explains everything. Where clinical treatment is needed, we build resilience habits alongside it, not instead of it." },
      { "heading": "Social connection", "body": "Of all the factors studied in resilience research, having at least one or two people you can be honest with is among the most protective. This does not need to be a large social circle; a single trusted relationship — a partner, sibling, friend or colleague — can substantially buffer the effect of stress. Isolation, on the other hand, is one of the strongest predictors of poor coping. Actively maintaining relationships, even briefly during busy or difficult periods, is not a luxury; it is one of the most evidence-backed resilience-building habits available." },
      { "heading": "Meaning, purpose and cognitive flexibility", "body": "People who can locate some sense of purpose in their work, relationships, faith or values tend to recover from adversity faster than those who cannot. This does not require a dramatic life purpose; a sense that today's effort matters to someone or something is often enough. Cognitive flexibility — the ability to consider a difficult situation from more than one angle, and to update a rigid interpretation (“this always happens to me,” “I can never cope”) when evidence contradicts it — is a skill that can be practised, often with the help of a therapist trained in cognitive behavioural approaches." },
      { "heading": "Physical health and problem-solving skills", "body": "Sleep, regular movement and stable eating patterns are not separate from mental resilience; they are part of its physiological foundation. Chronic sleep deprivation and physical exhaustion measurably reduce a person's capacity to regulate emotion and think clearly under stress. Alongside this, practical problem-solving skill — breaking a large, overwhelming problem into smaller, addressable pieces, and taking one concrete step rather than waiting for a complete solution — is one of the most trainable resilience skills and is often a specific focus of therapy." },
      { "heading": "A practical starting framework", "body": "Building resilience works better as a gradual, structured process than as a single decision to “be stronger.” A simple approach: in week one, focus only on protecting sleep and reconnecting with one person you have been avoiding. In week two, add one small, values-based activity most days, even ten minutes long. In week three, begin noticing and gently challenging catastrophic thoughts as they arise, without expecting to eliminate them. In week four, review what helped and adjust — resilience-building is not linear, and setbacks during the process are expected, not a sign of failure." },
      { "heading": "When resilience-building is not enough", "body": "Self-directed resilience habits are genuinely useful for everyday stress, but they are not a substitute for treatment when someone is living with a diagnosable condition such as depression, an anxiety disorder or PTSD. If low mood, anxiety, sleep disruption or loss of interest persists for two weeks or more despite consistent effort, or if there are thoughts of self-harm, this is a sign that professional assessment is needed rather than more willpower. A psychiatrist can help distinguish ordinary stress from a treatable clinical condition and build a plan that fits the person's specific situation." }
    ]
  },
  {
    "slug": "panic-attacks-what-to-do",
    "faqs": [
      {"question": "What should I do during a panic attack?", "answer": "Slow your breathing (in for four, out for six), use grounding techniques, and let the wave of sensations rise and fall rather than fighting it. Most panic attacks pass within minutes."},
      {"question": "What is happening in the body during a panic attack?", "answer": "The fight-or-flight alarm activates intensely without real danger, causing a surge of adrenaline that speeds the heart and breathing."},
      {"question": "How can I tell a panic attack from a medical emergency?", "answer": "Chest pain spreading to the arm or jaw, one-sided weakness, slurred speech, fainting, or breathlessness that does not fit a panic pattern needs urgent medical care, particularly in someone with heart risk."},
      {"question": "When should I seek help for panic attacks?", "answer": "If attacks recur, or you fear future attacks and avoid places or situations. CBT and other treatments work well."},
    ],
    "title": "Panic Attacks: What to Do When One Happens",
    "category": "Anxiety",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Clear, calming steps to manage a panic attack in the moment and reduce future risk.",
    "sections": [
      { "heading": "What is actually happening in your body", "body": "A panic attack is your body's alarm system — the fight-or-flight response — activating intensely even though there is no real physical danger. The brain's fear circuitry triggers a surge of adrenaline, which rapidly increases heart rate, speeds up breathing, tenses muscles and redirects blood flow, producing the pounding heart, breathlessness, chest tightness, dizziness, tingling and nausea that make panic attacks so frightening. This response typically peaks within about ten minutes and then subsides on its own, even without doing anything, because the body cannot sustain that level of adrenaline indefinitely. Understanding that these sensations, however alarming, reflect a normal physiological process rather than a heart attack or a loss of control can itself reduce some of the fear." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient describes a pounding heart, breathlessness and a fear of dying that came on suddenly, I first make sure a medical cause has genuinely been ruled out before treating it as a panic attack, since assuming too quickly in either direction can cause harm. For a single or occasional attack, understanding what's happening in the body and learning to ride out the sensation is often enough; for attacks that keep recurring or lead to avoidance, I build a plan around CBT and gradual exposure to the avoided situations, adding medication only if attacks are frequent or severe. I track this with the patient over follow-up rather than assuming one explanation fits every episode." },
      { "heading": "Immediate steps during an attack", "body": "Slow the breathing deliberately: breathe in for a count of four, hold briefly, and breathe out for a count of six, making the exhale longer than the inhale, since a slow exhale activates the body's natural calming response. Grounding techniques help redirect attention away from the internal sensations — naming five things you can see, four you can touch and three you can hear can interrupt the spiral of fear. Where it is safe to do so, stay where you are rather than fleeing the situation, and remind yourself, even out loud, that this is a panic attack, it is not dangerous, and it will pass within minutes." },
      { "heading": "What not to do", "body": "Avoid fighting the sensations or trying to force them to stop immediately, since tensing against panic often intensifies it; the more workable approach is to let the wave of sensation rise and fall while continuing slow breathing. Avoid leaving the situation abruptly out of fear, if it is safe to stay, since repeated escape reinforces avoidance and can make the triggering situation feel more dangerous over time, which is how panic disorder often develops. It is also unhelpful to repeatedly check your pulse or search symptoms during an attack, since this usually increases anxiety rather than providing reassurance." },
      { "heading": "Panic attack or medical emergency?", "body": "Most panic attacks, while frightening, are not medically dangerous. However, chest pain that spreads to the arm or jaw, severe or one-sided weakness, slurred speech, fainting, or breathlessness that does not fit a typical panic pattern — particularly in someone with heart disease, older age, or new unexplained symptoms — should be treated as a possible medical emergency and assessed urgently rather than assumed to be “only anxiety.” If you are ever unsure whether what you are experiencing is a panic attack or something else, especially the first time it happens, seeking urgent medical assessment is the safer choice." },
      { "heading": "If panic attacks keep recurring", "body": "A single panic attack does not necessarily mean a person has panic disorder, but attacks that recur, or that lead to ongoing fear of future attacks and avoidance of places or situations, are a sign that professional assessment is worthwhile. Cognitive behavioural therapy, including gradual exposure to avoided situations, is highly effective for panic disorder, and medication may be considered when attacks are frequent or severe. Keeping a simple record of when attacks happen, what preceded them and how long they lasted can help a clinician identify patterns and plan treatment." },
      { "heading": "How to help someone during an attack", "body": "Stay calm yourself, since your own anxiety can intensify theirs, and speak in a steady, reassuring voice. Encourage slow breathing alongside them rather than instructing from a distance, and avoid minimising the experience with comments like “just relax” or “it's nothing.” Offer to stay with them until the attack subsides, and afterward, avoid rushing them back into the triggering situation before they feel ready." }
    ],
    "diagram": { "src": "/images/diagrams/panic-attack-cycle.webp", "alt": "Diagram of the panic attack cycle: bodily sensation, catastrophic thought, more anxiety, and more bodily sensation looping back", "caption": "The panic attack cycle: a bodily sensation triggers a catastrophic thought, which produces more anxiety and more sensation — the cycle CBT interrupts." }
  },
  {
    "slug": "therapy-types-explained",
    "faqs": [
      {"question": "What is CBT?", "answer": "Cognitive behavioural therapy works on the idea that thoughts, feelings and behaviours influence each other. It is a first-line treatment for depression, anxiety disorders, OCD and other conditions."},
      {"question": "What is DBT used for?", "answer": "Dialectical behaviour therapy was developed for chronic suicidality and borderline personality disorder, and is also used for severe emotion dysregulation and self-harm. It teaches mindfulness, distress tolerance, emotion regulation and interpersonal skills."},
      {"question": "What is EMDR?", "answer": "EMDR is a structured therapy mainly for post-traumatic stress, in which a distressing memory is recalled in a controlled way while following guided bilateral stimulation such as eye movements."},
      {"question": "How do I choose the right therapy?", "answer": "It depends on the diagnosis, severity, whether symptoms are trauma-related, how much structure and time you can commit to, and what is available. A psychiatrist can help decide."},
    ],
    "title": "Therapy Types Explained: CBT, DBT, EMDR, and More",
    "category": "Therapy",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "A friendly guide to common therapy types, what they treat, and how to pick the right approach.",
    "sections": [
      { "heading": "Cognitive Behavioural Therapy (CBT)", "body": "CBT is one of the most researched forms of therapy and is a first-line treatment for depression, anxiety disorders, OCD and several other conditions. It works on the idea that thoughts, feelings and behaviours influence each other, so changing unhelpful thinking patterns and avoidance behaviours can change how a person feels. A typical session involves reviewing the week, identifying a specific thought pattern or problem to work on, and practising a technique — such as testing the evidence for an anxious thought or gradually approaching an avoided situation — which is then tried out as homework between sessions. CBT is usually structured and time-limited, often delivered over roughly 8 to 20 sessions." },
      { "heading": "How Dr. Kharel approaches this", "body": "When deciding which therapy to recommend, I don't default to one approach for everyone -- I consider the specific diagnosis, whether the difficulty is trauma-related, how much structure and time the patient can realistically commit to, and what has or hasn't helped them before. For many patients, structured CBT is a reasonable starting point for anxiety or depression, while trauma-focused approaches or family involvement fit better for other situations. I treat this as a starting decision rather than a final one, and I'm willing to adjust the approach, or combine therapy with medication, if what we start with isn't working well enough at follow-up." },
      { "heading": "Dialectical Behaviour Therapy (DBT)", "body": "DBT was originally developed for chronic suicidality and borderline personality disorder, and is now also used for severe emotion dysregulation, self-harm and some eating disorders. It combines individual sessions with skills training in four areas: mindfulness, distress tolerance, emotion regulation and interpersonal effectiveness. A session may involve reviewing a diary card that tracks urges and emotional intensity through the week, then practising a specific skill for managing overwhelming emotion without resorting to self-harm. DBT is more intensive than standard CBT and is usually delivered over a longer period, often with both individual and group components." },
      { "heading": "EMDR (Eye Movement Desensitisation and Reprocessing)", "body": "EMDR is a structured therapy mainly used for post-traumatic stress disorder and other trauma-related symptoms. It involves recalling a distressing memory in a controlled way while following guided bilateral stimulation, such as side-to-side eye movements, with the aim of helping the brain reprocess the memory so it feels less distressing and intrusive. Sessions typically begin with building coping skills and stability before trauma processing starts, since working with difficult memories can be temporarily distressing. EMDR does not require a person to describe the trauma in full detail, which some find more manageable than talk-based trauma therapies." },
      { "heading": "Interpersonal Therapy (IPT)", "body": "IPT is a structured, time-limited therapy that focuses on how a person's relationships and life roles relate to their mood. It is well-studied for depression, especially when there is a clear link between symptoms and a life event such as grief, a relationship conflict, a major role change (for example becoming a parent or retiring) or social isolation. Sessions focus on one or two of these problem areas at a time, working through what has changed, how it is affecting mood, and what practical or emotional steps could improve the situation." },
      { "heading": "Family Therapy", "body": "Family therapy treats the family system, not just the individual patient, and can be useful when a young person's difficulties are closely tied to family communication, conflict or a parent's own mental health. It is commonly used alongside individual treatment for adolescent depression, eating disorders, and conditions like ADHD or autism, where family understanding and consistent strategies at home make a real difference. A session usually brings the patient and relevant family members together to discuss patterns of communication and agree on specific, practical changes rather than assigning blame." },
      { "heading": "Supportive Counselling", "body": "Supportive counselling is less structured than CBT or DBT and focuses on providing a safe space to be heard, validated and helped through a difficult period, such as bereavement, illness or a stressful life transition. It does not always follow a fixed technique or homework structure, and can suit people who need support processing a specific situation rather than working through a longer treatment programme. It is often used as a lower-intensity option, or alongside medication, for people whose symptoms do not require a more structured therapy." },
      { "heading": "How a psychiatrist and patient decide which therapy fits", "body": "The right therapy depends on the specific problem, its severity, how much structure the person wants, and what is realistically available. A psychiatrist will usually consider the diagnosis, whether symptoms are trauma-related, how much time and commitment the person can realistically give, and any previous experience of therapy that did or did not help. It is common to start with one approach and adjust; therapy is not a one-time decision, and switching approaches or combining therapy with medication is a normal part of finding what works for a particular person." }
    ],
    "diagram": { "src": "/images/diagrams/cbt-thought-cycle.webp", "alt": "Diagram of the CBT thought cycle showing thoughts, feelings and behaviors reinforcing one another in a loop", "caption": "The CBT thought cycle: thoughts, feelings and behaviors reinforce each other, which is why CBT works on all three." }
  },
  {
    "slug": "mental-health-stigma",
    "faqs": [
      {"question": "Why is mental health stigma so strong in Nepal and South Asia?", "answer": "Mental illness is often hidden because families fear a diagnosis will affect marriage prospects, reputation in the community, or standing at work or school."},
      {"question": "What are the real costs of stigma?", "answer": "People delay seeking help until symptoms are severe, sometimes only in crisis, and may stop medication early, hide appointments or refuse treatment."},
      {"question": "How can language reduce stigma?", "answer": "Avoid using words like 'pagal' as an insult and prefer person-first language, such as 'a person living with depression' rather than 'a depressed person'."},
      {"question": "What can families and workplaces do?", "answer": "Families can treat a mental health diagnosis like any other medical condition, supporting appointments and avoiding blame or secrecy. Workplaces can offer basic awareness and flexible support."},
    ],
    "title": "Mental Health Stigma: How to Recognize and Reduce It",
    "category": "Public Health",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Practical steps individuals and organisations can take to reduce mental health stigma and encourage help-seeking.",
    "sections": [
      { "heading": "How stigma shows up in a Nepali and South Asian context", "body": "In Nepal and much of South Asia, mental illness is still often hidden rather than discussed. Families may fear that a diagnosis will affect a son's or daughter's marriage prospects, a family's reputation in the community, or a person's standing at work or school. Some people first seek help from religious or spiritual healers, or attribute symptoms to bad luck, curses or moral failing, before — or instead of — seeing a doctor. This is not unusual and does not mean a family is uncaring; it reflects how mental illness has historically been understood. The difficulty is that these explanations can delay medical assessment for conditions such as depression, anxiety, psychosis or substance use, sometimes for years." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient tells me they've delayed coming in for years out of fear of being judged, or worried about being recognised at the clinic, I take that concern seriously rather than dismissing it -- confidentiality is something I'm careful about precisely because stigma is a real, practical barrier here, not just an abstract idea. I talk with patients in plain, non-labelling language about what's happening to them, and I try to make the first consultation feel like an ordinary medical conversation rather than something to be ashamed of. Where a family is struggling to understand a diagnosis, I'm glad to spend time explaining it directly to them as well." },
      { "heading": "The real cost of stigma", "body": "Stigma has measurable consequences. People delay seeking help until symptoms are severe, sometimes only presenting in crisis. Fear of being labelled can lead to stopping medication early, hiding appointments from family, or refusing treatment altogether even when it is working. Concealment is common: a family may ask that a diagnosis not be recorded clearly, or a patient may travel to a different city to avoid being recognised. Self-stigma also matters — a person may internalise the idea that having a mental illness means being weak, dangerous or permanently damaged, which lowers self-esteem and makes recovery harder even when good treatment is available." },
      { "heading": "Why language matters", "body": "Words shape how people are treated. Terms like “pagal” used casually or as an insult reinforce shame and make people less likely to disclose symptoms or seek care. Person-first language — saying “a person living with depression” rather than “a depressed person,” or “a person with schizophrenia” rather than “a schizophrenic” — separates the illness from the person's identity. Journalists, teachers, employers and family members all shape the local language around mental illness, and small changes in how a condition is discussed can measurably reduce shame within a family or community." },
      { "heading": "What individuals can do", "body": "Learning basic facts about common conditions helps replace fear with understanding. Speaking about your own experience, even briefly and only with people you trust, can reduce isolation and may make it easier for others to open up. Gently challenging stigmatising comments when you hear them matters more than it may seem. If you are supporting someone with a mental health condition, avoid pressuring them to “just be positive” or to hide their treatment; instead, ask what kind of support would actually help them." },
      { "heading": "What families and workplaces can do", "body": "Families can help most by treating a mental health diagnosis the way they would treat any other medical condition — asking about symptoms, supporting attendance at appointments, and avoiding blame or secrecy. Workplaces can reduce stigma through basic mental health awareness, confidential routes to ask for support or leave, and leadership that talks openly about mental health rather than treating it as taboo. Policies that protect confidentiality are especially important in smaller communities where people worry about being recognised at a clinic or pharmacy." },
      { "heading": "Moving toward earlier, less fearful help-seeking", "body": "Reducing stigma is not about pretending mental illness carries no real difficulty — it is about making sure fear of judgement is not the reason someone waits years before getting an assessment. Most psychiatric conditions respond better to treatment started earlier. If shame or fear of what others will think has been holding you or a family member back from an appointment, that hesitation is understandable, but it is worth weighing against the benefit of an earlier, confidential conversation with a psychiatrist." }
    ]
  },
  {
    "slug": "self-care-caregivers",
    "faqs": [
      {"question": "What is caregiver burnout?", "answer": "Persistent physical and emotional exhaustion that does not improve with sleep, growing irritability toward the person you care for, and dread before caregiving tasks."},
      {"question": "What is compassion fatigue?", "answer": "A related but distinct state of emotional depletion from repeatedly absorbing another person's suffering."},
      {"question": "What realistic self-care can caregivers do?", "answer": "Protect small non-negotiable blocks of time, even fifteen minutes, share tasks with other family members, be specific about the help you need, and set boundaries without guilt."},
      {"question": "When should a caregiver see a professional?", "answer": "If exhaustion, irritability, low mood or anxiety persist for weeks, sleep or appetite has changed significantly, you have lost interest in things you enjoyed, or you rely on alcohol or medication to cope."},
    ],
    "title": "Self-Care for Caregivers: Preventing Compassion Fatigue",
    "category": "Caregiving",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Essential self-care strategies for caregivers to prevent burnout and maintain wellbeing.",
    "sections": [
      { "heading": "Why caregiving carries real risk", "body": "Caring for a family member with a chronic illness, disability, dementia or mental health condition is emotionally and physically demanding in ways that are easy to underestimate, especially when the role is unpaid and ongoing for years rather than weeks. Constant vigilance, disrupted sleep, financial strain and the loss of personal time all accumulate. Because caregiving is often seen as a duty rather than a role with real occupational stress, caregivers frequently minimise their own exhaustion and delay recognising that they are struggling." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a caregiver comes in focused entirely on the person they're caring for and only mentions their own exhaustion in passing, I bring the conversation back to their own symptoms directly -- sleep, mood, irritability, whether they're still keeping their own appointments -- because sustainable caregiving depends on the caregiver's health being treated as seriously as anyone else's. I try to suggest realistic, small changes that fit around real caregiving duties rather than generic advice that assumes free time they don't have. If exhaustion or low mood has become persistent, I treat it as its own condition needing direct care, not just a side effect of circumstances." },
      { "heading": "Recognising caregiver burnout and compassion fatigue", "body": "Caregiver burnout looks like persistent physical and emotional exhaustion that does not improve with a night's sleep, growing irritability toward the person being cared for, and a sense of dread before caregiving tasks. Compassion fatigue is a related but distinct pattern — a gradual numbing or reduced capacity to feel empathy, even toward someone you love, often accompanied by guilt about that numbness. Early signs include increasing impatience, withdrawing from friends, neglecting your own medical appointments, and finding that small caregiving tasks now feel disproportionately overwhelming. These are signs of an overloaded system, not evidence of being a bad caregiver." },
      { "heading": "Realistic self-care for caregivers", "body": "Generic self-care advice — take a bath, go on holiday — often does not fit the reality of someone providing daily care with limited time or money. More realistic strategies include protecting small, non-negotiable blocks of time, even fifteen minutes, keeping your own medical and dental appointments rather than repeatedly cancelling them, eating regular meals even when rushed, and briefly stepping outside the caregiving environment daily if at all possible, even onto a balcony or into another room. The goal is not a dramatic change in lifestyle but small, sustainable habits that fit around real caregiving duties." },
      { "heading": "Building a support network", "body": "Caregivers often try to manage everything alone, partly out of duty and partly because asking for help can feel like admitting failure. In practice, sharing tasks with other family members, even for a few hours a week, and being specific about what kind of help is needed — “could you sit with him on Tuesday evening” rather than a vague “let me know if you need anything” — makes it more likely that offers of help turn into real support. Caregiver support groups, in person or online, can also reduce the isolation many caregivers describe, since they connect you with people who understand the role without needing it explained." },
      { "heading": "Setting boundaries without guilt", "body": "Setting limits — declining an additional task, asking another family member to take a turn, or asking for a specific evening off — is not a failure of love or duty. Caregivers who never set boundaries are at higher risk of burnout to the point where they can no longer provide care at all, which ultimately harms the person they are caring for as well as themselves. Boundaries protect the caregiving relationship over the long term rather than undermining it." },
      { "heading": "When a caregiver's own mental health needs professional attention", "body": "If exhaustion, irritability, low mood or anxiety persist for weeks, if sleep or appetite has changed significantly, if you have lost interest in things you used to enjoy, or if you are relying on alcohol or medication to get through the day, this is a sign that your own mental health needs direct clinical attention, separate from the caregiving situation. Caregivers sometimes delay their own assessment because they feel their needs are secondary to the person they are caring for; in reality, sustainable caregiving depends on the caregiver also being supported and, when needed, treated." }
    ]
  },
  {
    "slug": "bipolar-disorder",
    "title": "Bipolar Disorder",
    "topic": "bipolar disorder",
    "category": "Psychiatry",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Bipolar Disorder सम्बन्धी लक्षण, प्रकार, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल नेपाली र अंग्रेजी जानकारी।",
    "sections": [
      { "heading": "Clinical Definition", "body": "Bipolar Disorder is characterized by alternating episodes of elevated mood (mania or hypomania) and depression. Each mood episode changes sleep, energy, thinking and behaviour, and can affect relationships, work and daily functioning. Between episodes, many people with bipolar disorder function well, which is why the condition is sometimes missed for years, particularly when only the depressive episodes are recognised and the elevated periods are overlooked or remembered as simply a good or productive phase." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient comes in during a depressive episode, I ask in detail about any past periods of unusually high energy, reduced need for sleep or impulsive decisions, since missing this history is one of the most common ways bipolar disorder gets treated as depression alone. As an MD-qualified psychiatrist, I build treatment around a mood stabiliser reviewed carefully over time, alongside therapy and attention to sleep, since disrupted sleep is one of the most reliable triggers for a manic episode. With the patient's permission, I also involve a trusted family member in recognising early warning signs, since insight can be reduced right as a manic episode begins." },
      { "heading": "Types", "body": "Bipolar I involves at least one manic episode, often with depression. Bipolar II involves hypomania plus depression, without a full manic episode. Cyclothymic disorder includes milder, chronic mood swings lasting at least two years that do not meet full criteria for mania, hypomania or major depression." },
      { "heading": "Signs and Symptoms: mania versus hypomania", "body": "Mania and hypomania share the same core features — elevated or irritable mood, increased energy, reduced need for sleep, rapid or pressured speech, racing thoughts, impulsivity and inflated self-confidence — but differ in severity and impact. Hypomania is less intense: the person may seem unusually energetic, productive, sociable or confident, and while family or close friends often notice the change, it does not cause severe impairment, does not require hospitalisation, and does not include psychotic symptoms such as delusions or hallucinations. Mania is more severe: it causes serious disruption to work, relationships or safety, can involve highly risky behaviour such as reckless spending, impulsive decisions or dangerous driving, and may include psychotic symptoms in severe cases. Because hypomania can feel pleasant and even productive, it is often not recognised as a symptom by the person experiencing it, which is one reason bipolar disorder is sometimes diagnosed only after a depressive episode prompts an assessment. Depressive episodes involve low mood, loss of interest, poor concentration, sleep changes, appetite changes and, in severe cases, thoughts of death." },
      { "heading": "Diagnosis", "body": "Diagnosis is based on clinical history of mood changes, episode duration and impact on functioning. A psychiatrist checks whether symptoms are caused by medical conditions or substances, and whether treatment for depression alone is appropriate. Because people often seek help during a depressive episode and may not spontaneously mention past periods of elevated mood, a psychiatrist will usually ask directly and in detail about any history of unusually high energy, reduced sleep need or impulsive periods, since mistaking bipolar disorder for depression alone can lead to treatment that is not appropriate." },
      { "heading": "Treatment", "body": "Treatment often includes mood stabilizers, antipsychotic medications, psychotherapy and lifestyle routines. Monitoring sleep, stress and medication response helps reduce relapse and supports long-term stability. Treatment is typically long-term rather than limited to a single episode, since bipolar disorder is a recurring condition, and abruptly stopping mood-stabilising medication is one of the most common causes of relapse." },
      { "heading": "Relapse prevention and guidance for families", "body": "Relapse prevention centres on recognising a person's own early warning signs — for some this might be reduced need for sleep, increased spending or irritability building before a manic episode, or withdrawal and low energy before a depressive one — and having an agreed plan for what to do when these appear, ideally made together with the treating psychiatrist while the person is well. Protecting regular sleep, maintaining a stable daily routine, and avoiding recreational drug or heavy alcohol use are all protective, since disrupted sleep in particular is one of the most reliable triggers for a manic episode. Family members can help by learning to recognise early warning signs, encouraging consistent medication use and follow-up, and responding to early changes with concern and support rather than only reacting once a full episode has developed. It can help for a person with bipolar disorder to identify a trusted family member or friend with permission to raise concerns early, since insight can be reduced during an emerging manic episode even when it is otherwise intact." }
    ],
    "diagram": { "src": "/images/diagrams/bipolar-mood-cycle.webp", "alt": "Diagram of the bipolar mood cycle showing mania, hypomania, euthymia and depressive episodes over time", "caption": "Mood severity in bipolar disorder over time, from manic and hypomanic episodes through stable euthymia to depressive episodes." }
  },
  {
    "slug": "obsessive-compulsive-disorder",
    "faqs": [
      {"question": "What is OCD?", "answer": "OCD is a treatable psychiatric condition marked by unwanted repeated thoughts (obsessions) and behaviours (compulsions) done to reduce anxiety. Rituals can take hours and interfere with normal life."},
      {"question": "What are common obsessions and compulsions?", "answer": "Obsessions include fear of contamination, doubts, intrusive images and need for exactness. Compulsions include handwashing, checking, counting, repeating or arranging until it feels right."},
      {"question": "Why do rituals make OCD worse?", "answer": "A thought triggers anxiety, the compulsion brings quick relief, and the brain learns the compulsion 'worked', strengthening the cycle over time."},
      {"question": "How is OCD treated?", "answer": "First-line treatment is CBT with exposure and response prevention (ERP), which gradually exposes a person to triggers while helping them resist the compulsion. Medication may also be used."},
    ],
    "title": "Obsessive-Compulsive Disorder (OCD)",
    "topic": "obsessive-compulsive disorder (OCD)",
    "category": "Psychiatry",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Obsessive-Compulsive Disorder सम्बन्धी लक्षण, कारण, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल जानकारी।",
    "sections": [
      { "heading": "Clinical Definition", "body": "OCD is a mental health condition marked by unwanted, repeated thoughts (obsessions) and behaviors (compulsions) performed to reduce anxiety. The rituals can take hours and interfere with normal life. OCD is a recognised, treatable psychiatric condition rather than a personality quirk or a preference for tidiness, and it often begins in childhood, adolescence or early adulthood." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient describes intrusive thoughts and rituals that take up hours of their day, I explain clearly that the compulsion is what keeps the cycle going, even though it feels necessary in the moment -- and I build treatment around exposure and response prevention (ERP), starting with less distressing triggers and working up gradually, always with the patient's collaboration rather than forcing anything. Where OCD is moderate to severe, I combine ERP with an SSRI, often at a higher dose than for depression, and, drawing on my MD Psychiatry training, explain that it can take eight to twelve weeks to see the full effect so patients don't give up early. Many people feel ashamed of their intrusive thoughts before we've even started; I make clear those thoughts don't reflect what they want to do." },
      { "heading": "Common obsessions and compulsions", "body": "Obsessions may include fear of contamination, doubts, intrusive violent or sexual images, and the need for exactness. Compulsions may include handwashing, checking, counting, repeating or arranging until it feels right. Obsessions are experienced as intrusive and unwanted, not as thoughts the person agrees with or wants to act on — having a disturbing intrusive thought does not mean a person intends to act on it. Not all compulsions are visible; some, such as mental reviewing, silent counting or repeating phrases internally, happen entirely inside a person's mind." },
      { "heading": "The OCD cycle: why rituals make things worse over time", "body": "OCD is maintained by a self-reinforcing cycle. An intrusive thought triggers intense anxiety or discomfort; performing a compulsion — checking, washing, seeking reassurance — brings quick relief; and that relief teaches the brain the compulsion “worked,” making it more likely to be repeated next time the obsession appears. This is why rituals feel necessary in the moment even though they do not address the underlying fear. Over time, the anxiety threshold that triggers the urge tends to lower, rituals often need to be performed more often or more elaborately to achieve the same relief, and avoidance of triggering situations expands. Understanding this cycle is central to treatment, because it explains why simply trying to stop a compulsion through willpower alone is difficult, and why a structured approach that breaks the link between obsession and ritual is needed instead." },
      { "heading": "Diagnosis", "body": "A clinician assesses whether obsessions and compulsions are time-consuming, distressing and not explained by another condition. The behaviour must feel beyond voluntary control and interfere with work, relationships or daily routines. Many people with OCD recognise that their fears are excessive or unrealistic, which can create additional shame and delay them seeking help; this insight does not mean the condition is any less real or treatable." },
      { "heading": "Treatment: how ERP works", "body": "First-line treatment includes cognitive behavioural therapy with exposure and response prevention (ERP). ERP works by deliberately and gradually exposing a person to the situation or thought that triggers their obsession, while helping them resist performing the usual compulsion. Because compulsions are what maintain the cycle of relief and reinforcement, breaking that link — experiencing the anxiety without performing the ritual — allows the brain to learn, through repeated practice, that the feared outcome does not occur and that the anxiety itself decreases on its own over time even without a ritual. Exposure is built gradually, starting with less distressing triggers and working up to harder ones, always with the person's collaboration rather than being forced. Selective serotonin reuptake inhibitors (SSRIs) are also effective, often used at higher doses than for depression and taking longer, sometimes eight to twelve weeks, to show their full effect. Combining medication with ERP tends to produce better outcomes than either approach alone for moderate to severe OCD." }
    ],
    "diagram": { "src": "/images/diagrams/erp-exposure-ladder.webp", "alt": "ERP exposure ladder showing five graded steps from least to most anxiety-provoking triggers", "caption": "An ERP exposure ladder: OCD triggers are faced in small, agreed steps, from least to most anxiety-provoking." }
  },
  {
    "slug": "substance-use-disorder",
    "title": "Substance Use Disorder",
    "topic": "substance use disorder",
    "category": "Addiction",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Substance Use Disorder सम्बन्धी लक्षण, जोखिम, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल जानकारी।",
    "sections": [
      { "heading": "Clinical Definition", "body": "Substance Use Disorder involves repeated use of alcohol or drugs despite harms to health, relationships or responsibilities. It includes craving, tolerance, withdrawal and inability to control use. It is a recognised medical and psychiatric condition, not a matter of willpower or moral weakness, and it ranges in severity from mild patterns of risky use to a severe, life-threatening dependence requiring structured treatment." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient or family raises a concern about alcohol or drug use, I first assess how physically dependent the person actually is, because stopping some substances, particularly alcohol and benzodiazepines, can be medically dangerous without proper supervision. I build treatment around both the substance use and any underlying depression, anxiety or trauma together, since treating one while ignoring the other rarely holds up over time. I also expect that recovery is not usually a straight line, and I treat a relapse as a sign the plan needs adjusting, not as a reason to stop treatment altogether." },
      { "heading": "Causes and Risk Factors", "body": "Substance use disorder develops through an interaction of biological, psychological and social factors rather than a single cause. Genetic vulnerability plays a significant role — having a close family member with a substance use disorder increases individual risk. Repeated substance use changes the brain's reward system over time, particularly circuits involving dopamine, so the substance becomes increasingly prioritised over other sources of reward, while the brain's ability to regulate impulses and cravings weakens with continued use. Risk is also increased by an early age of first use, co-occurring mental health conditions such as depression, anxiety or trauma-related disorders, chronic stress, easy availability of a substance, and family or social environments where substance use is normalised. These contributing factors help explain why stopping is often much harder than “just deciding to quit,” particularly once dependence has developed." },
      { "heading": "Signs and Symptoms", "body": "Symptoms include using more than intended, unsuccessful attempts to cut down, craving, spending time obtaining the substance, giving up activities, and continued use despite problems. Family members often notice changes before the person themselves does, including secrecy, financial strain, mood swings, neglect of responsibilities and withdrawal from previously important relationships." },
      { "heading": "Diagnosis", "body": "Diagnosis follows criteria such as impaired control, social impairment, risky use and pharmacological changes. Severity is classified as mild, moderate or severe based on the number of symptoms. A full assessment also reviews physical health, since long-term substance use can affect the liver, heart, nutrition and other organ systems, and screens for co-occurring mental health conditions that may need treatment alongside the substance use itself." },
      { "heading": "Withdrawal Safety", "body": "Stopping some substances abruptly, particularly alcohol and benzodiazepines, can be medically dangerous and, in severe cases, life-threatening, with risks including seizures and severe confusion. This differs from withdrawal from substances such as most opioids, which is usually very distressing but not typically life-threatening, though it still benefits from medical support. Anyone with heavy, long-term alcohol use should not attempt to stop suddenly without medical guidance; a supervised, medically managed detoxification is the safer approach and can include medication to reduce withdrawal symptoms and prevent complications." },
      { "heading": "Treatment", "body": "Treatment may include detox support, counselling, relapse prevention, medication for withdrawal or craving, and peer support. Treatment is usually most effective when it addresses both the substance use and any underlying or co-occurring mental health condition together, rather than treating one and ignoring the other. Recovery is often not linear, and relapse does not mean treatment has failed; it usually means the plan needs to be reviewed and adjusted rather than abandoned." },
      { "heading": "Guidance for families", "body": "Family members often want to help but are unsure how, and can unintentionally make things harder by covering up consequences, giving money that enables continued use, or reacting only with anger during a crisis. More helpful approaches include learning about the condition, setting consistent and honest boundaries, encouraging professional assessment rather than trying to manage a severe substance use disorder alone, and seeking support for themselves, since living alongside a loved one's substance use disorder is genuinely stressful. A calm, non-judgemental conversation, ideally when the person is not intoxicated, that focuses on concern rather than blame is more likely to be heard than confrontation during a crisis." }
    ],
    "diagram": { "src": "/images/diagrams/addiction-craving-cycle.webp", "alt": "Diagram of the addiction craving and reward cycle: use, dopamine spike, tolerance, withdrawal, and craving looping back to use", "caption": "The addiction craving/reward cycle — use, dopamine spike, tolerance, withdrawal and craving reinforce each other, which is why treatment and support are needed to break it." }
  },
  {
    "slug": "adjustment-disorder",
    "title": "Adjustment Disorder",
    "topic": "adjustment disorder",
    "category": "Stress",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Adjustment Disorder सम्बन्धी लक्षण, कारण, निदान र उपचारबारे बिरामी तथा परिवारका लागि सरल जानकारी।",
    "sections": [
      { "heading": "Clinical Definition", "body": "Adjustment Disorder is an unhealthy stress response to a significant life change such as loss, illness, relationship problems, work changes or migration. Symptoms begin within three months of the event. It sits between a normal, expected stress reaction and a more severe, longer-lasting psychiatric condition such as major depression or PTSD, and is diagnosed when the emotional or behavioural response to a stressor is disproportionate to what would typically be expected, or when it clearly impairs a person's functioning." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient comes in distressed after a major life change -- a job loss, a relationship ending, migration -- I first check whether what they're describing is a proportionate reaction to a genuinely hard situation, or something that has gone beyond what's typical and needs more structured support. For most patients, brief supportive therapy, practical problem-solving and short-term help with sleep or anxiety are enough, and I'm honest that the prognosis here is generally good. If symptoms are lasting longer than expected or start to look like a fuller depressive or anxiety disorder, I reassess rather than assuming the original approach will keep working." },
      { "heading": "Adjustment disorder versus a normal stress reaction", "body": "Feeling upset, anxious or low after a difficult life event is a normal and expected response, not a disorder in itself — most people adjust gradually over weeks without needing treatment. Adjustment disorder is distinguished by symptoms that are more intense or longer-lasting than what is typical for the situation and culture, or that cause clear difficulty functioning at work, school or in relationships. The key clinical question is not whether someone is distressed, since distress after a real stressor is expected, but whether the distress and its impact go beyond what most people would experience in the same circumstance." },
      { "heading": "How it differs from PTSD and major depression", "body": "Adjustment disorder differs from PTSD in that it does not require exposure to a life-threatening or traumatic event, and does not involve the specific re-experiencing symptoms — flashbacks, nightmares, intrusive memories — that define PTSD; the trigger can be any significant stressor, such as a divorce, job loss or relocation, not only trauma. It differs from major depressive disorder in both severity and course: adjustment disorder symptoms are directly tied to an identifiable stressor and are generally less severe than a full depressive episode, and by definition do not persist for more than six months after the stressor or its consequences have ended. If symptoms meet full criteria for depression, PTSD or another disorder, that diagnosis is used instead, since adjustment disorder is specifically for reactions that do not meet criteria for a more specific condition." },
      { "heading": "Signs and Symptoms", "body": "Symptoms can include low mood, tearfulness, anxiety, irritability, social withdrawal, poor concentration and changes in sleep or appetite. The reaction is more severe than expected for the situation. Symptoms can be predominantly depressive, predominantly anxious, a mix of both, or expressed mainly through behaviour, such as increased conflict, missed work or reckless decisions, particularly in adolescents." },
      { "heading": "Diagnosis", "body": "Diagnosis depends on timing, the presence of a stressor, and whether symptoms exceed normal stress reactions. The condition is not diagnosed if the symptoms are better explained by another mental disorder, and a clinician will usually ask about the stressor, the timeline, and whether similar difficulties have occurred before." },
      { "heading": "Treatment", "body": "Treatment focuses on coping skills, supportive psychotherapy, stress management and practical problem solving. Brief counselling, family support and sometimes short-term medication for anxiety or sleep can help, particularly while the person works through the practical and emotional impact of the stressor." },
      { "heading": "Prognosis and what recovery typically looks like", "body": "Adjustment disorder generally has a good prognosis, and most people recover within months, particularly once the stressor resolves or the person adapts to the new circumstances with some support. Recovery is not always a straight line — symptoms can flare temporarily around anniversaries, reminders or additional stress — but a return to the person's usual level of functioning is the expected outcome with appropriate support. If symptoms persist beyond six months after the stressor has ended, worsen rather than improve, or begin to resemble a more severe depressive or anxiety disorder, this warrants reassessment, since the original diagnosis or treatment plan may need to change." }
    ]
  },
  {
    "slug": "grief-and-loss",
    "faqs": [
      {"question": "What is grief?", "answer": "Grief is the natural human response to losing someone or something that mattered, including death, the end of a relationship, a major illness, a miscarriage, or loss of a role, home or way of life. There is no single right way to grieve."},
      {"question": "What are common grief reactions?", "answer": "Disrupted sleep, changes in appetite, difficulty concentrating or making decisions, and waves of tearfulness. Some people feel they are searching for the person they lost or hear their voice."},
      {"question": "How long does grief last?", "answer": "There is no fixed timeline. Most grief eases gradually, though healing is rarely a straight line."},
      {"question": "When does grief need extra support?", "answer": "When someone feels stuck in intense yearning or disbelief many months after the loss, or cannot resume basic daily function. A psychiatrist or counsellor can help."},
    ],
    "title": "Grief and Loss",
    "category": "Mental Wellness",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Grief and Loss सम्बन्धी अनुभव, आम लक्षण र सम्हाल्ने तरिकाहरुको बारेमा नाजुक तर व्यावहारिक मार्गदर्शन।",
    "sections": [
      { "heading": "What is grief?", "body": "Grief is the natural, deeply human response to losing someone or something that mattered — not only death, but also the end of a relationship, a major illness, a miscarriage, or the loss of a role, home or way of life. There is no single “right” way to grieve. Grief can include sadness, longing, anger, guilt, relief, numbness, confusion and a whole range of physical sensations, and these feelings often do not arrive in a neat, predictable order. Two people mourning the same loss may grieve very differently, and both can be entirely normal. Please be gentle with yourself; grief is not something to get through quickly or “correctly.”" },
      { "heading": "How Dr. Kharel approaches this", "body": "When someone comes to me grieving, I don't work from a fixed timeline for how long sadness should last or what it should look like -- grief that includes moments of relief, anger or even laughter alongside pain is normal, not a sign of doing it wrong. I make space for whatever cultural or religious mourning practices matter to the person, and I only suggest additional support when grief seems stuck -- an inability to resume daily functioning many months on, or a feeling that life isn't worth continuing. My role is to help someone carry the loss, not to rush them past it." },
      { "heading": "Common grief reactions", "body": "It is common to experience disrupted sleep, changes in appetite, difficulty concentrating or making decisions, and tearfulness that comes in waves. Some people find themselves searching for the person they lost, hearing their voice, or feeling a strong urge to talk about them repeatedly; this is a normal part of the mind adjusting to the loss, not a sign that something is wrong. Grief can also bring unexpected moments of relief, laughter or ordinary joy mixed in with pain, which can feel confusing or guilt-inducing but is a normal part of healing rather than a betrayal of the person who died. Anniversaries, familiar places and small everyday reminders can bring grief back with surprising intensity, even long after a loss, and this too is expected rather than a sign of failing to move on." },
      { "heading": "Grief within family, community and faith", "body": "In Nepal, mourning is shaped by family, community and religious tradition, and practices vary widely across Hindu, Buddhist, Muslim, Christian, Kirat and other communities. Structured mourning periods, rituals and gatherings can offer real comfort — they give grief a shared shape, bring people together, and create permission to openly express sorrow that might otherwise feel isolating. At the same time, cultural or family expectations about how long grief “should” last, or pressure to appear composed for others, can sometimes make it harder for a person to acknowledge that they are still struggling. There is no conflict between honouring cultural and religious mourning practices and also seeking additional support, including professional support, if grief continues to feel overwhelming." },
      { "heading": "When grief becomes complicated", "body": "Most grief eases gradually over time, though there is no fixed timeline and healing is rarely a straight line. Grief may need extra support when someone feels stuck in intense yearning or disbelief many months after the loss, cannot resume basic daily functioning, avoids anything that reminds them of the person or situation to an extreme degree, feels that a significant part of themselves died along with the loss, or has thoughts that life is not worth continuing. These are not signs of weakness or of loving too much; they are signs that grief has become complicated in a way that benefits from professional support — and that support is about helping you carry the loss, not about rushing you past it." },
      { "heading": "Gentle ways to cope, and supporting someone who is grieving", "body": "Allow yourself to feel whatever comes, without a strict timetable for when you “should” feel better. Keeping small, manageable routines — regular meals, some rest, brief time outdoors — can provide a steadying structure even when everything else feels uncertain. Reaching out to people you trust, even briefly, and allowing yourself to talk about the person or the loss rather than avoiding the subject, both tend to help over time. If you are supporting someone else who is grieving, simply being present, listening without trying to fix their pain or rush their timeline, and gently checking in over the following weeks and months often matters more than finding the right words. If sadness feels unbearable, isolating, or lasts in an unrelenting way for many months, reaching out to a mental health professional is a caring and reasonable step, not a sign that grief was done wrong." }
    ]
  },
  {
    "slug": "suicide-safety-plan-nepal",
    "faqs": [
      {"question": "What is a suicide safety plan?", "answer": "A short, personal, written plan prepared in advance, ideally with a psychiatrist, counsellor or trusted person, with a pre-decided sequence of steps to follow when distress becomes overwhelming. It is not a promise or a form of control."},
      {"question": "What goes in a safety plan?", "answer": "Your personal warning signs, coping steps you can do alone, people and places that help, named people you can contact directly, making your environment safer, and when to go straight to emergency care."},
      {"question": "Why is making the environment safer part of the plan?", "answer": "Suicidal crises are often short-lived, and a trusted family member temporarily holding items that could be used for self-harm can give time for the crisis to pass."},
      {"question": "When should I stop coping alone and go to hospital?", "answer": "If you have a specific plan, have already taken a step to harm yourself, the coping steps are not helping, or you feel unable to keep yourself safe. Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network), or go to the nearest hospital emergency department if there is any immediate danger."},
    ],
    "title": "How to Make a Suicide Safety Plan: A Step-by-Step Guide for Nepal | सुरक्षा योजना कसरी बनाउने",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "A step-by-step guide to creating a personal suicide safety plan in Nepal — warning signs, coping steps, support contacts and crisis helplines to use during a difficult moment.",
    "sections": [
      { "heading": "What is a safety plan, and why does it help?", "body": "A safety plan is a short, personal, written document that you prepare in advance — ideally with a psychiatrist, counsellor or trusted person — for use during a future moment of crisis. It is not a promise or a form of control; it is a practical tool that gives you a clear, pre-decided sequence of steps to follow when distress becomes overwhelming and thinking clearly feels hard. Research consistently shows that having a written plan reduces the risk of acting on suicidal thoughts, mainly because it removes the need to make difficult decisions while already in crisis. A safety plan works best when it is specific to you, written in your own words, and kept somewhere you can find quickly — on your phone, in a notebook, or both." },
      { "heading": "How Dr. Kharel approaches this", "body": "When I build a safety plan with a patient, I don't hand them a generic template -- I ask about their own specific warning signs, what has actually helped them get through a difficult moment before, and who they would realistically call, by name. We go through means restriction directly and practically, discussing what should be held by a family member during a higher-risk period, and I make sure the plan includes a clear point at which to go straight to emergency care rather than keep trying to cope alone. I review and update this plan with the patient at follow-up, since what helps can change over time." },
      { "heading": "Step 1: Recognise your personal warning signs", "body": "Start by writing down the thoughts, feelings, situations or behaviours that usually come before a crisis for you — for example, a certain kind of thought such as “I am a burden,” a change in sleep, drinking more than usual, withdrawing from people, or a particular situation such as a family argument or a financial deadline. These signs are different for everyone. Naming your own early signs, rather than a generic list, is what makes a safety plan personal and useful — it becomes your own early-warning system rather than someone else's advice." },
      { "heading": "Step 2: List coping steps you can do alone", "body": "Next, write two or three things you can try by yourself to lower distress before reaching out to anyone else — a short walk, cold water on your face, calling a friend just to talk about something ordinary, focused breathing, prayer, listening to specific music, or physically leaving the room or situation you are in. These do not need to solve the underlying problem; their purpose is to create a short pause and reduce the intensity of the moment, which is often enough to get through the highest-risk minutes safely." },
      { "heading": "Step 3: Identify people and places that can distract or support you", "body": "List specific people you can be around, and places you can go, that reliably make you feel less alone even without talking about what you are going through — a family member's home, a friend's shop, a temple, gompa, mosque or church, a public place with people around. Being around others, even without discussing the crisis directly, reduces isolation and can lower risk during a difficult period." },
      { "heading": "Step 4: Write down people you can contact directly for help", "body": "List two or three trusted people — by name and phone number — who you can call or message directly and tell that you are struggling. It helps to ask these people in advance whether they are willing to be on this list, so the moment of reaching out does not also involve worrying about being a burden. Alongside personal contacts, include Nepal's National Suicide Prevention Helpline, 1166 (free, confidential, 8:00 AM–8:00 PM on the Nepal Telecom network), and your treating psychiatrist or clinic's number if you have one." },
      { "heading": "Step 5: Make your environment safer", "body": "During a period of higher risk, ask a trusted family member to hold or lock away medication, sharp objects, pesticides or anything else that could be used for self-harm, even temporarily. This step, known clinically as means restriction, is one of the most effective ways to reduce risk during a crisis, because suicidal crises are often intense but short-lived, and creating even a small delay or barrier at the highest-risk moment can be genuinely lifesaving." },
      { "heading": "Step 6: Know when to go straight to emergency care", "body": "Your safety plan should include a clear, simple instruction for when to stop trying to cope alone and go directly to a hospital emergency department: if you have a specific plan, if you have already taken a step to harm yourself, if the coping steps are not helping, or if you feel unable to keep yourself safe. In an emergency, do not wait for a scheduled appointment — go to the nearest hospital, call 1166, or ask someone to take you or call for you." },
      { "heading": "सुरक्षा योजना बारे छोटो जानकारी", "body": "सुरक्षा योजना भनेको संकटको समयमा प्रयोग गर्नका लागि पहिल्यै तयार पारिएको छोटो, व्यक्तिगत लिखित योजना हो। यसमा आफ्ना चेतावनीका सङ्केत, आफैं गर्न सकिने उपायहरू, भेट्न सकिने मान्छे र ठाउँ, सम्पर्क गर्न सकिने व्यक्ति तथा हेल्पलाइन, र घरमा जोखिमपूर्ण सामग्री हटाउने कुरा समावेश हुन्छ। यो योजना मनोचिकित्सक वा विश्वासिलो व्यक्तिसँग मिलेर बनाउन सकिन्छ। यदि तपाईंलाई आफूलाई हानि पुर्‍याउने सोच आइरहेको छ भने, राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस् वा नजिकको अस्पताल जानुहोस्। तपाईं एक्लै हुनुहुन्न।" }
    ]
  },
  {
    "slug": "means-restriction-lethal-means-safety-nepal",
    "faqs": [
      {"question": "What is means restriction?", "answer": "Making items that could be used for self-harm harder to reach during a period of high risk, so a person in crisis has time for the urge to pass."},
      {"question": "Why does it help?", "answer": "Suicidal crises are often intense but short-lived. Even a small delay or barrier between a person in crisis and a harmful means can get them safely through the highest-risk moment."},
      {"question": "What does it look like at home?", "answer": "A trusted family member temporarily holds medication beyond a few days' supply, secures or removes sharp objects, and stores agricultural chemicals out of reach, ideally in a locked place."},
      {"question": "Should I tell the person I am doing this?", "answer": "Where it is safe, yes. Explaining that you are holding these items for a while because you care tends to preserve trust better than secret removal."},
      {"question": "Is means restriction permanent?", "answer": "No. It is a temporary act of care during a defined period of risk and should be reviewed with a treating clinician as safety improves."},
      {"question": "Where can I get help right now?", "answer": "Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network), or go to the nearest hospital emergency department if there is any immediate danger."},
    ],
    "title": "Means Restriction: Making Your Home Safer During a Mental Health Crisis | जोखिमपूर्ण सामग्री हटाउने तरिका",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Means restriction — temporarily limiting access to medication, sharp objects and other means of self-harm — is one of the most effective, evidence-based suicide prevention steps families in Nepal can take.",
    "sections": [
      { "heading": "Why access matters during a crisis", "body": "Suicidal crises are frequently intense but short-lived — many people who survive a serious attempt later describe the urge as having passed within minutes to hours. Because of this, creating even a small delay or obstacle between a person in crisis and a means of self-harm can be enough to get them safely through the highest-risk period. This evidence-based approach is called means restriction, and public-health research consistently ranks it among the single most effective suicide prevention strategies available — more effective, in population studies, than many other interventions, precisely because it does not depend on the person in crisis making a difficult decision alone." },
      { "heading": "How Dr. Kharel approaches this", "body": "When I discuss means restriction with a family, I frame it plainly as a temporary act of care during a defined period of risk, not a punishment or a permanent restriction -- and I encourage involving the person themselves in that conversation where it's safe to do so, rather than removing access secretly. For psychiatric medication specifically, I can prescribe smaller quantities with more frequent follow-up during a vulnerable period, which families often don't realise is an option until I raise it directly. I review this step together with the family as the person's safety improves, rather than leaving it in place indefinitely without reassessment." },
      { "heading": "What means restriction looks like at home", "body": "In practice, this means a trusted family member temporarily holding or locking away prescription and over-the-counter medication beyond a few days' supply, securing or removing sharp objects, and storing agricultural chemicals or other household items associated with risk somewhere the person in crisis cannot easily access, ideally in a separate, locked location. This is a temporary, practical safety measure during a defined period of risk, not a punishment or a long-term restriction on the person's freedom, and it should be explained to them, where possible, as an act of care rather than distrust." },
      { "heading": "Medication safety in the home", "body": "Because prescription medication is commonly available in Nepali households, especially where a family member has a chronic illness, keeping only small quantities accessible and storing the rest with another adult during a crisis period is a simple, effective precaution. This applies to psychiatric medication as well — a treating psychiatrist can prescribe smaller quantities per visit, with more frequent follow-up, specifically to reduce risk during a vulnerable period, and families should feel comfortable asking about this directly." },
      { "heading": "Farm and household chemicals", "body": "In many parts of Nepal, agricultural pesticides are kept in or near the home. Storing these in a locked box, in a separate structure away from living areas, and out of a distressed family member's reach is a well-documented way to reduce risk, particularly in farming communities. This is discussed in more detail in our guide to pesticide self-poisoning prevention in Nepal." },
      { "heading": "Talking to your family member about this step", "body": "Where possible, involve the person themselves in this conversation rather than restricting access secretly, since a collaborative approach — explaining plainly that you are going to hold onto these items for a while because you love them and are worried — tends to preserve trust better than a silent removal that is discovered later. If the person is resistant, prioritise their physical safety over the conversation going smoothly; it is reasonable to act protectively even without full agreement during a genuine crisis." },
      { "heading": "This is temporary, not permanent", "body": "Means restriction is most useful during a defined period of elevated risk — around a crisis, shortly after a suicide attempt, or during a severe depressive episode — and should be reviewed with a treating clinician as the person's safety improves, rather than continued indefinitely without reassessment. The goal is to protect someone through their highest-risk window while other treatment, such as therapy and, where appropriate, medication for the underlying condition, has time to work." },
      { "heading": "आपतकालीन अवस्थामा तत्काल सहयोग", "body": "यदि परिवारको कोही सदस्यले आफूलाई हानि पुर्‍याउने सोच व्यक्त गरिरहेको छ वा गम्भीर संकटमा देखिन्छ भने, घरमा भएका औषधि, धारिलो सामान र विषादी जस्ता जोखिमपूर्ण सामग्री सुरक्षित ठाउँमा राख्नुहोस् वा अर्को व्यक्तिलाई जिम्मा दिनुहोस्। कुनै पनि तत्काल जोखिम देखिएमा राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस् वा नजिकको अस्पताल आकस्मिक कक्षमा तुरुन्त लानुहोस्। ढिलाइ नगर्नुहोस्।" }
    ]
  },
  {
    "slug": "help-relative-abroad-psychiatrist-nepal",
    "title": "Getting a Family Member Abroad to See a Psychiatrist | विदेशमा बस्ने आफन्तलाई मनोचिकित्सकसँग कसरी जोड्ने",
    "category": "Nepalese Abroad",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "विदेशमा बस्ने छोरा, छोरी, दाजुभाइ वा अन्य आफन्तमा मानसिक समस्या भएको जस्तो लाग्छ भने कस्ता संकेत हेर्ने, कसरी कुरा सुरु गर्ने, र मनोचिकित्सकसँग कसरी जोड्ने भन्नेबारे परिवारका लागि नेपाली भाषामा व्यावहारिक मार्गदर्शन।",
    "sections": [
      {
        "heading": "विदेशमा बस्ने आफन्तलाई मानसिक समस्या भएको जस्तो लाग्छ — कस्ता संकेत हेर्ने?",
        "body": "टाढा बसेको आफन्तमा वास्तवमा के भइरहेको छ भनेर थाहा पाउन गाह्रो हुन्छ, तर केही संकेतले चिन्ता लिनुपर्ने अवस्था देखाउँछन्। भिडियो कल छोटो, सुख्खा वा बारम्बार टार्ने खालको हुन थालेको, पहिले जस्तो निद्रा नलाग्ने वा थकान महसुस भइरहेको बताउनु, विदेश गएदेखि रक्सी सेवन बढेको, परिवारको समूह कल वा चाडपर्वमा सामेल नहुन थालेको, भिसा वा जागिरको तनावको कुरा बिस्तारै निराशाको कुरामा बदलिँदै गएको, वा बिना कारण धेरै दिनसम्म सम्पर्कविहीन हुनु — यी सबै संकेत हुन सक्छन्।\n\nयस्ता संकेत देखिँदा आफ्नो चिन्तालाई बेवास्ता नगर्नुहोस्। ठीक के भइरहेको छ भनेर पूर्ण रूपमा थाहा नभए पनि, चिन्ता लिनु र सोध्नु उचित नै हो।"
      },
      {
        "heading": "डा. खरेलले विदेशमा बस्ने आफन्तलाई कसरी सघाउनुहुन्छ",
        "body": "विदेशमा बस्ने छोराछोरी वा दाजुभाइको बारेमा चिन्तित भई सम्पर्क गर्ने परिवारलाई म पहिले के परिवर्तन देखियो भनेर विस्तृत सुन्छु, अनि आफन्त तयार नभए पनि परिवारलाई कुरा सुरु गर्ने तरिका सुझाव दिन्छु। नेपाली वा अंग्रेजी भाषामा गुगल मिटमार्फत हुने प्रारम्भिक अनलाइन परामर्शले शिक्षा र मूल्याङ्कनका लागि धेरै फाइदा गर्छ, तर निरन्तर औषधि व्यवस्थापन वा आकस्मिक हेरचाह चाहिएमा त्यो देशकै दर्ता भएको चिकित्सकको खोजी गर्न इमानदारीपूर्वक सल्लाह दिन्छु।"
      },
      {
        "heading": "टाढाबाटै कुरा कसरी सुरु गर्ने?",
        "body": "पहिले के परिवर्तन भएको छ भनेर आफैं स्पष्ट रूपमा नोट गर्नुहोस् — मुड, निद्रा, रक्सी सेवन, ऊर्जा, वा सम्पर्कमा रहने बानी — निदान वा लेबल लगाउनुभन्दा पहिले।\n\nदोष लगाउनुभन्दा चिन्ता व्यक्त गरेर कुरा सुरु गर्नुहोस्। \"तिमी पछिल्लो समय धेरै थकित देखिन्छौ, मलाई तिम्रो फिक्री लाग्यो\" भन्ने कुराले \"तिमीलाई केही भएको छ जस्तो लाग्छ\" भन्नेभन्दा राम्रोसँग कुराकानी सुरु गर्न मद्दत गर्छ।\n\nशान्त समयमा कुरा गर्नुहोस्, झगडा वा नराम्रो दिनको ठीक पछि होइन। पहिलो कुराकानीले तुरुन्तै समाधान ल्याउँदैन भन्ने बुझ्नुहोस् — यसले केवल ढोका खोल्छ, र त्यही पर्याप्त हुन सक्छ।"
      },
      {
        "heading": "आफन्तले कुरा गर्न नचाहेमा के गर्ने?",
        "body": "हिचकिचाहट सामान्य हो, र जबरजस्ती गर्दा प्रायः फाइदा हुँदैन, विशेष गरी फोन वा भिडियो कलमा स्वर सजिलै गलत बुझिन सक्छ। पहिलो कुराकानीलाई सामान्य हालखबरको रूपमा लिनुहोस्, \"तिमीलाई केही भएको छ\" भन्नुको सट्टा \"मलाई तिम्रो फिक्री लाग्यो\" भन्नुहोस्, र एकभन्दा बढी पटक धैर्यसाथ कुरा गर्नुहोस् — यसले जबरजस्ती भन्दा राम्रो काम गर्छ।\n\nआवश्यक परेमा डा. कुशल खरेलसँग तपाईंको विशेष परिस्थितिबारे पहिले नै कुरा गर्न सक्नुहुन्छ, आफन्तसँग सम्पर्क हुनुअघि नै।"
      },
      {
        "heading": "सम्पर्क गरेपछि वास्तवमा के हुन्छ? (अनलाइन परामर्श वा स्थानीय उपचार)",
        "body": "डा. कुशल खरेलसँग नेपाली वा अंग्रेजी भाषामा हुने प्रारम्भिक अनलाइन परामर्शले शिक्षा र सुरुवाती मूल्याङ्कनका लागि साँच्चै उपयोगी हुन सक्छ, विशेष गरी आफ्नै भाषा र सांस्कृतिक सन्दर्भमा कुरा गर्न सजिलो हुने भएकाले।\n\nतर आवश्यकता अनुसार, निरन्तर औषधि व्यवस्थापन, अनुगमन वा आकस्मिक हेरचाहका लागि आफन्त बसेको देशमै दर्ता भएको स्थानीय चिकित्सकको आवश्यक पर्न सक्छ। यो कुरा खुलेर छलफल गरिन्छ, अनुमान गरिँदैन। नेपालबाट लेखिएको औषधि प्रेस्क्रिप्शन विदेशमा सधैं पाइन्छ भन्ने ग्यारेन्टी हुँदैन — यो कुरा पनि व्यक्तिगत रूपमा छलफल गरिन्छ।"
      },
      {
        "heading": "आकस्मिक अवस्थामा के गर्ने?",
        "body": "तालिकाबद्ध भेटको पर्खाइ नगर्नुहोस्। आफूलाई वा अरूलाई हानि पुर्‍याउने जोखिम, गम्भीर भ्रम, वा सुरक्षित रहन नसक्ने अवस्था भएमा आफन्तलाई तुरुन्त उनी बसेको देशकै आकस्मिक सेवा चाहिन्छ, नेपालबाटको अनलाइन परामर्श होइन। टाढाबाट पनि तपाईंले फोनमा साथ दिन, नजिकैको साथी वा रुममेटलाई सम्पर्क गर्न, वा स्थानीय आकस्मिक नम्बर पत्ता लगाउन मद्दत गरेर सहयोग गर्न सक्नुहुन्छ।"
      },
      {
        "heading": "सम्पर्कका लागि",
        "body": "आफन्तको स्थिति र चिन्ताबारे कुरा गर्न फोन वा ह्वाट्सएपमार्फत डा. कुशल खरेलसँग सम्पर्क गर्न सक्नुहुन्छ, तपाईं जहाँ भए पनि। आफन्त अझै कुरा गर्न तयार नभए पनि सम्पर्क गर्न सकिन्छ — धेरै परिवारले आफन्त तयार हुनुअघि नै सल्लाह लिन थाल्छन्।"
      }
    ]
  },
  {
    "slug": "psychological-first-aid-flood-landslide-nepal",
    "title": "Psychological First Aid After Flood and Landslide in Nepal | बाढी-पहिरोपछि मानसिक सहयोग (PFA)",
    "category": "Disaster Mental Health",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "रसुवाको भोटेकोशी बाढी-पहिरोपछि प्रभावित परिवार, उद्धारकर्मी र स्वयंसेवकलाई कसरी मानसिक सहयोग (Psychological First Aid – PFA) दिने भन्नेबारे डा. कुशल खरेलद्वारा लेखिएको व्यावहारिक मार्गदर्शन।",
    "sections": [
      {
        "heading": "रसुवाको बाढी-पहिरोपछि मानसिक सहयोग किन चाहिन्छ?",
        "body": "रसुवामा बुधबार, अगस्ट २६, २०२६ मा आएको भोटेकोशीको बाढी र पहिरोले धेरै परिवारलाई एकैचोटि गाउँ, घर र आफन्त गुमाउने पीडा दिएको छ। मृत्यु र बेपत्ता भएकाहरूको संख्या अझै बढ्दो क्रममा छ, र उद्धार टोलीहरू दिनरात खटिरहेका छन्। यस्तो बेला भौतिक उद्धार जत्तिकै आवश्यक हुन्छ — मानसिक सहयोग। तर धेरैलाई लाग्छ, \"मानसिक सहयोग\" भनेको मनोचिकित्सक वा काउन्सिलरले मात्र दिन सक्ने कुरा हो। वास्तवमा, विपद्को तत्कालीन घडीमा सबैभन्दा बढी उपयोगी हुने कुरा हो — साधारण, तालिम प्राप्त गर्न सजिलो एउटा सीप, जसलाई 'साइकोलोजिकल फर्स्ट एड' (Psychological First Aid – PFA) भनिन्छ। यो कुनै पनि व्यक्ति — स्वयंसेवक, शिक्षक, स्थानीय युवा, परिवारको सदस्य — जसले सिक्न सक्छ।"
      },
      {
        "heading": "डा. खरेलले विपद्पछि यस्तो सहयोगमा कसरी संलग्न हुनुहुन्छ",
        "body": "बाढी-पहिरो जस्ता विपद्पछि म प्रभावित परिवार र स्वयंसेवकलाई साधारण, तालिम लिन सजिलो 'साइकोलोजिकल फर्स्ट एड' सीप सिकाउने प्रयास गर्छु -- जबरजस्ती विवरण नसोधी, न्याय नगरी सुन्ने र आधारभूत आवश्यकतासँग जोड्ने। हप्तौंसम्म रहिरहने गम्भीर लक्षण देखिएका व्यक्तिलाई म पछि क्लिनिक वा अनलाइनमार्फत थप मूल्याङ्कन गर्छु। उद्धारकर्मी र स्वयंसेवकको आफ्नै मानसिक स्वास्थ्यलाई पनि उत्तिकै गम्भीरतापूर्वक लिन्छु, किनभने उनीहरू पनि उही पीडादायी दृश्यका साक्षी हुन्छन्।"
      },
      {
        "heading": "PFA भनेको के हो, र के होइन?",
        "body": "विश्व स्वास्थ्य संगठन (WHO) र रेडक्रसले परिभाषित गरेअनुसार, PFA भनेको विपद् वा दुर्घटनापछि तुरुन्तै दिइने मानवीय र व्यावहारिक सहयोग हो — औपचारिक उपचार वा काउन्सिलिङ होइन। यसको उद्देश्य हो: व्यक्तिलाई सुरक्षित महसुस गराउनु, शान्त हुन मद्दत गर्नु, आधारभूत आवश्यकता र सूचनासँग जोड्नु, र आफन्त तथा समुदायको साथ खोज्न सघाउनु।\n\nPFA भनेको घटनाको विस्तृत विवरण जबरजस्ती सुनाउन लगाउने कुरा होइन (यसलाई \"डिब्रिफिङ\" भनिन्छ, र अनुसन्धानले देखाएको छ — यसले फाइदा गर्नुको सट्टा कहिलेकाहीँ हानि पुर्‍याउन सक्छ)। यसको अर्थ हरेक व्यक्तिलाई परामर्श वा औषधि नै चाहिन्छ भन्ने पनि होइन, र यो केवल विशेषज्ञले मात्र दिन सक्ने सेवा पनि होइन।"
      },
      {
        "heading": "मुख्य सिद्धान्त: हेर्नुहोस्, सुन्नुहोस्, जोड्नुहोस्",
        "body": "WHO ले सिकाउने PFA को सबैभन्दा सरल ढाँचा तीन चरणमा आधारित छ।\n\n१. हेर्नुहोस् (Look) — वरपर हेर्नुहोस्: कसलाई तत्काल शारीरिक उपचार चाहिएको छ? कोसँग खतरनाक चोट, अत्यधिक झट्का (shock), वा आत्तिने अवस्था छ? कोसँग परिवारबाट छुट्टिएका बालबालिका, वृद्धवृद्धा, गर्भवती महिला वा अपाङ्गता भएका व्यक्ति छन्? यिनीहरूलाई प्राथमिकता दिनुहोस्।\n\n२. सुन्नुहोस् (Listen) — नजिक गएर, शान्त स्वरमा आफ्नो परिचय दिनुहोस्। कुरा गर्न कर नलगाउनुहोस् — कोही मौन बस्न चाहन्छ भने त्यो पनि स्वीकार्य हो। न्याय नगर्नुहोस्, हतार नगर्नुहोस्। कहिलेकाहीँ सबैभन्दा ठूलो सहयोग भनेको केही नबोली, धैर्यसाथ साथमा बस्नु मात्र हो।\n\n३. जोड्नुहोस् (Link) — व्यक्तिलाई आधारभूत आवश्यकता (खाना, पानी, लत्ताकपडा, आश्रय), चिकित्सा सेवा, र आफन्तसँग सम्पर्कमा जोड्न मद्दत गर्नुहोस्। सही र प्रमाणित सूचना दिनुहोस् — हल्ला वा अपुष्ट तथ्यांक नफैलाउनुहोस्। यदि कोहीको पीडा साताभरिसम्म कम नभएको देखिन्छ भने, नजिकैको स्वास्थ्य सेवा वा मानसिक स्वास्थ्य विशेषज्ञसँग जोड्नुहोस्।"
      },
      {
        "heading": "के गर्ने, के नगर्ने",
        "body": "गर्नुहोस्: पहिले शारीरिक सुरक्षा सुनिश्चित गर्नुहोस्। कम्बल, पानी, सूचना जस्ता व्यावहारिक सहयोग पहिले दिनुहोस् — यसले भरोसा बनाउँछ। बालबालिकालाई परिचित अभिभावक वा आफन्तको साथमा राख्नुहोस्, र डरलाग्दो दृश्य वा बारम्बार समाचार देखाउनबाट जोगाउनुहोस्। संस्कृति र धर्मअनुसारको शोक व्यक्त गर्ने तरिकालाई सम्मान गर्नुहोस्।\n\nनगर्नुहोस्: \"सबै ठीक हुन्छ\" जस्ता झुटो आश्वासन नदिनुहोस् — बरु \"तपाईं एक्लै हुनुहुन्न, हामी साथमा छौं\" भन्नुहोस्। घटनाको विवरण बारम्बार सोध्ने वा दोहोर्‍याउन नलगाउनुहोस्। कसैको प्रतिक्रिया (रुनु, चुप लाग्नु, रिसाउनु) लाई असामान्य ठान्न वा लाज दिलाउन नहुँदैन — यी सबै विपद्पछिको सामान्य प्रतिक्रिया हुन्। आत्महत्याको जोखिम वा गम्भीर मानसिक संकटका संकेत देखिएको व्यक्तिलाई एक्लै नछोड्नुहोस्।"
      },
      {
        "heading": "कहिले व्यावसायिक सहयोग लिने?",
        "body": "यदि कसैमा यी लक्षण हप्तौंसम्म रहिरहन्छ भने, विशेषज्ञ सहयोग आवश्यक पर्न सक्छ: निद्रामा गम्भीर बाधा, दैनिक काम गर्न नसक्ने अवस्था, बारम्बार डरलाग्दो सम्झना वा दुःस्वप्न, अत्यधिक डर वा एक्लोपन, नियन्त्रणभन्दा बाहिरको रिस, वा आत्महत्याको विचार। बालबालिकामा — अचानक ओछ्यानमा पिसाब फेर्नु, बोल्न बन्द गर्नु, वा अत्यधिक टाँसिनु जस्ता संकेत देखिन सक्छ।"
      },
      {
        "heading": "उद्धारकर्मी र स्वयंसेवकको ख्याल पनि गरौं",
        "body": "सेना, प्रहरी, सशस्त्र प्रहरी, रेडक्रस र स्थानीय स्वयंसेवक — जो दिनरात उद्धारमा खटिरहेका छन् — उनीहरू पनि यही पीडादायी दृश्यहरूको साक्षी बन्छन्। उनीहरूलाई पनि विश्राम, साथीभाइसँगको कुराकानी, र आवश्यक परे व्यावसायिक सहयोग चाहिन्छ। \"बलियो हुनुपर्छ\" भन्ने दबाबले उनीहरूको आफ्नै मानसिक स्वास्थ्यलाई पन्छाउनु हुँदैन।"
      },
      {
        "heading": "सहयोगका लागि सम्पर्क",
        "body": "राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन: 1166 (नि:शुल्क, गोप्य)। नेपाल रेडक्रस सोसाइटी र स्थानीय स्वास्थ्य चौकीमा पनि सम्पर्क गर्न सकिन्छ। थप सहयोगका लागि नजिकैको मनोचिकित्सक वा मानसिक स्वास्थ्य सेवा प्रदायकसँग सम्पर्क गर्नुहोस्।"
      },
      {
        "heading": "अन्त्यमा",
        "body": "बाढी-पहिरो जस्ता विपद्पछि, हरेक व्यक्ति फरक गतिमा शोकबाट माथि उठ्छ। हामी सबैले सक्ने सबैभन्दा ठूलो काम भनेको — हतार नगरी, न्याय नगरी, साथमा बस्नु हो। यो सानो लाग्ने सहयोगले नै धेरैको मानसिक स्वास्थ्य र भविष्यको यात्रामा ठूलो अन्तर ल्याउन सक्छ।"
      }
    ]
  },
  {
    "slug": "pesticide-self-poisoning-prevention-nepal",
    "faqs": [
      {"question": "Why is pesticide safety a suicide-prevention priority in Nepal?", "answer": "In farming communities, pesticide self-poisoning is among the most common methods in suicide deaths because these chemicals are inexpensive, widely available and often stored casually near the home."},
      {"question": "How should farming households store pesticides safely?", "answer": "In original, clearly labelled containers, never repurposed food or drink bottles, in a separate lockable structure away from living areas, and buy only what the current season needs."},
      {"question": "What are signs that a farming household is under strain?", "answer": "Financial stress from crop failure, debt, weather and land disputes, and isolation, often carried silently, particularly by men who feel unable to discuss financial failure."},
      {"question": "What should I do if someone may have swallowed a pesticide?", "answer": "This is a medical emergency. Get the person to the nearest hospital or health post immediately, do not wait for symptoms and do not use home remedies. Bring the container if it is safe to do so."},
      {"question": "Where can I find support?", "answer": "Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network)."},
    ],
    "title": "Pesticide Self-Poisoning in Nepal: A Preventable Cause of Suicide | विषादी सेवनबाट हुने आत्महत्या रोकथाम",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Pesticide self-poisoning is a leading and highly preventable method of suicide in rural Nepal. Learn evidence-based safe storage practices and how communities and families can reduce risk.",
    "sections": [
      { "heading": "Why this is a public health priority in Nepal", "body": "In agricultural communities across South Asia, including much of rural Nepal, pesticide self-poisoning has consistently been documented as one of the most common methods involved in suicide deaths, largely because these chemicals are inexpensive, widely available and often stored casually in or near the home. The World Health Organization identifies restricting access to highly hazardous pesticides as one of the most effective population-level suicide prevention strategies available anywhere, precisely because it targets a step in the crisis that is genuinely preventable through practical, achievable changes in storage and regulation." },
      { "heading": "How Dr. Kharel approaches this", "body": "When I see a patient from a farming family under financial or personal strain, I ask directly about safe storage of pesticides at home, since this is one of the most concrete, practical steps that can prevent a crisis from becoming fatal, and it's a conversation many families haven't had until asked. I also talk plainly about what to do in a suspected poisoning -- going straight to the nearest hospital rather than waiting or trying a home remedy -- because every minute matters in that situation. Alongside this practical safety planning, I address the underlying distress, debt-related stress or hopelessness driving the crisis directly in treatment." },
      { "heading": "Why restricting access saves lives", "body": "Suicidal crises are frequently impulsive and time-limited: many people who survive a serious attempt describe the acute urge as having lasted a relatively short period. When a highly dangerous substance is immediately at hand, an impulsive crisis is far more likely to end in death; when there is a delay, a barrier, or the substance simply is not accessible, that same crisis often passes without a fatal outcome. This is why safe storage is not a minor precaution — evidence from Sri Lanka and other countries that restricted the most hazardous pesticides shows measurable, sustained reductions in national suicide rates following such policy changes." },
      { "heading": "Safe storage practices for farming households", "body": "Practical, achievable steps for households include storing pesticides in their original, clearly labelled containers rather than repurposed food or drink bottles, keeping them in a separate, lockable structure away from the main living area, and limiting how much is purchased and stored at home to what is needed for the current season rather than keeping large surplus stock. Community-level options, such as centralised, lockable storage facilities shared by several farming households, have also been used successfully in similar settings and are worth discussing with local agricultural or health authorities." },
      { "heading": "Recognising when a farming household is under strain", "body": "Financial stress from crop failure, debt, unpredictable weather, family land disputes and the physical isolation of rural life are all recognised contributors to distress in farming communities, and this stress is often carried silently, particularly by men who may feel unable to discuss financial failure openly. Family members and neighbours are often the first to notice withdrawal, hopelessness, increased drinking or talk of being a burden — the same warning signs described in our guide to suicide warning signs — and raising a direct, caring question early can make a real difference before a crisis develops." },
      { "heading": "What to do in a suspected poisoning emergency", "body": "If someone may have ingested a pesticide or other chemical, this is a medical emergency: call for help and get the person to the nearest hospital or health post immediately — do not wait to see if symptoms appear or improve on their own, and do not delay for any home remedy. Bring the container or packaging with you if it is safe and quick to do so, since it helps hospital staff provide the right treatment faster. Every minute matters in a suspected poisoning." },
      { "heading": "Community and policy-level prevention", "body": "Beyond individual households, community-level prevention includes advocating for stronger regulation of the most highly hazardous pesticide formulations, supporting local safe-storage initiatives, and involving agricultural extension workers, community health volunteers and cooperatives in mental health awareness alongside their existing farming-support role. These broader measures work alongside, not instead of, individual treatment and support for people experiencing a mental health crisis." },
      { "heading": "सहयोग उपलब्ध छ", "body": "यदि तपाईं वा तपाईंको परिवारको कोही सदस्य आर्थिक समस्या, ऋण वा अन्य कारणले गम्भीर मानसिक पीडामा हुनुहुन्छ भने, विषादी वा अन्य जोखिमपूर्ण सामग्री सुरक्षित ठाउँमा राख्नुहोस् र सहयोग खोज्न नहिचकिचाउनुहोस्। राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 (नि:शुल्क, बिहान ८ देखि साँझ ८ बजेसम्म) मा सम्पर्क गर्न सक्नुहुन्छ। विषादी सेवन भएको आकस्मिक अवस्थामा तुरुन्तै नजिकको अस्पताल जानुहोस् — ढिलाइले जीवन जोखिममा पार्न सक्छ।" }
    ]
  },
  {
    "slug": "suicide-risk-nepali-migrant-workers-abroad",
    "faqs": [
      {"question": "Why are Nepali migrant workers at risk?", "answer": "Years of isolation far from family, demanding jobs, debt from recruitment fees and shame about admitting difficulty can create a heavy and often hidden mental health burden."},
      {"question": "Why is it hard for families back home to see warning signs?", "answer": "They usually see only what the worker shares in brief calls, and many hide distress to avoid worrying the family or admitting migration has not gone as hoped."},
      {"question": "How can I check in without adding pressure?", "answer": "Ask open questions such as 'how are you feeling, really', not only whether the salary is coming. If someone expresses hopelessness, take it seriously and encourage them to speak to someone."},
      {"question": "Where can a worker get help while abroad?", "answer": "Nepal's diplomatic missions and labour attaché offices in major destination countries can help with welfare concerns, including support or emergency return, and some countries have their own crisis helplines."},
      {"question": "Can families in Nepal get support?", "answer": "Yes. Families can call Nepal's National Suicide Prevention Helpline at 1166, and Dr. Kushal Kharel offers online consultations for people abroad and for their families."},
    ],
    "title": "Suicide Risk Among Nepali Migrant Workers Abroad: Warning Signs for Families | वैदेशिक रोजगारीमा आत्महत्याको जोखिम",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Debt, isolation and harsh working conditions raise suicide risk among Nepali migrant workers abroad. Learn the warning signs families should watch for and how to get help across borders.",
    "sections": [
      { "heading": "A hidden risk in the migration story", "body": "Hundreds of thousands of Nepalis work abroad, mainly across the Gulf countries and Malaysia, often taking on physically demanding, isolating jobs far from family for years at a time. Alongside the well-known risks to physical safety, migrant workers face a real and often under-discussed mental health burden — prolonged separation, debt taken on to fund migration, unfamiliar language and culture, restricted movement, and sometimes exploitative working or living conditions. This combination of stressors, layered on top of the isolation of being far from any familiar support system, can push some workers toward a genuine mental health crisis, and Nepali families and recruitment networks are often not equipped to recognise this from a distance." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a family contacts me about a relative struggling abroad, or when I speak with a migrant worker directly through an online consultation, I ask plainly about how they're actually coping, not only about work and remittances, since financial pressure and shame about admitting difficulty often keep people silent until a crisis develops. I take any expression of hopelessness or talk of not wanting to continue completely seriously, and I help connect the person with local support in their destination country when ongoing care is needed there, rather than assuming a Nepal-based consultation alone is enough. No job or debt is worth more than a person's life, and I say that plainly when it's relevant." },
      { "heading": "Why distance makes warning signs harder to see", "body": "Family members back home usually only see what a worker chooses to share, often during brief, infrequent calls, and many workers deliberately hide distress to avoid worrying their family or admitting that migration has not gone as hoped, especially when a large loan was taken to fund the journey. Warning signs to listen for over the phone include a sudden change in how often someone calls or how they sound, expressions of hopelessness or of being trapped, talk of having failed the family, mentions of debt feeling unbearable, and a worker asking unusual questions about family finances or insurance as if preparing for their own absence." },
      { "heading": "Debt, contracts and the pressure to not fail the family", "body": "Many workers migrate after taking on significant debt for recruitment fees, and a sense that returning early or admitting difficulty would mean failing the family financially can make it extremely hard to ask for help, even when conditions become intolerable. This financial and social pressure is a genuine, serious risk factor, and it deserves to be named directly rather than minimised — no job or loan is worth a person's life, and family members can help most by saying this plainly rather than focusing only on the money already invested." },
      { "heading": "How to check in without adding pressure", "body": "When speaking with a family member abroad, ask direct, open questions about how they are actually doing, not only about work and money — asking “how are you feeling, really” carries a different message than asking only whether the salary is coming on time. If a worker expresses hopelessness or talks about not wanting to continue, take it seriously and ask directly whether they are having thoughts of ending their life; this does not increase risk and can open the door to real support. Avoid responding with blame about the decision to migrate or the debt involved, since this can deepen the isolation a worker already feels." },
      { "heading": "Getting help while abroad", "body": "Nepal's diplomatic missions and labour attaché offices in major destination countries can assist with welfare concerns, including connecting a distressed worker with support or, where necessary, facilitating an emergency return. Some destination countries also have their own mental health or crisis helplines, which the employer, agency or embassy may be able to identify. Where possible, keep the contact details of the Nepali embassy or consulate in the destination country accessible to the worker and their family before departure, alongside a trusted contact back home who has agreed in advance to be available in a crisis." },
      { "heading": "Support after returning to Nepal", "body": "Returning migrant workers, whether after a difficult experience abroad or after facilitated repatriation, benefit from a psychiatric assessment that takes their specific experience into account, including possible trauma, unresolved grief, debt-related stress and the adjustment of returning to family life after years away. Dr. Kushal Kharel's clinic in Kalanki, Kathmandu provides assessment and treatment for returning migrant workers and their families, including online follow-up for those based outside Kathmandu." },
      { "heading": "यदि तपाईं वैदेशिक रोजगारीमा हुनुहुन्छ र संघर्ष गरिरहनुभएको छ भने", "body": "यदि तपाईं विदेशमा रहेर आर्थिक भार, एक्लोपन वा निराशाले गाह्रो महसुस गरिरहनुभएको छ भने, कृपया एक्लै नरहनुहोस्। परिवार वा विश्वासिलो व्यक्तिसँग खुलेर कुरा गर्नुहोस्, र सम्भव भएसम्म नजिकको नेपाली दूतावास वा श्रम सहचारी कार्यालयमा सम्पर्क गर्नुहोस्। नेपालमा भएका परिवारका सदस्यहरूले पनि राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सल्लाहका लागि सम्पर्क गर्न सक्नुहुन्छ। तपाईंको जीवन ऋण वा जागिरभन्दा बढी मूल्यवान छ।" }
    ]
  },
  {
    "slug": "suicide-loss-postvention-grief-support-nepal",
    "faqs": [
      {"question": "Why does grief after a suicide loss feel different?", "answer": "It often brings shock, guilt, anger, confusion and, in many communities including in Nepal, social stigma, all at once. Postvention is the support offered to family, friends and communities afterwards."},
      {"question": "Is it my fault?", "answer": "Guilt is extremely common as people replay the days before the death, but it is rarely an accurate reflection of what could have been known or controlled at the time."},
      {"question": "How should I talk to children about a family member's suicide?", "answer": "Honestly and in simple, age-appropriate language. Children usually cope better with truthful information than with a secret cause of death they often sense anyway."},
      {"question": "Are surviving family members at higher risk?", "answer": "Yes. Losing a family member to suicide is a recognised risk factor for suicidal thoughts in those left behind, particularly in the first year. Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network), or go to the nearest hospital emergency department if there is any immediate danger."},
      {"question": "When should I seek professional grief support?", "answer": "If grief feels stuck or overwhelming many months after the loss, daily functioning has not gradually improved, guilt or shame feels unmanageable, or you notice warning signs of suicidal thinking in yourself or another family member."},
    ],
    "title": "Coping After Suicide Loss: A Grief Support Guide for Nepali Families (Postvention) | आत्महत्याबाट परिवार गुमाउँदा",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Losing a family member to suicide brings a distinct kind of grief. Learn about postvention support, common reactions, talking to children and reducing stigma for families in Nepal.",
    "sections": [
      { "heading": "Why grief after a suicide loss feels different", "body": "Losing someone to suicide often brings a mix of grief, shock, guilt, anger, confusion and, in many communities including in Nepal, intense social stigma, all at once. Mental health professionals use the term postvention to describe the support offered to family members, friends and communities after a suicide death — support that recognises this grief has some distinct features compared to other kinds of loss, including a frequent, painful search for explanations that may never be fully answered, and a heightened risk to the surviving family's own mental health that deserves direct attention, not just sympathy." },
      { "heading": "How Dr. Kharel approaches this", "body": "When I meet a family grieving a suicide loss, I don't try to explain why it happened or offer reassurance that isn't there yet -- I make space for the guilt, anger and unanswered questions that are a normal part of this particular kind of grief. I pay close attention to the surviving family's own risk during this period, since losing someone to suicide is itself a recognised risk factor for those left behind, and I ask directly rather than assuming everyone is coping. Where children are involved, I help the family find honest, age-appropriate language rather than a secret they'll have to explain later." },
      { "heading": "Common feelings: guilt, anger and unanswered questions", "body": "It is extremely common for people bereaved by suicide to replay the days or weeks before the death, searching for a missed sign or a different action that might have changed the outcome. This guilt, however understandable, is rarely an accurate reflection of what was actually possible to know or control at the time — suicide typically results from a complex build-up of pain that is not always visible even to those closest to the person. Anger, sometimes directed at the person who died, at oneself, or at others, is also a normal part of this grief, not a sign of not having loved them enough." },
      { "heading": "Talking to children about a family member's suicide", "body": "Children and adolescents generally cope better with honest, age-appropriate information than with vague explanations or a cause of death kept secret, which they often sense regardless and can imagine as something worse. Using clear, simple, age-appropriate language — explaining, for example, that the person had an illness in their mind that became so painful they died, rather than a euphemism that later has to be corrected — helps children trust the adults around them and process the loss more safely. A child psychiatrist or counsellor can help a family plan this conversation if it feels difficult to navigate alone." },
      { "heading": "Facing stigma and difficult questions from others", "body": "Family members bereaved by suicide in Nepal often face intrusive questions, whispered judgement, or unhelpful explanations offered by relatives or neighbours trying to make sense of the death. You are not obliged to explain or justify your loved one's death to satisfy others' curiosity, and it is reasonable to set a simple boundary — such as sharing only that the person died, without further detail — when a conversation feels unsafe or invasive. Connecting with others who have experienced a similar loss, through a support group or a trusted mental health professional, can reduce the isolation that stigma often creates." },
      { "heading": "Increased risk for surviving family members", "body": "Losing a family member to suicide is itself a recognised risk factor for suicidal thoughts in those left behind, particularly in the first year, which is why postvention support is not only about processing grief but also about actively protecting the surviving family's safety. If a family member bereaved by suicide begins expressing hopelessness, guilt so severe it feels unbearable, or any thoughts of ending their own life, this deserves the same direct, urgent response as any other suicide risk — please see our guide on suicide warning signs and how to help." },
      { "heading": "Mourning rituals and finding meaning over time", "body": "Nepal's diverse religious and cultural mourning traditions — across Hindu, Buddhist, Muslim, Christian, Kirat and other communities — can offer real structure and comfort during this period, giving grief a shared shape and a community around it. At the same time, there is no fixed timeline for healing after a suicide loss, and it is common for grief to resurface strongly around anniversaries or reminders long after formal mourning periods have ended; this is a normal part of an unusually difficult loss, not a sign that something is being done wrong." },
      { "heading": "When to seek professional grief support", "body": "Consider professional support if grief feels stuck or overwhelming many months after the loss, if daily functioning has not gradually improved, if guilt or shame feels unmanageable, or if you notice any warning signs of suicidal thinking in yourself or another family member. Dr. Kushal Kharel's clinic in Kalanki, Kathmandu offers assessment and support for individuals and families coping with suicide loss, including guidance on supporting children through the process." },
      { "heading": "सहयोग उपलब्ध छ", "body": "आत्महत्याबाट परिवारको सदस्य गुमाउनु अत्यन्तै पीडादायी अनुभव हो, र यसमा दोष, रिस र नबुझिएका प्रश्नहरू आउनु स्वाभाविक हो। कृपया आफूलाई दोष नदिनुहोस् र एक्लै नबस्नुहोस्। यदि परिवारको कुनै सदस्यलाई पनि आत्महत्याको विचार आइरहेको छ भने, तुरुन्तै राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस् वा नजिकको अस्पताल जानुहोस्। सहयोग खोज्नु कमजोरी होइन, यो साहसको काम हो।" }
    ]
  },
  {
    "slug": "youth-suicide-prevention-gatekeeper-guide-parents-teachers-nepal",
    "faqs": [
      {"question": "What is a suicide prevention gatekeeper?", "answer": "Anyone positioned to notice when a young person is struggling and respond, such as a parent, teacher, hostel warden, coach, elder sibling or youth leader. You do not need to be a professional."},
      {"question": "How do I ask a young person about suicide?", "answer": "Ask directly and calmly, for example: 'Are you having thoughts of ending your life?' Research shows that asking directly does not plant the idea and often brings relief."},
      {"question": "What should I do if they say yes?", "answer": "Stay calm, thank them for being honest, take it seriously, and tell them you want to help and will not leave them alone with it. Then help them contact a psychiatrist, counsellor or the helpline."},
      {"question": "What warning signs are specific to school and hostel settings?", "answer": "A sudden unexplained drop in grades, increased absence, conflict or bullying, and comments about being a burden to a family paying for education."},
      {"question": "Where can I get urgent help?", "answer": "Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network), or go to the nearest hospital emergency department if there is any immediate danger."},
    ],
    "title": "Preventing Youth Suicide in Nepal: A Gatekeeper Guide for Parents and Teachers | विद्यार्थी आत्महत्या रोकथाम",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "A practical Question-Persuade-Refer style guide for parents, teachers and school staff in Nepal to recognise youth suicide risk and respond effectively.",
    "sections": [
      { "heading": "What is a suicide prevention gatekeeper?", "body": "A gatekeeper, in suicide prevention terms, is simply someone positioned to notice when a young person is struggling and to respond — a parent, teacher, hostel warden, coach, elder sibling or community youth leader. You do not need to be a mental health professional to play this role effectively; you need to know how to recognise warning signs, ask directly, and connect the young person with appropriate help. Programmes built around this idea, often summarised as Question–Persuade–Refer (QPR), have been used successfully in schools and communities internationally and are increasingly relevant for schools in Nepal." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a parent or teacher brings a young person to me after noticing withdrawal or hopelessness, I encourage them to have asked directly beforehand, since I know from experience that a direct, calm question about suicidal thoughts brings relief rather than planting an idea. I take any disclosure from a young person completely seriously regardless of how it's phrased, and where there's a specific plan or immediate danger, I treat that as an emergency requiring urgent care, not a scheduled follow-up. I also work with families and schools on responding to distress with support rather than punishment, since that shapes whether a young person asks for help again." },
      { "heading": "Question: how to ask directly and calmly", "body": "If a young person seems withdrawn, hopeless, or has said something concerning, ask directly: “Are you having thoughts of ending your life?” or “Sometimes when people feel this much pain, they think about suicide — is that happening for you?” This can feel frightening to ask, but extensive research shows that asking directly does not plant the idea or increase risk; it far more often brings relief to a young person who has been carrying this alone and did not know how to bring it up first." },
      { "heading": "Persuade: what to say next", "body": "If a young person says yes, stay calm and avoid reacting with shock, anger or panic, which can make them regret having told you. Thank them directly for being honest, take what they have said seriously regardless of how it is phrased, and let them know clearly that you want to help them get through this and that you will not leave them to handle it alone. Avoid minimising phrases such as “you have so much to live for” or “don't be silly” in the moment — these can unintentionally shut the conversation down rather than open it further." },
      { "heading": "Refer: connecting the young person to help", "body": "Help the young person contact a psychiatrist, counsellor, school counsellor if available, or Nepal's National Suicide Prevention Helpline, 1166, and offer to be involved in making that first contact rather than leaving it entirely to them. If there is any indication of a specific plan, access to means, or immediate danger, do not wait for a scheduled appointment — take the young person to the nearest hospital emergency department or call for urgent help immediately, and do not leave them alone in the meantime." },
      { "heading": "Warning signs specific to school and hostel settings", "body": "In addition to general warning signs such as withdrawal, hopelessness and giving away possessions, school-specific signs can include a sudden, unexplained drop in academic performance, increased absence, conflict with peers or bullying, comments about being a burden to family who are paying for education, and unusual behaviour around exam periods. Hostel wardens and teachers are often better positioned than parents to notice day-to-day changes in a student living away from home, which makes their awareness particularly important." },
      { "heading": "Creating a school environment where students feel able to ask for help", "body": "Beyond responding to an individual crisis, schools can reduce risk by training teachers and staff to recognise warning signs, ensuring students know a specific, trusted adult they can approach, avoiding punitive responses to disclosures of distress or self-harm, and displaying helpline information visibly, including Nepal's National Suicide Prevention Helpline, 1166. A school culture where struggling is met with support rather than punishment or shame makes students meaningfully more likely to ask for help before a crisis becomes severe." },
      { "heading": "अभिभावक र शिक्षकहरूका लागि", "body": "यदि तपाईंले कुनै विद्यार्थी वा किशोरकिशोरीमा निराशा, एक्लोपन वा आत्महत्याको संकेत देख्नुभयो भने, सिधै तर ममतापूर्वक सोध्नुहोस्, र उनको कुरालाई गम्भीरतापूर्वक लिनुहोस्। तत्काल जोखिम देखिएमा नजिकको अस्पताल लानुहोस् वा राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस्। समयमै गरिएको एउटा सानो प्रयासले पनि जीवन बचाउन सक्छ।" }
    ]
  },
  {
    "slug": "suicide-in-nepal-facts-myths-nepal",
    "faqs": [
      {"question": "Does asking someone about suicide put the idea in their head?", "answer": "No. Research shows that asking directly does not increase risk. For many people already having these thoughts, being asked plainly brings relief."},
      {"question": "Are people who talk about suicide just seeking attention?", "answer": "No. Many people who die by suicide communicated their intent beforehand in some way. Every statement about wanting to die should be taken seriously."},
      {"question": "Does suicide only happen to people with a diagnosed mental illness?", "answer": "No. Conditions such as depression raise risk, but suicide can also occur in an acute crisis in someone with no prior diagnosis, after a sudden loss, humiliation or financial catastrophe."},
      {"question": "Can suicide be prevented?", "answer": "Yes. Most suicidal crises are intensely painful but time-limited, and most people who survive a serious attempt go on to live and say they are glad they did, especially with follow-up support."},
      {"question": "Where can I get help for myself or someone else?", "answer": "Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network), or go to the nearest hospital emergency department if there is any immediate danger."},
    ],
    "title": "Suicide in Nepal: Common Myths and Facts Everyone Should Know | आत्महत्या सम्बन्धी भ्रम र तथ्य",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Misconceptions about suicide can cost lives. Learn the facts behind common myths about suicide in Nepal, from asking about suicide directly to who is actually at risk.",
    "sections": [
      { "heading": "Myth: Asking someone if they are suicidal will put the idea in their head", "body": "Fact: This is one of the most persistent and harmful myths in suicide prevention, and it is not supported by evidence. Multiple studies have found that asking someone directly about suicidal thoughts does not increase risk and does not introduce the idea. For most people already experiencing these thoughts, being asked directly is a relief — it signals that someone has noticed their pain and is willing to talk about it openly, rather than avoiding the subject." },
      { "heading": "How Dr. Kharel approaches this", "body": "In my own practice, I ask directly about suicidal thoughts whenever a patient's symptoms suggest it might be relevant, because I've seen how often this brings relief rather than distress -- patients frequently tell me afterward that they were relieved someone finally asked plainly. I take every statement about not wanting to continue seriously, regardless of how many times it's been said before or how casually it's phrased, since dismissing it as attention-seeking is one of the more dangerous assumptions I actively work against. Most people who come through a suicidal crisis, with the right support, go on to recover fully, and I hold onto that with patients even when they can't yet believe it themselves." },
      { "heading": "Myth: People who talk about suicide are just seeking attention and won't actually do it", "body": "Fact: Many people who die by suicide communicated their intent beforehand in some way, whether directly, through changed behaviour, or through comments that were later recognised as warning signs. Every statement about wanting to die or not wanting to exist should be taken seriously every time, regardless of how many times it has been said before or how it is phrased. Dismissing these statements as attention-seeking is one of the more dangerous misconceptions, because it can lead people to overlook a genuine warning sign." },
      { "heading": "Myth: Suicide only happens to people with a diagnosed mental illness", "body": "Fact: While an underlying mental health condition such as depression, bipolar disorder or a substance use disorder does raise risk considerably, suicide can also occur during an acute crisis in someone without a prior psychiatric diagnosis — following a sudden major loss, humiliation, financial catastrophe or overwhelming stressor, particularly when it is combined with impulsivity and access to a means of self-harm. This is part of why suicide is best understood as arising from an interaction of factors rather than a single label." },
      { "heading": "Myth: If someone is determined to end their life, nothing can stop them", "body": "Fact: Most suicidal crises are intensely painful but genuinely time-limited, and the majority of people who survive a serious attempt, including those who describe having felt certain in the moment, go on to say they are glad they survived and do not go on to die by suicide, particularly with appropriate follow-up support. This is one of the strongest arguments for practical interventions like means restriction and crisis helplines — a short delay or a barrier at the highest-risk moment genuinely saves lives." },
      { "heading": "Myth: Suicide is a sudden, unexplainable act with no warning", "body": "Fact: While it can appear sudden to those around the person, suicide is very often preceded by identifiable warning signs — hopelessness, withdrawal, giving away possessions, a sudden calm after a period of visible distress, or direct statements about wanting to die — even if these signs were not recognised at the time or were misread as something else. Learning to recognise these signs, covered in our dedicated warning-signs guide, is one of the most practical steps a family member or friend can take." },
      { "heading": "Myth: Talking or writing openly about suicide always makes things worse", "body": "Fact: The concern here is real but specific — research on the so-called “Werther effect” shows that sensationalised, detailed or glamorised media coverage of a suicide can increase risk of imitation, which is why responsible reporting matters greatly. However, calm, factual, supportive conversation about suicide — asking someone directly if they are struggling, or openly discussing prevention and treatment, as this article does — is different, and is protective rather than harmful. The distinction is between glamorising method and detail versus offering understanding and a path to help." },
      { "heading": "Myth: A person who has recovered from a suicidal crisis is now permanently at risk", "body": "Fact: While a previous suicide attempt is a recognised risk factor for the future, and does warrant ongoing attentiveness, most people who go through a suicidal crisis, including a serious attempt, go on to live full lives with appropriate treatment and support. Suicidal ideation is a symptom of an underlying crisis or condition, not a fixed personality trait, and it typically improves substantially, and often resolves completely, with the right care." },
      { "heading": "तथ्यमा आधारित बुझाइ नै रोकथामको पहिलो कदम हो", "body": "आत्महत्यासम्बन्धी गलत धारणाले धेरैलाई सहयोग माग्नबाट रोक्न सक्छ। आत्महत्याको विचार आउनु कमजोरी होइन, र यसबारे सिधै सोध्नु खतरनाक होइन। यदि तपाईं वा तपाईंको नजिकको कोही यस्तो पीडाबाट गुज्रिरहनुभएको छ भने, राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस्। सहयोगसँगै सुधार सम्भव छ।" }
    ]
  },
  {
    "slug": "after-suicide-attempt-recovery-follow-up-care-nepal",
    "faqs": [
      {"question": "Why is the time after a suicide attempt so high-risk?", "answer": "The days and weeks after an attempt are one of the highest-risk periods for a repeat attempt, so what happens next matters as much as the initial medical treatment. Structured follow-up contact helps."},
      {"question": "What care should happen before someone leaves hospital?", "answer": "A psychiatric assessment of current risk, the circumstances, any underlying condition such as depression, and available support at home, leading to a concrete follow-up plan with a specific next appointment."},
      {"question": "How can families help after an attempt?", "answer": "Respond with warmth, patience and continued involvement in follow-up care. Anger, blame or constant surveillance can increase shame and push a person to hide future struggles. Making hazardous items at home inaccessible for a period is also advised."},
      {"question": "Why is it risky to stop treatment when someone feels better?", "answer": "Improvement in the days after an attempt can be mistaken for full recovery. Stopping therapy, medication or follow-up before the underlying condition is treated increases risk."},
      {"question": "What should I do if someone is in danger right now?", "answer": "Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network), or go to the nearest hospital emergency department if there is any immediate danger."},
    ],
    "title": "After a Suicide Attempt: Recovery, Follow-up Care and Reducing Future Risk in Nepal | आत्महत्या प्रयासपछिको हेरचाह",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "The weeks after a suicide attempt are a critical, high-risk period. Learn what follow-up care, safety planning and family support should look like in Nepal.",
    "sections": [
      { "heading": "Why the period after an attempt is especially high-risk", "body": "The days and weeks immediately following a suicide attempt are one of the highest-risk periods for a repeat attempt, which makes what happens right after — not only the initial medical treatment — critically important. Research consistently shows that structured follow-up contact, even brief calls or messages checking in during this window, measurably reduces the risk of a repeat attempt. Families and treating clinicians should treat this period as an active phase of care, not simply a recovery from a medical emergency that is now over." },
      { "heading": "How Dr. Kharel approaches this", "body": "When I see a patient in the period right after a suicide attempt, I treat this as an active, high-risk phase of care, not simply a recovery from a medical emergency that's now over -- I build a concrete follow-up plan, including a specific next appointment, before they leave rather than just advising rest. I work through means restriction and a written safety plan with the patient and family before this window closes, and I encourage families to respond with warmth and continued involvement rather than surveillance or blame, since that shapes whether the person shares if things get difficult again. I stay closely engaged through follow-up rather than assuming early improvement means the underlying condition is resolved." },
      { "heading": "What immediate medical and psychiatric care should include", "body": "After emergency medical treatment stabilises a person physically, a psychiatric assessment before hospital discharge should evaluate current risk, the circumstances leading to the attempt, access to means, any underlying condition such as depression, and what support will be available at home. This assessment should result in a concrete follow-up plan — not simply advice to rest — including a specific date for the next appointment, contact details for urgent support, and clear instructions for the family on what to watch for." },
      { "heading": "Building a safety plan before leaving hospital", "body": "Before returning home, it is worth developing a written safety plan covering personal warning signs, coping steps, people to contact, and specific arrangements for restricting access to means during this vulnerable period — our dedicated safety plan guide walks through each of these steps in detail. Having this plan in place before discharge, rather than trying to create one later during a difficult moment, makes it far more likely to actually be used when needed." },
      { "heading": "Restricting access to means at home", "body": "Whatever method was involved, or could realistically be involved, in a future crisis should be made inaccessible at home for a defined period following the attempt — this may mean a family member temporarily holding medication, securing sharp objects, or storing agricultural chemicals away from the house, as described in our guide to means restriction. This is one of the most concrete, evidence-based actions a family can take to reduce the risk of a repeat attempt." },
      { "heading": "How family members should respond — and what to avoid", "body": "Responding with warmth, patience and continued involvement in follow-up care supports recovery far more than responses driven by anger, blame or constant surveillance, which can increase shame and push the person toward hiding future struggles rather than sharing them. At the same time, family members do not need to pretend the attempt did not happen; a calm, honest acknowledgement that things got very hard, paired with a genuine wish to understand how to help now, tends to open communication better than avoiding the topic altogether." },
      { "heading": "Why stopping treatment early increases risk", "body": "It is common for symptoms to improve somewhat in the days after an attempt, sometimes because the immediate crisis has passed or because of relief at having survived, and this improvement can be mistaken for full recovery. Stopping therapy, medication or follow-up appointments during this period, before the underlying condition has been properly treated, is one of the most common and preventable causes of relapse and repeat attempts. Continued engagement with treatment, even once things feel calmer, remains important." },
      { "heading": "Returning to work, school and daily life", "body": "There is no fixed timeline for returning to normal responsibilities after an attempt, and this should be discussed with the treating clinician rather than decided purely by external pressure to resume everything at once. A gradual return, with continued psychiatric follow-up and an honest conversation with at least one trusted person at work or school if the person is comfortable with this, tends to go better than an abrupt full return that does not account for ongoing recovery." },
      { "heading": "आत्महत्या प्रयासपछि सहयोग", "body": "आत्महत्या प्रयासपछिको समय अत्यन्तै सम्वेदनशील हुन्छ, र यस बेला निरन्तर हेरचाह र फलोअप अत्यावश्यक हुन्छ। घरमा जोखिमपूर्ण सामग्री हटाउनुहोस्, र नियमित रूपमा मनोचिकित्सकसँग सम्पर्कमा रहनुहोस्। कुनै पनि समयमा फेरि जोखिम महसुस भएमा राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्न वा नजिकको अस्पताल जान नहिचकिचाउनुहोस्। डा. कुशल खरेलको क्लिनिक, कालंकी, काठमाडौंमा फलोअप हेरचाह उपलब्ध छ।" }
    ]
  },
  {
    "slug": "suicide-crisis-helplines-nepal",
    "faqs": [
      {"question": "What is Nepal's suicide prevention helpline number?", "answer": "1166. It is free and confidential, runs from 8:00 AM to 8:00 PM on the Nepal Telecom network, and is based at the Mental Hospital, Lagankhel."},
      {"question": "What should I do if it is outside helpline hours or there is immediate danger?", "answer": "Go to the nearest hospital emergency department. Do not wait for a helpline or a scheduled appointment."},
      {"question": "What happens when I call a helpline?", "answer": "Trained staff listen without judgement, assess how urgent things are and help with a next step, such as talking through the moment, connecting you with local psychiatric services or guiding you to emergency care. You do not need to justify why you are calling."},
      {"question": "How can I help a friend or family member reach support?", "answer": "Offer to stay on the phone while they call 1166, or call together, and offer to go with them to a hospital or appointment. Save the numbers in your own phone before a crisis."},
      {"question": "What happens after the immediate crisis?", "answer": "A helpline call or emergency visit is usually the first step. Ongoing psychiatric care, therapy and follow-up appointments reduce the risk of a future crisis. Dr. Kushal Kharel offers urgent assessment and follow-up in Kalanki, Kathmandu, and online."},
    ],
    "title": "Suicide Prevention Helplines and Crisis Contacts in Nepal | आत्महत्या रोकथाम हेल्पलाइन नम्बरहरू",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "If you or someone you know is in crisis, help is available now. A complete list of suicide prevention helplines, emergency contacts and crisis resources in Nepal.",
    "sections": [
      { "heading": "If you are in crisis right now", "body": "If you are having thoughts of ending your life, please do not wait. Call Nepal's National Suicide Prevention Helpline at 1166, free and confidential, available from 8:00 AM to 8:00 PM on the Nepal Telecom network. If it is outside these hours, or if there is any immediate danger to your life, go to the nearest hospital emergency department now, or ask someone you trust to take you. You do not need to have a plan for what to say — you only need to reach out." },
      { "heading": "How Dr. Kharel approaches this", "body": "When someone reaches me after a crisis, whether directly or through a helpline or emergency department, I treat that first contact as the start of ongoing care, not a one-time conversation -- I offer urgent assessment when needed and follow-up appointments, in person at the Kalanki clinic or online, to reduce the risk of a future crisis. I make sure patients and families leave with concrete next steps rather than just relief that the immediate danger has passed, since ongoing psychiatric care and therapy are what actually reduce long-term risk. I'd rather someone contact me too early than wait until things feel unbearable again." },
      { "heading": "National and Kathmandu-based helplines", "body": "Nepal's National Suicide Prevention Helpline: 1166 (toll-free, Mental Hospital, Lagankhel, 8:00 AM–8:00 PM, Nepal Telecom network). TPO Nepal (Transcultural Psychosocial Organisation): 1660-0102-005. Tribhuvan University Teaching Hospital, Maharajgunj — suicide prevention helpline: 9840021600. KOSHISH, the National Mental Health Self-Help Organisation, also provides community-based mental health support and advocacy across parts of Nepal. If a specific line is unreachable, try another on this list, or go directly to a hospital." },
      { "heading": "Hospital emergency departments for psychiatric emergencies", "body": "For any immediate, life-threatening situation — including after a suicide attempt, a suspected poisoning, or when someone cannot be kept safe at home — go directly to the nearest hospital emergency department rather than waiting for a helpline or a scheduled appointment. In a genuine emergency, you can also call Nepal's national ambulance service at 102 or the Nepal Police at 100 for immediate assistance getting to care safely." },
      { "heading": "How to help a friend or family member access these resources", "body": "If someone tells you they are struggling, you can offer to stay on the phone with them while they call 1166, or you can call together. Save these numbers in your own phone now, before a crisis, so they are easy to find quickly if you are ever supporting someone else. Offering to physically go with someone to a hospital or appointment, rather than only giving them a number, can make it much easier for a person in distress to actually follow through." },
      { "heading": "What happens when you call a helpline — what to expect", "body": "Helpline staff are trained to listen without judgement, assess how urgent the situation is, and help figure out a next step, whether that is simply talking through the moment, connecting you with local psychiatric services, or guiding you toward emergency care if the risk is immediate. You do not need to justify why you are calling or prove that things are bad enough — the helpline exists for exactly this kind of moment, including moments that feel confusing or hard to put into words." },
      { "heading": "Ongoing care after the immediate crisis passes", "body": "A helpline call or an emergency room visit is often the first step, not the whole plan — ongoing psychiatric care, therapy and, where appropriate, follow-up appointments are what reduce the risk of a future crisis over the longer term. Dr. Kushal Kharel's clinic in Kalanki, Kathmandu offers urgent psychiatric assessment as well as ongoing outpatient and online follow-up care for people who have been through a crisis and their families." },
      { "heading": "आपतकालीन सम्पर्क नम्बरहरू", "body": "राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन: 1166 (नि:शुल्क, बिहान ८ देखि साँझ ८ बजेसम्म, नेपाल टेलिकम नेटवर्कबाट)। TPO नेपाल: 1660-0102-005। त्रिवि शिक्षण अस्पताल, महाराजगन्ज: 9840021600। तत्काल जीवन जोखिममा परेको अवस्थामा नजिकको अस्पताल आकस्मिक कक्षमा जानुहोस् वा एम्बुलेन्स (102) वा प्रहरी (100) लाई सम्पर्क गर्नुहोस्। तपाईं एक्लै हुनुहुन्न — सहयोग उपलब्ध छ।" }
    ]
  },
  {
    "slug": "alcohol-substance-use-suicide-risk-nepal",
    "faqs": [
      {"question": "Why do alcohol and drugs raise suicide risk?", "answer": "They lower inhibition, increase impulsivity and impair judgement, and they worsen low mood, hopelessness and sleep problems, so a passing thought can turn into action more easily."},
      {"question": "Is a suicidal statement made while drunk serious?", "answer": "Yes. Intoxication is a distinct, time-limited high-risk window, and any suicidal statement made while intoxicated should be taken as seriously as one made sober."},
      {"question": "Can stopping alcohol suddenly raise the risk?", "answer": "Risk can rise during withdrawal, when mood, sleep and anxiety are at their worst. Heavy, long-term drinking should not be stopped abruptly without medical supervision."},
      {"question": "How should depression and substance use be treated?", "answer": "Together. Each can worsen the other, so effective treatment addresses both rather than treating one and ignoring the other."},
      {"question": "What should I do if someone I know is drinking heavily and has talked about suicide?", "answer": "Avoid leaving them alone while intoxicated and encourage them to seek help. Call Nepal's National Suicide Prevention Helpline at 1166 (free and confidential, 8:00 AM to 8:00 PM on the Nepal Telecom network), or go to the nearest hospital emergency department if there is any immediate danger."},
    ],
    "title": "Alcohol, Substance Use and Suicide Risk in Nepal | रक्सी, लागूपदार्थ र आत्महत्याको जोखिम",
    "category": "Suicide Prevention",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Alcohol and substance use significantly raise suicide risk, especially during acute intoxication. Learn the connection and how treatment reduces risk for people in Nepal.",
    "sections": [
      { "heading": "Why alcohol and drug use raise suicide risk", "body": "Alcohol and other substances lower inhibition, increase impulsivity, and impair judgement — a combination that can turn a passing suicidal thought into immediate action far more easily than would happen while sober. Substance use also worsens the low mood, hopelessness and sleep disruption that often accompany a mental health crisis in the first place, creating a cycle where drinking or drug use is used to cope with distress but ends up increasing both the distress and the risk of acting on it." },
      { "heading": "How Dr. Kharel approaches this", "body": "When alcohol or substance use is part of the picture alongside suicidal thoughts, I treat both together rather than waiting for one to resolve before addressing the other, since focusing on just one side usually leaves the underlying risk inadequately managed. I take any suicidal statement made while intoxicated exactly as seriously as one made while sober -- dismissing it as 'just the alcohol talking' is one of the more dangerous assumptions families and even patients themselves sometimes make. Where alcohol dependence is present, I always insist on a medically supervised approach to reducing use, since withdrawal itself can be a period of heightened risk." },
      { "heading": "Intoxication as a specific, acute risk window", "body": "Acute intoxication is recognised as a distinct, time-limited period of elevated suicide risk, separate from a person's underlying baseline risk — this is part of why suicide attempts are disproportionately common during or shortly after heavy drinking, including around festivals or other occasions with high alcohol use in Nepal. This is a genuine safety concern for families to be aware of, not a moral judgement about drinking: someone who would not act on suicidal thoughts while sober may be at real risk while intoxicated, particularly if they are also distressed and have access to a means of self-harm." },
      { "heading": "Alcohol withdrawal and suicide risk", "body": "Suicide risk can also rise during withdrawal from alcohol or certain other substances, when mood, sleep and anxiety are often at their worst and a person may feel they have lost their main way of coping with distress. This is one of several reasons that heavy, long-term alcohol use should not be stopped abruptly without medical guidance — a supervised, medically managed withdrawal is both physically safer and allows mental health risk to be monitored and managed properly." },
      { "heading": "When substance use and depression occur together", "body": "Depression and substance use disorders frequently occur together, and each can worsen the other — someone may drink to numb depressive symptoms, while the substance use itself deepens the depression and increases impulsivity. Effective treatment addresses both conditions together rather than treating one and ignoring the other, since focusing only on the substance use without treating an underlying depression, or vice versa, tends to produce poorer outcomes and leaves suicide risk inadequately addressed." },
      { "heading": "Warning signs to watch for", "body": "Beyond the general warning signs described in our suicide warning signs guide, be particularly attentive to increased or unusual drinking, especially drinking alone or drinking specifically to cope with distress; talk of hopelessness that emerges or intensifies during or after drinking; and any suicidal statement made while intoxicated, which should be taken exactly as seriously as one made while sober, not dismissed as simply the alcohol talking." },
      { "heading": "Reducing risk during a high-risk drinking period", "body": "If someone you are concerned about is drinking heavily during a difficult period, avoid leaving them alone while intoxicated if they have expressed any suicidal thoughts, and remove or secure access to medication, sharp objects or other means during this time, since judgement and impulse control are both impaired. Encourage them to speak with a professional about both the substance use and the underlying distress once they are sober, rather than waiting for the drinking to resolve on its own first." },
      { "heading": "Getting treatment for both conditions", "body": "Treatment typically combines addressing the substance use — through counselling, structured relapse prevention, and, where alcohol dependence is present, a properly supervised approach to reducing use — alongside treatment of any underlying depression, anxiety or other condition contributing to distress. Recovery from both is realistic with consistent treatment, and asking for help with either one is a reasonable, safe first step even if the other has not yet been addressed." },
      { "heading": "सहयोग उपलब्ध छ", "body": "रक्सी वा लागूपदार्थको सेवनले आत्महत्याको जोखिम बढाउन सक्छ, विशेष गरी लागूपदार्थको प्रभावमा रहेको बेला। यदि तपाईं वा तपाईंको नजिकको कोही यस्तो अवस्थाबाट गुज्रिरहनुभएको छ भने, सहयोग खोज्नुहोस्। तत्काल जोखिम भएमा राष्ट्रिय आत्महत्या रोकथाम हेल्पलाइन 1166 मा सम्पर्क गर्नुहोस् वा नजिकको अस्पताल जानुहोस्।" }
    ]
  },
  {
    "slug": "mental-health-myths-and-facts-nepal",
    "faqs": [
      {"question": "Is mental illness caused by black magic or curses?", "answer": "No. Mental illness arises from a combination of biological, psychological and social factors. Believing otherwise often delays effective treatment."},
      {"question": "Does seeing a psychiatrist mean you are crazy?", "answer": "No. Most people who see a psychiatrist are dealing with ordinary difficulties such as persistent worry, low mood, sleep problems or stress, not a severe disabling illness."},
      {"question": "Do children and teenagers get depression and anxiety?", "answer": "Yes. Children and adolescents can have clinically significant depression and anxiety, not just temporary moodiness. Persistent sadness or loss of interest should be assessed."},
      {"question": "Will I be on psychiatric medication forever?", "answer": "Not necessarily. Many conditions are treated for a defined period, and the length depends on the condition, severity and response. A psychiatrist reviews this regularly."},
    ],
    "title": "Mental Health Myths and Facts in Nepal: What's True and What's Not | मानसिक स्वास्थ्य सम्बन्धी भ्रम र तथ्य",
    "category": "Mental Wellness",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Common misconceptions about mental illness in Nepal — from black magic beliefs to weak willpower and medication myths — separated from the facts, by Dr. Kushal Kharel.",
    "sections": [
      { "heading": "Myth: Mental illness is caused by black magic, curses or angry spirits", "body": "This belief remains common in parts of Nepal, and it often delays people from seeking effective treatment while they instead consult faith healers or perform rituals first. Fact: mental illness arises from a combination of biological factors (genetics, brain chemistry), psychological factors (personality, coping style, past experiences) and social factors (stress, relationships, life circumstances) — not spiritual punishment or possession. Respecting a family's faith and cultural practices does not mean ignoring medical care; many people in Nepal combine spiritual or religious support with psychiatric treatment, and there is no conflict between the two when a person's safety and recovery come first." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient or family arrives having already tried a faith healer or ritual first, I don't dismiss that as wrong -- I simply explain plainly what's actually happening biologically and psychologically, and I make clear that respecting a family's faith doesn't mean choosing between spiritual support and medical care. I take time to correct specific misunderstandings I hear often in consultations, like the idea that psychiatric medication changes who someone fundamentally is, since these beliefs are usually what's been delaying treatment for months or years. My goal in that first conversation is simply to replace fear with a clear, honest understanding of what's actually going on." },
      { "heading": "Myth: Only weak-minded people develop mental illness", "body": "Fact: mental illness is not a character flaw or a sign of weak willpower. Conditions such as depression, anxiety and bipolar disorder involve measurable changes in brain chemistry and function, and they affect people across every profession, education level and personality type, including those who appear strong, capable and successful to others. Judging someone's strength by whether they develop a mental health condition is like judging their strength by whether they develop diabetes or high blood pressure — it misunderstands what these conditions actually are." },
      { "heading": "Myth: Seeing a psychiatrist or therapist means you are “crazy”", "body": "Fact: most people who see a psychiatrist are not experiencing a severe, disabling illness — they are dealing with ordinary human difficulties such as persistent worry, low mood, sleep problems, relationship stress or difficulty coping with a major life change, and they continue to work, study and care for their families throughout treatment. Psychiatric care exists on a spectrum, from a single consultation for a stressful period to ongoing treatment for a more significant condition, in the same way general medical care ranges from a check-up to management of a chronic illness." },
      { "heading": "Myth: Children and teenagers don't really get depression or anxiety, it's just a phase", "body": "Fact: children and adolescents can and do experience clinically significant depression, anxiety and other mental health conditions, not only temporary moodiness. While some emotional ups and downs are a normal part of growing up, persistent sadness, loss of interest, withdrawal, sleep or appetite changes, or a drop in school performance lasting more than two weeks deserve attention rather than being dismissed as “a phase.” Taking a young person's distress seriously early tends to lead to a better outcome than waiting to see if they grow out of it." },
      { "heading": "Myth: Once you start psychiatric medication, you'll be on it forever and it will change your personality", "body": "Fact: many psychiatric conditions are treated for a defined period rather than indefinitely, and treatment length depends on the specific condition, its severity and how a person responds, which a psychiatrist reviews regularly rather than deciding once and never revisiting. Psychiatric medication is designed to target specific symptoms — such as low mood, excessive anxiety or disorganised thinking — not to change who someone fundamentally is; when medication is working well, people typically describe feeling more like themselves, not less, because symptoms that were interfering with their usual personality and functioning have eased." },
      { "heading": "Myth: Talking to a therapist is no different from talking to a friend or family member", "body": "Fact: supportive relationships with family and friends are valuable and complement professional care, but they are not a substitute for it. A trained therapist or psychiatrist brings structured, evidence-based techniques, an outside perspective free from the relationship dynamics involved with people close to you, and strict confidentiality, which together allow for a kind of honest exploration that can be difficult to have with someone you will see at the next family gathering or workplace meeting." },
      { "heading": "Myth: If someone looks fine on the outside, they don't have a real mental health problem", "body": "Fact: many people with depression, anxiety or other conditions continue to work, smile in public, meet family obligations and appear entirely functional, while privately struggling a great deal — sometimes described as high-functioning depression or anxiety. Appearing to cope is not the same as being well, and this gap is one reason severe distress can go unnoticed by others for a long time. Taking a person's own account of their internal experience seriously, rather than relying only on how they appear from the outside, is an important part of recognising when someone needs support." },
      { "heading": "भ्रम हैन, तथ्यमा आधारित बुझाइ", "body": "मानसिक स्वास्थ्यसम्बन्धी गलत धारणाले धेरै मानिसलाई समयमै उपचार लिनबाट रोक्छ। मानसिक रोग कमजोरी, भूतप्रेत वा श्रापको परिणाम होइन — यो जैविक, मानसिक र सामाजिक कारणहरूको जटिल संयोजनबाट हुन्छ, र यो उपचारयोग्य छ। यदि तपाईं वा तपाईंको परिवारको कोही सदस्य यस्तो समस्याबाट गुज्रिरहनुभएको छ भने, चिकित्सकीय सल्लाह लिन नहिचकिचाउनुहोस्।" }
    ]
  },
  {
    "slug": "nutrition-diet-mental-health-nepal",
    "faqs": [
      {"question": "Can diet affect mood and anxiety?", "answer": "Yes. The gut and brain communicate constantly, and meal patterns, blood sugar swings, caffeine, alcohol and nutrient deficiencies can affect mood, energy and anxiety."},
      {"question": "Which nutrients are linked to mood?", "answer": "Omega-3 fatty acids, vitamin D, B12, iron and folate. Deficiencies in iron, B12 and vitamin D are common in Nepal and can mimic or worsen depressive symptoms, and can be checked with a blood test."},
      {"question": "What dietary changes can help?", "answer": "Eat three regular meals, include protein at each meal, add omega-3 sources a few times a week where accessible, get daily sunlight, and limit caffeine, tea and alcohol, particularly if you have anxiety or poor sleep. These are a support, not a cure."},
      {"question": "When is diet not enough?", "answer": "If low mood, anxiety, poor concentration or fatigue persist despite good nutrition, sleep and routine, or are moderate to severe, a psychiatric assessment is the next step."},
    ],
    "title": "Nutrition, Diet and Mental Health: What You Eat and How You Feel | खानपान र मानसिक स्वास्थ्य",
    "category": "Wellness",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "How diet, blood sugar, gut health and specific nutrients like omega-3, vitamin D and iron relate to mood, anxiety and energy — practical, evidence-based guidance for Nepal.",
    "sections": [
      { "heading": "The gut-brain connection: why what you eat affects how you feel", "body": "The digestive system and the brain communicate constantly through what researchers call the gut-brain axis, involving nerve signals, hormones and the trillions of bacteria living in the gut, some of which produce chemicals that influence mood and stress regulation. This is part of why digestive symptoms so often accompany anxiety and depression, and why a generally poor diet — highly processed food, very irregular meals, excess sugar — is associated with a higher risk of low mood and anxiety in population studies, even though diet alone rarely explains a mental health condition on its own." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient describes fatigue, low mood or poor concentration, I ask about diet and, where it's relevant, order simple blood tests for iron, B12 or vitamin D deficiency, since these are common in Nepal and can closely mimic or worsen depressive symptoms. I treat any genuine deficiency directly, and I suggest practical, sustainable dietary changes -- regular meals, less reliance on caffeine late in the day -- as a reasonable support alongside treatment. I'm clear with patients that diet alone rarely resolves a moderate to severe psychiatric condition, so I don't let this replace therapy or medication when those are actually needed." },
      { "heading": "Blood sugar swings, irritability and energy crashes", "body": "Skipping meals or eating mostly refined carbohydrates and sugar can cause blood sugar to rise quickly and then drop sharply, and this crash commonly produces irritability, shakiness, difficulty concentrating and a sudden low mood that can be mistaken for a purely psychological symptom. Eating regular meals with protein, fibre and slower-digesting carbohydrates helps keep blood sugar steadier through the day, which in turn supports steadier mood and concentration, particularly for people already managing anxiety or depression." },
      { "heading": "Nutrients linked to mood: omega-3s, vitamin D, B12, iron and folate", "body": "Several specific nutrients have reasonably strong evidence linking deficiency to mood and cognitive symptoms. Omega-3 fatty acids, found in fatty fish and, to a lesser extent, walnuts and flaxseed, support brain cell structure and have shown modest benefit for depression in some studies. Vitamin D deficiency, common in people who spend most of the day indoors, has been associated with low mood. Vitamin B12 and folate deficiencies can cause fatigue, low mood and, in more severe cases, cognitive changes, while iron-deficiency anaemia — common among Nepali women in particular — commonly causes fatigue, irritability and poor concentration that can closely resemble depression. A simple blood test can check for these deficiencies, and correcting a genuine deficiency is a reasonable, low-risk step alongside other treatment." },
      { "heading": "Common nutritional gaps in a typical Nepali diet", "body": "A traditional dal-bhat-tarkari diet is generally balanced, but several common patterns can leave gaps relevant to mood and energy: limited oily fish intake in many inland areas reduces omega-3 intake; long hours spent indoors for work or study, combined with limited dietary vitamin D sources, can lead to low vitamin D; and diets low in iron-rich foods or vitamin C, which helps iron absorption, can contribute to iron-deficiency anaemia, particularly in women. None of these gaps alone explain a psychiatric condition, but addressing them is a reasonable, evidence-supported part of a broader care plan." },
      { "heading": "Caffeine, tea and alcohol: how they interact with anxiety and sleep", "body": "Caffeine, including in tea, coffee and some soft drinks, can worsen physical symptoms of anxiety such as a racing heart, jitteriness and difficulty falling asleep, particularly in people who are sensitive to it or who already have an anxiety disorder — reducing intake, especially in the afternoon and evening, is a simple, low-cost change worth trying. Alcohol may feel relaxing in the short term but disrupts sleep architecture and, over time, can worsen anxiety and depression, which is discussed in more detail in our guide to alcohol, substance use and suicide risk." },
      { "heading": "Practical dietary changes — a support, not a cure", "body": "Reasonable, sustainable changes include eating three regular meals rather than skipping them, including a source of protein at each meal, adding oily fish or a plant-based omega-3 source a few times a week where accessible and affordable, getting some daily sunlight exposure where practical, and moderating caffeine, sugar and alcohol intake. These changes support overall wellbeing and can meaningfully help mild symptoms or general resilience, but they are not a substitute for treatment of a diagnosed psychiatric condition, and no dietary change should replace prescribed medication or therapy without discussing it with your treating clinician." },
      { "heading": "When diet alone is not enough", "body": "If low mood, anxiety, poor concentration or fatigue persist despite reasonably good nutrition, sleep and routine, or if symptoms are moderate to severe, a psychiatric assessment is the appropriate next step rather than continuing to adjust diet alone. A clinician can also check for a specific nutritional deficiency or medical cause, such as thyroid dysfunction or anaemia, that may be contributing to symptoms alongside any psychiatric diagnosis." },
      { "heading": "खानपान र मानसिक स्वास्थ्यबारे छोटो जानकारी", "body": "नियमित खाना खानु, प्रशोधित खाद्य र चिनी कम गर्नु, र फलफूल तथा सागसब्जी बढी खानुले मुड र ऊर्जा राम्रो राख्न मद्दत गर्छ। भिटामिन डी, आइरन र भिटामिन बी१२ को कमीले पनि थकान र उदासी जस्तो देखिने लक्षण दिन सक्छ, जुन रगत जाँचबाट पत्ता लगाउन सकिन्छ। तर खानपानमा सुधारले मात्र गम्भीर मानसिक समस्या निको हुँदैन — लक्षण लामो समयसम्म रहेमा मनोचिकित्सकसँग सल्लाह लिनुहोस्।" }
    ]
  },
  {
    "slug": "sexual-health-performance-anxiety-intimacy-nepal",
    "faqs": [
      {"question": "Are sexual difficulties common?", "answer": "Yes, far more common than the silence around the topic suggests, and psychological factors are involved in many cases."},
      {"question": "What is performance anxiety?", "answer": "A cycle in which worry about sexual performance itself interferes with relaxing enough for the body to respond, which feeds more worry."},
      {"question": "Can depression, anxiety or psychiatric medication affect sexual function?", "answer": "Yes. Depression and anxiety can reduce desire and satisfaction, and some medications, particularly some SSRIs, can affect desire, arousal or climax. Never stop a medicine on your own; discuss it with your doctor."},
      {"question": "What does a psychiatric assessment for sexual difficulties involve?", "answer": "A private, non-judgemental discussion of the difficulty, its duration, current mood and anxiety, relationship context, physical health and current medications."},
    ],
    "title": "Sexual Health and Performance Anxiety: When to See a Psychiatrist | यौन स्वास्थ्य र मानसिक कारण",
    "category": "Sexual Health",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Performance anxiety, low sexual desire and psychological causes of sexual difficulties are common and treatable. Learn how confidential psychiatric care can help in Nepal.",
    "sections": [
      { "heading": "Sexual difficulties are common, and often have a psychological component", "body": "Sexual difficulties — including low desire, difficulty with arousal, performance concerns and reduced satisfaction — are far more common than the silence around the topic suggests, and psychological factors are involved in a large proportion of cases, either as the primary cause or alongside a physical one. Anxiety, depression, stress, relationship difficulties and past experiences can all affect sexual function, and in many cases these difficulties respond well to treatment once they are actually discussed with a clinician rather than avoided out of embarrassment." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient raises a sexual health concern, often hesitantly after building up to it, I treat the conversation with exactly the same clinical seriousness and confidentiality as any other consultation, since I know how much silence and shame usually surrounds this topic here. I ask specifically whether a medication I've prescribed, particularly certain antidepressants, might be contributing, since this is often fixable by adjusting the dose or switching medication rather than something the patient has to just tolerate. Where anxiety, depression or relationship stress is the main driver, I address that directly rather than treating the sexual difficulty as a separate, isolated problem." },
      { "heading": "Performance anxiety: when fear of the problem becomes the problem", "body": "Performance anxiety describes a cycle in which worry about sexual performance — fear of not being able to get or maintain an erection, finishing too quickly, or not satisfying a partner — itself interferes with the ability to relax enough for the body to respond normally, which then reinforces the original fear the next time. This cycle can affect people at any age and is not necessarily connected to any underlying physical problem; it often responds well to a combination of psychoeducation, anxiety-focused therapy techniques and, where a specific condition such as premature ejaculation is also present, targeted treatment as described in our dedicated guide to premature ejaculation." },
      { "heading": "Low sexual desire: when it's psychological rather than purely physical", "body": "A reduced interest in sex can result from depression, chronic stress, anxiety, relationship conflict, certain medications (including some antidepressants), hormonal factors, or a combination of these, and distinguishing between them is an important part of assessment rather than assuming a single cause. Low desire that develops alongside other symptoms of depression or anxiety, or that appeared after starting a new medication, points toward a different approach than low desire linked mainly to relationship or stress factors, which is why a proper assessment matters more than guessing at the cause." },
      { "heading": "How depression, anxiety and psychiatric medication can each affect sexual function", "body": "Depression and anxiety themselves commonly reduce sexual desire and satisfaction, independent of any medication, as part of the broader loss of interest and physical tension these conditions can cause. Certain psychiatric medications, particularly some SSRIs, can also cause sexual side effects such as reduced desire or delayed orgasm in some people. If this occurs, it is worth raising directly with the prescribing psychiatrist rather than silently stopping medication or tolerating a side effect that is affecting quality of life, since options such as adjusting the dose, switching to a different medication, or timing strategies can often help." },
      { "heading": "Relationship and communication factors", "body": "Sexual difficulties frequently exist alongside relationship stress, whether as a cause, a consequence, or both, and unspoken resentment, poor communication or unaddressed conflict can affect intimacy even when there is no clear physical or psychiatric cause. Couples counselling, alongside individual treatment where appropriate, can help address these relational factors directly; our guide to couple and relationship counselling in Nepal covers this in more detail." },
      { "heading": "Cultural silence and stigma around sexual health in Nepal", "body": "Sexual health remains a difficult topic to discuss openly in much of Nepali society, which means many people carry sexual difficulties privately for years, sometimes avoiding relationships or marriage decisions because of unaddressed anxiety, rather than seeking a confidential clinical assessment. This silence does not reflect how common these concerns actually are in clinical practice, and a psychiatric consultation for a sexual health concern is treated with the same confidentiality and clinical seriousness as any other consultation." },
      { "heading": "What a psychiatric assessment for sexual difficulties involves", "body": "An assessment typically includes a private, non-judgemental discussion of the specific difficulty, its duration and pattern, current mood and anxiety levels, relationship context, physical health, and any current medications, since several of these commonly interact. Where a physical cause is possible, a referral for relevant medical investigation may be recommended alongside psychiatric care. Treatment is individualised and may include psychoeducation, anxiety-focused therapy techniques, couples work, medication review, or a combination, depending on what the assessment identifies." },
      { "heading": "गोप्य र सम्मानजनक उपचार उपलब्ध छ", "body": "यौन स्वास्थ्यसम्बन्धी समस्या साझा गर्न धेरैलाई अप्ठ्यारो लाग्न सक्छ, तर यी समस्या धेरै सामान्य र उपचारयोग्य हुन्छन्। चिन्ता, डिप्रेसन, सम्बन्धमा तनाव वा औषधिको असरले पनि यौन समस्या ल्याउन सक्छ। डा. कुशल खरेलको क्लिनिकमा यस्ता समस्याबारे पूर्ण गोपनीयताका साथ परामर्श उपलब्ध छ।" }
    ]
  },
  {
    "slug": "helping-your-child-everyday-mental-wellbeing-nepal",
    "faqs": [
      {"question": "How can parents support a child's mental wellbeing day to day?", "answer": "Listen without immediately lecturing, help children name their feelings, protect sleep even during exams, keep predictable routines and screen boundaries, and model healthy coping yourself."},
      {"question": "Why does naming feelings matter for children?", "answer": "Many children struggle to describe feelings beyond 'fine' or 'bad', which makes it harder to process difficult emotions or ask for help. Naming feelings out loud in everyday moments builds that vocabulary."},
      {"question": "How should parents balance academic pressure with rest?", "answer": "Ambition for a child's future is a loving instinct, but consistently putting study ahead of sleep, play and rest is associated with higher rates of anxiety and burnout in children."},
      {"question": "When is everyday support not enough?", "answer": "When a child shows persistent low mood, marked anxiety, behaviour change, withdrawal, or sleep or appetite disruption lasting more than two weeks. A professional assessment is advised."},
    ],
    "title": "Everyday Ways to Support Your Child's Mental Wellbeing in Nepal | बालबालिकाको दैनिक मानसिक स्वास्थ्य स्याहार",
    "category": "Parenting",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Practical, everyday habits — not just crisis response — that help build emotional resilience and wellbeing in Nepali children and teenagers, from a psychiatrist's perspective.",
    "sections": [
      { "heading": "Wellbeing is built in ordinary moments, not only handled during a crisis", "body": "Much of the available guidance for parents focuses on recognising warning signs of a crisis, which matters, but day-to-day emotional wellbeing is built gradually through ordinary interactions — how a difficult day is talked about at dinner, how a mistake is responded to, how often a child feels genuinely listened to. These everyday habits do not prevent every mental health difficulty, but they build a foundation of trust and emotional skill that makes it more likely a child will come to a parent when something is genuinely wrong, and more likely they will cope well with ordinary stress." },
      { "heading": "How Dr. Kharel approaches this", "body": "When parents ask me how to support their child's mental wellbeing day to day, not just during a crisis, I talk about small, ordinary habits -- listening without immediately lecturing, naming feelings out loud, protecting sleep even during exam periods -- rather than only reviewing warning signs to watch for. I'm honest with families that consistently prioritising study time over rest and unstructured play tends to increase anxiety rather than improve outcomes, even though the intention behind it is loving. Where these everyday habits aren't enough -- persistent low mood, marked anxiety or withdrawal lasting more than two weeks -- I encourage an assessment early rather than waiting to see if a child grows out of it." },
      { "heading": "Helping children build an emotional vocabulary", "body": "Many children, and plenty of adults, struggle to describe what they are feeling beyond “fine” or “bad,” which makes it harder for them to process difficult emotions or ask for help. Naming feelings out loud in everyday moments — for example, gently observing that it looks like they're feeling frustrated that a game didn't go their way — models a vocabulary children gradually adopt themselves, and helps them learn that emotions have names, are temporary, and do not need to be hidden or immediately fixed." },
      { "heading": "Listening without immediately fixing or lecturing", "body": "When a child shares something difficult, the instinct to jump straight to advice, a lecture about what they should have done, or a solution can unintentionally teach them that sharing feelings leads to being corrected rather than understood, which makes them less likely to open up next time. Simply listening, reflecting back what you heard, and asking what kind of support they want — a solution, or just someone to listen — before offering advice tends to keep communication open over the years, even though it can feel counterintuitive in the moment." },
      { "heading": "Balancing academic pressure with rest and play", "body": "Academic achievement matters in Nepali families, and ambition for a child's future is a reasonable, loving instinct, but consistently prioritising study time over sleep, unstructured play and rest is associated with higher rates of anxiety and burnout in children and adolescents, not better long-term outcomes. Protecting some daily unstructured time, ensuring adequate sleep even during exam periods, and occasionally naming pressure directly — reassuring a child that their worth is not only about their marks, even while exams matter — can meaningfully reduce a child's baseline stress without lowering genuine expectations." },
      { "heading": "Modelling healthy coping as a parent", "body": "Children absorb far more from watching how the adults around them handle stress, disappointment and conflict than from being told how they should handle it themselves. A parent who can openly name that they are feeling stressed and are going to take a short walk before dinner teaches a coping strategy more effectively than any lecture, while a household where distress is either hidden entirely or expressed only through anger teaches children to do the same." },
      { "heading": "Routine, sleep and screen boundaries that support mood", "body": "Predictable routines around meals, sleep and homework give children a sense of stability that supports emotional regulation, particularly for younger children and those prone to anxiety. Consistent, adequate sleep is one of the most protective factors for mood in children and teenagers, and is worth protecting even when it means adjusting screen time, tuition schedules or evening activities. Clear, calmly enforced screen boundaries — rather than sudden restriction during a conflict — tend to work better and cause less resentment over time." },
      { "heading": "When everyday support isn't enough", "body": "These everyday habits support wellbeing but are not a substitute for professional help when a child shows persistent low mood, marked anxiety, behaviour change, withdrawal, sleep or appetite disruption lasting more than two weeks, or any signs described in our guide to youth suicide prevention for parents and teachers. Seeking an assessment early, rather than waiting to see if things improve on their own, generally leads to a better outcome and does not mean a parent has failed — it means they noticed and acted." },
      { "heading": "अभिभावकका लागि दैनिक अभ्यास", "body": "बच्चाको मानसिक स्वास्थ्य केवल संकटको बेला मात्र होइन, दैनिक साना-साना व्यवहारबाट पनि बन्छ। बच्चाको भावना सुन्ने, दबाब कम गर्ने र आफैं शान्त रहने अभ्यास देखाउनुले बच्चालाई भावनात्मक रूपमा बलियो बनाउन मद्दत गर्छ। यदि बच्चामा निरन्तर उदासी, एक्लोपन वा व्यवहारमा ठूलो परिवर्तन देखियो भने, समयमै मनोचिकित्सकसँग सल्लाह लिनुहोस्।" }
    ]
  },
  {
    "slug": "therapy-vs-medication-which-is-right-nepal",
    "faqs": [
      {"question": "Is therapy or medication better?", "answer": "There is no single answer. It depends on the condition, its severity, your preference, past response and practical factors such as time and cost."},
      {"question": "When is therapy alone often enough?", "answer": "For mild to moderate anxiety, mild depression, adjustment difficulties after a stressful event and many relationship or behavioural concerns, structured therapy such as CBT is often effective without medication."},
      {"question": "When is medication usually recommended?", "answer": "For moderate to severe depression, significantly impairing anxiety disorders, bipolar disorder, psychosis, and when symptoms are too severe to engage with therapy."},
      {"question": "Does combining therapy and medication work better?", "answer": "For many moderate to severe conditions, research shows the combination gives better outcomes than either alone, because medication can lower symptom intensity enough to engage with therapy."},
    ],
    "title": "Therapy vs. Medication: Which Is Right for You? | थेरापी कि औषधि?",
    "category": "Therapy",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "Therapy, medication or both? A clear, practical guide to how psychiatrists in Nepal decide between psychotherapy and medication for anxiety, depression and other conditions.",
    "sections": [
      { "heading": "There isn't a single right answer — it depends on the person and the condition", "body": "One of the most common questions in a first psychiatric consultation is whether therapy or medication is the “better” option, but the honest answer is that this depends on the specific condition, its severity, personal preference, past treatment response, and practical factors such as time and cost — not a fixed rule that applies to everyone. A good psychiatric assessment considers all of these factors together rather than defaulting automatically to one approach." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient asks me directly whether they need therapy or medication, I explain that this depends on the specific condition, its severity, their own preference, and practical factors like time and cost -- not a fixed rule I apply to everyone. For milder anxiety or depression, I'm often glad to start with structured therapy alone; for moderate to severe symptoms, I usually recommend combining medication with therapy, since in my experience this tends to work better than either alone. Whichever we start with, I explain my reasoning clearly enough that the patient understands it, and I revisit the decision at follow-up rather than treating it as final." },
      { "heading": "When therapy alone is often enough", "body": "For mild to moderate anxiety, mild depression, adjustment difficulties following a stressful life event, and many relationship or behavioural concerns, structured therapy such as cognitive behavioural therapy (CBT) is often effective on its own, without medication. Therapy works by directly changing unhelpful thought patterns, behaviours or coping strategies, and its effects tend to be durable once skills are learned, which is one reason it is often tried first for milder presentations." },
      { "heading": "When medication is usually recommended", "body": "Medication is more strongly indicated for moderate to severe depression, significant anxiety disorders that are substantially impairing daily life, bipolar disorder, psychosis, and situations where symptoms are severe enough that a person cannot easily engage with therapy until symptoms are partly stabilised — for example, when concentration or motivation is too impaired to attend or benefit from sessions. In these situations, medication is not a lesser option than therapy; it is often what makes recovery and full engagement with other treatment possible." },
      { "heading": "Why combined treatment often works best for moderate-to-severe conditions", "body": "For many moderate to severe conditions, research consistently shows that combining medication with therapy produces better outcomes than either alone — medication can reduce symptom intensity enough for a person to engage meaningfully with therapy, while therapy addresses patterns and skills that medication alone does not change. This is why a psychiatrist may recommend both together for more significant presentations, reviewing over time whether one, both, or a change in approach is needed." },
      { "heading": "Common concerns about medication, addressed", "body": "Concerns about dependency, personality change, needing medication forever, and side effects are common and worth discussing openly with a prescribing psychiatrist rather than avoiding medication based on assumption or hearsay. Most psychiatric medications used for depression and anxiety are not addictive in the way people fear, doses and duration are individualised and reviewed regularly, and many people are eventually able to safely taper off medication under medical guidance once they have been well for a sustained period — though this decision should always be made together with the treating psychiatrist, not independently." },
      { "heading": "Common concerns about therapy, addressed", "body": "Concerns about therapy often include cost, time commitment, discomfort discussing personal matters with a stranger, or scepticism about whether “just talking” can really help a genuine medical-feeling problem. Structured therapies such as CBT are time-limited, skills-based and have a substantial evidence base for many conditions; they are not the same as unstructured venting, and most people find the relationship becomes more comfortable within the first few sessions as trust builds." },
      { "heading": "How a psychiatrist in Nepal decides with you, not for you", "body": "A thorough first assessment covers current symptoms, their severity and duration, past treatment history, personal preference, practical constraints such as availability for regular sessions, and any safety concerns, and the resulting recommendation should be explained clearly enough that you understand the reasoning, not simply handed to you as a decision already made. You are entitled to ask why a particular approach is being recommended, what the alternatives are, and to revisit the plan at follow-up if it does not feel like the right fit." },
      { "heading": "थेरापी वा औषधि: कुन उपयुक्त हो?", "body": "थेरापी र औषधि दुवैका आ-आफ्नै फाइदा छन्, र कुन उपयुक्त हुन्छ भन्ने कुरा समस्याको गम्भीरता र व्यक्तिको अवस्थामा भर पर्छ। हल्का समस्यामा प्रायः थेरापी मात्रैले पुग्छ, जबकि गम्भीर समस्यामा औषधि र थेरापी सँगै प्रयोग गर्दा राम्रो नतिजा आउँछ। यो निर्णय मनोचिकित्सकसँग छलफल गरेर मात्र लिनुहोस्।" }
    ]
  },
  {
    "slug": "mental-health-insurance-coverage-nepal",
    "faqs": [
      {"question": "Does health insurance cover psychiatric treatment in Nepal?", "answer": "Coverage exists but is inconsistent. Nepal's National Social Health Insurance scheme nominally includes mental health care, but in practice not every hospital or clinic provides it, and private policies may not cover mental health treatment fully."},
      {"question": "What is more commonly covered by insurance?", "answer": "Inpatient psychiatric admission for a severe crisis is more likely to be covered, and some policies include a limited number of outpatient consultations. Ongoing follow-up, psychotherapy and counselling are less often covered."},
      {"question": "What should I ask my insurer before starting treatment?", "answer": "Whether outpatient psychiatric consultations are covered and at which facilities, whether psychotherapy is included and how many sessions a year, and whether prescribed psychiatric medication is covered."},
      {"question": "What are the options if insurance does not cover enough?", "answer": "Government hospitals generally offer psychiatric services at lower cost, usually with longer waits, and some helplines and NGO programmes offer free or low-cost support. Ask a clinic about fees and likely follow-up frequency upfront."},
    ],
    "title": "Does Health Insurance Cover Psychiatric Treatment in Nepal? | बीमाले मानसिक उपचार धान्छ कि धान्दैन?",
    "category": "Getting Treatment",
    "language": "Bilingual",
    "sourceFile": "generated",
    "description": "What Nepali health insurance typically covers — and doesn't — for psychiatric consultations, therapy and medication, and how to plan for the realistic cost of care.",
    "sections": [
      { "heading": "The short answer: coverage exists but is inconsistent", "body": "Nepal's National Social Health Insurance (NSHI) scheme, run by the Health Insurance Board, nominally includes mental health care as part of its non-communicable disease benefit package, and enrolment has expanded significantly across the country in recent years. In practice, however, service availability varies a great deal — a national health facility survey found that only about a quarter of health facilities in Nepal actually offer mental health treatment services, so what is covered on paper and what is realistically accessible through a given policy or nearby facility can differ. Private health insurance policies in Nepal have historically offered limited or inconsistent coverage for psychiatric consultations, therapy and psychiatric medication specifically, so it should never be assumed that a general private policy covers mental health care the same way it covers other medical conditions." },
      { "heading": "How Dr. Kharel approaches this", "body": "When a patient is worried about the cost of ongoing treatment, I'd rather they raise it directly at the first appointment than quietly stop coming later -- many treatment plans can be adjusted within clinical limits to fit a realistic budget, whether that means spacing out follow-up visits or being upfront about what's essential versus optional. I explain consultation fees and likely medication costs clearly before treatment begins, so there are no surprises partway through. Where insurance coverage falls short, I'm glad to point patients toward government hospital services or helplines as additional options rather than letting cost be a reason to go without any care at all." },
      { "heading": "What is more commonly covered vs. what usually isn't", "body": "Where mental health coverage exists, it is more likely to include inpatient psychiatric admission for a severe crisis and, under some policies, a limited number of outpatient consultations, while ongoing outpatient psychiatric follow-up, psychotherapy or counselling sessions, and long-term psychiatric medication are less consistently covered and more often paid out of pocket. This pattern is not unique to Nepal — many health systems historically cover mental health less comprehensively than physical health — but it means cost planning matters more for mental health care than patients often expect going in." },
      { "heading": "Government and employer-provided health schemes", "body": "If you are enrolled in Nepal's National Social Health Insurance scheme, or covered through a government or large employer's group health scheme, it is worth checking directly, rather than assuming, whether psychiatric consultation, therapy and medication are included in your specific benefit package and which facilities are recognised providers under your plan, since this varies. Employer-provided schemes in Nepal vary widely in what they cover, and HR or the scheme administrator can usually clarify this before you begin treatment." },
      { "heading": "Questions to ask your insurance provider before starting treatment", "body": "Before your first appointment, it is worth confirming: whether outpatient psychiatric consultations are covered and at what facilities; whether psychotherapy or counselling sessions are included, and if so, how many per year; whether prescribed psychiatric medication is covered, and whether specific medications require pre-authorisation; and whether a referral or diagnosis code is required for a claim to be accepted. Asking these questions directly, in writing where possible, avoids an unpleasant surprise after treatment has already begun." },
      { "heading": "Planning for out-of-pocket costs", "body": "Given inconsistent coverage, many people in Nepal pay for psychiatric consultations and medication directly rather than through insurance, and it is reasonable to ask a clinic upfront about consultation fees, typical follow-up frequency, and approximate medication costs so you can plan realistically rather than being caught off guard partway through treatment. Being upfront with your psychiatrist about cost constraints is also reasonable — many treatment plans can be adjusted, within clinical limits, to work within a person's realistic budget." },
      { "heading": "Free and low-cost options if insurance doesn't cover enough", "body": "If insurance coverage falls short, government hospitals generally offer psychiatric services at lower cost than private clinics, typically with longer waiting times, and a number of helplines and NGO-run programmes provide free or low-cost support as well — these are covered in more detail in our guide to free and low-cost mental health services in Nepal. Cost should never be a reason to go without any support at all when free and lower-cost options exist alongside private care." },
      { "heading": "बीमा र उपचारको लागत", "body": "नेपालमा राष्ट्रिय सामाजिक स्वास्थ्य बीमा कार्यक्रमले मानसिक स्वास्थ्य सेवालाई सैद्धान्तिक रूपमा समेटे पनि, व्यवहारमा सबै अस्पताल वा क्लिनिकमा यो सेवा उपलब्ध नहुन सक्छ। निजी बीमाले पनि मानसिक उपचार पूर्ण रूपमा नसमेट्न सक्छ, त्यसैले उपचार सुरु गर्नुअघि आफ्नो बीमा कम्पनीसँग स्पष्ट रूपमा बुझ्नुहोस्। यदि बीमाले पर्याप्त नसमेटे पनि, सरकारी अस्पताल र नि:शुल्क हेल्पलाइनहरू विकल्पका रूपमा उपलब्ध छन्।" }
    ]
  },
  {
    "slug": "panic-attack-nepali-guide",
    "title": "Panic Attack (आतंक दौरा): कारण, लक्षण र उपचार",
    "category": "Anxiety Treatment",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "प्यानिक अट्याक (आतंक दौरा) का लक्षण, कारण, र काठमाडौंमा उपचार कहाँ पाइन्छ भन्नेबारे विस्तृत नेपाली जानकारी।",
    "sections": [
      { "heading": "प्यानिक अट्याक (Panic Attack) भनेको के हो?", "body": "प्यानिक अट्याक भनेको अचानक आउने अत्यधिक डर वा त्रासको लहर हो, जुन प्रायः १० मिनेटभित्रै चरम बिन्दुमा पुग्छ। यसमा मुटु ढुकढुक हुनु, सास फेर्न गाह्रो हुनु, छाती कसिनु, पसिना आउनु, काम्नु, टाउको हल्का हुनु, र मर्न लाग्यो वा नियन्त्रण गुमाउन लाग्यो जस्तो डर लाग्नु समावेश हुन्छ। धेरैले यसलाई हृदयघात भइरहेको महसुस गर्छन् र आकस्मिक कक्षमा पुग्छन्, जहाँ शारीरिक जाँचमा केही नपाइएपछि मात्र यो प्यानिक अट्याक रहेछ भनेर थाहा हुन्छ।" },
      { "heading": "डा. खरेलले प्यानिक अट्याकको उपचार कसरी गर्नुहुन्छ", "body": "हृदयघात भएको जस्तो लागेर आकस्मिक कक्षसम्म पुगेका तर शारीरिक जाँचमा केही नपाइएका बिरामीलाई म पहिले यो प्यानिक अट्याक नै हो र यसले ज्यानलाई खतरा पुर्‍याउँदैन भनेर स्पष्ट रूपमा बुझाउँछु। त्यसपछि सास फेर्ने अभ्यास, ग्राउन्डिङ प्रविधि सिकाउँछु, र बारम्बार भइरहेको भए CBT तथा एक्सपोजर-आधारित थेरापी सुरु गर्छु। धेरैलाई डर र पन्साउने बानीको चक्र तोड्न समय लाग्छ, त्यसैले फलोअपमा बिस्तारै प्रगति नियाल्छु।" },
      { "heading": "प्यानिक अट्याक किन हुन्छ? (कारणहरू)", "body": "प्यानिक अट्याकको एउटै निश्चित कारण हुँदैन। तनाव, निद्राको कमी, अत्यधिक क्याफिन वा निकोटिन सेवन, ठूला जीवन परिवर्तन, अनुवांशिक जोखिम, र मस्तिष्कको खतरा पहिचान गर्ने प्रणाली अति संवेदनशील हुनु जस्ता कारकले भूमिका खेल्छन्। कहिलेकाहीं कुनै स्पष्ट ट्रिगर बिना नै प्यानिक अट्याक आउन सक्छ, जसले यसलाई थप डरलाग्दो बनाउँछ।" },
      { "heading": "प्यानिक अट्याक र हृदयघातमा फरक कसरी छुट्याउने?", "body": "प्यानिक अट्याकका लक्षण हृदयघातसँग धेरै मिल्दाजुल्दा हुन सक्छन्, त्यसैले पहिलोपटक भएमा वा नयाँ वा फरक खालको छाती दुखाइ भएमा तुरुन्त चिकित्सकीय जाँच गराउनु सुरक्षित हुन्छ। सामान्यतया प्यानिक अट्याकका लक्षण १०-२० मिनेटमा आफैं कम हुँदै जान्छन् र पटक-पटक दोहोरिन सक्छन्, जबकि हृदयघातको दुखाइ प्रायः पछाडि, बायाँ हात वा बङ्गारासम्म फैलिन सक्छ र आरामले कम हुँदैन। अन्योल भएमा जोखिम नलिई तुरुन्त अस्पताल जानुहोस्।" },
      { "heading": "प्यानिक अट्याक आउँदा तत्काल के गर्ने?", "body": "प्यानिक अट्याक भइरहेको बेला बिस्तारै र गहिरो सास फेर्ने प्रयास गर्नुहोस् (४ सेकेन्ड सास लिने, ४ सेकेन्ड रोक्ने, ६ सेकेन्ड छोड्ने), आफ्नो वरपरका ५ वटा वस्तु हेर्ने, ४ वटा आवाज सुन्ने जस्ता ग्राउन्डिङ प्रविधि प्रयोग गर्नुहोस्, र आफूलाई सम्झाउनुहोस् कि यो डरलाग्दो भए पनि जीवनलाई खतरा पुर्‍याउने अवस्था होइन र यो केही मिनेटमै कम हुनेछ। भाग्ने वा लड्ने प्रयास नगरी जहाँ छ त्यहीं बस्न सके राम्रो हुन्छ।" },
      { "heading": "प्यानिक अट्याकको उपचार र काठमाडौंमा कहाँ सम्पर्क गर्ने?", "body": "बारम्बार प्यानिक अट्याक आइरहेको छ भने यो प्यानिक डिसअर्डर हुन सक्छ, जसको उपचार सम्भव छ। CBT (Cognitive Behavioural Therapy) र विशेष गरी एक्सपोजर-आधारित थेरापीले धेरैलाई सुधार गर्न मद्दत गर्छ, र आवश्यक परेमा औषधि पनि विचार गरिन्छ। डा. कुशल खरेलको कालंकी, काठमाडौंस्थित क्लिनिकमा प्रत्यक्ष वा अनलाइन मूल्याङ्कन उपलब्ध छ। सम्पर्कका लागि +977 9861800547 मा फोन वा ह्वाट्सएप गर्नुहोस्।" }
    ]
  },
  {
    "slug": "aithan-sleep-paralysis-nepal",
    "title": "आइठान (Sleep Paralysis) र डरलाग्दो सपनाबाट ब्युँझने समस्या",
    "category": "Sleep",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "'आइठान लाग्ने' वा निद्राबाट ब्युँझँदा हल्न नसक्ने समस्या (Sleep Paralysis) र बारम्बार डरलाग्दो सपना आउने कारण, र यो बोक्सी वा भूतको कारणले नभई मस्तिष्कको सामान्य प्रक्रियाले हुने भन्नेबारे जानकारी।",
    "sections": [
      { "heading": "आइठान लाग्नु भनेको के हो?", "body": "'आइठान लाग्नु' भनेर चिनिने अवस्थामा व्यक्ति निद्राबाट ब्युँझँदा वा निदाउने बेला केही सेकेन्डदेखि २ मिनेटसम्म हल्न वा बोल्न नसक्ने हुन्छ, र कहिलेकाहीं छातीमा भार परे जस्तो वा कोही नजिकै छ जस्तो डरलाग्दो अनुभूति पनि हुन्छ। यो अनुभव अत्यन्त डरलाग्दो हुन सक्छ, र परम्परागत रूपमा धेरै ठाउँमा यसलाई बोक्सी वा भूतको कारण भनेर बुझिन्छ।" },
      { "heading": "डा. खरेलले आइठान (Sleep Paralysis) लाई कसरी हेर्नुहुन्छ", "body": "आइठान लागेको वा बोक्सी-भूतको कारण भएको जस्तो डरले आउने बिरामीलाई म पहिले यो निद्राको REM चरणसँग जोडिएको सामान्य र अस्थायी शारीरिक प्रक्रिया हो भनेर वैज्ञानिक रूपमा स्पष्ट पार्छु, जसले उनको डर धेरै हदसम्म कम गर्छ। अनियमित निद्रा वा तनावले यसलाई बढाउने भएकाले सुत्ने दिनचर्यामा सुधार सुझाव दिन्छु, र यो कुनै आघातपूर्ण घटनासँग जोडिएको जस्तो देखिएमा थप मूल्याङ्कन गर्छु।" },
      { "heading": "आइठान वास्तवमा किन हुन्छ? (वैज्ञानिक कारण)", "body": "आइठान वास्तवमा 'sleep paralysis' भनिने सामान्य निद्रा-सम्बन्धी घटना हो। निद्राको REM चरणमा शरीर स्वाभाविक रूपमा पक्षाघात (हल्न नसक्ने) हुन्छ ताकि व्यक्तिले सपनामा देखेको हरकत साँच्चै नगरोस्। कहिलेकाहीं मस्तिष्क ब्युँझिसक्छ तर शरीरको यो पक्षाघात केही क्षण रहिरहन्छ, जसले गर्दा व्यक्ति सचेत तर हल्न नसक्ने हुन्छ। अनियमित निद्राको समय, निद्राको कमी, धेरै तनाव, र पछाडि फर्केर सुत्ने बानीले यो हुने सम्भावना बढाउँछ। यो न बोक्सीको कारण हो, न कुनै आत्मिक समस्याको संकेत — यो मस्तिष्क र शरीरको सामान्य तर अस्थायी असमन्वय मात्र हो।" },
      { "heading": "बारम्बार डरलाग्दो सपना (nightmare) आउनुको कारण", "body": "कहिलेकाहीं डरलाग्दो सपना आउनु सामान्य हो, तर बारम्बार भइरहेमा यो तनाव, चिन्ता, डिप्रेसन, वा कुनै आघातपूर्ण घटना (trauma) सँग जोडिएको हुन सक्छ। PTSD भएका व्यक्तिमा घटनासँग सम्बन्धित सपना बारम्बार आउनु एउटा मुख्य लक्षण हुन सक्छ। अनियमित निद्रा र निद्रा नपुग्नुले पनि डरलाग्दो सपना बढाउन सक्छ।" },
      { "heading": "आइठान वा डरलाग्दो सपना कम गर्न के गर्ने?", "body": "नियमित समयमा सुत्ने र उठ्ने बानी बसाल्नुहोस्, पर्याप्त निद्रा लिनुहोस् (७-९ घण्टा), पछाडि फर्केर सुत्ने बानी भए साइढेर परिवर्तन गर्ने प्रयास गर्नुहोस्, र सुत्नुअघि तनाव कम गर्ने अभ्यास (सास फेर्ने, ध्यान) गर्नुहोस्। यी उपायले धेरैलाई सुधार गर्न मद्दत गर्छ। आइठान भइरहेको बेला आफूलाई सम्झाउनुहोस् कि यो अस्थायी हो र केही क्षणमै सामान्य हुनेछ।" },
      { "heading": "कहिले डाक्टरलाई भेट्ने?", "body": "आइठान वा डरलाग्दो सपना धेरै बारम्बार भइरहेको छ, दैनिक जीवन वा निद्रामा ठूलो असर परिरहेको छ, वा कुनै आघातपूर्ण घटनासँग जोडिएको छ जस्तो लाग्छ भने मनोचिकित्सकसँग मूल्याङ्कन गराउनु उपयोगी हुन्छ। डा. कुशल खरेलको काठमाडौंस्थित क्लिनिकमा यस्ता निद्रा-सम्बन्धी समस्याको मूल्याङ्कन प्रत्यक्ष वा अनलाइन उपलब्ध छ।" }
    ]
  },
  {
    "slug": "alcohol-effects-body-brain-nepal",
    "faqs": [
      { "question": "रक्सीले शरीरमा के-के असर गर्छ?", "answer": "लामो समय धेरै रक्सी खाँदा कलेजो, पेट, मुटु र दिमागमा असर पर्न सक्छ, र निद्रा, मनोदशा र सम्झनामा पनि गडबडी आउन सक्छ।" },
      { "question": "रक्सी दिमागका लागि कसरी हानिकारक छ?", "answer": "रक्सीले दिमागका सन्देशवाहक रसायन बिगार्छ, जसले सम्झना, निर्णय क्षमता र भावनामा असर पार्छ। लामो समयपछि चिन्ता र डिप्रेसन पनि बढ्न सक्छ।" },
      { "question": "रक्सी घटाउन वा छोड्न कहिले मनोचिकित्सकलाई देखाउनुपर्छ?", "answer": "आफैँ घटाउन नसकेमा, नखाँदा हात काम्ने वा बेचैनी हुने भएमा, वा काम र परिवारमा असर परेमा देखाउनुपर्छ। लामो समय धेरै खाएकाले एक्कासि नछोड्नुहोस्।" },
      { "question": "के रक्सीको असर उपचारपछि सुध्रिन्छ?", "answer": "धेरै असर रक्सी छोडेपछि समयसँगै सुध्रिन सक्छन्। चाँडै उपचार सुरु गर्दा राम्रो हुन्छ।" },
    ],
    "title": "नियमित रक्सी सेवनले शरीर र दिमागमा पार्ने असर",
    "category": "Addiction",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "नियमित र धेरै मात्रामा रक्सी सेवनले कलेजो, मुटु, पेट र मस्तिष्कमा पार्ने दीर्घकालीन असरबारे नेपाली भाषामा जानकारी।",
    "sections": [
      { "heading": "कलेजो (Liver) मा असर", "body": "नियमित र धेरै मात्रामा रक्सी सेवनले कलेजोमा बोसो जम्ने (Fatty Liver) समस्याबाट सुरु भई, समयसँगै कलेजोमा सुजन (Alcoholic Hepatitis) र अन्ततः कलेजो कडा हुने (Cirrhosis) सम्मको गम्भीर क्षति पुर्‍याउन सक्छ। कलेजो एकपटक पूर्ण रूपमा कडा भइसकेपछि यो अवस्था फर्काउन गाह्रो हुन्छ, त्यसैले समयमै रोक्नु वा घटाउनु महत्त्वपूर्ण हुन्छ।" },
      { "heading": "डा. खरेलले रक्सीको दीर्घकालीन असर भएका बिरामीलाई कसरी सघाउनुहुन्छ", "body": "कलेजो वा सम्झनामा असर देखिन थालेपछि मात्र रक्सी घटाउने सोच बनाउने बिरामीलाई म ढिलो भइसकेको छैन भनेर आश्वस्त पार्छु -- धेरैजसो असर समयमै रोकेमा सुधार्न सकिन्छ। तर लामो समयदेखि धेरै मात्रामा सेवन गरेकालाई एक्कासि छोड्न खतरनाक हुन सक्ने भएकाले, म सधैं निगरानीमा सुरक्षित रूपमा घटाउने वा छोड्ने योजना बनाउँछु। शारीरिक जाँच सिफारिस गरेर क्षति कति भइसक्यो भन्ने पनि हेर्छु, र त्यसैअनुसार उपचार मिलाउँछु।" },
      { "heading": "मुटु र रक्तनलीमा असर", "body": "लामो समयदेखि धेरै मात्रामा रक्सी सेवनले उच्च रक्तचाप, अनियमित मुटुको धड्कन, र मुटुको मांसपेशी कमजोर हुने (Cardiomyopathy) समस्या निम्त्याउन सक्छ, जसले हृदयघात र मुटु फेल हुने जोखिम बढाउँछ।" },
      { "heading": "मस्तिष्क र सम्झनामा असर", "body": "रक्सीले मस्तिष्कका न्यूरोट्रान्समिटरहरूलाई असर गर्छ, जसले सुरुमा राहत वा आनन्दको महसुस दिए पनि लामो समयमा मस्तिष्कको संरचना र कार्यमा नै परिवर्तन ल्याउँछ। दीर्घकालीन धेरै मात्रामा सेवनले सम्झना कमजोर हुने, नयाँ कुरा सिक्न गाह्रो हुने, र गम्भीर अवस्थामा वर्निके-कोर्साकोफ सिन्ड्रोम (Wernicke-Korsakoff Syndrome) जस्तो स्थायी सम्झना गुमाउने समस्या समेत हुन सक्छ, विशेष गरी पोषणको कमी (थायमिन/Vitamin B1) सँगै भएमा।" },
      { "heading": "पेट, प्रतिरोधात्मक क्षमता र क्यान्सर जोखिम", "body": "रक्सीले पेटको भित्री तह चिडिन सक्छ (Gastritis), जसले पेट दुख्ने, बान्ता हुने र रक्तस्राव समेत निम्त्याउन सक्छ। यसले शरीरको प्रतिरोधात्मक क्षमता (Immunity) पनि कमजोर बनाउँछ, र दीर्घकालीन धेरै सेवनले घाँटी, कलेजो, स्तन लगायत केही क्यान्सरको जोखिम पनि बढाउँछ।" },
      { "heading": "राम्रो खबर: धेरैजसो असर सुधार्न सकिन्छ", "body": "रक्सी घटाउने वा पूर्ण रूपमा छोड्नाले माथिका धेरैजसो असर बिस्तारै सुधार्न वा रोक्न सकिन्छ, विशेष गरी समयमै रोकिएमा। तर लामो समयदेखि धेरै मात्रामा सेवन गर्नेले आफैं एक्कासि छोड्न खोज्दा खतरनाक हुन सक्ने भएकाले (हात काम्ने, दौरा पर्ने सम्मको जोखिम), मनोचिकित्सक वा स्वास्थ्यकर्मीको निगरानीमा मात्र छोड्नु सुरक्षित हुन्छ। थप जानकारी र उपचारका लागि /blog/alcohol-addiction-treatment-nepal हेर्नुहोस् वा +977 9861800547 मा सम्पर्क गर्नुहोस्।" }
    ]
  },
  {
    "slug": "psychiatric-medication-right-or-wrong-nepal",
    "title": "मानसिक स्वास्थ्यको औषधि खानु ठीक कि बेठीक? कति समयसम्म खानुपर्छ?",
    "category": "Getting Treatment",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "मानसिक स्वास्थ्यको औषधि (जस्तै चिन्ता र डिप्रेसनको औषधि) खानु ठीक हो कि होइन, र यसलाई कति समयसम्म जारी राख्नुपर्छ भन्नेबारे नेपाली भाषामा तथ्यमा आधारित जानकारी।",
    "sections": [
      { "heading": "मानसिक स्वास्थ्यको औषधि खानु 'बेठीक' हो भन्ने भ्रम", "body": "धेरैलाई लाग्छ मानसिक स्वास्थ्यको औषधि खानु कमजोरीको संकेत हो, वा यसले 'लत' लगाउँछ, वा व्यक्तित्व नै बदलिदिन्छ। यी सबै भ्रम हुन्। धेरैजसो एन्टिडिप्रेसेन्ट र एन्टि-एन्जाइटी औषधिले लत लगाउँदैनन् (केही निश्चित प्रकारका औषधि बाहेक, जुन डाक्टरको सावधानीपूर्वक निगरानीमा दिइन्छ)। यी औषधिले व्यक्तित्व मेटाउँदैनन् — बरु लक्षण घटाएर व्यक्तिलाई आफ्नै जीवनमा फर्किन मद्दत गर्छन्।" },
      { "heading": "डा. खरेलले औषधिबारे बिरामीलाई कसरी सल्लाह दिनुहुन्छ", "body": "औषधिले लत लगाउँछ वा व्यक्तित्व बदलिदिन्छ भन्ने डरले आउने बिरामीलाई म सुरुमै स्पष्ट, इमानदार जानकारी दिन्छु -- के फाइदा हुन सक्छ, के साइड इफेक्ट देखिन सक्छ, र किन आवश्यक परेको हो भनेर। औषधिको मात्रा र अवधि म हरेक बिरामीको लक्षण र प्रगति हेरी व्यक्तिगत रूपमा तय गर्छु, एउटै नियम सबैलाई लागू गर्दिन। औषधि बन्द वा परिवर्तन गर्ने कुनै पनि निर्णय सधैं मसँग छलफल गरेर मात्र, बिस्तारै गर्न सुझाव दिन्छु।" },
      { "heading": "औषधि कहिले आवश्यक पर्छ, कहिले पर्दैन?", "body": "हरेक चिन्ता वा डिप्रेसनको केसमा औषधि आवश्यक पर्दैन। हल्का लक्षणका लागि थेरापी, जीवनशैली परिवर्तन र परामर्शले नै पुग्न सक्छ। लक्षण मध्यम देखि गम्भीर भएमा, लामो समयदेखि रहेमा, वा दैनिक जीवनमा ठूलो असर परिरहेमा औषधि विचार गरिन्छ — प्रायः थेरापीसँगै संयोजन गरेर।" },
      { "heading": "औषधिका सम्भावित साइड इफेक्ट के हुन्छन्?", "body": "अन्य कुनै पनि औषधिजस्तै, मानसिक स्वास्थ्यको औषधिका पनि साइड इफेक्ट हुन सक्छन् — जस्तै सुरुमा हल्का वाकवाकी, निद्रामा परिवर्तन वा टाउको दुखाइ, जुन प्रायः केही हप्तामा कम हुन्छ। यी कुरा सुरु गर्नुअघि नै डाक्टरले स्पष्ट रूपमा बताउनुपर्छ, र कुनै असजिलो भएमा आफैं बन्द नगरी डाक्टरलाई जानकारी दिनुपर्छ।" },
      { "heading": "औषधि कति समयसम्म खानुपर्छ?", "body": "यो व्यक्ति र अवस्थामा भर पर्छ। धेरैले केही महिनादेखि १-२ वर्षसम्म औषधि लिएर, लक्षण स्थिर भएपछि डाक्टरको सल्लाहमा बिस्तारै घटाउँदै बन्द गर्छन्। बारम्बार दोहोरिने वा दीर्घकालीन अवस्था भएकाहरूलाई भने लामो समय वा निरन्तर औषधि चाहिन सक्छ। यो निर्णय एकपटक गरेर छोडिने होइन — नियमित फलोअपमा पुनरावलोकन गरिन्छ।" },
      { "heading": "औषधि एक्कासि बन्द गर्दा के हुन्छ?", "body": "डाक्टरसँग नछलफल गरी मानसिक स्वास्थ्यको औषधि एक्कासि बन्द गर्नु सुरक्षित हुँदैन — यसले लक्षण फर्किने वा 'डिस्कन्टिन्युएसन' प्रतिक्रिया (चक्कर लाग्ने, झर्किने, निद्रामा समस्या) निम्त्याउन सक्छ। औषधि बन्द गर्ने वा परिवर्तन गर्ने निर्णय सधैं डाक्टरसँग मिलेर, बिस्तारै गर्नुपर्छ। प्रश्न वा चिन्ता भएमा +977 9861800547 मा सम्पर्क गर्नुहोस्।" }
    ]
  },
  {
    "slug": "non-restorative-sleep-nepal",
    "title": "राति राम्ररी सुते पनि बिहान उठ्दा ताजा किन महसुस हुँदैन?",
    "category": "Sleep",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "राति पर्याप्त घण्टा सुते पनि बिहान उठ्दा थकित वा ताजा महसुस नहुनुका कारण र समाधानबारे नेपाली भाषामा जानकारी।",
    "sections": [
      { "heading": "यो समस्या के हो? (Non-Restorative Sleep)", "body": "कोही-कोहीले ७-८ घण्टा सुते पनि बिहान उठ्दा ताजा महसुस गर्दैनन् — शरीर थकित नै रहन्छ, टाउको बोझिलो हुन्छ, र दिनभरि ऊर्जाको कमी महसुस हुन्छ। यसलाई 'non-restorative sleep' अर्थात् 'आराम नदिने निद्रा' भनिन्छ। यहाँ समस्या निद्राको घण्टामा होइन, निद्राको गुणस्तरमा हुन्छ।" },
      { "heading": "डा. खरेलले 'ताजा नलाग्ने निद्रा' को मूल्याङ्कन कसरी गर्नुहुन्छ", "body": "पर्याप्त घण्टा सुते पनि बिहान थकित नै महसुस हुने गुनासो लिएर आउने बिरामीलाई म निद्राको गुणस्तर, घुर्ने बानी, खुट्टा बेचैन हुने लक्षण, र मुड वा चिन्ताको अवस्था विस्तृत रूपमा जाँच्छु। कारण मानसिक भए सोहीअनुसार उपचार गर्छु, तर स्लिप एप्निया जस्तो शंका लागेमा ढिलो नगरी ENT विशेषज्ञ वा स्लिप-स्टडीमा रेफर गर्छु। एउटै लक्षणका पछाडि फरक-फरक कारण हुन सक्ने भएकाले, म अड्कल नगरी विस्तृत मूल्याङ्कनबाटै निर्णयमा पुग्छु।" },
      { "heading": "यस्तो किन हुन्छ? (सम्भावित कारणहरू)", "body": "यसका धेरै सम्भावित कारण हुन सक्छन्: निद्राको बेला बारम्बार छोटो-छोटो ब्युँझिने (जुन याद नबस्न सक्छ), घोर्ने र सास रोकिने (Sleep Apnea), राति खुट्टा बेचैन हुने समस्या (Restless Legs Syndrome), मुटु वा फोक्सोसम्बन्धी समस्या, वा डिप्रेसन र चिन्ता जस्ता मानसिक स्वास्थ्य समस्याले पनि निद्राको गुणस्तर बिगार्न सक्छ। सुत्नुअघि रक्सी सेवन गर्दा पनि निद्रा गहिरो नभई खण्डित हुन सक्छ।" },
      { "heading": "यो केवल थकानको कुरा मात्र हो कि गम्भीर संकेत?", "body": "कहिलेकाहीं व्यस्त दिनपछि यस्तो हुनु सामान्य हो, तर लगातार धेरै हप्तासम्म भइरहेमा यसलाई बेवास्ता नगर्नुहोस्। विशेष गरी ठूलो घुर्ने आवाज, दिनभरि अत्यधिक निद्रा लाग्ने, वा मुड वा ऊर्जामा लगातार गिरावट देखिएमा यो अन्तर्निहित शारीरिक वा मानसिक स्वास्थ्य समस्याको संकेत हुन सक्छ।" },
      { "heading": "के गर्न सकिन्छ?", "body": "नियमित सुत्ने-उठ्ने समय बसाल्नुहोस्, साँझपख रक्सी र क्याफिन घटाउनुहोस्, सुत्ने कोठा शान्त र अँध्यारो राख्नुहोस्। यी उपायले पनि सुधार नआएमा, र समस्या एक महिनाभन्दा बढी रहेमा, मूल कारण पत्ता लगाउन डाक्टरलाई भेट्नु उपयुक्त हुन्छ।" },
      { "heading": "काठमाडौंमा मूल्याङ्कन कहाँ गराउने?", "body": "डा. कुशल खरेलले निद्राको गुणस्तर, मुड, चिन्ता र समग्र स्वास्थ्यको मूल्याङ्कन गरी कारण पत्ता लगाउन मद्दत गर्नुहुन्छ, र आवश्यक परेमा ENT वा अन्य विशेषज्ञकहाँ रेफर गर्नुहुन्छ। कालंकी, काठमाडौंको क्लिनिकमा प्रत्यक्ष वा अनलाइन परामर्शका लागि +977 9861800547 मा सम्पर्क गर्नुहोस्।" }
    ]
  },
  {
    "slug": "morning-drinking-alcohol-nepal",
    "faqs": [
      { "question": "बिहानै खाली पेटमा रक्सी खानु किन गम्भीर संकेत हो?", "answer": "यो प्रायः रातभर रक्सी नपाएर आएको withdrawal लक्षण (हात काम्ने, बेचैनी) कम गर्न खाइने हुन्छ, जुन शारीरिक निर्भरताको संकेत हो।" },
      { "question": "बिहानै रक्सी खाने बानी एक्कासि छोड्न सकिन्छ?", "answer": "सकिँदैन। गम्भीर निर्भरतामा एक्कासि छोड्दा दौरा वा भ्रम हुन सक्छ, त्यसैले चिकित्सकको निगरानीमा सुरक्षित डिटक्स चाहिन्छ।" },
      { "question": "बिहानै रक्सी खाने बानीको उपचार रिहेब मात्र हो?", "answer": "होइन। पहिले परामर्श हुन्छ, र धेरैजसोलाई औषधि र काउन्सिलिङसहितको बाह्य उपचार पुग्छ। गम्भीर अवस्थामा मात्र अस्पताल वा रिहेब सिफारिस गरिन्छ।" },
      { "question": "परिवारले के गर्न सक्छ?", "answer": "लजाउने वा धम्क्याउनुभन्दा शान्त भई मनोचिकित्सकसँग मूल्याङ्कनका लागि सुझाव दिनुहोस्, र जबरजस्ती घरमै छोडाउने प्रयास नगर्नुहोस्।" },
    ],
    "title": "बिहानै खाली पेटमा रक्सी खाने बानी: यो किन खतरनाक हो, र कसरी रोक्ने?",
    "category": "Addiction",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "बिहानै उठेर खाली पेटमा रक्सी खाने बानी रक्सीको गम्भीर निर्भरताको संकेत हो। यसको कारण, खतरा, र परिवारले कसरी सहयोग गर्न सक्छ भन्नेबारे नेपाली भाषामा जानकारी।",
    "sections": [
      { "heading": "बिहानै रक्सी खानु किन गम्भीर संकेत हो?", "body": "बिहानै उठ्ने बित्तिकै वा खाली पेटमा रक्सी खानु प्रायः रमाइलोका लागि होइन — यो शरीरले रातभरि रक्सी नपाएर देखा पर्ने withdrawal (वापसी) लक्षण (हात काम्ने, बेचैनी, पसिना आउने) कम गर्नका लागि हुन्छ, जसलाई 'relief drinking' भनिन्छ। यो रक्सीको शारीरिक निर्भरता (Alcohol Dependence) भइसकेको स्पष्ट संकेत हो, न कि केवल बानी वा रहर।" },
      { "heading": "डा. खरेलले बिहानै रक्सी खाने बानी भएका बिरामीलाई कसरी हेर्नुहुन्छ", "body": "बिहानै उठ्ने बित्तिकै रक्सी नखाई नहुने अवस्थालाई म तुरुन्तै गम्भीर शारीरिक निर्भरताको संकेतको रूपमा लिन्छु, किनभने यस्तो अवस्थामा घरमै जबरजस्ती छोडाउँदा दौरा वा गम्भीर भ्रम जस्ता खतरनाक withdrawal हुन सक्छ। त्यसैले म सधैं निगरानीमा सुरक्षित डिटक्स योजनाबाट सुरु गर्छु, र त्यसपछि मात्र दीर्घकालीन काउन्सिलिङ र पुनःलत रोकथाम उपचारमा जान्छु। परिवारलाई पनि यसलाई नैतिक कमजोरी नभई उपचारयोग्य स्वास्थ्य समस्याको रूपमा बुझाउने प्रयास गर्छु।" },
      { "heading": "यो शरीरका लागि किन खतरनाक हुन्छ?", "body": "खाली पेटमा रक्सी सेवन गर्दा यो छिटो रगतमा मिसिन्छ, जसले पेटको भित्री तह चिढ्याउन, रक्तमा चिनीको मात्रा एक्कासि घटाउन, र कलेजोमा थप दबाब दिन सक्छ। यसका साथै यो ढाँचा लामो समय जारी रहँदा कलेजो, मुटु र मस्तिष्कसम्बन्धी गम्भीर दीर्घकालीन असरको जोखिम अझ बढाउँछ।" },
      { "heading": "व्यक्तिलाई एक्कासि रोक्न किन खतरनाक हुन सक्छ?", "body": "यस्तो गम्भीर निर्भरता भएको व्यक्तिलाई घरमै जबरजस्ती वा एक्कासि रक्सी रोक्दा गम्भीर withdrawal (हात काम्ने, दौरा पर्ने, गम्भीर भ्रम/Delirium Tremens) हुन सक्छ, जुन ज्यानलाई नै खतरा हुन सक्छ। त्यसैले यस्तो अवस्थामा घरमै जबरजस्ती छोडाउने प्रयास नगरी मनोचिकित्सक वा स्वास्थ्यकर्मीको निगरानीमा सुरक्षित डिटक्स गराउनु आवश्यक हुन्छ।" },
      { "heading": "परिवारले के गर्न सक्छ?", "body": "परिवारले सबैभन्दा पहिले यसलाई नैतिक कमजोरी नभई स्वास्थ्य समस्याको रूपमा बुझ्नुपर्छ। लजाउने वा धम्क्याउनुभन्दा शान्त भई मनोचिकित्सकसँग मूल्याङ्कनका लागि सुझाव दिनु उपयोगी हुन्छ। व्यक्ति तयार नभए पनि परिवारले पहिले नै मनोचिकित्सकसँग सम्पर्क गरी सल्लाह लिन सक्छन्, ताकि सुरक्षित र प्रभावकारी तरिकाले सहयोग गर्ने योजना बनाउन सकियोस्।" },
      { "heading": "उपचार कहाँ सुरु गर्ने?", "body": "डा. कुशल खरेलको काठमाडौंस्थित क्लिनिकमा सुरक्षित डिटक्सिफिकेसन योजना, काउन्सिलिङ र दीर्घकालीन पुनःलत रोकथाम उपचार उपलब्ध छ। थप विस्तृत जानकारीका लागि /blog/alcohol-addiction-treatment-nepal हेर्नुहोस्, वा तुरुन्त सल्लाहका लागि +977 9861800547 मा फोन वा ह्वाट्सएप गर्नुहोस्।" }
    ]
  },
  {
    "slug": "internet-ma-lakshan-search-garne-nepal",
    "title": "इन्टरनेटमा आफ्नो लक्षणबारे धेरै सर्च गर्नु ठीक हो?",
    "category": "Anxiety Treatment",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "आफ्नो स्वास्थ्य वा मानसिक लक्षणबारे इन्टरनेटमा बारम्बार खोज्ने बानी (Cyberchondria) किन हुन्छ, यसले के असर पार्छ, र यसलाई कसरी व्यवस्थापन गर्ने भन्नेबारे नेपाली भाषामा जानकारी।",
    "sections": [
      { "heading": "इन्टरनेटमा लक्षण खोज्नु सामान्य हो कि समस्या?", "body": "आफूलाई भएको लक्षणबारे एकाध पटक जानकारी खोज्नु सामान्य र स्वाभाविक हो। तर यही खोजी बारम्बार, घण्टौं लगाएर, र झन् धेरै चिन्तित हुने गरी दोहोरिन थाल्यो भने यो 'Cyberchondria' भनिने ढाँचामा परिणत हुन सक्छ, जहाँ इन्टरनेट खोजीले राहतको सट्टा झन् बढी डर र चिन्ता थप्छ।" },
      { "heading": "डा. खरेलले बारम्बार लक्षण सर्च गर्ने बानीलाई कसरी हेर्नुहुन्छ", "body": "इन्टरनेटमा आफ्नो लक्षणबारे घण्टौं खोजेर झन् बढी डराएर आउने बिरामीलाई म पहिले यो 'पुनःआश्वासन खोज्ने' चिन्ताको एउटा सामान्य ढाँचा हो भनेर बुझाउँछु, जसले अस्थायी राहत मात्र दिन्छ। इन्टरनेट खोजीको साटो वास्तविक चिकित्सकीय मूल्याङ्कनले नै स्पष्ट जवाफ दिन सक्छ भनेर सम्झाई, यदि यो ढाँचा चिन्ता रोगको संकेत हो भने CBT-आधारित उपचार सुरु गर्छु।" },
      { "heading": "यस्तो किन हुन्छ?", "body": "इन्टरनेटमा लक्षण खोज्दा प्रायः सामान्य लक्षणसँगै धेरै गम्भीर रोगका सम्भावना पनि देखिन्छन्, जसले चिन्तालाई अझ बढाउँछ। एकपटक खोजेर नमिलेपछि पनि पूर्ण आश्वस्त नहुने र फेरि खोज्ने बानी बस्छ — यो ठ्याक्कै चिन्ता रोग वा हेल्थ एन्जाइटीको 'पुनःआश्वासन खोज्ने' (reassurance-seeking) चक्र जस्तै हो, जसले अस्थायी राहत मात्र दिन्छ र समस्यालाई झन् लम्ब्याउँछ।" },
      { "heading": "यसले दैनिक जीवनमा के असर पार्छ?", "body": "बारम्बार लक्षण खोज्ने बानीले समय र ऊर्जा खर्च गर्छ, निद्रामा बाधा पुर्‍याउँछ, र वास्तविक चिकित्सकीय जाँचको साटो आत्म-निदानमा भर पर्ने बानी बसाल्छ, जुन प्रायः गलत वा अत्यधिक डरलाग्दो हुन्छ। इन्टरनेट लक्षण जाँच्ने साधनले कहिल्यै वास्तविक चिकित्सकीय मूल्याङ्कनको विकल्प दिन सक्दैन।" },
      { "heading": "यो बानी घटाउन के गर्न सकिन्छ?", "body": "लक्षण खोज्ने समय र संख्या सीमित गर्ने प्रयास गर्नुहोस्, खोजीपछि पनि चिन्ता नघट्ने महसुस भएमा त्यो आफैंमा एउटा सुराग हो कि समस्या लक्षणमा भन्दा चिन्ताको ढाँचामा बढी छ। साँच्चै स्वास्थ्य समस्या भएको आशंका भएमा इन्टरनेटमा भर नपरी सिधै डाक्टरलाई भेट्नु उपयुक्त हुन्छ।" },
      { "heading": "कहिले मनोचिकित्सकसँग कुरा गर्ने?", "body": "लक्षण खोज्ने बानीले दैनिक जीवन, निद्रा वा सम्बन्धमा लगातार असर पारिरहेको छ भने, वा यो बारम्बार गम्भीर रोग लागेको जस्तो डरसँग जोडिएको छ भने, यो मूल्याङ्कन योग्य चिन्ता रोगको ढाँचा हुन सक्छ, जसको CBT-आधारित उपचार सम्भव छ। थप जानकारीका लागि +977 9861800547 मा सम्पर्क गर्नुहोस्।" }
    ]
  },
  {
    "slug": "aalash-ho-ki-manasik-samasya-nepal",
    "title": "यो अल्छी हो कि मानसिक समस्या? कसरी छुट्याउने?",
    "category": "Depression",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "काम गर्न मन नलाग्नु, अल्छी लाग्नु वा उत्साह हराउनु — यो साँच्चै अल्छी हो कि डिप्रेसन वा अन्य मानसिक समस्याको संकेत हो भन्नेबारे नेपाली भाषामा जानकारी।",
    "sections": [
      { "heading": "किन यो प्रश्न महत्त्वपूर्ण छ?", "body": "काम गर्न मन नलाग्ने, ओछ्यानबाट उठ्न गाह्रो हुने, वा जिम्मेवारी पन्साउन मन लाग्ने अवस्थालाई प्रायः 'अल्छी' वा 'इच्छाशक्तिको कमी' भनेर लेबल लगाइन्छ। तर वास्तवमा यो प्रायः डिप्रेसन, थकान (Burnout), वा अन्य मानसिक स्वास्थ्य समस्याको संकेत हुन सक्छ, जुन इच्छाशक्तिले मात्र समाधान हुँदैन।" },
      { "heading": "डा. खरेलले 'अल्छी कि डिप्रेसन' भन्ने अलमल कसरी छुट्याउनुहुन्छ", "body": "काम गर्न मन नलागेको भनेर आफूलाई वा छोराछोरीलाई 'अल्छी' भनेर ल्याइएका बिरामीलाई म पहिले रुचि, निद्रा, भोक र उदासीको लक्षण कति समयदेखि रहेको छ भनेर विस्तृत सोध्छु, किनभने यो प्रायः अल्छी नभई डिप्रेसनको संकेत हुन्छ। 'मोटिभेसन आफैं फर्कने पर्खाइ' नगरी साना कदमबाट सुरु गर्न सघाउँछु, र परिवारलाई पनि दोष लगाउनुभन्दा स्वास्थ्य समस्याको रूपमा बुझ्न सघाउँछु।" },
      { "heading": "अल्छी र डिप्रेसनबीचको फरक कसरी छुट्याउने?", "body": "सामान्य अल्छीमा व्यक्तिले काम गर्न नचाहे पनि रमाइलो गतिविधिमा भने रुचि रहन्छ र आराम गरेपछि फेरि ऊर्जा फर्किन्छ। डिप्रेसनमा भने पहिले मन पर्ने कुरामा समेत रुचि हराउँछ, थकान लगातार रहन्छ (धेरै आराम गरे पनि), र यससँगै उदासी, निराशा, निद्रा वा भोकमा परिवर्तन, र आत्म-दोषको भावना पनि देखिन सक्छ। अल्छी अस्थायी हुन्छ; डिप्रेसन हप्तौं वा महिनौंसम्म रहन्छ र आफैं सप्रँदैन।" },
      { "heading": "यो केवल 'मोटिभेसनको कमी' मात्र हो त?", "body": "'मोटिभेसन आउनेबित्तिकै काम गर्छु' भन्ने सोचाइले प्रायः समस्या झन् लम्ब्याउँछ, किनभने डिप्रेसनमा मोटिभेसन आफैं फर्किने पर्खाइ गर्नु व्यावहारिक हुँदैन — साना कदमबाट सुरु गर्दा (जस्तै एउटा सानो काम मात्र गर्ने) बिस्तारै मोटिभेसन फर्कन सक्छ, तर यो प्रक्रिया प्रायः पेशेवर सहयोगसँगै छिटो र सहज हुन्छ।" },
      { "heading": "आफैंलाई वा आफन्तलाई दोष नलगाउनुहोस्", "body": "'ऊ त अल्छी मात्र हो' भनेर परिवार वा साथीले भन्दा वास्तविक डिप्रेसन भएको व्यक्तिलाई झन् लाज र दोषको भावना थपिन्छ, जसले सहयोग खोज्न झन् गाह्रो बनाउँछ। लक्षणलाई चरित्रको कमजोरी नभई स्वास्थ्य समस्याको रूपमा हेर्नु बुझाइको पहिलो र महत्त्वपूर्ण कदम हो।" },
      { "heading": "यो कस्तो अवस्था हो भनेर कसरी थाहा पाउने?", "body": "आफैं छुट्याउन गाह्रो भएमा मनोचिकित्सकीय मूल्याङ्कनले नै स्पष्ट जवाफ दिन सक्छ। यो अल्छी हो, डिप्रेसन हो, वा अरू केही हो भनेर पत्ता लगाउन र सोहीअनुसार उपयुक्त सहयोग पाउन डा. कुशल खरेलको काठमाडौंस्थित क्लिनिकमा प्रत्यक्ष वा अनलाइन परामर्श लिन सकिन्छ। सम्पर्कका लागि +977 9861800547।" }
    ]
  },
  {
    "slug": "smiling-depression-nepal",
    "title": "मन लगातार दुखी तर अरूसँग हाँसेर हिँड्ने बानी: यो के हो?",
    "category": "Depression",
    "language": "Nepali",
    "sourceFile": "website-seo-content",
    "description": "भित्रभित्रै लगातार दुःखी वा खाली महसुस हुँदा पनि बाहिर सामान्य वा खुसी देखिने बानी (Smiling Depression / High-Functioning Depression) किन हुन्छ, र यो कति गम्भीर हुन सक्छ भन्नेबारे नेपाली भाषामा जानकारी।",
    "sections": [
      { "heading": "'हाँसिरहेको तर भित्रभित्रै दुःखी' भनेको के हो?", "body": "धेरै मानिस भित्रभित्रै उदासी, खाली वा निराश महसुस गर्दागर्दै पनि बाहिर परिवार, साथी वा सहकर्मीसामु सामान्य वा खुसी देखिने प्रयास गर्छन्। यसलाई 'Smiling Depression' वा 'High-Functioning Depression' भनिन्छ — जहाँ व्यक्तिले काम, पढाइ र सामाजिक जिम्मेवारी सामान्य रूपमा नै चलाइरहेको हुन्छ, तर भित्र गम्भीर डिप्रेसनको लक्षणसँग जुधिरहेको हुन्छ।" },
      { "heading": "डा. खरेलले बाहिर सामान्य देखिने तर भित्र दुःखी बिरामीलाई कसरी हेर्नुहुन्छ", "body": "'म त काम गरिरहेको छु, त्यति गम्भीर छैन होला' भनेर आफ्नो पीडा लुकाउँदै आउने बिरामीलाई म बाहिरी व्यवहारभन्दा उनको भित्री महसुसलाई बढी गम्भीरतापूर्वक लिन्छु। काम, पढाइ वा सामाजिक जिम्मेवारी सामान्य रूपमा चलिरहेको भए पनि दुई हप्ता वा बढी समयदेखि खाली वा उदास महसुस भइरहेको छ भने त्यो उपचारयोग्य डिप्रेसन नै हुन सक्छ भनेर बुझाउँछु, र गोप्य, गैर-न्यायिक वातावरणमा उपचार अघि बढाउँछु।" },
      { "heading": "मानिसहरू किन आफ्नो दुःख लुकाउँछन्?", "body": "मानसिक समस्यालाई कमजोरी ठान्ने सामाजिक धारणा, अरूलाई बोझ बन्न नचाहनु, काम वा पारिवारिक जिम्मेवारी छोड्न नमिल्ने बाध्यता, वा आफैंले पनि आफ्नो समस्या 'त्यति गम्भीर छैन' भनेर कम आँक्नु जस्ता कारणले मानिसले आफ्नो दुःख लुकाउँछन्। नेपाली समाजमा भावना खुलेर व्यक्त नगर्ने चलनले पनि यसलाई थप्न सक्छ।" },
      { "heading": "यो किन बढी खतरनाक हुन सक्छ?", "body": "बाहिरबाट सामान्य देखिने भएकाले परिवार र साथीभाइले समेत समस्या पहिचान गर्न सक्दैनन्, र व्यक्ति आफैंले पनि 'म त ठीकै छु, काम त गरिरहेको छु नि' भनेर सहयोग खोज्न ढिलो गर्छ। यसैले कहिलेकाहीं यस्ता व्यक्तिको अवस्था गम्भीर नभएसम्म वा आत्महत्याको जोखिमसम्म पुगेपछि मात्र थाहा हुन्छ, जुन धेरै डरलाग्दो हुन सक्छ।" },
      { "heading": "यस्तो लाग्दैछ भने आफैंले के हेर्ने?", "body": "लगातार दुई हप्ता वा बढी समयदेखि भित्रभित्रै खाली, उदासी वा थकित महसुस भइरहेको छ, पहिले मन पर्ने कुरामा रुचि हराएको छ, निद्रा वा भोकमा परिवर्तन आएको छ, वा आफूलाई हानि पुर्‍याउने सोच आइरहेको छ भने — बाहिर जतिसुकै सामान्य देखिए पनि यो गम्भीरतापूर्वक लिनुपर्ने संकेत हो।" },
      { "heading": "सहयोग कसरी खोज्ने?", "body": "'म त काम गरिरहेको छु, त्यति गम्भीर छैन होला' भन्ने सोचले सहयोग लिनबाट नरोकियोस्। बाहिर जतिसुकै सामान्य देखिए पनि भित्रको महसुसलाई गम्भीरतापूर्वक लिई मनोचिकित्सकसँग कुरा गर्नु उचित हो। डा. कुशल खरेलको क्लिनिकमा गोप्य र गैर-न्यायिक वातावरणमा प्रत्यक्ष वा अनलाइन परामर्श उपलब्ध छ। सम्पर्कका लागि +977 9861800547।" }
    ]
  }
] as DocArticle[];

export const docArticles: DocArticle[] = [...baseDocArticles, ...aiNepaliArticles, ...nepaliTwinArticles, ...nepaliTwinArticles2, ...nepaliTwinArticles3, ...nepaliTwinArticles4, ...nepaliTwinArticles5, ...nepaliTwinArticles6, ...nepaliTwinArticles7, ...nepaliTwinArticles8, ...nepaliTwinArticles9, ...nepaliTwinArticles10, ...nepaliTwinArticles11, ...nepaliTwinArticles12, ...nepaliTwinArticles13, ...nepaliTwinArticles14, ...sexualHealthArticles];
