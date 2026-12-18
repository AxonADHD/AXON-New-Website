import type { IconName } from "@/components/ui/FeatureIcon";
import { ctas, links } from "./site";

export const hero = {
  titleLines: ["ADHD Is More Than", "A Focus Problem—"],
  /** Rendered in light blue; `underline` gets the hand-drawn curve beneath it. */
  titleAccent: { lead: "It’s an ", underline: "Identity Problem." },
  /** Each entry is its own line from sm up. */
  subtitleLines: ["You’re exhausted, but you’re not broken.", "We can prove it."],
  trust: { label: "Google Reviews", rating: "4.9", reviews: "(100+ reviews)" },
  video: "/videos/axon_adhd_hero_section_video.mp4",
  /** Smaller encode of `video` for phones. Re-create it whenever `video` changes. */
  mobileVideo: "/videos/axon_adhd_hero_section_video-mobile.mp4",
  /** First frame of `video`: shown while it loads and to visitors who prefer reduced motion. */
  poster: { src: "/images/hero/home-hero-video-poster-v2.webp", alt: "Man at an office desk struggling to concentrate on his laptop", width: 1920, height: 1080 },
};

const signImage = (name: string, alt: string, width = 1672, height = 941) => ({ src: `/images/homepage/adhd-signs/home-adhd-signs-${name}.webp`, alt, width, height });

export const symptoms = {
  title: { lead: "Does this ", highlight: "sound like you?" },
  subtitle: "Many adults experience these signs. They can be part of ADHD, and you’re not alone.",
  /** In order; `icon` is a FeatureIcon name and `tone` picks the card accent. */
  items: [
    {
      title: "I start tasks but don’t finish",
      icon: "todo",
      tone: "green",
      image: { ...signImage("task-initiation-3", "Woman with curly hair in a green sweater, one finger on her cheek, deep in thought", 1553, 1013), position: "90% 20%" },
    },
    {
      title: "My mind feels constantly busy",
      icon: "mind",
      tone: "blue",
      image: signImage("racing-thoughts-2", "Man in glasses and a denim shirt deep in thought, his hand on his chin", 1536, 1024),
    },
    {
      title: "I feel overwhelmed by simple things",
      icon: "overwhelm",
      tone: "orange",
      image: signImage("overwhelmed", "Woman holding her head, feeling overwhelmed"),
    },
    {
      title: "I struggle with time and deadlines",
      icon: "hourglass",
      tone: "purple",
      image: signImage("time-management", "Desk calendar with sticky notes beside an alarm clock"),
    },
    {
      title: "I feel frustrated with myself",
      icon: "frown",
      tone: "coral",
      image: signImage("self-frustration", "Man resting his head on his hand, looking frustrated"),
    },
    {
      title: "I’ve wondered if it’s ADHD",
      icon: "question",
      tone: "yellow",
      // `position` keeps both her face and the question marks inside the card's crop.
      image: { ...signImage("self-discovery-2", "Woman looking thoughtful beside floating question marks", 1536, 1024), position: "45% 20%" },
    },
  ] satisfies Array<{ title: string; icon: IconName; tone: string; image: unknown }>,
  reassurance: ["You’re not lazy. You’re not broken.", "You may just need the right support."],
  cta: ctas.screening,
};

