import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test("upcoming events show the public catalog and starting dates", async ({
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
    const time = link.locator("time");
    const [day, month, year] = format(event.date).split(" ");
    await expect(time).toHaveAttribute("datetime", event.date);
    await expect(time).toHaveAttribute("aria-label", format(event.date));
    await expect(time).toHaveText(`${month.toLowerCase()}${day}${year}`);
  }
});
