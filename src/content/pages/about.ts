import { links } from "../site";
import type { PageContent } from "./types";

export const founder = {
  name: "Dr. Aaron Dodini",
  title: "Ph.D. Licensed Clinical Psychologist, Founder, AXON ADHD",
  image: { src: "/images/blog/dr-aaron-dodini-headshot.png", alt: "Dr. Aaron Dodini", width: 243, height: 243 },
  bio: "Dr. Aaron Dodini is a licensed clinical psychologist and marriage and family therapist who founded Dodini Behavioral Health in 2001 to provide exceptional individual, couples, and group psychotherapy. Driven by his own family experience and frustrated by outdated, costly and unreliable ADHD evaluation models, Dr. Dodini built AXON Digital Health & Diagnosis (AXON ADHD), combining clinical expertise with innovative digital tools to deliver faster, less expensive, and more accurate ADHD diagnoses. His work bridges behavioral health, primary care, and higher education to improve outcomes and deliver meaningful results at scale. Through AXON, he is redefining how individuals, primary care providers, and universities move from confusion to clarity and from diagnosis to meaningful change.",
};

export const aboutPage: PageContent = {
  path: "/about-adhd-evaluation/",
  breadcrumb: "About",
  meta: {
    title: "About AXON ADHD | Clarity, Connection, Care & ADHD Evaluation",
    description: "AXON ADHD combines objective testing, expert clinical insight, and fast, accessible evaluations to help people move from confusion to clarity. Meet founder Dr. Aaron Dodini.",
    image: "/images/hero/axon-adhd-evaluation-overview.webp",
  },
  sections: [
    {
      type: "hero",
      eyebrow: "About AXON ADHD",
      title: "Clarity, Connection, Care, and ADHD Evaluation That’s AXON ADHD.",
      text: ["At AXON ADHD, our ADHD evaluation process is inspired by the brain’s natural communication pathways, bringing clarity and precision to ADHD understanding."],
      ctas: [
        { label: "Start Free ADHD Screening", href: links.freeScreening },
        { label: "Take a Comprehensive Evaluation", href: links.comprehensive },
      ],
      image: { src: "/images/hero/about-hero-brain-illustration.webp", alt: "Illustrated brain with glowing neural pathways", width: 1272, height: 1236 },
      variant: "banner",
    },
    {
      type: "features",
      eyebrow: "Our Mission",
      title: "Turning Confusion into Clarity",
      subtitle: "At AXON ADHD, we’re redefining how people understand their minds. By combining objective testing, expert clinical insight, and fast, accessible evaluations, we help individuals move from confusion to action and from struggle to success.",
      items: [
        { title: "Standard Testing", text: "FDA-Cleared Objective Testing", icon: "brain" },
        { title: "Expert Insight", text: "ADHD Experts at your fingertips", icon: "stethoscope" },
        { title: "Fast & Accessible", text: "No waiting, no barriers.", icon: "clock" },
      ],
      variant: "mission",
    },
    {
      type: "split",
      variant: "axon",
      eyebrow: "Why We Chose the Name",
      title: "AXON ADHD",
      paragraphs: ["Axons are the brain’s communication highways. We chose the name AXON because we deliver clarity, connection, understanding, and action FAST!"],
      highlight: "FAST",
      features: [
        { title: "Fast Communication", text: "Axons are the brain’s communication highways—fast, efficient messengers.", icon: "zap" },
        { title: "Clear Information Flow", text: "They keep information flowing clearly and precisely between neurons.", icon: "network" },
        { title: "Our Core Purpose", text: "We chose the name AXON because it reflects our core purpose.", icon: "target" },
        { title: "Better Mental Health", text: "We deliver clarity, speed, and understanding to support better mental-health care.", icon: "heart" },
        { title: "Move Forward", text: "Our mission is to help people move forward with confidence and thrive.", icon: "users" },
      ],
      image: { src: "/images/about/about-axon-neuron-signal-animation.gif", alt: "Animated neuron sending a signal along its axon", width: 271, height: 540 },
    },
    {
      type: "split",
      title: "Connecting Patients, Clinics & Universities Through AXON",
      paragraphs: [
        "Our companion platform, AXON Digital Health & Diagnosis, advances this mission by building HIPAA-compliant connections across patients, clinicians, universities, and primary care providers, ensuring critical data flows securely to the right people at the right time.",
      ],
      image: { src: "/images/referral-for-universities/referral-why-early-referral-matters.webp", alt: "Clinicians with Patient, Clinic and University connected to the AXON ADHD brain mark", width: 1024, height: 609 },
      reverse: true,
    },
    {
      type: "cta",
      title: "Moving Forward with Confidence",
      subtitle: "Clear communication drives effective care, and just like biological axons, our digital pathways help people move forward with confidence, direction, and momentum.",
      primary: { label: "Start Free Screening", href: links.freeScreening },
      secondary: { label: "Meet Our Team", href: "#Meet" },
    },
    {
      type: "split",
      title: "Transforming ADHD Care with Science and Compassion",
      paragraphs: [
        "AXON Digital Health & Diagnosis is redefining how clinicians deliver ADHD care by combining science-backed, secure online assessments and accessible digital tools. Our platform seamlessly connects patients and their care teams with AXON ADHD experts, making collaborative care a reality.",
        "Our HIPAA-compliant platform enables patients to receive personalized behavioral health care from home.",
        "With AXON, geographic and scheduling barriers are no longer obstacles. Patients can connect with licensed professionals safely, efficiently, and confidentially at their convenience.",
      ],
      list: ["HIPAA-compliant and SOC 2 certified platform", "Secure, encrypted data and communication", "Continuity of care through secure telehealth"],
      image: { src: "/images/about/overcoming-barriers-collaborative-care.webp", alt: "Transforming ADHD Care with Science and Compassion", width: 1536, height: 1024 },
    },
    {
      type: "features",
      title: "Why Primary Care Groups, Telehealth Companies, and Universities Choose AXON ADHD",
      subtitle: "A comprehensive ADHD platform designed to improve outcomes while saving time and unlocking measurable financial value.",
      tone: "surface",
      items: [
        { title: "High-Quality, Evidence-Based Care", text: "Comprehensive ADHD assessments and therapy, delivered by qualified clinicians using evidence-based protocols, drive better clinical, academic, and long-term health outcomes.", icon: "award" },
        { title: "New Revenue & Measurable Cost Savings", text: "AXON creates new revenue opportunities for primary care providers and clinics while helping universities save millions by reducing dropout rates, missed diagnoses, and unmanaged mental health costs.", icon: "trend" },
        { title: "Saves Time. Reduces Lost Revenue.", text: "Automated screenings, streamlined workflows, and easy scheduling reduce staff burden, missed appointments, and delays in care, allowing teams to focus on patient care, not administration.", icon: "clock" },
      ],
    },
    {
      type: "split",
      title: "Overcoming Barriers to Collaborative Care",
      paragraphs: [
        "Many individuals struggle to fit therapy into their busy schedules, from long commutes to inconsistent availability. AXON Digital Health bridges this gap by delivering clinical-grade ADHD and behavioral health care directly to patients’ devices.",
        "Our model helps users stay consistent with care, supporting meaningful progress and improved mental wellness over time.",
      ],
      list: ["Flexible and convenient care", "Access from home, work, or on the go", "Improved engagement and long-term outcomes"],
      image: { src: "/images/about/transforming-adhd-care-science-compassion.webp", alt: "Overcoming Barriers to Collaborative Care", width: 1716, height: 916 },
      reverse: true,
    },
    {
      type: "split",
      title: "Seamless Solutions for Clinicians and Clients",
      paragraphs: [
        "AXON integrates seamlessly into existing clinical workflows, enabling providers to deliver high-quality care without logistical barriers.",
        "Patients can access therapy and assessments when they need them, while clinicians manage appointments, documentation, and outcomes within a single secure platform. The system also allows care teams to coordinate seamlessly with external collaborative care partners.",
        "This flexible platform empowers both patients and providers by supporting clear communication, strengthening collaboration, and improving continuity of care and long-term treatment outcomes.",
      ],
      image: { src: "/images/about/about-seamless-solutions-clinicians-clients.webp", alt: "Seamless Solutions for Clinicians and Clients", width: 607, height: 365 },
      tone: "soft",
    },
  ],
};