export const services = {
  /** Rendered as `title` + " " + `titleAccent` (accent in a blue-to-cyan gradient): "How we support you". */
  title: "How we",
  titleAccent: "support you",
  subtitle: "Comprehensive, personalized, and evidence-based ADHD support designed to help you thrive.",
  items: [
    {
      title: "Behavioral Health Screening",
      tagline: "Depression? Anxiety? ADHD?",
      text: "A quick online screener to help identify if your symptoms may be ADHD-related.",
      href: "/comprehensive-adhd-assessment/",
      icon: "screening",
      video: "/videos/home-support-behavioral-health-screening-intro.mp4",
      thumbnail: "/images/homepage/how-we-support-you/home-support-behavioral-health-screening-student.webp",
      thumbnailAlt: "Smiling man in a blue shirt at his desk, resting his chin on his hand",
      /** Full-length YouTube video opened by "See Video" (the `video` file above is only the hover clip). */
      fullVideo: { id: "esUAxx-UXCM", title: "Could You Have Undiagnosed ADHD?" },
      tone: "blue",
    },
    {
      title: "Comprehensive ADHD Assessment",
      tagline: "Go deeper with a full evaluation.",
      text: "A clinical evaluation with certified professionals for clear diagnosis and tailored treatment.",
      href: "/comprehensive-adhd-assessment/",
      icon: "assessment",
      video: "/videos/home-support-comprehensive-assessment-intro.mp4",
      thumbnail: "/images/homepage/how-we-support-you/home-support-comprehensive-assessment.webp",
      thumbnailAlt: "Man in a blue shirt explaining the assessment in a bright office",
      fullVideo: { id: "DY1l9JxNwms", title: "AXON ADHD Comprehensive Assessment Video" },
      tone: "teal",
    },
    {
      title: "ADHD Care",
      tagline: "Turn answers into action.",
      text: "Ongoing support to improve focus, build structure, and thrive in everyday life.",
      href: "/adhd-care/",
      icon: "care",
      video: "/videos/home-support-adhd-care.mp4",
      thumbnail: "/images/homepage/how-we-support-you/home-support-adhd-care.webp",
      thumbnailAlt: "Man in a checked shirt talking about ongoing ADHD care in a bright office",
      fullVideo: { id: "go27SIWS4sQ", title: "How AXON ADHD supports adults with ADHD" },
      tone: "violet",
    },
  ] as const,
};

const journeyImage = (name: string, alt: string) => ({ src: `/images/homepage/journey-to-clarity/home-journey-${name}.webp`, alt, width: 1672, height: 941 });

export const journeyToClarity = {
  /** Rendered as `title` + " " + `titleAccent`, with the accent in the same gradient as "support you". */
  title: "Your Journey to",
  titleAccent: "Clarity",
  subtitle: "Six simple steps. Answers and support, from wherever you are.",
  steps: [
    {
      title: "Free Screening",
      text: "Answer questions about ADHD and your well-being. Get immediate results.",
      image: journeyImage("free-screening", "Woman at a laptop completing an ADHD screening on attention, focus, well-being and daily life"),
    },
    {
      title: "Review Your Results",
      text: "See whether a comprehensive evaluation may be helpful.",
      image: journeyImage("review-results", "Man at a laptop reviewing his screening results"),
    },
    {
      title: "Online Evaluation",
      text: "Complete validated assessments and objective QbCheck testing from home.",
      image: journeyImage("online-evaluation", "Woman wearing headphones completing an online ADHD assessment"),
    },
    {
      title: "Clinician Consultation",
      text: "Meet virtually with a licensed ADHD specialist.",
      image: journeyImage("clinician-consultation", "Patient on a video call with a licensed ADHD clinician"),
    },
    {
      title: "Report & Recommendations",
      text: "Receive your diagnostic findings and personalized next steps.",
      image: journeyImage("report-recommendations", "Woman reading her diagnostic report and recommendations on a tablet"),
    },
    {
      title: "Support & Next Steps",
      text: "Explore treatment, coaching, and accommodation options.",
      image: journeyImage("support-next-steps", "Smiling student outdoors with treatment, coaching and accommodation options"),
    },
  ],
  ctas: [ctas.evaluation, ctas.screening],
  disclaimer: "Screening is not a diagnosis. Clinical findings depend on a comprehensive evaluation.",
};

