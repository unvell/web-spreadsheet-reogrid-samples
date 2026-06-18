import { Reogrid } from '@reogrid/pro/react';
import { licenseKey } from '../license';

const ROWS = 10_000;
const REGIONS = ['North', 'South', 'East', 'West', 'Central'];

// Deterministic pseudo-random so the sheet looks the same on every run.
function pseudo(seed: number) {
  const x = Math.sin(seed) * 10_000;
  return x - Math.floor(x);
}

export default function Performance10k() {
  return (
    <Reogrid
      style={{ width: '100%', height: 600 }}
      options={{ animation: false, licenseKey }}
      onReady={({ worksheet: ws }) => {
        ws.setGridSize(ROWS + 1, 6);

        // Header
        const hdr = { bold: true, backgroundColor: '#1e293b', color: '#ffffff' } as const;
        ['#', 'Customer', 'Region', 'Units', 'Revenue', 'Status'].forEach((label, c) =>
          ws.cell(0, c).setValue(label).setStyle(hdr),
        );

        // One batched write for all 10,000 rows — suspendRender keeps the canvas
        // from repainting until every cell is set.
        ws.suspendRender();
        for (let i = 0; i < ROWS; i++) {
          const r = i + 1;
          const units = Math.floor(pseudo(i + 1) * 500) + 1;
          const revenue = units * (Math.floor(pseudo(i + 7) * 90) + 10);
          ws.cell(r, 0).setValue(String(r));
          ws.cell(r, 1).setValue(`Customer ${r.toString().padStart(5, '0')}`);
          ws.cell(r, 2).setValue(REGIONS[i % REGIONS.length]);
          ws.cell(r, 3).setValue(String(units));
          ws.cell(r, 4).setValue(revenue.toLocaleString());
          ws.cell(r, 4).setStyle({ color: '#16a34a', bold: true, textAlign: 'right' });
          ws.cell(r, 5).setValue(units > 250 ? 'High' : 'Normal');
        }
        ws.resumeRender();

        // Keep the header visible while scrolling through 10k rows.
        ws.setFrozenRows(1);
      }}
    />
  );
}
