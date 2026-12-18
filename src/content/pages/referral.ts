import { faqTabs } from "../faqs";
import { complianceBadgesColor, reviews } from "../trust";
import type { ImageAsset } from "../types";
import type { PageContent } from "./types";

const img = (src: string, alt: string, width: number, height: number): ImageAsset => ({ src: `/images/${src}`, alt, width, height });


/** Endorsements shown in the hero carousel of both referral pages. */
export const endorsements = [
  { name: "Julia Stanford, MD", role: "Stanford MD, Concierge Internal Medicine & Pediatrics", quote: "I have enjoyed a collaborative relationship with Dr. Dodini and Dodini Behavioral Health (now AXON ADHD) for nearly 18 years. I have come to trust his team to provide exceptional individual psychotherapy, couples therapy, and adult ADHD testing. The AXON adult ADHD testing protocol allows me to get diagnostic clarity within 24 to 48 hours of our referral. Patients love his bedside manner. I love that he gives us clear, concise, differential diagnoses with reports that give us the objective data and recommendations I need to make decisions about whether to prescribe medication and how much to get the best treatment possible. I love that his test takes the guesswork out of making a determination of whether to prescribe a stimulant or not." },
  { name: "Sam Pappas, M", role: "Pappas Health", quote: "It is with great pleasure that I share my excellent experiences with Dr. Aaron Dodini and his dynamic team at AXON ADHD. I’ve had the privilege to have collaborated with Aaron for over 15 years and have found his holistic and comprehensive approach to emotional health a breath of fresh air. His belief in growth and learning of life’s lessons through the company of others connects relevantly with my belief based on the traditional Greek wisdom that we should all strive to have meaningful connections with others as a counterweight to the hyperindividualism and isolation of our fractured society. Dr. Dodini’s broad and extensive system to help my patients and I effectively diagnose the growing epidemic of ADHD has been very helpful. The ease and speed of the process coupled with the accuracy and details of the report has given my team and I confidence in our ability to personalize treatment recommendations while also better understanding the possibility that other concomitant factors such as anxiety and depression may also be contributing to a patient’s challenges. Having reliable and objective data that I trust and can review with patients has also been very valuable to my care of the patient. I highly recommend that physicians and clinicians involved in the care of those who may suffer from ADHD utilize Dr. Dodini’s comprehensive yet easy program." },
  { name: "S.S., M", role: "President, Premier Primary Care Physicians; Professor, Georgetown University School of Medicine", quote: "Given the complexities of diagnosing ADHD in adults with potentially overlapping conditions (e.g. depression, anxiety, sleep issues, and disordered eating), I trust the process that Dr. Dodini and his team at AXON ADHD have developed. I am confident that this approach ensures my patients receive the most appropriate care." },
  { name: "Jennie Byrne, MD, Ph.D", role: "Constellation PLL", quote: "Dr. Aaron Dodini brings a rare combination of deep ADHD expertise and a practical, grounded approach. He takes the time to carefully differentiate ADHD from other conditions that can look similar, and the AXON ADHD model makes it easier for patients to access a high-quality assessment without unnecessary delays or cost. I would confidently recommend Dr. Dodini to primary care clinicians and to anyone seeking a thoughtful, evidence-based ADHD evaluation." },
  { name: "Dr Arti Lal, MD", role: "Austin, Texas", quote: "I have known Dr. Dodini for the past 5 years doing collaborative work in the ADHD space. Dr Dodini, besides being a very astute and smart clinician, is very empathetic, an excellent listener, and kindhearted. He is always seeking to understand and provide intelligent patient-centered care. He brings out the best in his patients and colleagues, while constantly seeking new ways to help patients." },
  { name: "Sarah Cheyette, MD", role: "Pediatric Neurologist ADHD Expert", quote: "I’ve known Aaron to be a very knowledgeable, forward-thinking psychologist who is passionate about ADHD assessment and care. His proactive screening system is exciting to hear about and will help a lot of people who would otherwise be missed." },
  { name: "Ryan R. Gorman, MSN, RN, PMHNP-BC", role: "Adult Psychiatric Mental Health Nurse Practitioner", quote: "As a psychiatric nurse practitioner, I’ve referred multiple clients to Dr. Dodini and AXON ADHD for ADHD assessment and have received 100% positive feedback. My clients describe the process as thorough, accurate, and clearly explained, and many share real relief in finally having an answer after years of negative self-perception. Whenever I reach out, Dr. Dodini is quick to respond and consistently warm, kind, and eager to help. I genuinely trust him with my clients. As a provider licensed in multiple states, I also appreciate being able to refer clients outside of Virginia, especially when local options are limited or wait times are long." },
  { name: "Danielle Vaeth", role: "QbTech, Head of Strategic Market Development - US", quote: "Having worked closely with Dr. Aaron Dodini for the past decade and as part of the ADHD Expert Consortium, I’ve seen firsthand his commitment to improving how ADHD is identified and treated. AXON ADHD is a natural extension of that work—bringing together objective measurement, clinical insight, and scalable access in a way that actually moves the field forward." },
];

