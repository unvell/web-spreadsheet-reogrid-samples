import { Reogrid } from '@reogrid/pro/react';
import { licenseKey } from '../license';

// One row per weekday. [day, present, work-type, hours]
const days: Array<[string, boolean, string, number]> = [
  ['Mon', true, 'Office', 8],
  ['Tue', true, 'Remote', 8],
  ['Wed', true, 'Office', 7],
  ['Thu', false, 'PTO', 0],
  ['Fri', true, 'Remote', 6],
];

const WORK_TYPES = ['Office', 'Remote', 'PTO', 'Day off'];

export default function CellTypes() {
  return (
    <Reogrid
      style={{ width: '100%', height: 520 }}
      options={{ animation: true, licenseKey }}
      onReady={({ worksheet: ws }) => {
        ws.setGridSize(16, 4);
        ws.column('A').width = 90;
        ws.column('B').width = 90;
        ws.column('C').width = 130;
        ws.column('D').width = 90;

        // Header
        const hdr = { bold: true, backgroundColor: '#1e293b', color: '#ffffff' } as const;
        ['Day', 'Present', 'Work type', 'Hours'].forEach((label, c) => {
          ws.cell(0, c).setValue(label).setStyle({ ...hdr, textAlign: 'center' });
        });

        // Rows — checkbox + dropdown + numeric hours
        days.forEach(([day, present, type, hours], i) => {
          const r = i + 1; // 0-based, header is row 0

          ws.cell(r, 0).setValue(day).setStyle({ bold: true, textAlign: 'center' });

          // Checkbox cell (value is the lowercase string 'true' / 'false')
          ws.setCellType(r, 1, { type: 'checkbox' });
          ws.setCellInput(r, 1, String(present));

          // Dropdown cell — picking an option writes the text into the cell,
          // so COUNTIF can aggregate it below.
          ws.setCellType(r, 2, { type: 'dropdown', options: WORK_TYPES });
          ws.setCellInput(r, 2, type);

          ws.setCellInput(r, 3, String(hours));
          ws.setCellStyle(r, 3, { textAlign: 'center' });
        });

        const lastRow = days.length; // 0-based index of last data row

        // Summary rows
        const totalRow = lastRow + 2;
        ws.cell(totalRow, 0)
          .setValue('Office days')
          .setStyle({ bold: true });
        ws.setCellInput(totalRow, 1, `=COUNTIF(C2:C${lastRow + 1},"Office")`);

        const hoursRow = totalRow + 1;
        ws.cell(hoursRow, 0).setValue('Total hours').setStyle({ bold: true });
        ws.setCellInput(hoursRow, 1, `=SUM(D2:D${lastRow + 1})`);

        // Utilization progress bar (hours worked vs. a 40h week)
        const barRow = hoursRow + 1;
        ws.cell(barRow, 0).setValue('Utilization').setStyle({ bold: true });
        ws.setCellType(barRow, 1, { type: 'progress', max: 100, color: '#3b82f6' });
        ws.setCellInput(barRow, 1, `=ROUND(SUM(D2:D${lastRow + 1})/40*100,0)`);

        // Star rating — week self-assessment
        const rateRow = barRow + 1;
        ws.cell(rateRow, 0).setValue('Rating').setStyle({ bold: true });
        ws.setCellType(rateRow, 1, { type: 'rating', maxStars: 5 });
        ws.setCellInput(rateRow, 1, '4');

        ws.range(`A1:D${lastRow + 1}`).border({ style: 'solid', color: '#cbd5e1' });
      }}
    />
  );
}
