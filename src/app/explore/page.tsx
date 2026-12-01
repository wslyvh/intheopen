import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, KeyRound, Sparkles, Tag } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { categoryCopy } from "@/utils/explore";
import { site } from "@/utils/site";

const title = "Explore";
const description =
  "Find practical privacy tools and compare how they protect your information. Explore private AI, password managers and seasonal deals.";
const categories = [
  { slug: "private-ai", icon: Sparkles },
  { slug: "password-managers", icon: KeyRound },
  { slug: "black-friday", icon: Tag },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/explore" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/explore",
    siteName: site.name,
    images: [{ url: "/explore/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
    images: ["/explore/opengraph-image"],
  },
};

export default function ExploreOverviewPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: `${site.url}/explore`,
          name: title,
          description,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: categories.map(({ slug }, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: categoryCopy(slug).title,
              url: `${site.url}/explore/${slug}`,
            })),
          },
        }}
      />
      <PageHeader />
      <section className="mx-auto w-full max-w-6xl flex-1 px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-primary font-mono text-sm font-bold lowercase">
          / explore
        </p>
        <h1 className="mt-4 text-5xl leading-none font-medium tracking-[-0.04em] lowercase sm:text-7xl">
          Explore
        </h1>
        <p className="text-base-content/75 mt-6 max-w-2xl text-lg leading-8">
          Find practical privacy tools and compare how they protect your
          information.
        </p>
        <p className="mt-5 text-sm">
          <Link
            href="/explore/criteria"
            className="hover:text-base-content/75 focus-visible:outline-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            How we select tools
          </Link>
        </p>
        <div className="mt-12 grid gap-3">
          {categories.map(({ slug, icon: Icon }) => {
            const copy = categoryCopy(slug);
            return (
              <Link
                key={slug}
                href={`/explore/${slug}`}
                aria-labelledby={`category-${slug}`}
                className="group border-base-300 bg-base-200 hover:bg-base-300/40 focus-visible:outline-primary flex items-start gap-4 border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-6 sm:p-6"
              >
                <div className="bg-base-100 text-primary flex size-12 shrink-0 items-center justify-center rounded-md sm:size-20">
                  <Icon className="size-6 sm:size-9" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2
                    id={`category-${slug}`}
                    className="text-lg font-medium sm:text-xl"
                  >
                    {copy.title}
                  </h2>
                  <p className="text-base-content/75 mt-2 max-w-3xl text-sm leading-6 sm:text-base">
                    {copy.description}
                  </p>
                </div>
                <ArrowUpRight
                  className="text-base-content/55 mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
