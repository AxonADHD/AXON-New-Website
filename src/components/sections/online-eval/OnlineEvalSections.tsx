import { Award, BadgeCheck, Check, CheckCircle2, Clock, GraduationCap, Laptop, Phone, ShieldCheck, Users, Video, X } from "lucide-react";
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
} from "@/content/online-evaluation";
import { availableStates } from "@/content/us-map";
import { links } from "@/content/site";
import { NeuronCanvas } from "@/components/sections/adhd-assessment-lp/NeuronCanvas";
import { ReviewsCarousel } from "./ReviewsCarousel";
import { StateChecker } from "./StateChecker";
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
    <section id="axn-top" className="axn-dhero">
      <div className="axn-wrap axn-wrap--d axn-dhero__grid">
        <div className="axn-dhero__copy">
          <span className="axn-dhero__badge axn-rise">
            <span className="axn-dhero__badge-ic">
              <Video size={15} strokeWidth={2.2} color="#FFFFFF" aria-hidden="true" />
            </span>
            100% online in 43 states + DC
          </span>
          <h1 className="axn-dhero__h1 axn-rise axn-d1">
            A clear ADHD diagnosis from home, <span>in days.</span>
          </h1>
          <p className="axn-dhero__lead axn-rise axn-d2">
            The FDA-cleared QbCheck ADHD test at home, a 1:1 Zoom visit with an ADHD expert, and an official clinical report. One flat fee of $577.
          </p>
          <div className="axn-dhero__ctas axn-rise axn-d3">
            <ButtonLink href={bookingHref("hero-cta")} variant="primary">
              Book My Online Evaluation
            </ButtonLink>
            <ButtonLink href="#axn-how" variant="outline">
              See How it Works
            </ButtonLink>
          </div>
          <div className="axn-dhero__proof axn-rise axn-d4">
            <span className="axn-dhero__rating">
              <svg className="axn-dhero__glogo" width="32" height="32" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <span className="axn-dhero__rating-body">
                <span className="axn-dhero__stars" aria-hidden="true">
                  ★★★★★
                </span>
                <span>
                  <strong>4.9/5</strong> <span className="axn-dhero__rating-n">(100+ reviews)</span>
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

        <div id="axn-book" className="axn-dhero__side axn-rise axn-d2">
          <StateChecker bookHref={bookingHref("state-checker-book")}>
            <div className="axn-dhero__float" aria-hidden="true">
              <span className="axn-dhero__float-ic">
                <ShieldCheck size={22} strokeWidth={2} color="#0D7C66" />
              </span>
              <span className="t">
                <strong>PSYPACT authorized</strong>
                <small>+ licensed in VA and NY</small>
              </span>
            </div>
          </StateChecker>
        </div>
      </div>
    </section>
  );
}