/** Names and designations as listed on the live university referral page; quotes are the originals in `endorsements`. */
const universityTestimonials = [
  { name: "Julia Stanford, MD", role: "JCStanford MD, Concierge Internal Medicine & Pediatrics" },
  { name: "Sam Pappas, MD", role: "Pappas Health" },
  { name: "S.S., MD", role: "President, Premier Primary Care Physicians; Professor, Georgetown University School of Medicine" },
  { name: "Jennie Byrne, MD, Ph.D", role: "Constellation PLL" },
  { name: "Dr Arti Lal, MD", role: "Austin, Texas" },
  { name: "Sarah Cheyette, MD", role: "Pediatric Neurologist ADHD Expert" },
  { name: "Ryan R. Gorman, MSN, RN, PMHNP-BC", role: "Adult Psychiatric Mental Health Nurse Practitioner" },
  { name: "Danielle Vaeth", role: "QbTech, Head of Strategic Market Development - US" },
].map((t, i) => ({ ...t, quote: endorsements[i].quote }));

const earlyReferral = [
  { title: "Earlier Diagnosis & Intervention", text: "Identify ADHD before complications develop, enabling timely treatment and support.", icon: "schedule" as const },
  { title: "Reduced Substance Use Risk", text: "Early treatment cuts substance abuse risk by up to 50% in vulnerable populations.", icon: "shield" as const },
  { title: "Improved Academic Retention", text: "Diagnosed students stay enrolled longer, reducing dropout rates and increasing graduation.", icon: "graduation" as const },
  { title: "Lower Healthcare Costs", text: "Early intervention reduces emergency visits, hospitalizations, and long-term medical expenses.", icon: "receipt" as const },
  { title: "Better Long-Term Health", text: "Treatment improves life expectancy, mental health, and overall quality of life.", icon: "heart" as const },
];

/** Reviews shown in the university "What Universities Say" carousel: the eight endorsements above plus the three patient reviews, worded as on the live university referral page. */
const universityReviews = [
  ...universityTestimonials,
  { name: "Carlos R", role: "IT Professional", quote: "Dr. Dodini helped me interpret my QB Check results with empathy and transparency. He carefully explained the diagnosis, what the test measures, and provided resources to guide my next steps. I appreciate his prompt responses and commitment to comprehensive mental health care." },
  { name: "Hannah B", role: "Small Business Owner", quote: "I had a wonderful experience working with Dr. Dodini! My testing was in May 2020 so I was unsure of how it would work because of the pandemic, but everything was super easy and I received my results very quickly! Thank you!!!!" },
  { name: "Kristy G.", role: "Business Professional", quote: "Scheduling the test and follow-up appointment was really easy, and everything was handled online (due to COVID). During the follow-up, Dr. Dodini carefully went over my results and explained everything thoroughly, then communicated with my primary care to share the results and analysis, and his recommendations. I wish I'd found his office sooner; it was a great experience." },
];

const contact = (label: string) => ({ label, href: "#contact" });
const howItWorks = { label: "Learn How Referral Works", href: "#How-Referral-works" };

