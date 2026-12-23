// Patient-language summaries for the condition articles under /blog, shown near the top of
// each page ("In plain words" and "You might notice").
//
// Writing rules: second person, everyday words, no jargon, no doses, no promise of results,
// no diagnosis. `signs` are short, first-person-feeling things a person might recognise in
// themselves or a family member.
// TODO(Dr. Kharel): please read these once and correct anything that does not match how you
// practise before relying on them.

export type PlainLanguage = { plain: string; signs: string[] };

type Diagram = { src: string; alt: string; caption: string };

const d = (file: string, alt: string, caption: string): Diagram => ({ src: `/images/diagrams/${file}.webp`, alt, caption });

const worry = d("worry-cycle", "Diagram of the worry cycle: a trigger leads to worry, body tension and avoidance, which feed more worry.", "How worry feeds itself, and where treatment breaks the cycle.");
const depression = d("depression-spiral", "Diagram of the depression spiral: low mood, withdrawal, less activity and more low mood.", "How low mood, withdrawal and tiredness can feed each other.");
const addiction = d("addiction-craving-cycle", "Diagram of the craving cycle: trigger, craving, use, short relief, guilt and the next craving.", "The craving cycle, and the points where help can interrupt it.");
const alcohol = d("alcohol-craving-relapse-cycle", "Diagram of the alcohol craving and relapse cycle.", "How craving and relapse can repeat, and where treatment steps in.");
const trauma = d("trauma-response-cycle", "Diagram of the trauma response cycle: reminder, alarm in the body, avoidance and renewed fear.", "How the body stays on alert after a frightening event.");
const sleep = d("circadian-sleep-cycle", "Diagram of the body clock and sleep cycle across the day and night.", "How the body clock, light and habits shape sleep.");
const pathway = d("treatment-pathway", "Treatment pathway: contact, assessment, diagnosis, treatment plan and follow-up.", "The usual steps of care, from first contact to follow-up.");
const cbt = d("cbt-thought-cycle", "Diagram of the CBT cycle linking thoughts, feelings, body reactions and behaviour.", "How thoughts, feelings and actions connect, which is what CBT works on.");
const panic = d("panic-attack-cycle", "Diagram of the panic cycle: body sensation, frightening thought, more fear and stronger sensations.", "How a panic attack builds on itself, and why it passes.");
const dysreg = d("emotional-dysregulation-cycle", "Diagram of the emotional dysregulation cycle.", "How strong emotions can build and what helps them settle.");
const aging = d("aging-mci-dementia-spectrum", "Diagram of the spectrum from normal ageing to mild cognitive impairment to dementia.", "Where normal forgetfulness ends and assessment is worth having.");

// Diagrams for articles that do not set their own. Only genuine fits are listed.
export const extraDiagrams: Record<string, Diagram> = {
  "overthinking-treatment-nepal": worry,
  "health-anxiety-treatment-nepal": worry,
  "do-i-have-hiv-anxiety-testing": worry,
  "postpartum-anxiety-nepal": worry,
  "antenatal-pregnancy-anxiety-nepal": worry,
  "panic-disorder-vs-generalized-anxiety-nepal": panic,
  "relaxation-breathing-exercises-anxiety-nepal": panic,
  "stress-management-therapy-counseling-nepal": cbt,
  "insomnia-cbt-treatment-without-medication-nepal": sleep,
  "nightmares-sleep-paralysis-when-to-worry-nepal": sleep,
  "postpartum-depression-in-fathers-nepal": depression,
  "elderly-loneliness-late-life-depression-nepal": depression,
  "dashain-tihar-festival-loneliness-depression": depression,
  "chronic-illness-depression-overlooked-connection-nepal": depression,
  "help-family-member-with-depression-nepal": depression,
  "childhood-trauma-healing-nepal": trauma,
  "earthquake-disaster-trauma-nepal": trauma,
  "anger-management-irritability-treatment-nepal": dysreg,
  "early-signs-of-dementia-vs-normal-aging-nepal": aging,
  "gutkha-tobacco-addiction-treatment-nepal": addiction,
  "smoking-cessation-quit-smoking-nepal": addiction,
  "internet-gaming-addiction-nepal": addiction,
  "mobile-overuse-technology-addiction-nepal": addiction,
  "gambling-addiction-nepalese-abroad": addiction,
  "opioid-heroin-brown-sugar-addiction-treatment-nepal": addiction,
  "tramadol-addiction-treatment-nepal": addiction,
  "clonazepam-dependence-treatment-nepal": addiction,
  "alprazolam-dependence-treatment-nepal": addiction,
  "roxy-oxycodone-addiction-treatment-nepal": addiction,
  "online-addiction-treatment-consultation-abroad-nepal": addiction,
  "festival-alcohol-use-dashain-nepal": alcohol,
  "father-drinks-too-much-help-nepal": alcohol,
  "alcohol-drug-rehab-referral-collaboration-nepal": alcohol,
  "first-psychiatric-appointment-what-to-expect-nepal": pathway,
  "online-psychiatric-consultation-nepal": pathway,
  "second-opinion-psychiatry-when-to-switch-nepal": pathway,
  "psychiatric-doctor-kathmandu": pathway,
  "signs-you-should-see-a-psychiatrist": pathway,
};

