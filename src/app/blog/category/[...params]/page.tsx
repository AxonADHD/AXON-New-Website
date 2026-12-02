import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogArchive, getCategoryArchive, getTotalBlogPages } from "@/components/sections/BlogArchive";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogPage } from "@/content/blogs";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import type { BlogCategory } from "@/content/blogs";
import { getCategories } from "@/lib/wordpress";

/** Category slugs from the top-level parent down to `category` (a plain slug list for a top-level category). */
function trail(category: BlogCategory, all: BlogCategory[]) {
  const slugs = [category.slug];
  for (let c = category, hops = 0; c.parent && hops < 5; hops++) {
    const parent = all.find((x) => x.id === c.parent);
    if (!parent) break;
    slugs.unshift(parent.slug);
    c = parent;
  }
  return slugs;
}

// /blog/category/<slug>/ and /blog/category/<slug>/page/<n>/, plus the nested form WordPress uses for a sub-category
// (/blog/category/<parent>/<slug>/ and its pages). One catch-all keeps all of them in a single file.
// Every path is prerendered by generateStaticParams, so this route is allowed to block on its `params` (no Suspense
// placeholder needed); this only opts it out of the dev-time instant-navigation validation.
export const instant = false;

export async function generateStaticParams() {
  const out: Array<{ params: string[] }> = [];
  const all = await getCategories();
  for (const c of all) {
    const pages = await getTotalBlogPages(c.slug);
    // Both /blog/category/<slug>/ and, for a sub-category, /blog/category/<parent>/<slug>/ are live URLs.
    const bases = [[c.slug], ...(c.parent ? [trail(c, all)] : [])];
    for (const base of bases) {
      out.push({ params: base });
      for (let n = 2; n <= pages; n++) out.push({ params: [...base, "page", String(n)] });
    }
  }
  return out;
}

async function resolve(params: string[]) {
  let segments = params;
  let page = 1;
  const at = params.indexOf("page");
  if (at > 0) {
    page = Number(params[at + 1]);
    if (at + 2 !== params.length || !Number.isInteger(page) || page < 2) return null;
    segments = params.slice(0, at);
  }
  const slug = segments[segments.length - 1];
  const archive = slug ? await getCategoryArchive(slug) : null;
  if (!archive || page > (await getTotalBlogPages(slug))) return null;
  // A nested URL must follow the real parent chain; the flat one is always allowed.
  if (segments.length > 1) {
    const chain = trail(archive.category, await getCategories());
    if (chain.join("/") !== segments.join("/")) return null;
  }
  return { slug, segments, page, category: archive.category };
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[...params]">): Promise<Metadata> {
  const r = await resolve((await params).params);
  if (!r) return {};
  const base = `/blog/category/${r.segments.join("/")}/`;
  const path = r.page === 1 ? base : `${base}page/${r.page}/`;
  return pageMetadata({ title: `${r.category.name} | ADHD Blog${r.page > 1 ? ` | Page ${r.page}` : ""}`, description: `ADHD articles in the ${r.category.name} category. ${blogPage.intro}`, path, image: blogPage.hero.src });
}

export default async function BlogCategoryPage({ params }: PageProps<"/blog/category/[...params]">) {
  const r = await resolve((await params).params);
  if (!r) notFound();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: r.category.name, path: `/blog/category/${r.segments.join("/")}/` }];
  return (
    <>
      <BlogArchive page={r.page} categorySlug={r.slug} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