export const universityReferralPage: PageContent = {
  path: "/adhd-referral-for-universities/",
  breadcrumb: "Referral University",
  meta: {
    title: "ADHD Referral for Universities Made Simple",
    description: "AXON ADHD catches early signals and connects students to free screening and fast, affordable ADHD evaluations before issues escalate — at no cost to the university.",
    image: "/images/hero/adhd-university-referral-support.webp",
  },
  sections: [
    {
      type: "hero",
      variant: "network",
      title: "ADHD Referral for Universities Made Simple",
      accent: "Universities",
      network: {
        hubLabel: "REFERRAL-FOR-UNIVERSITIES",
        logos: [
          { src: "/images/trust/partners/george-mason-disability-services-logo.svg", alt: "George Mason University Disability Services logo", width: 569, height: 181 },
          { src: "/images/trust/partners/american-university-logo.svg", alt: "American University logo", width: 1137, height: 183 },
          { src: "/images/trust/partners/william-and-mary-logo.svg", alt: "William & Mary logo", width: 1227, height: 126 },
          { src: "/images/trust/partners/virginia-tech-logo.svg", alt: "Virginia Tech logo", width: 248, height: 124 },
          { src: "/images/trust/partners/marymount-university-logo.svg", alt: "Marymount University logo", width: 349, height: 124 },
          { src: "/images/trust/partners/wgu-logo.svg", alt: "Western Governors University logo", width: 352, height: 123 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-gw-medical-faculty-associates.webp", alt: "George Washington University Medical Faculty Associates logo", width: 289, height: 88 },
          { src: "/images/trust/partners/northern-virginia-family-service-logo-referral.webp", alt: "NVFP logo", width: 433, height: 204 },
        ],
      },
      text: ["Universities don’t have a visibility problem—they have a timing problem. Students are often identified too late, when they’re already behind and at risk. AXON ADHD catches early signals and connects them to support before issues escalate."],
      ctas: [contact("Claim Your University Account"), howItWorks],
      image: { src: "/images/hero/adhd-university-referral-support.webp", alt: "ADHD testing for college students: university ADHD referral pathway for disability services", width: 1672, height: 941 },
      trust: true,
    },
    { type: "testimonialCarousel", variant: "fan", title: "1,000’s Students & Patients Supported", accent: "1,000’s", subtitle: "Across universities and clinics, professionals trust AXON ADHD to deliver timely, high-quality support.", items: universityTestimonials },
    { type: "badges", variant: "compliance", flat: true, lightCard: true, title: "Clinical Standards & Compliance You Can Trust", accent: "You Can Trust", subtitle: "We follow industry-leading medical, privacy, and security frameworks to ensure every assessment, referral, and report is handled with complete integrity.", note: "Your privacy, security, and trust are at the center of everything we do.", badges: complianceBadgesColor },
    {
      type: "features",
      title: "Why Partner With AXON ADHD",
      noPill: true,
      subtitle: "Purpose-built to deliver high-quality ADHD support while saving time and creating value for universities and student support programs.",
      lead: "For Universities & Colleges",
      variant: "partner",
      accent: "AXON ADHD",
      headline: { text: "A Trusted Partner for Universities", accent: "Universities" },
      image: { src: "/images/referral-for-universities/university-referral-trusted-partner-universities.webp", alt: "Two university students talking at a library table", width: 1536, height: 1024 },
      imageChips: [
        { label: "Student success", icon: "graduation" },
        { label: "Retention", icon: "repeat" },
        { label: "Financial protection", icon: "wallet" },
      ],
      items: [
        { title: "Early Identification of at-risk students", text: "ADHD, depression, anxiety, and substance abuse are the leading causes of dropout.", icon: "user" },
        { title: "Protect the Investment", text: "A lost semester can cost families dearly, and the school risks losing the student entirely.", icon: "shield" },
        { title: "One streamlined screening", text: "for ADHD, anxiety, depression, and substance use", icon: "clipboard" },
        { title: "Fast, Accurate, Affordable Diagnosis", text: "without adding staff or operational burden", icon: "clock" },
      ],
      quote: "“Early ADHD identification protects both student outcomes and institutional revenue.”",
    },
    {
      type: "features",
      title: "The Hidden ADHD Gap",
      subtitle: "Understanding the scale of undiagnosed ADHD and its impact on individuals, institutions, and healthcare systems.",
      variant: "gap",
      accent: "ADHD Gap",
      items: [
        { title: "1 in 4", accent: "blue", text: "College students have ADHD", detail: "Higher prevalence than general population" },
        { title: "3x", accent: "red", text: "Higher dropout risk", detail: "Compared to neurotypical peers" },
        { title: "Only 25%", accent: "green", text: "Receive academic accommodations", detail: "Despite diagnosis or suspected ADHD" },
        { title: "-0.5 to -1.0 GPA", accent: "orange", text: "Average GPA gap", detail: "Vs. peers without ADHD or related conditions." },
        { title: "60%", accent: "purple", text: "Have a comorbid mental health condition", detail: "Anxiety, depression, or both" },
        { title: "$1,400+", accent: "teal", text: "Additional annual cost per student", detail: "From unmanaged ADHD to institutions" },
      ],
    },
    {
      type: "features",
      title: "What Happens When ADHD Is Untreated",
      subtitle: "The cascading consequences of undiagnosed ADHD across health, productivity, and economic outcomes.",
      variant: "ribbon",
      accent: "ADHD Is Untreated",
      items: [
        { title: "Undiagnosed ADHD", accent: "blue", text: "Symptoms go unrecognized" },
        { title: "Mental Health", accent: "red", text: "3× higher risk of depression & anxiety" },
        { title: "Academic Impact", accent: "green", text: "22+ academic days lost per year" },
        { title: "$24.5 Million", accent: "orange", text: "Annual lost tuition due to dropout for a midsize state university." },
      ],
    },
    {
      type: "features",
      title: "The Cost of Missed ADHD on Campus",
      subtitle: "Undiagnosed ADHD drives dropout rates, reduces retention, and costs universities millions in lost revenue.",
      variant: "campusBanner",
      accent: "ADHD on Campus",
      items: [
        { title: "30–50%", accent: "blue", text: "Of college dropouts cite mental health or substance use." },
        { title: "$50–100M", accent: "orange", text: "Lost every 6 years in tuition & alumni revenue." },
        { title: "$35K–80K", accent: "green", text: "Lost per student per year due to untreated ADHD & co-occurring conditions." },
      ],
      footnote: "Per Student Impact: Early ADHD Identification Can Save Institutions $35K–$80K Per Student Per Year In Retention And Support Costs.",
    },
    {
      type: "features",
      title: "Why Early Referral Matters",
      subtitle: "Early identification in primary care and universities significantly improves population health and financial outcomes.",
      variant: "earlyReferral",
      flat: true,
      accent: "Referral Matters",
      image: { src: "/images/referral-for-universities/referral-why-early-referral-matters.webp", alt: "Clinicians with Patient, Clinic and University connected to the AXON ADHD brain mark", width: 1024, height: 609 },
      items: earlyReferral.map((e, i) => ({ title: e.title, text: e.text, accent: (["blue", "green", "orange", "pink", "purple"] as const)[i] })),
    },
    {
      type: "cta",
      variant: "screening",
      ctaStyle: "homepage",
      title: "Proactive, Free Screening is the First Step Toward Better Outcomes",
      accent: "Better Outcomes",
      subtitle: "Early identification of ADHD, depression, anxiety, and substance use supports student success while protecting family investment and preventing revenue loss from dropouts.",
      primary: contact("Partner with AXON Digital Health & Diagnosis"),
      stats: [
        { value: "48 Hours", label: "Referral turnaround time", accent: "cyan" },
        { value: "30%", label: "Incoming students with undiagnosed ADHD or related concerns.", accent: "green" },
        { value: "30–50%", label: "First-year dropouts citing mental health or substance use as a primary reason.", accent: "orange" },
      ],
    },
    {
      type: "steps",
      id: "How-Referral-works",
      variant: "stack",
      deepBg: true,
      compact: true,
      title: "How Our Referral Workflow Works",
      subtitle: "Our automated workflow helps universities invite students to complete assessments, delivering trusted results through a behavioral health partner.",
      items: [
        { title: "Partner with AXON ADHD", text: "At no cost to the school and easy integration with your learning management system (LMS).", portrait: { src: "/images/referral-for-universities/referral-workflow-dr-dodini-portrait.webp", alt: "Dr. Aaron Dodini smiling in a bright office", width: 1540, height: 950 }, image: { src: "/images/referral-for-universities/university-referral-workflow-partner-with-axon.webp", alt: "Phone screen showing a call from Dr. Aaron Dodini", width: 820, height: 460 } },
        { title: "University Details Entered", text: "AXON identifies your preferred workflow to make it easy for your team to provide proactive, free screenings for all your students and staff.", mock: "form" },
        { title: "Magic Link Shared", text: "AXON generates a link that can be shared within your LMS messaging system to invite students to complete the free screening 2-4 weeks prior to the start of a new academic year/semester.", framed: true, image: { src: "/images/referral-for-universities/university-referral-workflow-magic-link.webp", alt: "Send Magic Link screen for a point of contact", width: 820, height: 499 } },
        { title: "Students Complete Free Screening", text: "Students easily complete the screening on their phone or laptop in 4-5 minutes.", image: { src: "/images/referral-for-universities/university-referral-workflow-student-free-screening.webp", alt: "Basic details form with the referral source listed as a university", width: 2449, height: 1699 } },
        { title: "Screening Results Automatically Shared", text: "Students/Families receive screening results. If risk is elevated, students are immediately directed to an FDA-cleared, comprehensive neuropsych evaluation via provided link.", image: { src: "/images/referral-shared/referral-workflow-complete-free-assessment.webp", alt: "Welcome to Your Free ADHD Assessment screen", width: 1224, height: 838 } },
        { title: "Consultation with AXON's team of Clinical Psychologists", text: "Within days, students meet virtually with an AXON psychologist to review data, confirm diagnosis, and discuss treatment. Students receive a concise report including accommodation recommendations to streamline disability support protocols within the school.", image: { src: "/images/referral-for-universities/university-referral-workflow-consultation-report.webp", alt: "QbCheck report with objective and detailed results", width: 721, height: 451 } },
      ],
    },
    { type: "cta", variant: "plain", ctaStyle: "homepage", accent: "ADHD alone.", title: "You don't have to manage ADHD alone.", subtitle: "Help your students get clarity and treatment quickly through our streamlined University referral workflow.", primary: contact("Claim Your University Account"), secondary: howItWorks },
    {
      type: "features",
      title: "Key Benefits for University",
      subtitle: "AXON ADHD streamlines student intake, improves campus communication, and supports better student success decisions.",
      variant: "universityBenefits",
      flat: true,
      accent: "University",
      image: { src: "/images/referral-for-universities/referral-key-benefits-clinician-and-patient.webp", alt: "Clinician smiling while speaking with a patient", width: 2916, height: 1488 },
      columns: 5,
      items: [
        { title: "Fast Student Import", text: "Import existing students into AXON ADHD in a few clicks.", icon: "users", accent: "blue" },
        { title: "Secure Data Exchange", text: "Industry-level encryption for secure student information transfer.", icon: "lock", accent: "green" },
        { title: "Better Student Insights", text: "Receive comprehensive ADHD assessment reports for referred students.", icon: "filecheck", accent: "orange" },
        { title: "Coordinated Support", text: "Streamlined communication between university teams and students.", icon: "chat", accent: "pink" },
        { title: "Zero Setup Cost", text: "Free, fast onboarding with no technical integration required.", icon: "sparkles", accent: "purple" },
      ],
    },
    { type: "testimonialCarousel", variant: "fan", accent: "AXON ADHD", title: "What Universities Say About AXON ADHD", subtitle: "Academic institutions, primary care providers, and families trust AXON ADHD for clear evaluations and streamlined student referral support.", items: universityReviews },
    { type: "faq", variant: "split", accent: "Questions", aside: { title: "Have Questions?", text: "Find quick answers to the most common questions about AXON ADHD's university partnerships." }, title: "Frequently Asked Questions", subtitle: "We have the answers for you!", faqs: faqTabs[1].items },
    { type: "contact", variant: "university" },
  ],
};

export const pcpReferralPage: PageContent = {
  path: "/referral-adhd-partners/",
  breadcrumb: "Referral PCP",
  meta: {
    title: "ADHD Referral Partner Program for Primary Care Providers",
    description: "Partner with AXON ADHD to identify at-risk patients early and gain diagnostic clarity before visits at no cost — freeing staff, reducing strain, and improving patient care and revenue.",
    image: "/images/hero/axon-adhd-referral-program-banner.webp",
  },
  sections: [
    {
      type: "hero",
      variant: "network",
      title: "ADHD Referral Partner Program for Primary Care Providers",
      accent: "Primary Care Providers",
      network: {
        hubLabel: "PRIMARY CARE PROVIDERS",
        // Clockwise from the top, as drawn in the partner diagram further down this page.
        logos: [
          { src: "/images/referral-for-pcp/pcp-partner-logo-privia-health.webp", alt: "Privia Health logo", width: 260, height: 92 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-inova.webp", alt: "Inova logo", width: 280, height: 70 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-mdvip.webp", alt: "MDVIP logo", width: 255, height: 76 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-closeknit.webp", alt: "CloseKnit logo", width: 282, height: 66 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-dc-primary-care.webp", alt: "DC Primary Care logo", width: 228, height: 150 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-vhc-health.webp", alt: "VHC Health logo", width: 285, height: 100 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-gw-medical-faculty-associates.webp", alt: "GW Medical Faculty Associates logo", width: 289, height: 88 },
          { src: "/images/referral-for-pcp/pcp-partner-logo-northern-virginia-family-service.webp", alt: "NVFP logo", width: 291, height: 108 },
        ],
      },
      text: ["Partner with AXON ADHD through our ADHD Referral Partners Program to identify at-risk patients early and gain diagnostic clarity before visits at no cost. Our ADHD Referral Partners solution helps free up staff, reduce strain, and improve patient care and revenue."],
      ctas: [contact("Claim Your PCP Account"), howItWorks],
      image: { src: "/images/hero/axon-adhd-referral-program-banner.webp", alt: "ADHD assessment referral for primary care providers: objective adult ADHD testing partner", width: 1671, height: 941 },
      trust: true,
    },
    // Same video section as the ADHD Care page, without its icon cards.
    {
      type: "features",
      title: "ADHD Diagnostic Certainty for Primary Care Groups",
      accent: "Primary Care Groups",
      video: { id: "_IuY6Geg48Y", title: "ADHD Diagnostic Certainty for Primary Care Groups" },
      subtitle:
        "AXON ADHD partners with primary care groups to provide free, proactive behavioral health screening for depression, anxiety, substance use, and ADHD. When appropriate, we follow that up with comprehensive, FDA-cleared objective testing, so medical providers can provide the right treatment.",
      items: [],
    },
    // The partner count and all of the home page's Google reviews, in the same fanned-card section as the university page.
    { type: "testimonialCarousel", variant: "fan", accent: "100+", title: "100+ Providers and institutions\ncollaborating with AXON ADHD", items: reviews.map((r) => ({ quote: r.text, name: r.name, role: "Google review" })) },
    { type: "badges", variant: "compliance", flat: true, lightCard: true, note: "Your privacy, security, and trust are at the center of everything we do.", accent: "You Can Trust", title: "Clinical Standards & Compliance You Can Trust", subtitle: "We follow industry-leading medical, privacy, and security frameworks to ensure every assessment, referral, and report is handled with complete integrity.", badges: complianceBadgesColor, image: img("referral-shared/referral-clinical-standards-compliance.webp", "Clinical standards and compliance", 1341, 1173) },
    {
      type: "features",
      title: "Why Partner With AXON ADHD",
      subtitle: "Purpose-built to deliver high-quality ADHD support while saving time and creating value for primary care practices and your patients.",
      lead: "For Primary Care Providers",
      leadIcon: "stethoscope",
      noPill: true,
      variant: "partner",
      accent: "AXON ADHD",
      headline: { text: "A Trusted Partner for Primary Care Providers", accent: "Primary Care Providers" },
      image: { src: "/images/referral-for-pcp/pcp-referral-trusted-partner-primary-care-providers.webp", alt: "A primary care physician reviewing results on a tablet with a patient", width: 1533, height: 1026 },
      imageChips: [
        { label: "High-quality care", icon: "star" },
        { label: "New revenue", icon: "trend" },
        { label: "Reduced workload", icon: "user-minus" },
      ],
      items: [
        { title: "Early Identification", text: "of ADHD and co-occurring conditions", icon: "users" },
        { title: "Reduce Repeat Visits", text: "and diagnostic uncertainty", icon: "shield" },
        { title: "One Streamlined Screening", text: "for ADHD, anxiety, depression, and substance use", icon: "clipboard" },
        { title: "Faster Diagnosis", text: "without adding staff or operational burden", icon: "zap" },
      ],
      quote: "“Turn unmet behavioral health demand into coordinated care without increasing clinician workload.”",
    },
    {
      type: "features",
      title: "The Hidden ADHD Gap",
      subtitle: "Understanding the scale of undiagnosed ADHD and its impact on individuals, institutions, and healthcare systems.",
      variant: "gap",
      accent: "ADHD Gap",
      items: [
        { title: "1 in 9", accent: "blue", icon: "users", text: "Adults with ADHD properly diagnosed", detail: "Up to 90% remain undiagnosed" },
        { title: "1 in 4", accent: "red", icon: "question", text: "Adults suspect ADHD", detail: "But have never been evaluated" },
        { title: "7–9 years lost", accent: "green", icon: "hourglass", text: "Reduction in life expectancy", detail: "Due to untreated ADHD" },
        { title: "2-3x", accent: "orange", icon: "shield", text: "Higher risk of substance abuse", detail: "Compared to general population" },
        { title: "3x", accent: "purple", icon: "frown", text: "Higher rates of depression & anxiety", detail: "With untreated ADHD" },
        { title: "$143 - $266B", accent: "teal", icon: "receipt", text: "Annual U.S. economic burden", detail: "From undiagnosed ADHD" },
      ],
    },
    {
      type: "features",
      title: "What Happens When ADHD Is Untreated",
      subtitle: "The cascading consequences of undiagnosed ADHD across health, productivity, and economic outcomes.",
      variant: "ribbon",
      accent: "ADHD Is Untreated",
      items: [
        { title: "Undiagnosed ADHD", accent: "blue", text: "Symptoms go unrecognized" },
        { title: "Mental Health", accent: "red", text: "3× depression & anxiety" },
        { title: "Work Impact", accent: "green", text: "22+ workdays lost per year" },
        { title: "Economic Cost", accent: "orange", text: "4× higher medical costs" },
      ],
    },
    { type: "features", variant: "earlyReferral", flat: true, accent: "Referral Matters", title: "Why Early Referral Matters", subtitle: "Early identification in primary care significantly improves patient outcomes and reduces long-term healthcare costs.", image: { src: "/images/referral-for-universities/referral-why-early-referral-matters.webp", alt: "Clinicians with Patient, Clinic and University connected to the AXON ADHD brain mark", width: 1024, height: 609 }, items: earlyReferral.map((e, i) => ({ ...e, accent: (["blue", "green", "orange", "pink", "purple"] as const)[i] })) },
    { type: "cta", variant: "plain", ctaStyle: "homepage", accent: "Better Outcomes", title: "Referral Is the First Step Toward Better Outcomes", subtitle: "Early ADHD identification improves patient health and practice outcomes. Join leading healthcare providers improving ADHD care delivery.", primary: contact("Become Referral Partner") },
    {
      type: "steps",
      id: "How-Referral-works",
      variant: "stack",
      deepBg: true,
      compact: true,
      title: "How Our Referral Workflow Works",
      subtitle: "Our automated workflow helps providers invite patients to complete assessments, delivering trusted results through a behavioral health partner.",
      items: [
        { title: "Partner with AXON ADHD", text: "We integrate with your EHR at no cost to your practice.", portrait: { src: "/images/referral-for-universities/referral-workflow-dr-dodini-portrait.webp", alt: "Dr. Aaron Dodini smiling in a bright office", width: 1540, height: 950 }, image: img("referral-for-pcp/pcp-referral-workflow-partner-with-axon.webp", "Phone call screen showing Dr. Aaron Dodini's number, (703) 909-5101, for partner practices to contact AXON ADHD", 2593, 1454) },
        { title: "Provider Details Entered", text: "AXON identifies your preferred workflow to make it easy for your team to provide proactive, free screenings for all your patients.", mock: "form" },
        { title: "Magic Link Shared", text: "AXON generates a link that can be shared within your EHR messaging system to invite patients to complete the free screening two weeks prior to their annual visit.", framed: true, image: img("referral-for-pcp/pcp-referral-workflow-magic-link.webp", "Partner practice referral form with patient contact details and a Send Magic Link button", 2400, 1460) },
        { title: "Patients Complete Free Assessment", text: "Patients easily complete the screening on their phone or laptop in 4–5 minutes.", image: img("referral-shared/referral-workflow-complete-free-assessment.webp", "Welcome screen of the free ADHD assessment showing it takes 5 to 10 minutes and 20 simple questions", 1224, 838) },
        { title: "Screening Results Automatically Shared", text: "All parties receive screening results. If risk is elevated, patients are immediately directed to an FDA-cleared neuropsych evaluation via a provided link.", image: img("referral-for-pcp/pcp-referral-workflow-receive-result.webp", "Assessment results screen showing a moderate overall risk and PHQ-9, GAD-7 and ASRS screening scores", 1168, 820) },
        { title: "Consultation with AXON's team of Clinical Psychologists", text: "Within days, patients meet virtually with an AXON psychologist to review data, confirm diagnosis, and discuss treatment. Both patient and PCP receive a concise report before the annual visit, enabling faster, confident care.", image: img("referral-for-pcp/pcp-referral-workflow-clinician-consultation.webp", "AXON ADHD clinicians standing together around a diagram linking patient, clinic and university", 1891, 1125) },
      ],
    },
    { type: "cta", variant: "plain", ctaStyle: "homepage", accent: "for Your Practice", title: "Fast, Seamless ADHD Referrals for Your Practice", subtitle: "Help your patients get clarity and treatment quickly through our streamlined PCP referral workflow.", primary: contact("Claim Your PCP Account"), secondary: howItWorks },
    {
      type: "features",
      title: "Key Benefits for PCPs",
      subtitle: "AXON ADHD streamlines patient intake, enhances provider communication, and supports better clinical decision-making.",
      variant: "universityBenefits",
      flat: true,
      accent: "PCPs",
      image: { src: "/images/referral-for-universities/referral-key-benefits-clinician-and-patient.webp", alt: "Clinician smiling while speaking with a patient", width: 2916, height: 1488 },
      columns: 5,
      items: [
        { title: "Fast Patient Import", text: "Import existing patients into AXON ADHD in a few clicks.", icon: "users", accent: "blue" },
        { title: "Secure, HIPAA-Compliant Data Exchange", text: "Industry-level encryption for safe data transfer.", icon: "lock", accent: "green" },
        { title: "Better Clinical Insights", text: "Receive comprehensive ADHD assessment reports for your patients.", icon: "filecheck", accent: "orange" },
        { title: "Coordinated Care", text: "Streamlined communication between PCPs, clinicians, and patients.", icon: "chat", accent: "pink" },
        { title: "Zero Setup Cost", text: "Free, fast onboarding with no technical integration required.", icon: "sparkles", accent: "purple" },
      ],
    },
    { type: "cta", variant: "blue", title: "Get a TRUE Collaborative Partner for Behavioral Health Needs.", subtitle: "Have confidence in the care you provide and the partners you trust to give you objective, validated diagnostic certainty.", primary: contact("Contact Us") },
    { type: "testimonialCarousel", variant: "fan", accent: "AXON ADHD", title: "What PCPs Say About AXON ADHD", subtitle: "PCPs trust AXON ADHD for clear, accurate evaluations and seamless patient referrals.", items: endorsements },
    { type: "faq", variant: "split", accent: "Questions", aside: { title: "Have Questions?", text: "Find quick answers to the most common questions about the AXON ADHD referral partner program for primary care providers.", link: { label: "View all FAQs", href: "/adhd-faqs/" } }, title: "Frequently Asked Questions", subtitle: "We have the answers for you!", faqs: faqTabs.find((t) => t.id === "primary-care")?.items ?? faqTabs[0].items },
    { type: "contact", variant: "pcp" },
  ],
};
