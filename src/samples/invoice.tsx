import { Reogrid } from '@reogrid/pro/react';
import { licenseKey } from '../license';

// [label, quantity, unit price] — qty and price are editable in the grid.
const items: Array<[string, number, number]> = [
  ['Web system development (core)', 1, 200_000],
  ['Add-on: API integration', 2, 30_000],
  ['Testing & QA', 1, 20_000],
  ['Documentation', 1, 10_000],
  ['Project management', 1, 10_000],
];

export default function Invoice() {
  return (
    <Reogrid
      style={{ width: '100%', height: 640 }}
      options={{ animation: true, licenseKey }}
      onReady={({ worksheet: ws }) => {
        ws.setGridSize(25, 5);
        ws.showGridLines = false;

        // Title bar
        ws.range('A1:E1')
          .merge()
          .setValue('INVOICE')
          .setStyle({
            fontSize: 18,
            bold: true,
            textAlign: 'center',
            backgroundColor: '#1e3a5f',
            color: '#ffffff',
          });
        ws.row(0).height = 48;

        // Meta block
        ws.cell('A3').setValue('Bill to:').setStyle({ bold: true });
        ws.cell('B3').setValue('Acme Corp., Yamada-san');
        ws.cell('D3').setValue('Date:').setStyle({ textAlign: 'right', color: '#64748b' });
        ws.cell('E3').setValue('2026-05-17');
        ws.cell('D4').setValue('Invoice #:').setStyle({ textAlign: 'right', color: '#64748b' });
        ws.cell('E4').setValue('INV-2026-001');

        // Table header
        const hdr = { bold: true, backgroundColor: '#1e3a5f', color: '#ffffff' } as const;
        ws.cell('A7').setValue('No.').setStyle({ ...hdr, textAlign: 'center' });
        ws.cell('B7').setValue('Item').setStyle(hdr);
        ws.cell('C7').setValue('Qty').setStyle({ ...hdr, textAlign: 'center' });
        ws.cell('D7').setValue('Unit price').setStyle({ ...hdr, textAlign: 'right' });
        ws.cell('E7').setValue('Amount').setStyle({ ...hdr, textAlign: 'right' });

        // Line items — qty (col 2) and unit price (col 3) are editable;
        // amount (col 4) is a live formula.
        items.forEach(([name, qty, price], i) => {
          const row = 8 + i;
          const editable = { backgroundColor: '#fffbeb', color: '#92400e', bold: true } as const;

          ws.cell(`A${row}`).setValue(String(i + 1)).setStyle({ textAlign: 'center' });
          ws.cell(`B${row}`).setValue(name);
          ws.setCellInput(row - 1, 2, String(qty));
          ws.setCellStyle(row - 1, 2, { ...editable, textAlign: 'center' });
          ws.setCellInput(row - 1, 3, String(price));
          ws.setCellStyle(row - 1, 3, { ...editable, textAlign: 'right' });
          ws.setCellNumberFormat(row - 1, 3, '#,##0');
          ws.setCellInput(row - 1, 4, `=C${row}*D${row}`);
          ws.setCellNumberFormat(row - 1, 4, '#,##0');
        });

        const lastItemRow = 8 + items.length - 1;
        const sumRow = lastItemRow + 1;
        const taxRow = sumRow + 1;
        const totalRow = taxRow + 1;

        // Subtotal
        ws.range(`A${sumRow}:D${sumRow}`).merge();
        ws.cell(`A${sumRow}`)
          .setValue('Subtotal')
          .setStyle({ textAlign: 'right', backgroundColor: '#f0f4f8' });
        ws.setCellInput(sumRow - 1, 4, `=SUM(E8:E${lastItemRow})`);
        ws.setCellNumberFormat(sumRow - 1, 4, '#,##0');

        // Tax
        ws.range(`A${taxRow}:D${taxRow}`).merge();
        ws.cell(`A${taxRow}`)
          .setValue('Tax (10%)')
          .setStyle({ textAlign: 'right', backgroundColor: '#f0f4f8' });
        ws.setCellInput(taxRow - 1, 4, `=E${sumRow}*0.1`);
        ws.setCellNumberFormat(taxRow - 1, 4, '#,##0');

        // Total
        ws.range(`A${totalRow}:D${totalRow}`).merge();
        ws.cell(`A${totalRow}`)
          .setValue('Total (incl. tax)')
          .setStyle({ bold: true, textAlign: 'right', backgroundColor: '#dbeafe' });
        ws.setCellInput(totalRow - 1, 4, `=E${sumRow}+E${taxRow}`);
        ws.setCellNumberFormat(totalRow - 1, 4, '¥#,##0');
        ws.setCellStyle(totalRow - 1, 4, {
          bold: true,
          textAlign: 'right',
          backgroundColor: '#dbeafe',
          color: '#1e3a5f',
          fontSize: 13,
        });

        // Borders around the table
        ws.range(`A7:E${totalRow}`).border({ style: 'solid', color: '#475569', width: 1.5 });
      }}
    />
  );
}
