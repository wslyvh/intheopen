import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { upcomingEvents } from "@/utils/events";
import { site } from "@/utils/site";

const title = "Events";
const description =
  "Find upcoming events about privacy, digital rights, and open technology. Browse dates and locations, then visit each event's official website.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/events" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/events",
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

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function EventDate({ date }: { date: string }) {
  const label = dateFormatter.format(new Date(`${date}T12:00:00Z`));
  const [day, month, year] = label.split(" ");

  return (
    <time
      dateTime={date}
      aria-label={label}
      className="flex items-center gap-2.5 font-mono font-medium whitespace-nowrap tabular-nums"
    >
      <span
        aria-hidden="true"
        className="shrink-0 basis-[46px] text-2xl leading-none tracking-[-0.04em]"
      >
        {month.toLowerCase()}
      </span>
      <span
        aria-hidden="true"
        className="border-base-content/20 grid shrink-0 basis-10 grid-rows-[24px_15px] border-l pl-2.5 text-right"
      >
        <span className="text-2xl leading-6">{day}</span>
        <span className="text-base-content/60 text-xs leading-[15px]">
          {year}
        </span>
      </span>
    </time>
  );
}

export default function EventsPage() {
  const events = upcomingEvents();

  return (
    <>
      <PageHeader />
      <section className="mx-auto w-full max-w-6xl flex-1 px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-primary font-mono text-sm font-bold lowercase">
            / connect
          </p>
          <h1 className="mt-4 text-5xl leading-none font-medium tracking-[-0.04em] lowercase sm:text-7xl">
            upcoming events
          </h1>
          <p className="text-base-content/65 mt-6 max-w-2xl text-lg leading-8">
            Gatherings for privacy, digital rights, open source, and a more
            autonomous digital future.
          </p>
        </div>

        <div className="border-base-content/15 mt-14 border-t">
          {events.length > 0 ? (
            events.map((event) => (
              <a
                key={`${event.date}-${event.title}`}
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-base-content/15 hover:bg-primary/10 focus-visible:outline-primary grid grid-cols-[96px_minmax(0,1fr)_16px] items-center gap-x-3.5 border-b py-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:gap-x-6 sm:px-4"
              >
                <EventDate date={event.date} />
                <div>
                  <h2 className="text-lg font-medium lowercase sm:text-2xl">
                    {event.title}
                  </h2>
                  <p className="text-base-content/55 mt-1 flex items-center gap-1.5 text-sm">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {event.location}
                  </p>
                </div>
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-5"
                  aria-hidden="true"
                />
              </a>
            ))
          ) : (
            <p className="text-base-content/60 py-10 lowercase">
              no upcoming events right now. check back soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
