import Link from "next/link";
import { CaseStudyArticleLayout, type RelatedCaseStudy } from "../CaseStudyArticleLayout";
import "../case-study-detail.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { author } from "@/content/blogs";
import { links, site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const path = "/case-study/adult-adhd-treatment-plan-founders-journey/";
const title = "Adult ADHD Treatment Plan: A Founder's Year";
const description =
  "Follow one founder's first year after an adult ADHD diagnosis: evaluation, a coordinated treatment plan, setbacks, and what changed at work and at home.";
const image = "/images/blog/case-study-adult-adhd-treatment-plan-founder-cover.webp";
const published = "2026-12-16";

export const metadata = pageMetadata({ title, description, path, image, type: "article", publishedTime: published });

/** Article + MedicalWebPage. No review markup: the story is a de-identified composite, not a patient's review. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${site.url}${path}#webpage`,
      url: `${site.url}${path}`,
      name: title,
      description,
      inLanguage: "en-US",
      about: { "@type": "MedicalCondition", name: "Attention deficit hyperactivity disorder (ADHD) in adults" },
      isPartOf: { "@id": `${site.url}/#website` },
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Article",
      "@id": `${site.url}${path}#article`,
      headline: title,
      description,
      image: `${site.url}${image}`,
      datePublished: published,
      dateModified: published,
      keywords: "adult ADHD treatment plan, ADHD treatment for adults, ADHD treatment results, ADHD entrepreneur, ADHD diagnosis one year later",
      mainEntityOfPage: { "@id": `${site.url}${path}#webpage` },
      author: { "@type": "Person", name: author.name },
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

const relatedCards: RelatedCaseStudy[] = [
  {
    href: "/case-study/veteran-adhd-army-mechanic-entrepreneur/",
    image: "/images/blog/case-study-veteran-army-mechanic-entrepreneur-cover.webp",
    alt: "From Army Mechanic to Entrepreneur: A Veteran's Undiagnosed ADHD Story",
    width: 1746,
    height: 901,
    title: "From Army Mechanic to Entrepreneur: A Veteran's Undiagnosed ADHD Story",
    meta: "Aaron Dodini | July 23, 2026",
    excerpt: "After the Army, Marcus struggled with civilian life until an AXON evaluation revealed combined-type ADHD.",
    tag: "Undiagnosed ADHD",
  },
  {
    href: "/case-study/can-you-be-successful-organized-and-still-have-adhd/",
    image: "/images/blog/case-study-successful-organized-still-adhd-cover.webp",
    alt: "Can You Be Successful, Organized, and Still Have ADHD?",
    width: 1729,
    height: 910,
    title: "Can You Be Successful, Organized, and Still Have ADHD?",
    meta: "Aaron Dodini | July 30, 2026",
    excerpt: "The assumption feels reasonable. The popular image of ADHD is a restless kid or a chaotic adult whose life is falling apart.",
    tag: "ADHD",
  },
  {
    href: "/case-study/missed-for-decades-a-womans-adhd-diagnosis-at-age-41/",
    image: "/images/blog/case-study-missed-for-decades-diagnosis-at-41-cover.webp",
    alt: "Missed for Decades: A Woman's ADHD Diagnosis at Age 41",
    width: 1725,
    height: 912,
    title: "Missed for Decades: A Woman's ADHD Diagnosis at Age 41",
    meta: "Aaron Dodini | Aug 05, 2026",
    excerpt: "Elena was doing just fine, or so everyone thought. A senior marketing manager, a mother of two, and the friend who always remembered everyone's birthday",
    tag: "ADHD Adult",
  },
];

function FreeScreeningLink({ children }: { children: React.ReactNode }) {
  return (
    <a href={links.freeScreening} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function FounderCaseStudyPage() {
  return (
    <>
      <CaseStudyArticleLayout
        title={title}
        description={description}
        heroImage={{
          src: image,
          alt: "Adult ADHD Treatment Plan: A Founder's Year. Diagnosis. Treatment. Real Change. A tangled scribble leads to the title, beside a seedling growing in a mug labeled Plan, Treat, Thrive.",
          width: 1672,
          height: 941,
        }}
        downloadTitle={title}
        downloadFileName="axon-adhd-founder-treatment-plan-case-study.txt"
        relatedCards={relatedCards}
      >
        <h2>Introduction</h2>
        <p>
          An adult ADHD treatment plan works best as a coordinated set of supports, not a single fix. In this case study, a startup founder diagnosed at 37 combined a comprehensive evaluation, prescriber-led medical care, CBT, coaching, and changes to how his company ran. After 12 months, his deadlines, sleep, and working relationships were steadier, though not perfect.
        </p>
        <p>
          <em>
            This is a de-identified composite. &quot;Ryan&quot; combines patterns common among adults seeking ADHD evaluation, and identifying details have been changed. It is educational, not medical advice.
          </em>
        </p>

        <h2>Before diagnosis: high output, high cost</h2>
        <p>
          Ryan, co-founder and CEO of a 14-person software company, had always been &quot;the ideas person.&quot; Starting a company cured his boredom but removed the structure that had quietly held him together. By year four, investor updates went out weeks late, and follow-ups slipped. Fourteen-hour coding sprints were followed by days when he couldn&apos;t start an email. He worked until 2 a.m., ran on coffee, and lived with constant background anxiety.
        </p>
        <p>
          His co-founder, Megan, sent him an article about adults never diagnosed as children. That night Ryan took AXON ADHD&apos;s <FreeScreeningLink>free behavioral health screening</FreeScreeningLink>, and the result suggested a full evaluation was worth doing. Our guide to <Link href="/blog/adhd-in-adults/">how ADHD shows up in adults</Link> covers the common signs.
        </p>

        <h2>Month 0: the evaluation</h2>
        <p>
          Ryan booked AXON ADHD&apos;s <Link href="/comprehensive-adhd-assessment/">comprehensive ADHD assessment</Link> online, with no referral needed. It combined a detailed history intake and a series of validated self-report measures for ADHD, depression, anxiety, and substance use. It also includes a state-of-the-art objective measure of ADHD, an FDA-cleared Qb Check to measure levels of attention, impulsivity, and movement, and compares your results to a standardized same-sex and age cohort. This allows for an evaluation of the type of ADHD symptoms and their severity. The final piece of the program is a clinical interview with a licensed professional and interpretation of the results, differential diagnosis, and comprehensive diagnostic report and personalized treatment plan.
        </p>
        <p>
          Within days Ryan had a diagnosis of ADHD, a combined presentation with anxiety symptoms that needed their own attention, plus a full clinical report to share with other clinicians. His first reaction was relief; his second was grief for the years he had believed he was lazy and lacked discipline. AXON ADHD is out-of-network for insurance, so Ryan received a superbill for possible reimbursement, which he could submit to his insurance. In his case he was reimbursed about 50% of the $577 fee. Reimbursement is usually dependent on one&rsquo;s insurance coverage and whether an individual has met any required deductible.
        </p>

        <h2>Developing a personalized Adult ADHD Treatment Plan</h2>
        <p>
          AXON ADHD&apos;s <Link href="/adhd-care/">ADHD care</Link> team coordinated referrals, so every clinician started from the same report. The plan had five parts:
        </p>
        <div className="case-study__table" role="region" aria-label="The five parts of the treatment plan" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Part of the plan</th>
                <th scope="col">Who led it?</th>
                <th scope="col">Goal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Medical care</th>
                <td>A prescribing physician</td>
                <td>Focus, impulsivity, restlessness</td>
              </tr>
              <tr>
                <th scope="row">CBT for adult ADHD</th>
                <td>A therapist experienced with ADHD</td>
                <td>Planning, task initiation, anxious thinking</td>
              </tr>
              <tr>
                <th scope="row">ADHD coaching</th>
                <td>A coach, from month 7</td>
                <td>Follow-through and accountability</td>
              </tr>
              <tr>
                <th scope="row">Work design</th>
                <td>Ryan and Megan</td>
                <td>Roles and systems that fit his brain</td>
              </tr>
              <tr>
                <th scope="row">Health basics</th>
                <td>Ryan, with his primary care doctor</td>
                <td>Sleep, exercise, caffeine</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Medication decisions sat with Ryan&rsquo;s primary care provider who prescribed a stimulant medication and monitored sleep and blood pressure. Ryan logged three numbers weekly: commitments missed, nights asleep before midnight, and exercise days.
        </p>

        <h2>The year, quarter by quarter</h2>
        <p>
          <strong>Months 1&ndash;3: understanding.</strong> Ryan learned how ADHD works and started weekly CBT. His prescriber adjusted timing and dose after early side effects on appetite and sleep. A 15-minute planning session before email became his first habit. Ryan&rsquo;s medication worked almost immediately to help him focus, but he took the QbCheck a second time while on his medication to dial in the right dose and timing of when to take the medication. This allowed him to see in black and white the data that showed him how much better he performs on medication. That gave him confidence that he could settle in and trust the medication and himself to be able to start working on skills and systems to support him better.
        </p>
        <p>
          <strong>Months 4&ndash;6: systems.</strong> Therapy shifted to breaking goals into next actions and challenging thoughts like &quot;If I miss this, I&apos;m a fraud.&quot; Megan took over finance and the investor calendar; Ryan maintained responsibility over product and customers. They added a weekly 30-minute review on a shared task board, and Ryan closed his laptop by 10 p.m. on weeknights. Our guide to <Link href="/blog/adhd-and-sleep-problems/">ADHD and sleep problems</Link> explains why that mattered.
        </p>
        <p>
          <strong>Months 7&ndash;9: the setback.</strong> A fundraising round brought travel, missed doses, and five-hour nights. Late emails, an argument with Megan, and a week lost to an unrequested feature followed. His therapist helped him treat the slip as data, his prescriber reviewed timing for travel days, and he added an <Link href="/blog/what-does-an-adhd-coach-do/">ADHD coach</Link> plus body doubling. The round closed without the crash described in our article on <Link href="/blog/adhd-burnout/">ADHD burnout</Link>.
        </p>
        <p>
          <strong>Months 10&ndash;12: maintenance.</strong> Therapy moved to every other week, and three short runs a week lifted his mood. He repeated his rating scale and set year-two goals with his clinicians.
        </p>

        <h2>Adult ADHD Treatment Results after 12 Months</h2>
        <p>These are illustrative averages from Ryan&apos;s self-tracking log, not clinical data.</p>
        <div className="case-study__table" role="region" aria-label="Results after 12 months" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Measure</th>
                <th scope="col">Month 0</th>
                <th scope="col">Month 12</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Commitments missed per week</th>
                <td>6&ndash;8</td>
                <td>0&ndash;2</td>
              </tr>
              <tr>
                <th scope="row">Weeknights asleep before midnight</th>
                <td>1 of 5</td>
                <td>4 of 5</td>
              </tr>
              <tr>
                <th scope="row">Exercise days per week</th>
                <td>0&ndash;1</td>
                <td>3</td>
              </tr>
              <tr>
                <th scope="row">Investor updates sent on time</th>
                <td>Rarely</td>
                <td>11 of 12 months</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Treatment Challenges: What Didn&apos;t Work</h2>
        <p>
          Expecting medication to fix habits on its own, stacking five productivity apps, and willpower rules without routines all failed. So did hiding the diagnosis from Megan for six weeks; once she knew, they redesigned roles instead of arguing. Our article on <Link href="/blog/adhd-without-medication-when-its-enough-and-when-its-not/">ADHD without medication</Link> explores how medication and skills fit together.
        </p>

        <h2>Key Lessons for Entrepreneurs Living with ADHD</h2>
        <ul>
          <li>Start with a real evaluation that rules out look-alikes.</li>
          <li>Treat the plan as a system, not a prescription.</li>
          <li>Hand off recurring admin and protect creative work.</li>
          <li>Plan ahead for launches, fundraising, and travel.</li>
          <li>
            Tell one trusted person at work. See <Link href="/blog/impact-of-adhd-at-work/">the impact of ADHD at work</Link>.
          </li>
        </ul>

        <h2>Building Your Personalized ADHD Treatment Plan</h2>
        <p>
          If you recognize yourself in Ryan&apos;s story, <FreeScreeningLink>start the free ADHD screening</FreeScreeningLink>. When you&apos;re ready, AXON ADHD&apos;s <Link href="/comprehensive-adhd-assessment/">comprehensive ADHD assessment</Link> gives you a clinical interview, FDA-cleared testing, a full report, and a consultation on next steps, with results in days.
        </p>
      </CaseStudyArticleLayout>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies/" },
          { name: title, path },
        ])}
      />
    </>
  );
}
