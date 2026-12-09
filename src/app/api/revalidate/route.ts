import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/**
 * Called by WordPress (snippet in docs/wordpress/axon-revalidate.php) whenever a post is published, updated, trashed or
 * deleted. Expires every page built from WordPress data (cache tag `wordpress`, set in src/lib/wordpress.ts), so the next
 * visit renders them again with the current posts.
 *
 * `{ expire: 0 }` on purpose: on AWS (OpenNext) a stale page is only refreshed through the SQS revalidation queue, and
 * an expired one is re-rendered inside the visitor's request, so changes show up without that background step.
 *
 * Auth: header `x-revalidate-secret` must equal WORDPRESS_REVALIDATE_SECRET (GitHub secret, inlined at build time by
 * next.config.ts, or a Lambda environment variable). Without a configured secret the endpoint is off.
 */
const SECRET = process.env.WORDPRESS_REVALIDATE_SECRET ?? "";

function authorised(given: string | null) {
  if (!SECRET || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(SECRET);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  if (!SECRET) return NextResponse.json({ message: "Revalidation is not configured." }, { status: 503 });
  const limit = rateLimit(`revalidate:${clientIp(request)}`, 30, 60 * 1000);
  if (!limit.ok) return NextResponse.json({ message: "Too many requests." }, { status: 429 });
  if (!authorised(request.headers.get("x-revalidate-secret"))) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

  revalidateTag("wordpress", { expire: 0 });
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
