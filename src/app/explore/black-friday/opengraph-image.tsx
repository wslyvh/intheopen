import {
  OpenGraphLogoGrid,
  pngDataUrl,
} from "@/components/open-graph-logo-grid";
import {
  ogColors,
  ogSize,
  renderOpenGraph,
} from "@/components/open-graph-template";

export const alt = "Black Friday deals | In the Open";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const placements = [
    { id: "proton", column: 1, row: 4 },
    { id: "tuta", column: 2, row: 2 },
    { id: "1password", column: 3, row: 3 },
    { id: "techlore", column: 4, row: 0 },
    { id: "standard-notes", column: 6, row: 1 },
    { id: "yubikey", column: 5, row: 4 },
  ];
  const logos = await Promise.all(
    placements.map(async (item) => ({
      ...item,
      src: await pngDataUrl(`/images/deals/${item.id}.png`),
    })),
  );

  return renderOpenGraph({
    title: "Black Friday deals",
    eyebrow: "explore",
    footer: null,
    footerDivider: false,
    domainColor: ogColors.muted,
    visual: <OpenGraphLogoGrid logos={logos} />,
  });
}
