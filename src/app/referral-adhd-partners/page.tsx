import { AdhdCareServices } from "@/components/sections/AdhdCareSections";
import { innerPageMetadata } from "@/components/sections/InnerPage";
import { PageSections } from "@/components/sections/PageSections";
import { UniversityReferralHero } from "@/components/sections/UniversityReferralHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { pcpReferralPage } from "@/content/pages/referral";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SeoJsonLd } from "@/components/ui/SeoJsonLd";

export const metadata = innerPageMetadata(pcpReferralPage);

const [hero, video, ...rest] = pcpReferralPage.sections;

/** Same hero as the ADHD Referral for Universities page (the ADHD Care hero with the partner network on the right), the ADHD Care page's video section, then the page's own sections. */
export default function Page() {
  if (hero?.type !== "hero") throw new Error("Referral ADHD Partners: expected the hero as the first section");
  if (video?.type !== "features") throw new Error("Referral ADHD Partners: expected the video section after the hero");
  return (
    <>
      <UniversityReferralHero data={hero} />
      <AdhdCareServices data={video} />
      <PageSections sections={rest} />
      <SeoJsonLd path="/referral-adhd-partners/" />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pcpReferralPage.breadcrumb, path: pcpReferralPage.path },
        ])}
      />
    </>
  );
}
