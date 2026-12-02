# In the Open

The public website for [In the Open](https://intheopen.cc): privacy, open technology, and digital autonomy.

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
npm run build
npm run check
npm run format
```

## Events

`src/utils/events.json` is the public source of truth for events, shared with the
newsletter engine. To contribute, edit that file and open a pull request. Each
entry has a unique, stable `id`, `title`, `url`, `date` (`YYYY-MM-DD`), `location`,
and an optional `endDate`. Keep the same ID when correcting a title, date, or URL
so the engine retains private research notes. For a new event, choose a new ID
(for example, `fosdem-2028`). Keep entries in date order and use the official event URL.

The website displays upcoming and ongoing events, including date ranges. Past
events are hidden automatically after their end date. The newsletter engine pulls
this catalog from the public repository. Keep private research notes out of it.

## Explore

`/explore/private-ai` lists reviewed AI assistants and how they handle privacy. `/explore` redirects there. Each project has a profile at `/explore/{id}`.

The AI catalog is `data/private-ai.json`.

### Black Friday deals

`/explore/black-friday` lists Black Friday privacy deals from
`data/deals/black-friday-2026.json`. The JSON is a manually checked array; each
entry has `title`, `description` (what the product does), `deal` (the offer),
`icon` (official logo URL or local image path, otherwise `null`), `category`,
`lifetime` (a boolean), `url` (the official offer page), and `code` (a required
code or `null`). Categories are Email, Storage, VPN & network, Passwords, Data
removal, Apps & resources, and Hardware.

Cards follow the Private AI project-card layout, with a compact deal line and
an inline code when needed. Each whole card links to the official offer page;
only entries with `lifetime: true` show a Lifetime badge. Cards are grouped by
category. The homepage banner and Explore link both point to this route.

Keep deal catalogs in `data/deals/`, not directly in `data/`: the existing Explore
loader treats every root-level JSON file as an AI project category. This is a
static category listing, with no filters, scraping, or scheduled maintenance.

A right-aligned “Submit a deal” button on the first category heading row opens
a native modal without moving the page. The form posts to `/api/deal-submissions`.
The endpoint validates required fields, the contact email and the HTTP(S) offer
link, then forwards the fields as plain text through the ImprovMX Send API.
Contact details are sent only for review, never added to the public catalog.
There is no database, automatic publication or rate-limiting service.

Configure `IMPROVMX_API_KEY`, `DEAL_SUBMISSIONS_FROM` and `DEAL_SUBMISSIONS_TO`
in the server environment. From must be an address on your ImprovMX sending
domain and must differ from To. Keep these settings server-only, never use a
`NEXT_PUBLIC_` prefix. Local settings belong in the ignored `.env.local` file;
configure them separately on the deployment. The endpoint makes one send
attempt and does not log form contents or mail-provider errors.

Run `npm run test:submissions` for the email-forwarding and failure-path tests.

## Image to text

`/tools/image-to-text` extracts editable, copyable text from a single PNG, JPEG,
or WebP image. File selection, clipboard paste, and drag and drop share the same
reusable OCR API, using PaddleOCR v6 Tiny locally in a browser worker. Recognition
can miss text or misread characters; users review and edit the result.

The package lives in [`packages/ocr`](packages/ocr/README.md), separate
from React and Magpii. OCR loads on demand; images and text stay in the browser.
`predev` and `prebuild` compile the TypeScript package and prepare browser assets in
`public/ocr/`, excluded from Git. Builds do not fetch weights from the network.
The complete first-use runtime/model download is about 19 MB with compression.
`npm run test:ocr` runs the package’s independent fixture tests; `npm run test:e2e`
runs website integration tests.

## Text redaction SDK

The website owns the editor and its integration. Detection, masking, model files, and browser runtime come from the compiled SDK archive in `vendor/`. `npm ci` installs it, and `npm run build` prepares its browser assets automatically.

Mini model files are saved in browser storage for later visits when available. Each visit still loads the model into memory. Clearing site storage or browser eviction can require another download.

After replacing the archive, refresh the dependency lock and rebuild:

```bash
npm install ./vendor/intheopen-magpii-0.2.1.tgz
npm run build
```

## Optional Full demo

Mini remains the default. Full downloads about 250 MB only after the user's explicit download action. The SDK owns export, checksums, asset installation, runtime and browser caching. The website owns selection, progress and cancellation. Full assets are excluded from the standard SDK archive and Git.

The public demo uses the Cloudflare R2 bucket `intheopen`, with the seven compiled model/config/license files under `tools/masker-full/a207f14a31c7/int4-8303f93e-50a51293/`. Its public endpoint allows reads; uploads require account credentials. CORS allows `GET` and `HEAD` from any origin. The source checkpoint and model hashes are pinned by the SDK.

The default URL is configured in `next.config.ts`. `NEXT_PUBLIC_MAGPII_FULL_MODEL_URL` can override it before building. Set it to an empty string to hide Full. The current `r2.dev` endpoint is for the demo; a custom asset domain can replace it for production traffic.

Browsers fetch Full directly from the asset host after the user's download action. The website build does not download or export the model. The SDK verifies and caches the files locally.