export const mythBuster = {
  // `highlight` and `nextLine` render in brand blue; `nextLine` always starts a new line.
  question: { lead: "Why can’t I ", highlight: "figure this", nextLine: "out?!" },
  feelings: ["Confusion", "Guessing", "Frustration"],
  confused: {
    src: "/images/homepage/adhd-understanding/home-understanding-confusion.webp",
    alt: "Woman resting her chin in her hands, looking up in confusion beneath question marks",
    width: 2280,
    height: 2524,
  },
  // Reading order (also the mobile order); ADHDMythBuster places each stage around the loop by `key`.
  stages: [
    {
      key: "symptoms",
      title: "Many different symptoms",
      image: {
        src: "/images/homepage/adhd-understanding/home-understanding-symptoms-illustration.webp",
        alt: "A worried face, a brain, a thought cloud, a checklist and puzzle pieces",
        width: 1536,
        height: 1024,
      },
    },
    { key: "treatments", title: "Failed treatments" },
    {
      key: "frustration",
      title: "Frustration and hopelessness",
      image: {
        src: "/images/homepage/adhd-understanding/home-understanding-frustration.webp",
        alt: "Woman holding her head in frustration under a tangled scribble",
        width: 1784,
        height: 2116,
      },
    },
    {
      key: "exhaustion",
      title: "Exhaustion",
      image: {
        src: "/images/homepage/adhd-understanding/home-understanding-exhaustion.webp",
        alt: "Woman asleep on a stack of books beside a laptop",
        width: 2500,
        height: 1460,
      },
    },
  ],
  clarity: {
    label: "Diagnostic clarity",
    text: "A clearer understanding can help guide the next step.",
    image: { src: "/images/homepage/adhd-understanding/home-understanding-diagnostic-clarity.webp", alt: "Blue shield with a white check mark", width: 1309, height: 1201 },
    relief: {
      src: "/images/homepage/adhd-understanding/home-understanding-relief.webp",
      alt: "Woman smiling calmly with her hands over her heart",
      width: 1964,
      height: 2588,
    },
  },
  title: { lead: "Attention Deficit ", highlight: "Hyperactivity", nextLine: "Disorder" },
  subtitle: "It’s not what most people think",
  infographic: {
    src: "/images/homepage/adhd-understanding/home-understanding-attention-effort-intelligence.webp",
    alt: "A brain surrounded by distractions such as notifications, alarms, messages, games and music, labeled Attention, Effort and Intelligence",
    width: 544,
    height: 458,
  },
  // Each card reads "ADHD ≠ / Lack of / <text>" (the last two share a line on mobile).
  mythLead: "ADHD ≠",
  mythPrefix: "Lack of",
  myths: [
    { text: "attention", tone: "blue" },
    { text: "effort", tone: "teal" },
    { text: "intelligence", tone: "orange" },
  ],
  definition: "ADHD is a different way of regulating attention, motivation, and emotions—not a lack of ability.",
} as const;

export const weSeeYou = {
  title: "We see you.",
  subtitle: "Your experience is valid.",
  /** `icon`/`tone` are picked up by WeSeeYou. */
  affirmations: [
    { title: "You’re not lazy", icon: "person", tone: "green" },
    { title: "You’re not broken", icon: "heart", tone: "blue" },
    { title: "You’re not alone", icon: "people", tone: "orange" },
    { title: "There’s a reason it feels hard", icon: "bulb", tone: "purple" },
  ],
  image: { src: "/images/homepage/home-not-alone-clinician-consultation.webp", alt: "A smiling woman talking with an ADHD clinician who is taking notes", width: 592, height: 444 },
  cta: ctas.evaluation,
} as const;

export const whyAxon = {
  title: { lead: "You deserve ", highlight: "clarity", tail: " not guesswork" },
  subtitle: "What makes AXON different",
  /** `icon`/`tone` are picked up by WhyAxon. */
  points: [
    { title: "Science-backed ADHD testing", text: "FDA-cleared ADHD test, state-of-the-art ADHD assessment.", icon: "gear", tone: "blue" },
    { title: "Clear, defensible diagnosis", text: "A report you can trust and share with providers.", icon: "clipboard", tone: "green" },
    { title: "Fast results in days", text: "No months-long wait. Answers when you need them.", icon: "clock", tone: "orange" },
    { title: "Personalized treatment plan", text: "Tailored next steps built for your life.", icon: "checklist", tone: "purple" },
  ] as const,
};

