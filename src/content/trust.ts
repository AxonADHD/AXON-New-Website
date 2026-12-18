import type { ImageAsset } from "./types";

export const trustBar = {
  google: { src: "/images/trust/trust-google-logo.svg", alt: "Google", width: 14, height: 14 },
  rating: "4.9/5",
  reviews: "(100+ reviews)",
  avatars: [
    { src: "/images/trust/trust-review-strip-avatar-1.webp", alt: "Portrait of a woman with short auburn hair", width: 128, height: 128 },
    { src: "/images/trust/trust-review-strip-avatar-2.webp", alt: "Portrait of a man with a short beard in a blue T-shirt", width: 128, height: 128 },
    { src: "/images/trust/trust-review-strip-avatar-3.webp", alt: "Portrait of a smiling woman with long hair", width: 128, height: 128 },
    { src: "/images/trust/trust-review-strip-avatar-4.webp", alt: "Portrait of a young woman in a light sweater", width: 128, height: 128 },
  ] satisfies ImageAsset[],
  helped: "1,000+ Adults Helped Find Clarity",
  psychologyToday: { src: "/images/trust/trust-psychology-today-verified-badge.webp", alt: "Verified by Psychology Today", width: 1808, height: 870 },
};

/**
 * Logos are cropped to their artwork (no baked-in padding) so `LogoMarquee` can size them by visual weight.
 * `scale` enlarges text-heavy logos whose fine lettering is unreadable at the shared visual weight.
 */
export const partnerLogos = {
  title: "TRUSTED BY LEADING PRIMARY CARE GROUPS, TELEHEALTH PROVIDERS & UNIVERSITIES",
  logos: [
    { src: "/images/trust/partners/inova-logo.webp", alt: "Inova Logo", width: 1151, height: 192, scale: 1.2 },
    { src: "/images/trust/partners/university-logo-unidentified-b.webp", alt: "University seal with a domed tower and laurel branches", width: 192, height: 192 },
    { src: "/images/trust/partners/george-mason-university-disability-services-logo.webp", alt: "George Mason University Disability Services logo", width: 531, height: 144, scale: 1.5 },
    { src: "/images/trust/partners/julia-stanford-md-concierge-medicine-logo.webp", alt: "Julia Stanford, MD Concierge Medicine logo", width: 390, height: 192, scale: 1.4 },
    { src: "/images/trust/partners/western-governors-university-logo.webp", alt: "Western Governors University logo", width: 820, height: 192, scale: 1.2 },
    { src: "/images/trust/partners/partner-logo-unidentified-a.webp", alt: "Virginia Tech logo", width: 399, height: 192 },
    { src: "/images/trust/partners/papa-health-logo.webp", alt: "Pappas Health logo", width: 641, height: 190, scale: 1.25 },
    { src: "/images/trust/partners/privia-health-logo.webp", alt: "Privia Health Logo", width: 825, height: 192, scale: 1.5 },
    { src: "/images/trust/partners/closeknit-logo.webp", alt: "CloseKnit Logo", width: 1069, height: 192, scale: 1.2 },
    { src: "/images/trust/partners/accessibility-services-logo.webp", alt: "University of Maryland Accessibility and Disability Service logo", width: 820, height: 158, scale: 1.6 },
    { src: "/images/trust/partners/medical-services-icon-logo.webp", alt: "Medical emblem of a winged figure with a caduceus", width: 190, height: 180 },
    { src: "/images/trust/partners/northern-virginia-family-service-logo.webp", alt: "NVFP logo", width: 389, height: 122, scale: 1.2 },
    { src: "/images/trust/partners/marymount-university-logo.webp", alt: "Marymount University Logo", width: 563, height: 192, scale: 1.3 },
    { src: "/images/trust/partners/dv-logo.webp", alt: "MDVIP logo", width: 810, height: 182 },
    { src: "/images/trust/partners/american-university-logo.webp", alt: "American University Logo", width: 1563, height: 192, scale: 1.6 },
    { src: "/images/trust/partners/george-washington-university-logo.webp", alt: "George Washington University Logo", width: 748, height: 549 },
    { src: "/images/trust/partners/vhc-health-logo.webp", alt: "VHC Health logo", width: 778, height: 254, scale: 1.1 },
  ] satisfies Array<ImageAsset & { scale?: number }>,
};

export const complianceBadges = [
  { src: "/images/badges/compliance-badge-hipaa.webp", alt: "HIPAA compliant badge", width: 529, height: 116 },
  { src: "/images/badges/compliance-badge-gdpr.webp", alt: "GDPR compliant badge", width: 376, height: 144 },
  { src: "/images/badges/compliance-badge-ccpa.webp", alt: "CCPA compliant badge", width: 376, height: 149 },
  { src: "/images/badges/compliance-badge-soc2.webp", alt: "SOC 2 certified badge", width: 448, height: 218 },
] satisfies ImageAsset[];

/** Full-colour versions of the compliance badges (footer). */
export const complianceBadgesColor = [
  { src: "/images/badges/color/compliance-badge-hipaa-color.png", alt: "HIPAA compliant badge", width: 379, height: 189 },
  { src: "/images/badges/color/compliance-badge-gdpr-color.png", alt: "EU GDPR compliant badge", width: 332, height: 327 },
  { src: "/images/badges/color/compliance-badge-ccpa-color.png", alt: "CCPA compliant badge", width: 468, height: 454 },
  { src: "/images/badges/color/compliance-badge-soc2-color.png", alt: "SOC 2 Type 2 certified badge", width: 251, height: 414 },
] satisfies ImageAsset[];

/** `date` is the Google post date (ISO, from the widget's `data-time`). */
export type Review = { name: string; avatar: string; date: string; rating: number; text: string };

