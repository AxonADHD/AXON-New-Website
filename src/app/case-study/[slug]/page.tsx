import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { studies } from "../_studies";

// Every case study is prerendered by generateStaticParams, so this route is allowed to block on its `params` (as in blog/[slug]).
export const instant = false;

export function generateStaticParams() {
  return Array.from(studies.keys(), (slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-study/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return studies.get(slug)?.metadata ?? {};
}

export default async function CaseStudyPage({ params }: PageProps<"/case-study/[slug]">) {
  const { slug } = await params;
  const study = studies.get(slug);
  if (!study) notFound();
  const Study = study.default;
  return <Study />;
}
