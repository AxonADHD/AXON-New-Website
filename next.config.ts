import type { NextConfig } from "next";
import { caseStudies } from "./src/content/case-studies";

/** Last part of every case study address, e.g. "undiagnosed-adult-adhd-diagnosis". */
const caseStudySlugs = caseStudies.flatMap((c) => c.localHref?.match(/^\/case-study\/([^/]+)\/$/)?.[1] ?? []);

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Shared secret for /api/revalidate (WordPress calls it when posts change). Set as a GitHub secret and passed to the build
  // by deploy-aws.yml; inlined into the server code only (nothing in the browser reads it). Unset: runtime env is used.
  ...(process.env.WORDPRESS_REVALIDATE_SECRET ? { env: { WORDPRESS_REVALIDATE_SECRET: process.env.WORDPRESS_REVALIDATE_SECRET } } : {}),
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Vercel's /_next/image endpoint answers 402 (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED) once the account's image-optimization
    // quota is used up, which blanks every <Image>. The sources in /public are already compressed WebP (<0.5 MB each), so they
    // are served straight from the CDN instead. Remove this line if the plan's optimization quota is raised.
    unoptimized: true,
  },
  // Preserve WordPress URLs that had trailing slashes / alternate spellings.
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    // Safe, enforced set. A full script/style CSP is deliberately not enforced: Next's inline bootstrap scripts need per-request
    // nonces, and the YouTube embeds / analytics origins must be allow-listed first (see the security report).
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), usb=(), interest-cohort=()" },
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
    ];
    return [
      { source: "/:path*", headers: security },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  async rewrites() {
    return {
      // With Cache Components a dynamic route answers unknown slugs with status 200 ("soft 404"). Case study addresses that don't exist
      // are sent to a path without a page instead, so they keep returning a real 404.
      beforeFiles: [{ source: `/case-study/:slug((?!(?:${caseStudySlugs.join("|")})/?$)[^/]+)`, destination: "/case-study-not-found" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/blog/author/:slug*", destination: "/blog/", permanent: true },
      // The live site's page URLs are kept exactly as they are. Only the shorter keyword spellings (never live) point to them.
      { source: "/adult-adhd-assessment", destination: "/comprehensive-adhd-assessment/", permanent: true },
      { source: "/adhd-accommodations-documentation", destination: "/accommodation-documentation-advocacy/", permanent: true },
      { source: "/adhd-referral-for-primary-care", destination: "/referral-adhd-partners/", permanent: true },
      // Case-study addresses the live site 301-redirects to the case studies' real URLs (kept so old links and search results still land).
      { source: "/case-study/diagnosed-in-days-after-20-years-of-waiting", destination: "/case-study/undiagnosed-adult-adhd-diagnosis/", statusCode: 301 },
      { source: "/case-study/from-army-mechanic-to-entrepreneur-a-veterans-undiagnosed-adhd-story", destination: "/case-study/veteran-adhd-army-mechanic-entrepreneur/", statusCode: 301 },
      { source: "/case-study/army-mechanic-to-entrepreneur", destination: "/case-study/veteran-adhd-army-mechanic-entrepreneur/", statusCode: 301 },
      // Case studies live under /case-study/, not /blog/.
      { source: "/blog/adult-adhd-treatment-plan-founder-case-study", destination: "/case-study/adult-adhd-treatment-plan-founders-journey/", statusCode: 301 },
      { source: "/case-study/adult-adhd-treatment-plan-founder", destination: "/case-study/adult-adhd-treatment-plan-founders-journey/", statusCode: 301 },
      // Sitemap addresses the live (Yoast) site publishes; Search Console and crawlers may still request them.
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/page-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/post-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/case-study-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      // Renamed brand/hero images (logo, social-share and hero images may be cached or linked from outside the site).
      { source: "/images/brand/Axon-Digital-Health-Ek-Mukta-font-ADHD.webp", destination: "/images/brand/axon-adhd-logo.webp", permanent: true },
      { source: "/images/brand/Understand-ADHD-Find-Your-Next-Step.webp", destination: "/images/brand/axon-adhd-social-share-default.webp", permanent: true },
      { source: "/images/hero/pcpsubmenu.webp", destination: "/images/referral-for-pcp/pcp-referral-trusted-partner-primary-care-providers.webp", permanent: true },
      // Old WordPress URLs still linked from imported blog posts (they 404ed): send them to the matching pages.
      { source: "/adhd-in-adults", destination: "/blog/category/adhd-in-adults/", permanent: true },
      { source: "/adhd-in-women", destination: "/blog/adhd-in-women/", permanent: true },
      { source: "/free-online-adhd-screening-for-adults", destination: "/blog/free-online-adhd-screening-for-adults/", permanent: true },
      { source: "/adhd-symptoms-in-adults-the-18-most-common-signs-to-know", destination: "/blog/adhd-symptoms-in-adults-the-18-most-common-signs-to-know/", permanent: true },
    ];
  },
};

export default nextConfig;