export const careYouCanTrust = {
  title: "Care you can trust",
  subtitle: "Built on clinical standards you can rely on",
  /** Each stat headline reads `prefix value suffix label`, e.g. "Costs 90% less"; `text` is the gray line below. */
  stats: [
    { value: 1000, suffix: "+", label: "Clients", text: "Gained clarity" },
    { prefix: "Costs", value: 90, suffix: "%", label: "less", text: "Than traditional testing." },
    { value: 100, suffix: "%", label: "Online Testing", text: "No Traffic, No Hassle" },
  ],
  /** `icon`/`tone` are picked up by CareYouCanTrust. */
  features: [
    { title: "Licensed ADHD specialists", text: "Fully accredited clinicians specializing in ADHD.", icon: "shield", tone: "blue" },
    { title: "Evidence-based assessments", text: "FDA-cleared device provides accurate, objective data and a clear diagnosis.", icon: "award", tone: "green" },
    { title: "Fast appointment availability", text: "Most patients seen within days.", icon: "calendar", tone: "blue" },
    { title: "Insurance-friendly options", text: "Superbill provided for insurance reimbursement.", icon: "card", tone: "orange" },
    { title: "HIPAA secure and private", text: "End-to-end encryption to protect your information.", icon: "lock", tone: "green" },
    { title: "Comprehensive ADHD care", text: "Assessment, diagnosis, and personalized treatment in one place.", icon: "clipboard", tone: "purple" },
  ],
} as const;

export const testimonialsSection = {
  title: "Real People.",
  titleAccent: "Real Relief.",
  subtitle: "Real stories. Real diagnoses. Real clarity.",
};

export const latestBlogs = {
  title: "Latest Blogs",
  subtitle: "Access our growing list of free case studies to simplify your everyday.",
  cta: { label: "Explore All Blogs", href: "/blog/" },
};

/** Same split design as the university referral page's FAQ; the aside links to the full FAQ page. */
export const faqSection = {
  title: "Frequently Asked Questions",
  subtitle: "We have the answers for you!",
  accent: "Questions",
  aside: {
    title: "Have Questions?",
    text: "Find quick answers to the most common questions about ADHD testing, diagnosis, and care with AXON ADHD.",
    link: { label: "View all FAQs", href: "/adhd-faqs/" },
  },
};

export const finalCta = {
  /** Rendered as `title`, then `titleAccent` on its own line: "You're not broken-and / we'll prove it." */
  title: "You're not broken-and",
  titleAccent: "we'll prove it.",
  text: "Many high-achieving adults are told they can’t have ADHD because they’re successful, so it often goes misdiagnosed. But untreated ADHD can lead to anxiety, depression, binge eating, substance use, and loneliness. If you feel unheard, the right diagnosis can help you find the treatment that works.",
  lead: "Take the next step with our comprehensive diagnostic evaluation.",
  primary: { label: "Start Comprehensive Assessment", href: links.comprehensive },
  secondary: { label: "Start Free Assessment", href: links.freeScreening },
  image: { src: "/images/homepage/home-comprehensive-evaluation-cta.webp", alt: "Adult ADHD Diagnostic Evaluation", width: 569, height: 582 },
};

export const contactSection = {
  title: "Get your ADHD care right.",
  subtitle: "Get clear answers, concise treatment, and a collaborative community every step of the way.",
  benefits: ["Take our FREE screening in seconds", "Get an official diagnosis in days", "Get treatment and support to help you thrive."],
  assistance: "Need assistance?",
  responseTime: "We typically respond within 2 business days.",
  formTitle: "Contact Us",
  formIntro: "We'd love to hear from you. Please fill out the form and we'll get back to you as soon as possible.",
};
