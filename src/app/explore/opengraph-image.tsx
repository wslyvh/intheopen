import {
  OpenGraphLogoGrid,
  pngDataUrl,
} from "@/components/open-graph-logo-grid";
import {
  ogColors,
  ogSize,
  renderOpenGraph,
} from "@/components/open-graph-template";
import { loadCategories } from "@/utils/explore";
import { logoGridPositions } from "@/utils/open-graph-layout";

export const alt = "Explore privacy tools | In the Open";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const projects = loadCategories().flatMap((category) => category.projects);
  const positions = logoGridPositions(projects.length);
  const logos = await Promise.all(
    projects.map(async (project, index) => ({
      id: project.id,
      src: await pngDataUrl(project.image!),
      ...positions[index],
    })),
  );
  return renderOpenGraph({
    title: "Explore",
    eyebrow: "privacy tools",
    footer: null,
    footerDivider: false,
    domainColor: ogColors.muted,
    visual: <OpenGraphLogoGrid logos={logos} />,
  });
}
