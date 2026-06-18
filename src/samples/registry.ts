import type { ComponentType } from 'react';
import Invoice from './invoice';
import CellTypes from './cell-types';
import XlsxImportExport from './xlsx-import-export';
import Performance10k from './performance-10k';

export interface Sample {
  /** URL slug, also the source file name under `src/samples/`. */
  id: string;
  title: string;
  summary: string;
  tags: string[];
  /** Related tutorial on the docs site, if any. */
  articleUrl?: string;
  /** Source file path, shown as a GitHub link in the UI. */
  source: string;
  Component: ComponentType;
}

export const samples: Sample[] = [
  {
    id: 'invoice',
    title: 'Invoice with editable formulas',
    summary:
      'A styled invoice where quantity and unit price are editable and the amount, subtotal, tax, and total recalculate live through SUM and arithmetic formulas.',
    tags: ['formulas', 'styling', 'number-format', 'merge'],
    articleUrl: 'https://web.reogrid.net/articles/react-invoice-with-editable-formulas',
    source: 'src/samples/invoice.tsx',
    Component: Invoice,
  },
  {
    id: 'cell-types',
    title: 'Cell types: checkbox, dropdown, progress, rating',
    summary:
      'An attendance sheet built from interactive cell types — checkboxes, dropdowns, a progress bar, and a star rating — all drawn on the canvas and aggregated by formulas.',
    tags: ['cell-types', 'checkbox', 'dropdown', 'progress'],
    articleUrl: 'https://web.reogrid.net/articles/cell-types-checkbox-dropdown-progress',
    source: 'src/samples/cell-types.tsx',
    Component: CellTypes,
  },
  {
    id: 'xlsx-import-export',
    title: 'Excel import & export',
    summary:
      'Open an .xlsx file entirely in the browser (no upload), edit it, and download it back to Excel. Values, formulas, styles, merges, and borders survive the round-trip.',
    tags: ['xlsx', 'import', 'export', 'in-browser'],
    articleUrl: 'https://web.reogrid.net/articles/excel-import-export-javascript',
    source: 'src/samples/xlsx-import-export.tsx',
    Component: XlsxImportExport,
  },
  {
    id: 'performance-10k',
    title: '10,000 rows at 60fps',
    summary:
      'Fill a sheet with 10,000 rows of data in a single suspended-render batch, freeze the header, and scroll it smoothly — the canvas only paints the visible viewport.',
    tags: ['performance', 'large-data', 'virtualized', 'freeze'],
    articleUrl: 'https://web.reogrid.net/articles/canvas-spreadsheet-10000-rows-60fps',
    source: 'src/samples/performance-10k.tsx',
    Component: Performance10k,
  },
];

export const sampleById = (id: string | undefined) => samples.find((s) => s.id === id);