export const plainLanguage: Record<string, PlainLanguage> = {
  "social-anxiety-treatment-nepal": {
    plain: "Social anxiety is a strong fear of being watched, judged or embarrassed around other people. It goes far beyond ordinary shyness, and it is common and treatable.",
    signs: ["My heart races before I have to speak in a group", "I replay conversations for hours afterwards", "I avoid weddings, meetings or classes to stay safe", "I blush, shake or go blank when people look at me"],
  },
  "generalized-anxiety-disorder-nepal": {
    plain: "Generalised anxiety means worrying about many things, most days, and not being able to switch the worry off. The worry moves from one topic to the next, and your body feels tense along with it.",
    signs: ["My mind jumps from one worry to another all day", "I feel on edge and my muscles stay tight", "I am tired but cannot fall asleep", "I expect the worst even when things are fine"],
  },
  "depression-vs-normal-sadness": {
    plain: "Sadness is a normal reaction to a hard moment and it eases with time. Depression lasts two weeks or more, affects your sleep, energy and interest in life, and does not lift on its own.",
    signs: ["Nothing feels enjoyable, even things I used to love", "I feel tired and slow almost every day", "I sleep too much or too little", "I feel worthless or like a burden to others"],
  },
  "signs-you-should-see-a-psychiatrist": {
    plain: "You do not need to be in crisis to see a psychiatrist. If worry, low mood, anger, sleep or substance use have lasted a few weeks and are getting in the way of daily life, an assessment is a sensible next step.",
    signs: ["The problem has lasted more than a few weeks", "Work, study or relationships are suffering", "Family or friends have said they are worried", "Self-help has not been enough"],
  },
  "sleep-problems-and-mental-health": {
    plain: "Sleep and mood affect each other. Poor sleep can make worry and low mood worse, and worry and low mood can in turn ruin sleep, so both are worth treating together.",
    signs: ["I lie awake with my mind racing", "I wake at 3 or 4 am and cannot get back to sleep", "I am exhausted and irritable during the day", "I depend on tablets or alcohol to fall asleep"],
  },
  "stress-management-professionals-nepal": {
    plain: "Constant pressure from work, money and family can wear a person down until stress feels normal. Noticing it early, and giving yourself real recovery time, protects both your health and your work.",
    signs: ["I feel tense even on holidays", "I snap at people I care about", "I cannot concentrate or make small decisions", "I have headaches, a tight chest or poor sleep"],
  },
  "mental-health-medical-students-nepal": {
    plain: "Medical training is demanding, and many students quietly struggle with exhaustion, exam fear and low mood. Getting confidential help early is a sign of good judgement, and it does not harm a career.",
    signs: ["I feel exhausted before the day even starts", "I compare myself with classmates all the time", "I am afraid to admit I am struggling", "I have stopped enjoying anything outside study"],
  },
  "alcohol-addiction-treatment-nepal": {
    plain: "Alcohol dependence is a medical condition, not a lack of willpower. Stopping suddenly can be dangerous after heavy drinking, so the safest way is a plan made with a doctor.",
    signs: ["I need more drink than before to feel the same", "I feel shaky or anxious when I have not had a drink", "I promise to cut down and then cannot", "Drinking is causing trouble at home or work"],
  },
  "internet-gaming-addiction-nepal": {
    plain: "Gaming or internet use becomes a problem when you cannot cut down and it starts harming sleep, study, work or relationships. The number of hours matters less than the loss of control.",
    signs: ["I play much longer than I planned", "I get angry or restless when I cannot play", "I skip meals, sleep or classes to keep playing", "Other interests have faded away"],
  },
  "postpartum-depression-nepal": {
    plain: "Many mothers feel teary in the first two weeks after birth. If low mood, anxiety or numbness lasts longer or gets heavier, it may be postpartum depression, which is common and responds well to treatment.",
    signs: ["I cry often and do not know why", "I feel I am not a good mother", "I cannot sleep even when the baby sleeps", "I feel distant from my baby or from everyone"],
  },
  "adult-adhd-nepal": {
    plain: "ADHD does not end in childhood for many people. In adults it can look like losing focus, missing deadlines, restlessness and acting without thinking, and it can be assessed and helped.",
    signs: ["I start many things and finish few", "I lose keys, phone and papers all the time", "My mind wanders in meetings and conversations", "I feel restless and interrupt without meaning to"],
  },
  "memory-problems-dementia-assessment-nepal": {
    plain: "Forgetting a name now and then is common. Forgetfulness that is getting worse, or that causes problems in daily life, deserves an assessment, because some causes are treatable.",
    signs: ["I repeat the same question again and again", "I get lost on roads I know well", "I struggle with bills or familiar tasks", "My family has noticed my memory slipping"],
  },
  "online-psychiatric-consultation-nepal": {
    plain: "An online consultation is a private video visit with a psychiatrist from wherever you are. It works well for many concerns, and you can still be seen in person if the doctor feels that is better.",
    signs: ["I live far from a psychiatrist", "I cannot take time off for a clinic visit", "I am abroad and want to speak in Nepali", "I feel more comfortable starting from home"],
  },
  "psychiatric-medications-myths-facts": {
    plain: "Many people fear that psychiatric medicines change who you are or cannot be stopped. In reality they are prescribed for a reason, reviewed regularly and stopped in a planned way, and the right medicine at the right dose helps many people.",
    signs: ["I worry I will become addicted", "I am afraid of side effects", "I want to stop because I feel better", "My family says tablets are not needed"],
  },
  "ocd-common-misconceptions": {
    plain: "OCD is not just liking things neat. It is a cycle of unwanted, distressing thoughts and the rituals people do to calm them, and a type of therapy called ERP works well for it.",
    signs: ["Unwanted thoughts keep coming and I cannot stop them", "I check or wash again and again", "I feel I must repeat things until they feel right", "Rituals take up hours of my day"],
  },
  "bipolar-disorder-vs-depression": {
    plain: "Bipolar disorder has low periods like depression, but also periods of unusually high energy, little need for sleep and risky decisions. Telling them apart matters because the treatment is different.",
    signs: ["Some weeks I feel very low and empty", "Other weeks I have huge energy and need little sleep", "I spend money or take risks I later regret", "My mood swings worry people close to me"],
  },
  "schizophrenia-early-warning-signs": {
    plain: "Early changes can be quiet: pulling away from people, strange ideas, hearing or seeing things others do not. Seeing a psychiatrist early gives the best chance of a good recovery.",
    signs: ["I hear voices that others cannot hear", "I feel people are watching or plotting against me", "I have withdrawn from family and friends", "My sleep and daily routine have fallen apart"],
  },
  "mental-health-screening-tools-explained": {
    plain: "A screening questionnaire is a short set of questions that shows whether your symptoms deserve a closer look. It is a first step, not a diagnosis, and only an assessment can confirm what is going on.",
    signs: ["I am not sure if what I feel is serious", "I find it hard to start the conversation", "I want a private first step at home", "I want something to show my doctor"],
  },
  "mobile-overuse-technology-addiction-nepal": {
    plain: "Using your phone a lot is not automatically addiction. It becomes a problem when you cannot stop, it eats into sleep and work, and you feel anxious or low without it.",
    signs: ["I check my phone again and again without noticing", "I feel anxious when it is out of reach", "I scroll late into the night", "I am less present with family and friends"],
  },
  "gutkha-tobacco-addiction-treatment-nepal": {
    plain: "Gutkha and chewing tobacco are strongly addictive and harm the mouth, heart and lungs. Quitting is hard on your own, but advice and medicines can double your chances.",
    signs: ["I reach for it first thing in the morning", "I get irritable and restless without it", "I have tried to quit and failed", "I have sores or pain in my mouth"],
  },
  "sending-psychiatric-medications-abroad-nepal": {
    plain: "Families often want to send a loved one's psychiatric medicine overseas, but rules differ by country and some medicines are controlled. Check the law and speak to the treating doctor first, because stopping suddenly can be harmful.",
    signs: ["My relative abroad ran out of medicine", "I am not sure it is legal to send", "They have been refused at customs before", "I worry about them stopping suddenly"],
  },
  "ketamine-therapy-depression-anxiety-nepal": {
    plain: "Ketamine is a medicine sometimes used for depression that has not improved with usual treatment. It needs careful medical supervision and is not right for everyone.",
    signs: ["Several treatments have not worked for me", "My depression has lasted a long time", "I am curious about newer options", "I want to understand the risks first"],
  },
  "psychiatric-doctor-kathmandu": {
    plain: "Choosing a psychiatrist is easier when you know what to look for: proper registration, a clear assessment, time to listen, and a plan explained in words you understand.",
    signs: ["I do not know where to start", "I want a doctor who will listen without judging", "I want to be sure they are registered", "I want to be seen soon, not after weeks"],
  },
  "panic-attack-vs-heart-attack": {
    plain: "A panic attack can feel exactly like a heart attack: pounding heart, tight chest, breathlessness. Panic peaks within minutes and passes, but if you are unsure, always get checked in an emergency room first.",
    signs: ["My heart pounds and my chest feels tight", "I feel dizzy and cannot catch my breath", "I feel I am about to die or lose control", "It came suddenly and faded within about half an hour"],
  },
  "overthinking-treatment-nepal": {
    plain: "Overthinking is going round and round the same thoughts without finding an answer. It is exhausting, and it can be eased with the right skills and support.",
    signs: ["I replay the past again and again", "I imagine the worst before anything has happened", "I cannot make decisions because I keep doubting", "My mind will not quieten at night"],
  },
  "relationship-counselling-nepal": {
    plain: "Counselling gives a couple a calm place to be heard and to change patterns that keep hurting them. It can help even when things feel stuck, and either partner can start.",
    signs: ["We argue about the same things again and again", "We have stopped talking about what matters", "One of us feels unheard or alone", "Trust has been damaged"],
  },
  "health-anxiety-treatment-nepal": {
    plain: "Health anxiety is a fear of serious illness that does not settle even when tests are normal. The checking and searching bring only short relief, and treatment helps break that loop.",
    signs: ["I search my symptoms online again and again", "I keep checking my body for lumps or changes", "Normal test results do not reassure me for long", "I fear a serious illness is being missed"],
  },
  "do-i-have-hiv-anxiety-testing": {
    plain: "Worry about HIV can be very distressing, especially after a risky moment. A proper test gives a clear answer, and if fear continues despite normal results, anxiety itself can be treated.",
    signs: ["I cannot stop thinking about one past exposure", "I keep checking my body for signs", "Negative tests do not calm me for long", "The fear is affecting my sleep and relationships"],
  },
  "suicide-warning-signs-how-to-help-nepal": {
    plain: "People who think of ending their life often give signs: talking about being a burden, withdrawing, or giving things away. Asking directly and staying with them does not plant the idea, and it can save a life.",
    signs: ["They talk about not wanting to live", "They have pulled away from everyone", "They say goodbye or give away belongings", "Their mood has suddenly become very calm after a long low period"],
  },
  "earthquake-disaster-trauma-nepal": {
    plain: "After an earthquake or disaster, fear, bad dreams and jumpiness are common reactions to an abnormal event. Most ease over weeks, but if they stay or grow, trauma treatment can help.",
    signs: ["Loud sounds or shaking make me panic", "I have nightmares about what happened", "I avoid places that remind me of it", "I feel numb or on guard all the time"],
  },
  "mental-health-nepali-migrant-workers": {
    plain: "Loneliness, debt, long hours and being far from family take a heavy toll on workers abroad. Low mood, anxiety and drinking are common, and help is available by video in Nepali.",
    signs: ["I feel very lonely even among other workers", "I worry constantly about money and family", "I drink or gamble to cope", "I cannot sleep after long shifts"],
  },
  "exam-stress-see-board-exams-nepal": {
    plain: "A little nervousness helps you prepare, but too much can freeze your mind and wreck your sleep. Simple routines, support at home and, when needed, professional help bring it back to a manageable level.",
    signs: ["My mind goes blank when I sit to study", "I cannot sleep before the exam", "I have stomach aches or headaches", "I fear letting my family down"],
  },
  "dashain-tihar-festival-loneliness-depression": {
    plain: "Festivals can feel heavy if you are alone, far from family, or grieving. Loneliness at these times is real, and reaching out, to someone you trust or to a doctor, makes a difference.",
    signs: ["I feel left out while everyone celebrates", "I miss family who are far away or no longer here", "I feel low and tearful as the festival nears", "I drink more than usual to cope"],
  },
  "premenstrual-dysphoric-disorder-pmdd-nepal": {
    plain: "PMDD is a severe form of premenstrual symptoms, with strong mood changes in the week or two before a period that clearly disrupt life. It is a medical condition, and treatment can help.",
    signs: ["My mood crashes in the days before my period", "I feel angry, tearful or hopeless in that week", "I feel better once bleeding starts", "It affects my work and relationships every month"],
  },
  "anger-management-irritability-treatment-nepal": {
    plain: "Anger is a normal feeling, but if you explode often, hurt people or regret it afterwards, it deserves attention. Underlying stress, low mood or substance use are often part of the picture.",
    signs: ["Small things set me off", "I shout or break things and then regret it", "People are afraid of my temper", "I feel tense and irritable most of the time"],
  },
  "specific-phobias-treatment-nepal": {
    plain: "A phobia is an intense fear of one thing, such as heights, injections, dogs or flying, that is out of proportion to the danger. Gradual exposure therapy is very effective.",
    signs: ["I panic when I face, or think about, the thing I fear", "I go out of my way to avoid it", "My body reacts with sweating, shaking or a racing heart", "I know the fear is too big but cannot stop it"],
  },
  "eating-disorders-warning-signs-nepal": {
    plain: "Eating disorders are serious illnesses, not phases or vanity. Skipping meals, secret bingeing, purging or extreme worry about weight can be early signs, and early treatment gives the best recovery.",
    signs: ["I skip meals or eat in secret", "I feel intense guilt or shame after eating", "I am preoccupied with weight and body shape", "I exercise or make myself sick to make up for eating"],
  },
  "postpartum-depression-in-fathers-nepal": {
    plain: "Fathers can become depressed after a baby arrives too. It often shows up as irritability, withdrawal or working more rather than sadness, and it is treatable.",
    signs: ["I feel irritable and cut off from my family", "I am working or drinking more than before", "I feel I am failing as a father", "I cannot sleep or enjoy anything"],
  },
  "elderly-loneliness-late-life-depression-nepal": {
    plain: "Older parents left at home when children move away often feel deeply lonely, and depression can follow. It is not a normal part of ageing, and it improves with company, care and treatment.",
    signs: ["They seem withdrawn and quiet", "They sleep badly and eat less", "They complain of aches with no clear cause", "They say they are a burden"],
  },
  "lgbtq-mental-health-support-nepal": {
    plain: "Stigma, hiding who you are and fear of rejection can strain mental health, but being LGBTQ+ is not an illness. Respectful, confidential support is available.",
    signs: ["I feel I must hide who I am", "I fear rejection by family or community", "I feel anxious, low or alone", "I want someone who will not judge me"],
  },
  "caregiver-burnout-mental-illness-dementia-nepal": {
    plain: "Looking after a sick family member is tiring, and many carers ignore their own health until they break down. Looking after yourself is not selfish; it is what allows you to keep caring.",
    signs: ["I am exhausted all the time", "I feel guilty if I rest", "I feel resentful and then ashamed of it", "I have no time for myself or my friends"],
  },
  "second-opinion-psychiatry-when-to-switch-nepal": {
    plain: "It is reasonable to ask for a second opinion if you are not improving, do not understand your diagnosis, or are worried about your medicines. A good doctor will not be offended.",
    signs: ["I have not improved after a fair trial of treatment", "I do not understand my diagnosis or plan", "I am worried about side effects", "I feel I was not listened to"],
  },
  "postpartum-psychosis-nepal": {
    plain: "Postpartum psychosis is rare but serious and starts within days or weeks of birth, with confusion, strange beliefs or hearing things. It is an emergency: go to hospital straight away.",
    signs: ["Sudden confusion or very strange thinking", "Hearing voices or seeing things others do not", "Barely sleeping but full of energy", "Being suspicious or afraid for the baby's safety"],
  },
  "menopause-mental-health-nepal": {
    plain: "The hormone changes around menopause can bring low mood, anxiety, poor sleep and irritability. These are real effects and not weakness, and there are treatments that help.",
    signs: ["My mood swings are new and strong", "I wake at night with hot flushes and worry", "I feel anxious for no clear reason", "I have lost interest in things I enjoyed"],
  },
  "social-media-body-image-mental-health-nepal": {
    plain: "Constant comparison with edited photos can make anyone feel not good enough. When it leads to low mood, extreme dieting or shame about your body, it is time to talk to someone.",
    signs: ["I compare my body with people online", "I feel worse about myself after scrolling", "I avoid photos or social events", "I diet or exercise in unhealthy ways"],
  },
  "nightmares-sleep-paralysis-when-to-worry-nepal": {
    plain: "Occasional bad dreams and sleep paralysis, waking unable to move for a moment, are usually harmless. Frequent nightmares, or ones that follow a trauma, are worth an assessment.",
    signs: ["I wake terrified from the same dream", "I wake up unable to move or speak", "I am afraid to go to sleep", "The dreams started after something frightening"],
  },
  "first-job-career-transition-anxiety-nepal": {
    plain: "Starting a first job or changing careers brings pressure to prove yourself. Feeling anxious is normal, and it becomes a problem when it stops you sleeping, working or enjoying anything.",
    signs: ["I fear I will be found out as not good enough", "I cannot switch off after work", "I dread Monday from Saturday", "I doubt every decision I make"],
  },
  "divorce-separation-mental-health-impact-nepal": {
    plain: "Divorce or separation is a major loss, and grief, anger, shame and anxiety are all normal responses. If they do not ease or you cannot cope, support can help you through it.",
    signs: ["I feel numb, angry or tearful in waves", "I feel ashamed of what people will say", "I cannot sleep or eat properly", "I feel hopeless about the future"],
  },
  "infertility-mental-health-emotional-toll-nepal": {
    plain: "Struggling to conceive can bring grief, shame and strain between partners, often in silence. These feelings are valid, and talking to someone can lighten the load.",
    signs: ["I feel sad every month when I do not conceive", "I avoid baby showers and family gatherings", "I feel blamed or ashamed", "It is straining my marriage"],
  },
  "chronic-illness-depression-overlooked-connection-nepal": {
    plain: "Living with a long-term illness can wear down your mood, and depression can in turn make the illness harder to manage. Treating both together gives the best results.",
    signs: ["I feel low since my diagnosis", "I no longer have energy to follow my treatment", "I feel hopeless about getting better", "My pain or tiredness feels worse when I am low"],
  },
  "domestic-violence-mental-health-impact-nepal": {
    plain: "Living with violence or control at home leaves fear, anxiety and low mood, and none of it is your fault. Support is available, and your safety comes first.",
    signs: ["I am afraid of how someone at home will react", "I walk on eggshells to avoid trouble", "I feel trapped, ashamed or numb", "I cannot sleep and I am always on alert"],
  },
  "adult-autism-late-diagnosis-nepal": {
    plain: "Many adults realise late that they are autistic. It may explain lifelong difficulty with social situations, change and sensory overload, and an assessment can bring understanding and support.",
    signs: ["I find social situations draining and confusing", "I need routine and dislike sudden changes", "Noise, lights or textures overwhelm me", "I have always felt different from others"],
  },
  "smoking-cessation-quit-smoking-nepal": {
    plain: "Quitting is one of the best things you can do for your health, and it is easier with support. Counselling plus medicine for cravings roughly doubles the chance of success compared with willpower alone.",
    signs: ["I smoke within minutes of waking", "I have tried to quit and gone back", "I smoke more when stressed or low", "I get a cough or breathlessness"],
  },
  "childhood-trauma-healing-nepal": {
    plain: "Painful experiences in childhood can shape how you feel and relate as an adult, but they do not have to define your future. Therapy at a safe pace helps many people heal.",
    signs: ["I feel on guard or find it hard to trust", "Strong feelings come out of nowhere", "I feel ashamed or not good enough", "I struggle in close relationships"],
  },
  "stress-management-therapy-counseling-nepal": {
    plain: "Stress counselling teaches practical ways to calm your body, change unhelpful thinking and handle pressure. It is a skill you can learn, and it is not a sign of weakness.",
    signs: ["I feel overwhelmed by everything I have to do", "I get headaches, tension or stomach upsets", "I am short-tempered with the people I love", "I cannot relax even when I have time"],
  },
  "first-psychiatric-appointment-what-to-expect-nepal": {
    plain: "A first visit is mostly a conversation. The doctor listens to your story, asks about sleep, mood, health and family, and together you decide a plan. You do not need to prepare anything perfect.",
    signs: ["I am nervous about what will be asked", "I do not know what to bring", "I fear being judged", "I worry I will be given medicine straight away"],
  },
  "somatic-symptom-disorder-treatment-nepal": {
    plain: "Sometimes the body hurts for real while tests show nothing wrong, and stress or worry can drive those symptoms. The pain is not imagined, and treating the stress often eases it.",
    signs: ["I have pains or tiredness that doctors cannot explain", "I worry a lot about what the symptoms mean", "I keep going from doctor to doctor", "My symptoms get worse when I am stressed"],
  },
  "free-low-cost-mental-health-services-nepal": {
    plain: "Cost should not stop you from getting help. There are government, hospital and community services in Nepal, and a helpline for emergencies, and knowing where to go is the first step.",
    signs: ["I cannot afford private care", "I do not know where to go for free help", "I worry about being turned away", "I need to talk to someone today"],
  },
  "help-family-member-with-depression-nepal": {
    plain: "You cannot fix someone's depression for them, but you can make a big difference by listening without judging, staying in touch and helping them get treatment.",
    signs: ["They have lost interest in everything", "They stay in bed or in their room", "They say they are tired of life", "I do not know what to say to them"],
  },
  "mental-health-nepali-students-abroad": {
    plain: "Studying abroad can bring homesickness, loneliness, money worries and pressure to succeed. These feelings are common, and talking to someone in your own language can help a lot.",
    signs: ["I feel homesick and alone", "I worry about fees, work and visas", "I cannot sleep or focus on my studies", "I feel I cannot tell my family how I really am"],
  },
  "depersonalization-derealization-treatment-nepal": {
    plain: "Sometimes the mind switches off from feeling: you feel unreal, or the world looks dreamlike. It is frightening but not dangerous, and it often follows stress, panic or trauma.",
    signs: ["I feel like I am watching myself from outside", "The world looks foggy, flat or unreal", "I feel disconnected from my own body", "It started during a time of great stress"],
  },
  "premature-ejaculation-treatment-nepal": {
    plain: "Premature ejaculation is very common and treatable. Stress, worry about performance and habits can all play a part, and it is nothing to be ashamed of.",
    signs: ["I finish much sooner than I or my partner want", "I feel anxious before intimacy", "I avoid being close with my partner", "It is causing distress or arguments"],
  },
  "relaxation-breathing-exercises-anxiety-nepal": {
    plain: "Slow breathing and muscle relaxation calm the body's alarm system. They take a few minutes, cost nothing, and work best when practised daily, not only in a crisis.",
    signs: ["My breathing is fast and shallow when I am anxious", "My shoulders and jaw feel tight", "I cannot slow my racing thoughts", "I want something I can do on my own"],
  },
  "antenatal-pregnancy-anxiety-nepal": {
    plain: "Worrying during pregnancy is common, but if it takes over your days or sleep, it is worth getting support. Treating anxiety protects both you and your baby.",
    signs: ["I worry constantly about the baby's health", "I fear something will go wrong at the birth", "My heart races and I cannot relax", "I cannot sleep even when tired"],
  },
  "cannabis-substance-induced-psychosis-nepal": {
    plain: "Heavy cannabis or other drug use can trigger suspicion, strange beliefs or hearing voices. It can settle when use stops, but it can also be the start of a lasting illness, so see a doctor soon.",
    signs: ["I feel suspicious and think people are against me", "I hear or see things others do not", "My thoughts feel confused or too fast", "It started after heavy or new use"],
  },
  "insomnia-cbt-treatment-without-medication-nepal": {
    plain: "CBT for insomnia retrains sleep habits and the worried thoughts around bed. It works as well as sleeping tablets for many people, and the benefit lasts after treatment ends.",
    signs: ["I dread going to bed", "I lie awake watching the clock", "I try to catch up with long naps", "I rely on tablets and do not want to"],
  },
  "self-harm-in-teenagers-nepal": {
    plain: "Teenagers who hurt themselves are usually trying to cope with pain they cannot put into words. It is a sign they need support, not punishment, and calm, caring help makes a real difference.",
    signs: ["Unexplained cuts or marks, often hidden under long sleeves", "Withdrawing from friends and family", "Sudden mood changes or hopelessness", "Giving away belongings or talking about not being here"],
  },
  "spirituality-religion-mental-health-treatment-nepal": {
    plain: "Faith, prayer and rituals can be a real comfort. They can sit alongside medical care, and good treatment respects your beliefs rather than asking you to give them up.",
    signs: ["I rely on prayer or a healer first", "My family doubts medical treatment", "I fear treatment conflicts with my faith", "I want both kinds of support"],
  },
  "marriage-pressure-mental-health-nepal": {
    plain: "Pressure to marry by a certain age, or to a certain person, can cause real anxiety and low mood. Your feelings count, and talking it through can help you decide calmly.",
    signs: ["I feel constant pressure from family to marry", "I am afraid of disappointing everyone", "I feel trapped or have no say", "I lose sleep thinking about it"],
  },
  "joint-family-in-law-conflict-mental-health-nepal": {
    plain: "Living in a joint family can be a source of support, but conflict with in-laws, little privacy and unspoken expectations can build into stress and low mood.",
    signs: ["I have no private space or time", "I feel criticised or unheard at home", "I feel I must keep quiet to keep the peace", "I feel tense every time I go home"],
  },
  "career-vs-family-expectations-mental-health-nepal": {
    plain: "Being pulled between the career you want and what your family expects is a heavy burden. It can cause guilt, anxiety and low mood, and a counsellor can help you find a way through.",
    signs: ["I feel guilty for wanting a different path", "I am studying or working in something I do not want", "I fear disappointing my parents", "I feel stuck and unhappy"],
  },
  "festival-alcohol-use-dashain-nepal": {
    plain: "Festival drinking can slip from social to harmful without anyone noticing. If you cannot stop at one or two, or festival drinking carries on after the festival, it is worth looking at.",
    signs: ["I drink much more than I plan during festivals", "I cannot stop at a couple of drinks", "I feel ashamed or sick the next day", "Drinking continues long after the festival"],
  },
  "workaholism-overwork-burnout-nepal": {
    plain: "Working long hours is not always a problem, but when you cannot stop, feel guilty resting and your health or family suffers, it has gone too far. Burnout is recoverable with change and support.",
    signs: ["I cannot relax without feeling guilty", "I am exhausted but keep pushing", "I have lost interest in my work and in life", "My family says I am never really there"],
  },
  "screen-time-technology-children-parents-nepal": {
    plain: "Screens are part of life, and the aim is balance, not a ban. Clear routines, shared time and good sleep habits work better than shouting, and help is there if screens are causing real harm.",
    signs: ["My child gets very upset when screen time ends", "Sleep, study or meals are suffering", "They have lost interest in friends or play", "We argue about it every day"],
  },
  "panic-disorder-vs-generalized-anxiety-nepal": {
    plain: "Panic disorder is sudden waves of intense fear with strong body symptoms. Generalised anxiety is a steady, ongoing worry. They can feel alike but are treated a little differently.",
    signs: ["Sudden waves of terror that peak within minutes", "A steady background of worry most days", "Fear of having another attack", "Tension, tiredness and poor sleep"],
  },
  "chronic-pain-mental-health-nepal": {
    plain: "Long-lasting pain wears down mood and sleep, and low mood makes pain feel worse. Treating the mind as well as the body often brings real relief.",
    signs: ["My pain has lasted months and I feel low", "Pain stops me doing things I enjoy", "I sleep badly because of pain and worry", "I feel hopeless about ever feeling better"],
  },
  "muscle-dysmorphia-body-image-men-nepal": {
    plain: "Muscle dysmorphia is a worry that your body is too small or not muscular enough, even when you are fit. It can drive over-training, strict diets and supplement use, and it is treatable.",
    signs: ["I see myself as small even when others disagree", "I train even when injured or exhausted", "I follow rigid diets and skip social events", "I check myself in the mirror again and again"],
  },
  "personality-testing-psychometric-assessment-nepal": {
    plain: "Psychometric tests are structured questionnaires and tasks, interpreted by a professional, that help describe strengths and difficulties. They guide a conversation, and they are not a label.",
    signs: ["I want to understand my personality or abilities", "I was asked to do an assessment for work or study", "I need help choosing a career path", "I want clearer answers about my difficulties"],
  },
  "psychiatric-hospitalization-inpatient-referral-nepal": {
    plain: "Hospital admission is for times when someone is not safe at home or needs close care. It is meant to be short, to stabilise, and to plan the next steps, and your family can stay involved.",
    signs: ["I or my relative may not be safe at home", "Symptoms have become too severe to manage", "Outpatient treatment is not enough right now", "The family is worried and exhausted"],
  },
  "alcohol-drug-rehab-referral-collaboration-nepal": {
    plain: "Recovery often works best when a psychiatrist and a rehabilitation centre work together. The centre gives structure and support, while the doctor treats withdrawal and any mental health problems.",
    signs: ["Quitting at home has not worked", "I need a safe place to stop", "I also have anxiety or depression", "My family wants me to get proper help"],
  },
  "postpartum-anxiety-nepal": {
    plain: "Not all postpartum difficulty is sadness. Some mothers feel constant worry, racing thoughts and fear for the baby, and this can be treated.",
    signs: ["I check on the baby again and again", "I imagine something terrible happening", "I cannot rest even when the baby sleeps", "My heart races and my stomach is tight"],
  },
  "grief-bereavement-counseling-nepal": {
    plain: "Grief has no timetable, and it can come in waves. Support helps most when pain feels stuck or too heavy to carry alone, and needing it does not mean you loved less.",
    signs: ["I cannot stop thinking about the person I lost", "I feel numb, guilty or angry", "I cannot return to normal life after months", "Festivals and anniversaries bring everything back"],
  },
  "gambling-addiction-treatment-nepal": {
    plain: "Gambling addiction is a loss of control, not a character flaw. Debt and lies grow quietly, and treatment helps both the person and the family.",
    signs: ["I chase my losses to win money back", "I hide how much I gamble", "I borrow money or sell things to gamble", "I feel guilty but cannot stop"],
  },
  "oppositional-defiant-disorder-parenting-nepal": {
    plain: "Some children are defiant far more than is usual for their age. Calm, consistent parenting skills and support for the child, rather than harsher punishment, bring the best results.",
    signs: ["My child argues and refuses almost every request", "Tempers flare over small things", "They blame others for their behaviour", "Home feels like a battleground"],
  },
  "perfectionism-ocpd-high-standards-nepal": {
    plain: "Wanting to do well is healthy. When rules, order and getting it exactly right take over your life and strain your relationships, it may be perfectionism or OCPD, and therapy can loosen its grip.",
    signs: ["I cannot finish things because they are never good enough", "I get upset when others do not follow my way", "I spend too long on details", "I find it hard to relax or delegate"],
  },
  "early-signs-of-dementia-vs-normal-aging-nepal": {
    plain: "Forgetting where you put your glasses is normal. Forgetting what glasses are for, getting lost at home or struggling with daily tasks is different and deserves a medical check.",
    signs: ["I forget recent events but remember old ones", "I repeat myself within minutes", "I find familiar tasks confusing", "My personality or mood has changed"],
  },
  "andropause-male-midlife-mental-health-nepal": {
    plain: "Men in midlife can feel flat, tired and irritable, and falling hormones are only one possible cause. Stress, sleep, low mood and health problems often play a part and are worth checking.",
    signs: ["I feel tired and low without a clear reason", "My interest in sex has dropped", "I am more irritable than I used to be", "I feel my drive and confidence fading"],
  },
  "sleep-apnea-mental-health-nepal": {
    plain: "In sleep apnea, breathing stops briefly many times a night. You may not notice, but it can leave you exhausted, low and forgetful, and treating it can lift your mood.",
    signs: ["I snore loudly and wake gasping", "I wake with a headache or dry mouth", "I fall asleep during the day", "My partner has seen me stop breathing in sleep"],
  },
  "ptsd-treatment-nepal": {
    plain: "After a very frightening or painful event, some people keep reliving it and stay on high alert. This is PTSD, and trauma-focused therapy and medicine can help.",
    signs: ["I relive the event in flashbacks or nightmares", "I avoid anything that reminds me of it", "I am jumpy and always on guard", "I feel numb or detached from people"],
  },
  "monsoon-season-mental-health-nepal": {
    plain: "Grey skies, landslide fears and being stuck indoors can pull some people's mood down. Light, routine and company help, and persistent low mood is worth checking.",
    signs: ["I feel heavy and low when it rains for days", "I sleep more and do less", "I feel anxious about landslides or floods", "I have pulled away from people"],
  },
  "opioid-heroin-brown-sugar-addiction-treatment-nepal": {
    plain: "Opioid addiction changes the brain, which is why quitting alone is so hard and withdrawal is so uncomfortable. Medical treatment makes it safer and gives a real chance at recovery.",
    signs: ["I need more to get the same effect", "I feel sick, achy and restless when I stop", "I spend much of my day getting or using it", "I have lied to my family about it"],
  },
  "borderline-personality-disorder-nepal": {
    plain: "Borderline personality disorder means feelings that swing fast and run very strong, with fear of being left. It is painful, but therapy, especially skills-based therapy, helps many people.",
    signs: ["My emotions change very quickly and feel overwhelming", "I fear being abandoned", "My relationships are very intense", "I have hurt myself when upset"],
  },
  "narcissistic-personality-disorder-nepal": {
    plain: "Narcissistic traits show up as a strong need for admiration and trouble with criticism. Underneath there is often fragile self-esteem, and therapy can help when the person wants change.",
    signs: ["I need others to admire me", "Criticism feels unbearable", "My relationships keep breaking down", "I feel empty or ashamed underneath"],
  },
  "erectile-dysfunction-treatment-nepal": {
    plain: "Difficulty getting or keeping an erection is common and has many causes, from stress and worry to health problems and medicines. It is treatable, and a private conversation is the first step.",
    signs: ["I have trouble getting or keeping an erection", "I feel anxious or ashamed about it", "It started with stress or after an illness", "I am avoiding intimacy"],
  },
  "separation-anxiety-school-refusal-children-nepal": {
    plain: "Some children become very distressed when apart from their parents or refuse to go to school. It is a sign of anxiety, not naughtiness, and a gentle, steady return plan works best.",
    signs: ["My child cries or clings at drop-off", "They complain of tummy aches before school", "They fear something will happen to me", "Mornings have become a daily struggle"],
  },
  "specific-learning-disorder-dyslexia-children-nepal": {
    plain: "A child with dyslexia is not lazy or less intelligent. They find reading, spelling or writing unusually hard, and the right support can unlock their strengths.",
    signs: ["My child reads far below their level", "They mix up letters or words", "They are bright when talking but struggle on paper", "They have started to avoid school work"],
  },
  "anxiety-vs-depression-difference-nepal": {
    plain: "Anxiety is mostly fear and worry about what might happen. Depression is mostly heaviness and loss of interest in life. Many people have both, and a careful assessment sorts out which is leading.",
    signs: ["I am always worried and on edge", "I feel flat, empty and unmotivated", "I have both kinds of feelings at times", "I am not sure which one I have"],
  },
  "whatsapp-support-between-sessions-nepal": {
    plain: "Between visits you can send a message for routine questions and to share how you are doing. It is not for emergencies, and for those you should go to the nearest hospital.",
    signs: ["I have a question about my plan", "I want to share how the week has been", "I am unsure about a side effect", "I need to know when to come back"],
  },
  "nepali-online-psychiatrist-anxiety-depression-abroad": {
    plain: "विदेशमा बसेर पनि एन्जाइटी वा डिप्रेसनको उपचार लिन सकिन्छ। भिडियो परामर्शबाट नेपाली भाषामै कुरा गरेर जाँच, उपचार योजना र फलोअप गर्न सकिन्छ, त्यसैले नेपाल फर्किनु पर्दैन।",
    signs: ["म विदेशमा एक्लो र चिन्तित महसुस गर्छु", "मलाई राम्रोसँग निद्रा लाग्दैन", "मन उदास र थकित रहन्छ", "आफ्नै भाषामा कुरा गर्न मन छ"],
  },
  "gambling-addiction-nepalese-abroad": {
    plain: "Gambling abroad can grow quietly: wins feel exciting, then losses and debts pile up. It is a recognised addiction and you can get help by video without leaving your job.",
    signs: ["I gamble to win back what I lost", "I hide losses from family at home", "I borrow money to keep playing", "I feel ashamed and cannot stop"],
  },
  "father-drinks-too-much-help-nepal": {
    plain: "Living with someone who drinks too much is painful and exhausting. You cannot force them to stop, but you can protect yourself, speak calmly at the right time and guide them towards help.",
    signs: ["He drinks every day and denies it is a problem", "He becomes angry or violent when drunk", "Money and peace at home are suffering", "I do not know how to talk to him"],
  },
  "tramadol-addiction-treatment-nepal": {
    plain: "Tramadol is a painkiller that can become addictive, and stopping suddenly can bring strong withdrawal and sometimes fits. A doctor can help you come off it safely.",
    signs: ["I need it to get through the day", "I take more than was prescribed", "I feel sick or restless when I miss a dose", "I cannot cut down by myself"],
  },
  "clonazepam-dependence-treatment-nepal": {
    plain: "Clonazepam can calm anxiety and help sleep, but the body can come to depend on it. Stopping it suddenly is risky, so tapering slowly under a doctor's guidance is the safe way.",
    signs: ["I feel I cannot sleep or cope without it", "I need more to get the same effect", "I feel shaky and anxious when I miss it", "I want to stop but I am scared to"],
  },
  "alprazolam-dependence-treatment-nepal": {
    plain: "Alprazolam works quickly but can lead to dependence, and stopping suddenly can be dangerous. A slow, planned reduction with a doctor protects you and keeps anxiety under control.",
    signs: ["I take it more often than I should", "My anxiety bounces back stronger between doses", "I feel unwell when I run out", "I have tried to stop and could not"],
  },
  "roxy-oxycodone-addiction-treatment-nepal": {
    plain: "Oxycodone, often called Roxy, is a strong opioid with a high risk of addiction and overdose. Medical treatment makes stopping safer and reduces the chance of going back.",
    signs: ["I need more and more to feel normal", "I get withdrawal symptoms when I stop", "I take it for the high and not only for pain", "I am scared about overdose"],
  },
  "online-addiction-treatment-consultation-abroad-nepal": {
    plain: "You can start addiction treatment by video even when you are abroad, or when your family at home is worried about you. It is private, in Nepali, and a first step when you are ready.",
    signs: ["I live abroad and want to quit", "My family is worried and far away", "I am too ashamed to go in person", "I want help I can do from my room"],
  },
};
