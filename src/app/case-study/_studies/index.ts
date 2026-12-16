import type { Metadata } from "next";
import type { ComponentType } from "react";
import * as founder from "./adult-adhd-treatment-plan-founders-journey";
import * as successfulOrganized from "./can-you-be-successful-organized-and-still-have-adhd";
import * as anxietyAt39 from "./i-thought-it-was-anxiety-it-was-adhd-at-39";
import * as missedForDecades from "./missed-for-decades-a-womans-adhd-diagnosis-at-age-41";
import * as undiagnosedAdult from "./undiagnosed-adult-adhd-diagnosis";
import * as veteran from "./veteran-adhd-army-mechanic-entrepreneur";

type CaseStudyPage = { metadata: Metadata; default: ComponentType };

/**
 * Every case study, by the slug in its address (`/case-study/<slug>/`).
 * To add one: create `_studies/<slug>.tsx` (copy an existing file), add it here, and add its card to content/case-studies.ts
 * (next.config.ts answers 404 for any address without a card).
 */
export const studies = new Map<string, CaseStudyPage>([
  ["adult-adhd-treatment-plan-founders-journey", founder],
  ["undiagnosed-adult-adhd-diagnosis", undiagnosedAdult],
  ["missed-for-decades-a-womans-adhd-diagnosis-at-age-41", missedForDecades],
  ["can-you-be-successful-organized-and-still-have-adhd", successfulOrganized],
  ["veteran-adhd-army-mechanic-entrepreneur", veteran],
  ["i-thought-it-was-anxiety-it-was-adhd-at-39", anxietyAt39],
]);
