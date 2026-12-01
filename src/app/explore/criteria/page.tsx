import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProtectionLegend } from "@/components/protection-legend";
import { site } from "@/utils/site";

const title = "How we select tools";
const description =
  "Our criteria for practical privacy tools, how we explain their protection levels, and how we handle affiliate and referral links.";
const path = "/explore/criteria";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: path,
    siteName: site.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@intheopencc",
    creator: "@intheopencc",
    title: `${title} | ${site.name}`,
    description,
    images: ["/opengraph-image"],
  },
};

const criteria = [
  {
    title: "Meaningful privacy benefit",
    description:
      "We select tools that protect personal information, reduce unnecessary data collection, or give you more control. Our protection levels below explain their approach.",
  },
  {
    title: "Source availability",
    description:
      "We prefer publicly available source code and open-source licenses. We consider proprietary tools when independent security audits and transparent documentation support their protections.",
  },
  {
    title: "Public track record",
    description:
      "We look for active maintenance and at least six months of public history, with longer track records where failure carries greater consequences.",
  },
  {
    title: "Cross-platform",
    description:
      "We look for support across the major platforms relevant to the tool’s purpose, giving you more choice over where you use it.",
  },
  {
    title: "Practical usability",
    description:
      "We choose tools that most people can set up and use comfortably, with clear interfaces and everyday workflows that require little technical knowledge.",
  },
  {
    title: "Privacy and security",
    description:
      "We look for established industry standards and best practices appropriate to the tool’s purpose and the personal information it handles.",
  },
  {
    title: "Independent security audits",
    description:
      "We look for independent testing of the actual software and security design, with clear scope, findings, and evidence of how issues were addressed.",
  },
  {
    title: "Documentation",
    description:
      "We look for clear guidance that helps you get started, use the tool, and understand its features, requirements, and limitations.",
  },
  {
    title: "User control",
    description:
      "We favour tools that let you export your information, delete your data, and move elsewhere, keeping you in control of your digital choices.",
  },
];

export default function ExploreCriteriaPage() {
  return (
    <>
      <PageHeader />
      <article className="mx-auto w-full max-w-6xl flex-1 px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-primary font-mono text-sm font-bold lowercase">
            / explore / criteria
          </p>
          <h1 className="mt-4 text-5xl leading-none font-medium tracking-[-0.04em] lowercase sm:text-7xl">
            {title}
          </h1>
          <p className="text-base-content/75 mt-6 text-lg leading-8">
            We explore practical privacy tools for everyday use. These criteria
            guide what we include, while our protection levels explain the
            differences between tools.
          </p>

          <dl className="mt-12 space-y-8">
            {criteria.map((criterion) => (
              <div key={criterion.title}>
                <dt className="text-xl font-medium lowercase">
                  {criterion.title}
                </dt>
                <dd className="text-base-content/75 mt-3 text-lg leading-8">
                  {criterion.description}
                </dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="financial-disclosure" className="mt-12">
            <h2
              id="financial-disclosure"
              className="text-2xl font-medium lowercase"
            >
              Financial disclosure
            </h2>
            <p className="text-base-content/75 mt-4 text-lg leading-8">
              We may earn commissions or account credits through clearly
              indicated links. These relationships do not determine inclusion,
              assessments or placement.
            </p>
          </section>
        </div>

        <ProtectionLegend />
      </article>
    </>
  );
}
