import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test("upcoming events show the public catalog and full date ranges", async ({
  page,
}) => {
  const events = JSON.parse(readFileSync("src/utils/events.json", "utf8"));
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
  }).format(new Date());
  const upcoming = events.filter(
    (event: { date: string; endDate?: string }) =>
      (event.endDate ?? event.date) >= today,
  );
  const format = (date: string) =>
    new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${date}T12:00:00Z`));

  await page.goto("/events");
  await expect(page.locator("a:has(time)")).toHaveCount(upcoming.length);
  for (const event of upcoming) {
    const link = page.locator("a:has(time)").filter({ hasText: event.title });
    await expect(link).toHaveAttribute("href", event.url);
    const dates =
      event.endDate && event.endDate !== event.date
        ? `${format(event.date)} – ${format(event.endDate)}`
        : format(event.date);
    await expect(link.locator("time")).toHaveText(dates);
  }
});