/** 4-up stat strip. `inline` renders it inside the hero's left column (no page wrapper); otherwise it is a full-width section. */
export function StatBand({ inline = false }: { inline?: boolean }) {
  const grid = (
    <div className="axn-statband__grid">
      {statBand.map((s) => (
        <div key={s.n} className="axn-statband__c">
          <span className="axn-statband__n">{s.n}</span>
          <span className="axn-statband__l">{s.l}</span>
        </div>
      ))}
    </div>
  );
  return (
    <section className={inline ? "axn-statband axn-statband--inline" : "axn-statband"} aria-label="At a glance">
      {inline ? grid : <div className="axn-wrap axn-wrap--d">{grid}</div>}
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
    <section id="axn-how" className="axn-sec axn-sec--white axn-sec--ref">
      <div className="axn-wrap axn-wrap--d axn-stack axn-reveal" style={{ gap: 64 }}>
        <div className="axn-head axn-head--wide">
          <span className="axn-eyebrow axn-eyebrow--ref">How it works</span>
          <h2 className="axn-h2 axn-h2--ref">Four steps. <span className="axn-h2__ac">No waiting room.</span></h2>
          <p className="axn-body">Book today, and most people have their report within days of the Zoom visit.</p>
        </div>
        <div className="axn-flow__wrap">
          <ol className="axn-flow__list">
            {flowSteps.map((s, i) => (
              <li key={s.title} className="axn-flow__item">
                <span className="axn-flow__num" aria-hidden="true">
                  {i + 1}
                </span>
                {s.art === "doctor" ? (
                  <span className="axn-flow__ill axn-flow__ill--photo">
                    <Image src={onlineEval.doctorImage.src} alt={onlineEval.doctorImage.alt} width={92} height={92} sizes="92px" />
                    <span className="axn-flow__cam" aria-hidden="true">
                      <Video size={14} fill="#fff" color="#fff" />
                    </span>
                  </span>
                ) : (
                  <span className="axn-flow__ill" aria-hidden="true">
                    <FlowArt art={s.art} />
                  </span>
                )}
                <span className="axn-flow__n">STEP {i + 1}</span>
                <h3 className="axn-flow__t">{s.title}</h3>
                <p className="axn-flow__p">{s.text}</p>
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
    <section id="axn-compare" className="axn-sec axn-sec--soft axn-sec--bd axn-sec--ref">
      <div className="axn-wrap axn-wrap--d axn-stack axn-reveal" style={{ gap: 56 }}>
        <div className="axn-head axn-head--wide">
          <span className="axn-eyebrow axn-eyebrow--ref">A full evaluation, not a quiz</span>
          <h2 className="axn-h2 axn-h2--ref">Online quizzes can&apos;t diagnose ADHD. <span className="axn-h2__ac">This can.</span></h2>
          <p className="axn-body">
            A free screener tells you whether to look closer. An evaluation gives you an answer you can act on with your doctor, school or employer.
          </p>
        </div>
        <div className="axn-vs__grid">
          <div className="axn-vs__card">
            <p className="axn-vs__k">{quizCard.kicker}</p>
            <p className="axn-vs__big">{quizCard.big}</p>
            <ul className="axn-vs__list">
              {quizCard.items.map((t) => (
                <li key={t}>
                  <span className="axn-vs__ic" aria-hidden="true">
                    <X size={12} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="axn-vs__card axn-vs__card--hi axn-lift">
            <p className="axn-vs__k">{evalCard.kicker}</p>
            <p className="axn-vs__big">{evalCard.big}</p>
            <ul className="axn-vs__list">
              {evalCard.items.map((t) => (
                <li key={t}>
                  <span className="axn-vs__ic" aria-hidden="true">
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
    <p className="axn-pc__offer">
      <span className="axn-pc__clock" aria-hidden="true">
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
    <div className="axn-pc__price">
      <del className="axn-pc__was">
        <span className="axn-vh">Regular price </span>
        {was}
      </del>
      <span className="axn-pc__now">
        <span className="axn-vh">{sr}</span>
        {now}
      </span>
      <span className="axn-pc__save">
        <strong>{label}</strong>
        {saveText ? <small>{saveText}</small> : null}
      </span>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="axn-pricing" className="axn-sec axn-sec--white axn-sec--ref axn-pc-sec" aria-labelledby="axn-pc-h">
      <div className="axn-wrap axn-wrap--d axn-pc-wrap axn-reveal">
        <div className="axn-head axn-head--wide axn-pc-head">
          <h2 className="axn-h2 axn-h2--ref" id="axn-pc-h">
            Choose Your <span className="axn-h2__ac">Next Step</span>
          </h2>
          <p className="axn-body">
            Start with a free screening to get clarity. If you complete the comprehensive evaluation payment <strong>within 10 minutes</strong>, you&apos;ll
            receive <strong>$50 off.</strong>
          </p>
        </div>

        <div className="axn-pc">
          <article className="axn-pc__card axn-pc__card--hi">
            <span className="axn-pc__badge">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Most popular
            </span>
            <div className="axn-pc__top">
              <span className="axn-pc__ic" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.5c.5 4.6 2.9 7 7.5 7.5-4.6.5-7 2.9-7.5 7.5-.5-4.6-2.9-7-7.5-7.5 4.6-.5 7-2.9 7.5-7.5z" />
                </svg>
              </span>
              <div className="axn-pc__titles">
                <h3 className="axn-pc__name">{evaluationPlan.name}</h3>
              </div>
            </div>
            <PriceRow was={evaluationPlan.was} now={evaluationPlan.now} saveText={evaluationPlan.saveText} label="Save $50" sr="With $50 off: " />
            <Offer text={evaluationPlan.offer} within="within 10 minutes" />
            <div className="axn-pc__body">
              <ul className="axn-pc__list">
                {evaluationPlan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="axn-pc__foot">
              <ButtonLink href={bookingHref("pricing-evaluation")} variant="primary" className="w-full">
                Get $50 Off My Evaluation
              </ButtonLink>
              <p className="axn-pc__fine">
                Secure &amp; confidential <span aria-hidden="true">•</span> Clinician-led <span aria-hidden="true">•</span> Superbills provided
              </p>
            </div>
          </article>

          <article className="axn-pc__card">
            <div className="axn-pc__top">
              <span className="axn-pc__ic" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3 21 12 12 21 3 12z" />
                </svg>
              </span>
              <div className="axn-pc__titles">
                <span className="axn-pc__tag">{packagePlan.tag}</span>
                <h3 className="axn-pc__name">{packagePlan.name}</h3>
              </div>
            </div>
            <PriceRow was={packagePlan.was} now={packagePlan.now} saveText={packagePlan.saveText} label="Save $50" sr="With $50 off: " />
            <p className="axn-pc__break">
              {packagePlan.breakdown}
              <strong className="axn-pc__total">{packagePlan.total}</strong>
            </p>
            <p className="axn-pc__offer">
              <span className="axn-pc__clock" aria-hidden="true">
                <Clock size={16} strokeWidth={2.2} />
              </span>
              <span>
                Complete your payment <strong>within 10 minutes</strong> and <strong>save $50</strong> (on the comprehensive evaluation).
              </span>
            </p>
            <div className="axn-pc__body">
              <p className="axn-pc__plus">
                <Check size={16} strokeWidth={2.8} aria-hidden="true" />
                Everything in the evaluation, plus:
              </p>
              <ul className="axn-pc__list">
                {packagePlan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="axn-pc__foot">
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
    <section id="axn-doctor" className="axn-sec axn-spec axn-spec--grad">
      <div className="axn-wrap axn-wrap--d axn-spec__grid axn-reveal">
        <div className="axn-spec__media">
          <div className="axn-spec__back" aria-hidden="true" />
          <div className="axn-spec__photo">
            <Image src={onlineEval.doctorImage.src} alt={onlineEval.doctorImage.alt} width={970} height={970} sizes="(max-width: 767px) 350px, 480px" />
          </div>
          <div className="axn-spec__years">
            <span className="axn-spec__num">25</span>
            <span>
              years of
              <br />
              clinical practice
            </span>
          </div>
          <div className="axn-spec__speaker">
            <span className="axn-spec__ic">
              <Award size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <p>
              <strong>Speaker</strong>, International Conference on ADHD 2025
            </p>
          </div>
        </div>
        <div className="axn-spec__body">
          <span className="axn-eyebrow axn-eyebrow--ref">Who leads your care</span>
          <div className="axn-spec__id">
            <h2 className="axn-spec__name"><AccentTail text={doctor.name} tail={2} cls="axn-h2__ac" /></h2>
            <div className="axn-spec__creds">{doctor.creds}</div>
          </div>
          <blockquote className="axn-spec__bio">
            {doctor.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </blockquote>
          <ul className="axn-spec__cards">
            {doctor.stats.map((s, i) => {
              const Icon = [GraduationCap, Users, Laptop][i] ?? GraduationCap;
              return (
                <li key={s.v} className={`axn-spec__card axn-spec__card--${i}`}>
                  <span className="axn-spec__cic" aria-hidden="true">
                    <Icon size={30} strokeWidth={1.6} />
                  </span>
                  <span className="axn-spec__csep" aria-hidden="true" />
                  <p>
                    <span className="axn-spec__cv">{s.v}</span>
                    <span className="axn-spec__cl">{s.l}</span>
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="axn-spec__lic2">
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
    <section className="axn-rvw" id="axn-reviews" aria-labelledby="axn-rvw-h">
      <div className="axn-wrap axn-wrap--d">
        <ReviewsCarousel reviews={reviews} />
      </div>
    </section>
  );
}

export function StatesCovered() {
  return (
    <section id="axn-states" className="axn-cov">
      <div className="axn-cov__grid axn-reveal">
        <div className="axn axn-cov__left">
          <div className="axn-states">
            <div className="axn-states__head">
              <span className="axn-eyebrow axn-eyebrow--ref">States we cover</span>
              <h2 className="axn-states__h"><AccentTail text={statesCovered.heading} tail={4} cls="axn-h2__ac" /></h2>
              <p className="axn-states__sub">{statesCovered.sub}</p>
            </div>
            {/* Split into five even groups (9 states each) so every column is the same length. */}
            <div className="axn-states__list">
              {Array.from({ length: 5 }, (_, c) => {
                const size = Math.ceil(availableStates.length / 5);
                return (
                  <ul key={c}>
                    {availableStates.slice(c * size, (c + 1) * size).map((st) => (
                      <li key={st}>
                        <Check size={14} strokeWidth={3} color="#0D7C66" aria-hidden="true" />
                        {st}
                      </li>
                    ))}
                  </ul>
                );
              })}
            </div>
            <p className="axn-states__note">
              <strong>Not available yet:</strong> {statesCovered.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const facts = ["$577 flat fee", "FSA accepted", "No referral needed"];
  return (
    <section className="axn-cta" aria-labelledby="axn-cta-h">
      <div className="axn-cta__card">
        <NeuronCanvas className="axn-cta__neurons" />
        <div className="axn-cta__shade axn-cta__shade--wide" aria-hidden="true" />
        <div className="axn-cta__shade axn-cta__shade--tall" aria-hidden="true" />
        <div className="axn-cta__body">
          <h2 className="axn-cta__h" id="axn-cta-h">
            Get a clear answer about ADHD, <span className="axn-cta__accent">from home.</span>
          </h2>
          <div className="axn-cta__stack">
            <p className="axn-cta__facts">
              {facts.map((f, i) => (
                <span key={f}>
                  {i > 0 && <i aria-hidden="true" />}
                  {f}
                </span>
              ))}
            </p>
            <div className="axn-cta__ctas">
              <ButtonLink href={bookingHref("final-cta")} variant="white">
                Book my online evaluation
              </ButtonLink>
              <a className="axn-cta__link" href={onlineEval.phoneHref}>
                <Phone size={16} strokeWidth={2} aria-hidden="true" />
                <span>call {onlineEval.phone}</span>
              </a>
            </div>
            <p className="axn-cta__screener">
              <span>Not ready yet?</span>
              <a className="axn-cta__link" href={links.freeScreening}>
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
    <div className="axn-sticky">
      <div>
        <div className="axn-sticky__amt">$577 flat</div>
        <div className="axn-sticky__sub">100% online</div>
      </div>
      <ButtonLink href={bookingHref("mobile-sticky-bar")} variant="primary">
        Book My Online Evaluation
      </ButtonLink>
    </div>
  );
}