/** Rating summary shown beside the reviews: label and count from the live Trustindex widget, score from the trust bar. */
export const googleRating = { label: "EXCELLENT", score: 4.9, outOf: 5, count: 78 };

/** Google reviews as rendered by the Trustindex widget on the live home page. */
export const reviews: Review[] = [
  {
    name: "Brett Hammer",
    avatar: "/images/trust/reviews/brett-hammer.png",
    date: "2026-08-21",
    rating: 5,
    text: "Incredible experience. I did the self test and had thought I no symptoms of ADHD. Then I took the objective test and definitely showed symptoms. I truly had no clue I had adhd and going through this process taught me so much and has helped me learn how to handle some of the things that come with ADHD. 10/10 highly recommend!",
  },
  {
    name: "Sam Johnso",
    avatar: "/images/trust/reviews/sam-johnso.png",
    date: "2026-07-20",
    rating: 5,
    text: "Dr Dodini is an incredible psychologist! I went through the website for ADHD evaluation and I really appreciated how in depth it was. Not only was it questionnaires, but also I was able to write out how I was feeling, my struggles, etc. I felt like I was actually able to express everything that I was feeling and struggling with, in addition to taking the ADHD FDA approved exam. This made me feel more sure of my diagnosis. I wasn’t questioning whether or not I had it, I was able to get the real data of how my brain reacts. The whole experience was very smooth and easy. It took me around 1 hour to do all of the questionnaires and exam, and after was able to talk with Dr Dodini specifically about my results, receive clarifications about certain struggles or concerns, and really have a personalized treatment plan, with in depth steps. He explained to me how in my case, medication would help, but that’s not the end all be all. He explained in depth 3 other steps that have been helping me in the past week to function better and feel better. With my report from Dr Dodini, I wasn’t questioning whether able to meet with a doctor, who was able to analyze my report, making my appointment smooth, and he was able to help me out! I did the full evaluation, including the questionnaires, self report questions, and FDA color exam. The exam I think was really good because even though it was frustrating taking the exam, it really highlighted the issues I was struggling with which included not being able to focus, disassociating, etc. As we discussed afterwards, he broke down the analytics of how I did in the game, compared to the general population, explained how my results looked like in real life, and I shared what that was like in my schoolwork, work, and social life. I had struggled getting a proper diagnosis through normal doctors before, so I appreciated how DR Dodini was patient, listened to me, and help give me a accurate and proper diagnosis of someone who got it later in life, at 22. I was also able to get the medication necessary to improve my functions, and have seen results already in my work! Everything felt personalized, and I finally felt like someone listened to me and my struggles!",
  },
  {
    name: "Su S",
    avatar: "/images/trust/reviews/su-s.png",
    date: "2026-07-06",
    rating: 5,
    text: "We are grateful that we found out about Dr. Dodini’s services. He is really amazing and I cannot recommend him enough. It is the most efficient process doing all this online and his assessment is so spot on. We wasted several years getting misdiagnosis or not a complete diagnosis. It was a lot of trial and error on my teenage son’s expense. Let me tell you, it cost us thousands of dollars in the process. I wish we knew that our son had ADHD earlier. It would have redirected our efforts. Dr Dodini’s assessment is based on analytics from what I can tell, but I can tell you qualitatively that it is very accurate. I am amazed how much he knew about Adam in such a short period of time based on his analysis from the online test. His prices are reasonable especially compared to other ADHD assessments which are north of $4k. I would highly recommend his services. He knows what he is doing and is very smart.",
  },
  {
    name: "Nora Fotuhi",
    avatar: "/images/trust/reviews/nora-fotuhi.png",
    date: "2026-06-21",
    rating: 5,
    text: "I had an amazing experience working with Dr. Aaron Dodini. He was always very responsive, took the time to answer my questions, and genuinely cared about helping his patients. He is knowledgeable, thoughtful, and goes above and beyond to support the people he works with. I really appreciated how easy he was to communicate with and how invested he was in making sure I had the best experience possible. I would highly recommend Dr. Dodini to anyone looking for a compassionate, dedicated, and knowledgeable provider.",
  },
  {
    name: "Tejas Kor",
    avatar: "/images/trust/reviews/tejas-kor.png",
    date: "2026-06-18",
    rating: 5,
    text: "Dr. Aaron Dodini and the team at Axon ADHD provided a professional and supportive experience throughout the evaluation process. The initial assessment was straightforward, and the comprehensive testing process was well organized and easy to understand. What stood out most was the time taken to explain the results, answer questions, and create a clear path forward. The staff was responsive, the onboarding process was smooth, and the overall experience felt welcoming and patient-focused. For anyone who suspects they may have ADHD, seeking an evaluation can be an important step toward better understanding themselves and accessing appropriate support. The team at Axon ADHD offers a structured and thoughtful approach that helps patients feel informed and comfortable throughout the process.",
  },
  {
    name: "John Ashton-Atkinson",
    avatar: "/images/trust/reviews/john-ashton-atkinson.png",
    date: "2025-10-22",
    rating: 5,
    text: "Very streamlined and detailed experience",
  },
  {
    name: "Thomas Woo",
    avatar: "/images/trust/reviews/thomas-woo.png",
    date: "2024-12-10",
    rating: 5,
    text: "Very professional and helpful with ADHD diagnosis and coaching, would definitely recommend for anyone looking - also a very reasonable price compared to many other options out there!",
  },
  {
    name: "Joseph Letteri",
    avatar: "/images/trust/reviews/joseph-letteri.png",
    date: "2024-11-25",
    rating: 5,
    text: "Awesome experience. Aaron and his team guided me to the testing accommodation solution I was looking for.",
  },
];
