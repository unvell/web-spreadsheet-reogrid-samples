import { Reogrid, type ReogridInstance } from '@reogrid/pro/react';
import { useRef, useState, type ChangeEvent } from 'react';
import { licenseKey } from '../license';

// Seed a small editable table so "Download .xlsx" produces something
// meaningful even before you import a file.
function seed(ws: ReogridInstance['worksheet']) {
  ws.setGridSize(12, 4);
  const hdr = { bold: true, backgroundColor: '#1e293b', color: '#ffffff' } as const;
  ['Product', 'Qty', 'Unit price', 'Amount'].forEach((label, c) =>
    ws.cell(0, c).setValue(label).setStyle(hdr),
  );
  const rows: Array<[string, number, number]> = [
    ['Keyboard', 3, 4200],
    ['Monitor', 2, 28000],
    ['USB-C cable', 5, 980],
  ];
  rows.forEach(([name, qty, price], i) => {
    const r = i + 1;
    ws.cell(r, 0).setValue(name);
    ws.setCellInput(r, 1, String(qty));
    ws.setCellInput(r, 2, String(price));
    ws.setCellInput(r, 3, `=B${r + 1}*C${r + 1}`); // formula survives export
    ws.setCellNumberFormat(r, 3, '#,##0');
  });
  ws.cell(rows.length + 1, 0).setValue('Total').setStyle({ bold: true });
  ws.setCellInput(rows.length + 1, 3, `=SUM(D2:D${rows.length + 1})`);
  ws.setCellNumberFormat(rows.length + 1, 3, '#,##0');
}

export default function XlsxImportExport() {
  const gridRef = useRef<ReogridInstance>(null);
  const [status, setStatus] = useState('Seeded sample data. Import an .xlsx, or download this one.');

  async function onImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !gridRef.current) return;
    setStatus(`Importing ${file.name}…`);
    // Parsed and rendered entirely in the browser — the file never leaves the device.
    await gridRef.current.worksheet.loadFromFile(file, { chunked: true });
    setStatus(`Imported ${file.name}. Edit it, then download it back.`);
    e.target.value = ''; // allow re-selecting the same file
  }

  function onExport() {
    gridRef.current?.worksheet.saveAsXlsx({ filename: 'reogrid-export.xlsx' });
    setStatus('Downloaded reogrid-export.xlsx');
  }

  return (
    <div>
      <div className="toolbar">
        <label className="btn">
          Import .xlsx
          <input
            type="file"
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            onChange={onImport}
            hidden
          />
        </label>
        <button className="btn" onClick={onExport}>
          Download .xlsx
        </button>
        <span className="toolbar-status">{status}</span>
      </div>
      <Reogrid
        ref={gridRef}
        style={{ width: '100%', height: 560 }}
        options={{ animation: true, licenseKey }}
        onReady={({ worksheet }) => seed(worksheet)}
      />
    </div>
  );
}
