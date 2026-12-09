import { Award, BadgeCheck, Brain, Check, CheckCircle2, Clock, GraduationCap, Laptop, Phone, Star, Timer, Users, Video, X } from "lucide-react";
import Image from "next/image";
import {
  bookingHref,
  doctor,
  evalCard,
  evaluationPlan,
  faqs,
  flowSteps,
  onlineEval,
  packagePlan,
  quizCard,
  reviews,
  statBand,
  statesCovered,
  type FlowStep,
} from "@/content/adhd-assessment-lp";
import { availableStates } from "@/content/us-map";
import { links } from "@/content/site";
import { trustBar } from "@/content/trust";
import { NeuronCanvas } from "./NeuronCanvas";
import { ReviewsCarousel } from "./ReviewsCarousel";
import { ButtonLink } from "@/components/ui/Button";


/** Heading whose last `tail` words use the accent colour (the homepage's two-colour heading style). The text itself is unchanged. */
function AccentTail({ text, tail, cls }: { text: string; tail: number; cls: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.slice(0, -tail).join(" ")} <span className={cls}>{words.slice(-tail).join(" ")}</span>
    </>
  );
}

export function EvalHero() {
  return (
    <section id="alp-top" className="alp-dhero">
      <div className="alp-wrap alp-wrap--d alp-dhero__grid">
        <div className="alp-dhero__copy">
          <h1 className="alp-dhero__h1 alp-rise alp-d1">
            <span className="alp-dhero__hl">A Clear ADHD Diagnosis</span>{" "}
            <span className="alp-dhero__hl">
              From Home, <span>In Days.</span>
            </span>
          </h1>
          <p className="alp-dhero__lead alp-rise alp-d2">
            <span className="alp-dhero__ll">The FDA-cleared QbCheck ADHD test at home, a 1:1 Zoom</span>{" "}
            <span className="alp-dhero__ll">visit with an ADHD expert, and an official clinical report.</span>{" "}
            <span className="alp-dhero__ll">One flat fee of $577.</span>
          </p>
          <div className="alp-dhero__ctas alp-rise alp-d3">
            <ButtonLink href={bookingHref("hero-cta")} variant="primary">
              Book My Online Evaluation
            </ButtonLink>
            <ButtonLink href="#alp-how" variant="outline">
              See How it Works
            </ButtonLink>
          </div>
          <div className="alp-dhero__proof alp-rise alp-d4">
            {/* Same Google rating block as the homepage hero: logo, label, then score + stars + count. */}
            <span className="alp-dhero__rating">
              <Image src={trustBar.google.src} alt={trustBar.google.alt} width={44} height={44} className="alp-dhero__glogo" />
              <span className="alp-dhero__rating-body">
                <span className="alp-dhero__rating-label">Google Reviews</span>
                <span className="alp-dhero__rating-row">
                  <strong>4.9</strong>
                  <span className="alp-dhero__gstars" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={15} strokeWidth={0} fill="currentColor" />
                    ))}
                  </span>
                  <span className="alp-dhero__rating-n">from 100+ reviews</span>
                </span>
              </span>
            </span>
            <span>
              <Check size={18} strokeWidth={2.4} color="#0D7C66" aria-hidden="true" />
              No referral needed
            </span>
            <span>
              <Check size={18} strokeWidth={2.4} color="#0D7C66" aria-hidden="true" />
              FSA accepted
            </span>
          </div>
          <StatBand inline />
        </div>

        <div id="alp-book" className="alp-dhero__side alp-rise alp-d2">
          {/* Hero offer card: tinted header (title + price), then the offer note, a two-column checklist and the CTA. */}
          <article className="alp-hero-pc">
            <div className="alp-hero-pc__head">
              <div className="alp-hero-pc__top">
                <span className="alp-hero-pc__logo" aria-hidden="true">
                  <Brain size={22} strokeWidth={1.8} />
                </span>
                <h3 className="alp-hero-pc__name">{evaluationPlan.name}</h3>
              </div>
              <div className="alp-hero-pc__price">
                <del className="alp-hero-pc__was">
                  <span className="alp-vh">Regular price </span>
                  {evaluationPlan.was}
                </del>
                <span className="alp-hero-pc__now">
                  <span className="alp-vh">With $50 off: </span>
                  {evaluationPlan.now}
                </span>
                <span className="alp-hero-pc__save">
                  <strong>SAVE $50</strong>
                </span>
              </div>
            </div>
            <div className="alp-hero-pc__main">
              <p className="alp-hero-pc__offer">
                <Timer className="alp-hero-pc__timer" size={20} strokeWidth={2} aria-hidden="true" />
                <span>
                  Get $50 off when you complete payment <strong>within 10 minutes</strong> after finishing your free screening.
                </span>
              </p>
              <ul className="alp-hero-pc__list">
                {evaluationPlan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <ButtonLink href={bookingHref("hero-card")} variant="primary" className="w-full">
                Get $50 Off My Evaluation
              </ButtonLink>
              <p className="alp-hero-pc__fine">
                Secure &amp; confidential <span aria-hidden="true">•</span> Clinician-led <span aria-hidden="true">•</span> FSA accepted
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 4-up stat strip. `inline` renders it inside the hero's left column (no page wrapper); otherwise it is a full-width section. */
export function StatBand({ inline = false }: { inline?: boolean }) {
  const grid = (
    <div className="alp-statband__grid">
      {statBand.map((s) => (
        <div key={s.n} className="alp-statband__c">
          <span className="alp-statband__n">{s.n}</span>
          <span className="alp-statband__l">{s.l}</span>
        </div>
      ))}
    </div>
  );
  return (
    <section className={inline ? "alp-statband alp-statband--inline" : "alp-statband"} aria-label="At a glance">
      {inline ? grid : <div className="alp-wrap alp-wrap--d">{grid}</div>}
    </section>
  );
}

function FlowArt({ art }: { art: FlowStep["art"] }) {
  const common = { viewBox: "0 0 120 96", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
  if (art === "calendar")
    return (
      <svg {...common}>
        <rect x="10" y="12" width="64" height="58" rx="9" fill="var(--ilf)" stroke="var(--il)" strokeWidth="3" />
        <path d="M10 29h64" stroke="var(--il)" strokeWidth="3" />
        <path d="M26 6v12M58 6v12" stroke="var(--il)" strokeWidth="3.5" />
        <path d="M27 49l9 9 18-19" stroke="var(--ila)" strokeWidth="6" />
        <rect x="46" y="54" width="66" height="38" rx="8" fill="var(--ils)" stroke="var(--il)" strokeWidth="3" />
        <path d="M46 66h66" stroke="var(--il)" strokeWidth="7" />
        <path d="M55 80h22" stroke="var(--il)" strokeWidth="3" />
        <rect x="92" y="75" width="13" height="8" rx="2" fill="var(--ila)" stroke="none" />
      </svg>
    );
  if (art === "test")
    return (
      <svg {...common}>
        <rect x="12" y="8" width="96" height="62" rx="8" fill="var(--ilf)" stroke="var(--il)" strokeWidth="3" />
        <circle cx="60" cy="15" r="2" fill="var(--il)" stroke="none" />
        <circle cx="60" cy="41" r="19" fill="var(--ils)" stroke="var(--il)" strokeWidth="3" />
        <circle cx="60" cy="41" r="11" fill="var(--ilf)" stroke="var(--ila)" strokeWidth="3" />
        <circle cx="60" cy="41" r="3.5" fill="var(--ila)" stroke="none" />
        <path d="M51 70l-4 17h26l-4-17M38 87h44" stroke="var(--il)" strokeWidth="3" />
        <circle cx="100" cy="70" r="15" fill="var(--ila)" stroke="var(--il)" strokeWidth="3" />
        <path d="M100 62v8l5 3.5" stroke="#fff" strokeWidth="3.2" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M26 6h40l20 20v56a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="var(--ilf)" stroke="var(--il)" strokeWidth="3" />
      <path d="M66 6v20h20" fill="var(--ils)" stroke="var(--il)" strokeWidth="3" />
      <path d="M32 38h20M32 48h14" stroke="var(--il)" strokeWidth="3" />
      <path d="M33 80V68M43 80V60M53 80V72" stroke="var(--ila)" strokeWidth="6" />
      <circle cx="88" cy="76" r="16" fill="var(--ila)" stroke="var(--il)" strokeWidth="3" />
      <path d="M80 76l6 6 11-13" stroke="#fff" strokeWidth="4.5" />
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section id="alp-how" className="alp-sec alp-sec--white alp-sec--ref">
      <div className="alp-wrap alp-wrap--d alp-stack alp-reveal" style={{ gap: 64 }}>
        <div className="alp-head alp-head--wide">
          <h2 className="alp-h2 alp-h2--ref">Four steps. <span className="alp-h2__ac">No waiting room.</span></h2>
          <p className="alp-body">Book today, and most people have their report within days of the Zoom visit.</p>
        </div>
        <div className="alp-flow__wrap">
          <ol className="alp-flow__list">
            {flowSteps.map((s, i) => (
              <li key={s.title} className="alp-flow__item">
                <span className="alp-flow__num" aria-hidden="true">
                  {i + 1}
                </span>
                {s.art === "doctor" ? (
                  <span className="alp-flow__ill alp-flow__ill--photo">
                    <Image src={onlineEval.doctorImage.src} alt={onlineEval.doctorImage.alt} width={92} height={92} sizes="92px" />
                    <span className="alp-flow__cam" aria-hidden="true">
                      <Video size={14} fill="#fff" color="#fff" />
                    </span>
                  </span>
                ) : (
                  <span className="alp-flow__ill" aria-hidden="true">
                    <FlowArt art={s.art} />
                  </span>
                )}
                <span className="alp-flow__n">STEP {i + 1}</span>
                <h3 className="alp-flow__t">{s.title}</h3>
                <p className="alp-flow__p">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Compare() {
  return (
    <section id="alp-compare" className="alp-sec alp-sec--soft alp-sec--bd alp-sec--ref">
      <div className="alp-wrap alp-wrap--d alp-stack alp-reveal" style={{ gap: 56 }}>
        <div className="alp-head alp-head--wide">
          <h2 className="alp-h2 alp-h2--ref">Online quizzes can&apos;t diagnose ADHD. <span className="alp-h2__ac">This can.</span></h2>
          <p className="alp-body">
            A free screener tells you whether to look closer. An evaluation gives you an answer you can act on with your doctor, school or employer.
          </p>
        </div>
        <div className="alp-vs__grid">
          <div className="alp-vs__card">
            <p className="alp-vs__k">{quizCard.kicker}</p>
            <p className="alp-vs__big">{quizCard.big}</p>
            <ul className="alp-vs__list">
              {quizCard.items.map((t) => (
                <li key={t}>
                  <span className="alp-vs__ic" aria-hidden="true">
                    <X size={12} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="alp-vs__card alp-vs__card--hi alp-lift">
            <p className="alp-vs__k">{evalCard.kicker}</p>
            <p className="alp-vs__big">{evalCard.big}</p>
            <ul className="alp-vs__list">
              {evalCard.items.map((t) => (
                <li key={t}>
                  <span className="alp-vs__ic" aria-hidden="true">
                    <Check size={12} strokeWidth={3.4} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Offer({ text, within = "within 24 hours" }: { text: string; within?: string }) {
  return (
    <p className="alp-pc__offer">
      <span className="alp-pc__clock" aria-hidden="true">
        <Clock size={16} strokeWidth={2.2} />
      </span>
      <span>
        {text} <strong>{within}</strong> after finishing your free screening.
      </span>
    </p>
  );
}

function PriceRow({ was, now, saveText, label = "Save 10%", sr = "With 10% off: " }: { was: string; now: string; saveText: string; label?: string; sr?: string }) {
  return (
    <div className="alp-pc__price">
      <del className="alp-pc__was">
        <span className="alp-vh">Regular price </span>
        {was}
      </del>
      <span className="alp-pc__now">
        <span className="alp-vh">{sr}</span>
        {now}
      </span>
      <span className="alp-pc__save">
        <strong>{label}</strong>
        {saveText ? <small>{saveText}</small> : null}
      </span>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="alp-pricing" className="alp-sec alp-sec--white alp-sec--ref alp-pc-sec" aria-labelledby="alp-pc-h">
      <div className="alp-wrap alp-wrap--d alp-pc-wrap alp-reveal">
        <div className="alp-head alp-head--wide alp-pc-head">
          <h2 className="alp-h2 alp-h2--ref" id="alp-pc-h">
            Choose Your <span className="alp-h2__ac">Next Step</span>
          </h2>
          <p className="alp-body">
            Start with a free screening to get clarity. If you complete the comprehensive evaluation payment <strong>within 10 minutes</strong>, you&apos;ll
            receive <strong>$50 off.</strong>
          </p>
        </div>

        <div className="alp-pc">
          <article className="alp-pc__card alp-pc__card--hi">
            <span className="alp-pc__badge">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Most popular
            </span>
            <div className="alp-pc__top">
              <span className="alp-pc__ic" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.5c.5 4.6 2.9 7 7.5 7.5-4.6.5-7 2.9-7.5 7.5-.5-4.6-2.9-7-7.5-7.5 4.6-.5 7-2.9 7.5-7.5z" />
                </svg>
              </span>
              <div className="alp-pc__titles">
                <h3 className="alp-pc__name">{evaluationPlan.name}</h3>
              </div>
            </div>
            <PriceRow was={evaluationPlan.was} now={evaluationPlan.now} saveText={evaluationPlan.saveText} label="Save $50" sr="With $50 off: " />
            <Offer text={evaluationPlan.offer} within="within 10 minutes" />
            <div className="alp-pc__body">
              <ul className="alp-pc__list">
                {evaluationPlan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="alp-pc__foot">
              <ButtonLink href={bookingHref("pricing-evaluation")} variant="primary" className="w-full">
                Get $50 Off My Evaluation
              </ButtonLink>
              <p className="alp-pc__fine">
                Secure &amp; confidential <span aria-hidden="true">•</span> Clinician-led <span aria-hidden="true">•</span> Superbills provided
              </p>
            </div>
          </article>

          <article className="alp-pc__card">
            <div className="alp-pc__top">
              <span className="alp-pc__ic" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3 21 12 12 21 3 12z" />
                </svg>
              </span>
              <div className="alp-pc__titles">
                <span className="alp-pc__tag">{packagePlan.tag}</span>
                <h3 className="alp-pc__name">{packagePlan.name}</h3>
              </div>
            </div>
            <PriceRow was={packagePlan.was} now={packagePlan.now} saveText={packagePlan.saveText} label="Save $50" sr="With $50 off: " />
            <p className="alp-pc__break">
              {packagePlan.breakdown}
              <strong className="alp-pc__total">{packagePlan.total}</strong>
            </p>
            <p className="alp-pc__offer">
              <span className="alp-pc__clock" aria-hidden="true">
                <Clock size={16} strokeWidth={2.2} />
              </span>
              <span>
                Complete your payment <strong>within 10 minutes</strong> and <strong>save $50</strong> (on the comprehensive evaluation).
              </span>
            </p>
            <div className="alp-pc__body">
              <p className="alp-pc__plus">
                <Check size={16} strokeWidth={2.8} aria-hidden="true" />
                Everything in the evaluation, plus:
              </p>
              <ul className="alp-pc__list">
                {packagePlan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="alp-pc__foot">
              <ButtonLink href={bookingHref("pricing-package")} variant="outline" className="w-full">
                Book Evaluation + Accommodations
              </ButtonLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Specialist() {
  return (
    <section id="alp-doctor" className="alp-sec alp-spec alp-spec--grad">
      <div className="alp-wrap alp-wrap--d alp-spec__grid alp-reveal">
        <div className="alp-spec__media">
          <div className="alp-spec__back" aria-hidden="true" />
          <div className="alp-spec__photo">
            <Image src={onlineEval.doctorImage.src} alt={onlineEval.doctorImage.alt} width={970} height={970} sizes="(max-width: 767px) 350px, 480px" />
          </div>
          <div className="alp-spec__years">
            <span className="alp-spec__num">25</span>
            <span>
              years of
              <br />
              clinical practice
            </span>
          </div>
          <div className="alp-spec__speaker">
            <span className="alp-spec__ic">
              <Award size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <p>
              <strong>Speaker</strong>, International Conference on ADHD 2025
            </p>
          </div>
        </div>
        <div className="alp-spec__body">
          <div className="alp-spec__id">
            <h2 className="alp-spec__name"><AccentTail text={doctor.name} tail={2} cls="alp-h2__ac" /></h2>
            <div className="alp-spec__creds">{doctor.creds}</div>
          </div>
          <blockquote className="alp-spec__bio">
            {doctor.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </blockquote>
          <ul className="alp-spec__cards">
            {doctor.stats.map((s, i) => {
              const Icon = [GraduationCap, Users, Laptop][i];
              return (
                <li key={s.v} className={`alp-spec__card alp-spec__card--${i}`}>
                  <span className="alp-spec__cic" aria-hidden="true">
                    <Icon size={30} strokeWidth={1.6} />
                  </span>
                  <span className="alp-spec__csep" aria-hidden="true" />
                  <p>
                    <span className="alp-spec__cv">{s.v}</span>
                    <span className="alp-spec__cl">{s.l}</span>
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="alp-spec__lic2">
            <CheckCircle2 size={26} strokeWidth={1.8} color="#16A34A" aria-hidden="true" />
            <span>{doctor.license}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export function PatientReviews() {
  return (
    <section className="alp-rvw" id="alp-reviews" aria-labelledby="alp-rvw-h">
      <div className="alp-wrap alp-wrap--d">
        <ReviewsCarousel reviews={reviews} />
      </div>
    </section>
  );
}

/** Left column of the coverage section (the map card sits beside it, see page.tsx). */
export function StatesCovered() {
  return (
    <div className="alp-states">
      <div className="alp-states__head">
        <h2 className="alp-states__h"><AccentTail text={statesCovered.heading} tail={4} cls="alp-h2__ac" /></h2>
        <p className="alp-states__sub">{statesCovered.sub}</p>
      </div>
      {/* Split into five even groups (9 states each) so every column is the same length. */}
      <div className="alp-states__list">
        {Array.from({ length: 5 }, (_, c) => {
          const size = Math.ceil(availableStates.length / 5);
          return (
            <ul key={c}>
              {availableStates.slice(c * size, (c + 1) * size).map((s) => (
                <li key={s}>
                  <Check size={14} strokeWidth={3} color="#0D7C66" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          );
        })}
      </div>
      <p className="alp-states__note">
        <strong>Not available yet:</strong> {statesCovered.note}
      </p>
    </div>
  );
}

export function FaqSection() {
  return (
    <section id="alp-faq" className="alp-sec alp-sec--white alp-faq-sec">
      <div className="alp-wrap alp-wrap--d alp-stack alp-stack--36">
        <h2 className="alp-h2 alp-center">Before you book</h2>
        <div className="alp-faq">
          {faqs.map((f) => (
            <div key={f.q} className="alp-faq__item">
              <h3 className="alp-faq__q">{f.q}</h3>
              <p className="alp-faq__a">{f.a[0].type === "p" ? f.a[0].text : ""}</p>
            </div>
          ))}
        </div>
        <div className="alp-faq-cta">
          <span>Still have a question?</span>
          <ButtonLink href={onlineEval.phoneHref} variant="outline">
            Call <span className="alp-tel">+1 {onlineEval.phone}</span>
          </ButtonLink>
          <ButtonLink href={bookingHref("faq-cta")} variant="primary">
            Book Your Evaluation · $577
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const facts = ["$577 flat fee", "FSA accepted", "No referral needed"];
  return (
    <section className="alp-cta" aria-labelledby="alp-cta-h">
      <div className="alp-cta__card">
        <NeuronCanvas />
        <div className="alp-cta__shade alp-cta__shade--wide" aria-hidden="true" />
        <div className="alp-cta__shade alp-cta__shade--tall" aria-hidden="true" />
        <div className="alp-cta__body">
          <h2 className="alp-cta__h" id="alp-cta-h">
            Get a clear answer about ADHD, <span className="alp-cta__accent">from home.</span>
          </h2>
          <div className="alp-cta__stack">
            <p className="alp-cta__facts">
              {facts.map((f, i) => (
                <span key={f}>
                  {i > 0 && <i aria-hidden="true" />}
                  {f}
                </span>
              ))}
            </p>
            <div className="alp-cta__ctas">
              <ButtonLink href={bookingHref("final-cta")} variant="white">
                Book my online evaluation
              </ButtonLink>
              <a className="alp-cta__link" href={onlineEval.phoneHref}>
                <Phone size={16} strokeWidth={2} aria-hidden="true" />
                <span>or call {onlineEval.phone}</span>
              </a>
            </div>
            <p className="alp-cta__screener">
              <span>Not ready yet?</span>
              <a className="alp-cta__link" href={links.freeScreening}>
                <span>Take the free ADHD screener</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StickyBookingBar() {
  return (
    <div className="alp-sticky">
      <div>
        <div className="alp-sticky__amt">$577 flat</div>
        <div className="alp-sticky__sub">100% online</div>
      </div>
      <ButtonLink href={bookingHref("mobile-sticky-bar")} variant="primary">
        Book My Online Evaluation
      </ButtonLink>
    </div>
  );
}
