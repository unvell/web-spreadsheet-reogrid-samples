# ReoGrid Web — React Samples

Runnable React samples for **[ReoGrid Web](https://web.reogrid.net)**, the fast, Excel-like
JavaScript spreadsheet component for web apps. Each sample is a single self-contained component you
can read, copy, and adapt.

> Looking for the docs, live demos, and tutorials? → **[web.reogrid.net](https://web.reogrid.net)**

## Quick start

```bash
git clone https://github.com/unvell/web-spreadsheet-reogrid-samples.git
cd web-spreadsheet-reogrid-samples
npm install
npm run dev
```

Open the printed URL and browse the sample gallery.

### License key (optional)

These samples use **[`@reogrid/pro`](https://www.npmjs.com/package/@reogrid/pro)**. Without a key the
grid runs in evaluation mode (a watermark, full functionality). To remove it:

```bash
cp .env.example .env.local
# then paste your key into .env.local:
# VITE_REOGRID_LICENSE_KEY=your-key-here
```

`.env.local` is git-ignored, so your key never gets committed. Get a key (free trial available) from
the **[ReoGrid pricing page](https://web.reogrid.net/#pricing)**. Prefer the free tier? Swap
`@reogrid/pro` for [`@reogrid/lite`](https://www.npmjs.com/package/@reogrid/lite) (100 rows × 26
columns, no license needed).

## Samples

| Sample | What it shows | Tutorial |
| --- | --- | --- |
| [Invoice with editable formulas](src/samples/invoice.tsx) | Editable cells, `SUM`/arithmetic formulas, number formats, merged cells, styling | [Read →](https://web.reogrid.net/articles/react-invoice-with-editable-formulas) |
| [Cell types](src/samples/cell-types.tsx) | Checkbox, dropdown, progress bar, and star-rating cells, aggregated with `COUNTIF`/`SUM` | [Read →](https://web.reogrid.net/articles/cell-types-checkbox-dropdown-progress) |
| [Excel import & export](src/samples/xlsx-import-export.tsx) | Open and save `.xlsx` entirely in the browser — no upload | [Read →](https://web.reogrid.net/articles/excel-import-export-javascript) |
| [10,000 rows at 60fps](src/samples/performance-10k.tsx) | Batched `suspendRender` writes, frozen header, smooth canvas scrolling | [Read →](https://web.reogrid.net/articles/canvas-spreadsheet-10000-rows-60fps) |

More samples are added over time. Vue / vanilla-JS versions are planned.

## How it's organized

- `src/samples/*.tsx` — one file per sample, each a default-exported React component.
- `src/samples/registry.ts` — sample metadata (title, summary, tags, tutorial link).
- `src/license.ts` — reads your key from `VITE_REOGRID_LICENSE_KEY`.
- `src/App.tsx` — the gallery and router (no build magic, plain Vite + React + TypeScript).

To add a sample: drop a `src/samples/my-sample.tsx` exporting a component, then add an entry to
`registry.ts`.

## Tech

[Vite](https://vite.dev) · [React 18](https://react.dev) · TypeScript · `@reogrid/pro` 1.3.x

## Links

- Docs, demos & tutorials — https://web.reogrid.net
- `@reogrid/pro` on npm — https://www.npmjs.com/package/@reogrid/pro
- `@reogrid/lite` (free) on npm — https://www.npmjs.com/package/@reogrid/lite
- ReoGrid for .NET — https://reogrid.net

## License

The sample code in this repository is MIT-licensed — see [LICENSE](LICENSE). ReoGrid itself
(`@reogrid/pro`) is a commercial product of [unvell inc.](https://unvell.com) under its own license.
