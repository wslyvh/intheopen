/* eslint-disable @next/next/no-img-element -- Satori requires native image elements. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { ogColors } from "@/components/open-graph-template";

export async function pngDataUrl(publicPath: string) {
  const file = join(process.cwd(), "public", publicPath.replace(/^\//, ""));
  const png = await sharp(await readFile(file))
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

interface GridLogo {
  id: string;
  src: string;
  column: number;
  row: number;
}

export function OpenGraphLogoGrid({ logos }: { logos: GridLogo[] }) {
  const columns = Math.max(7, ...logos.map((logo) => logo.column + 1));
  const rows = Math.max(5, ...logos.map((logo) => logo.row + 1));
  const cell = Math.min(112, 784 / columns, 560 / rows);
  const gridWidth = cell * columns;
  const gridHeight = cell * rows;
  const tintedCells = [
    { column: 0, row: 2, fill: "#efe8d8", opacity: 0.55 },
    { column: 1, row: 3, fill: ogColors.line, opacity: 0.9 },
    { column: 2, row: 4, fill: "#efe8d8", opacity: 0.7 },
    { column: 3, row: 1, fill: ogColors.line, opacity: 0.6 },
    { column: 4, row: 2, fill: ogColors.muted, opacity: 0.22 },
    { column: 5, row: 1, fill: "#efe8d8", opacity: 0.9 },
    { column: 5, row: 3, fill: ogColors.line, opacity: 0.65 },
    { column: 6, row: 0, fill: ogColors.muted, opacity: 0.3 },
  ];

  return (
    <div
      style={{
        display: "flex",
        position: "absolute",
        left: -168,
        top: -20,
        width: gridWidth,
        height: gridHeight,
      }}
    >
      <svg
        width={gridWidth}
        height={gridHeight}
        viewBox={`0 0 ${gridWidth} ${gridHeight}`}
      >
        <defs>
          <radialGradient id="grid-fade" cx="60%" cy="45%" r="70%">
            <stop offset="0%" stopColor="white" />
            <stop offset="65%" stopColor="white" stopOpacity="0.65" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="grid-mask">
            <rect
              width={gridWidth}
              height={gridHeight}
              fill="url(#grid-fade)"
            />
          </mask>
        </defs>
        <g mask="url(#grid-mask)">
          {tintedCells.map(({ column, row, fill, opacity }) => (
            <rect
              key={`${column}-${row}`}
              x={column * cell}
              y={row * cell}
              width={cell}
              height={cell}
              fill={fill}
              opacity={opacity}
            />
          ))}
          {Array.from({ length: columns + 1 }, (_, index) => (
            <line
              key={`v-${index}`}
              x1={index * cell + 0.5}
              y1="0"
              x2={index * cell + 0.5}
              y2={gridHeight}
              stroke={ogColors.line}
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: rows + 1 }, (_, index) => (
            <line
              key={`h-${index}`}
              x1="0"
              y1={index * cell + 0.5}
              x2={gridWidth}
              y2={index * cell + 0.5}
              stroke={ogColors.line}
              strokeWidth="1"
            />
          ))}
        </g>
        {logos.map(({ id, column, row }) => (
          <rect
            key={`outline-${id}`}
            x={column * cell + 0.5}
            y={row * cell + 0.5}
            width={cell}
            height={cell}
            fill="none"
            stroke={ogColors.line}
            strokeWidth="1"
          />
        ))}
      </svg>
      {logos.map(({ id, src, column, row }) => (
        <div
          key={id}
          style={{
            display: "flex",
            position: "absolute",
            left: column * cell + 1,
            top: row * cell + 1,
            width: cell - 2,
            height: cell - 2,
            alignItems: "center",
            justifyContent: "center",
            background: ogColors.paper,
          }}
        >
          <img
            src={src}
            width={cell - 2}
            height={cell - 2}
            alt=""
            style={{ objectFit: "contain" }}
          />
        </div>
      ))}
    </div>
  );
}
