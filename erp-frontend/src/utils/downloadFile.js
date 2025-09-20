import * as XLSX from 'xlsx';

export const downloadFile = (headers, data, fileName = 'data.csv') => {
  // Create a new worksheet with the headers
  const ws = XLSX.utils.aoa_to_sheet([headers]);

  // Map through the passed data and append it to the worksheet
  const rowData = data.map((item) => {
    return headers.map((header) => item[header] || ''); // Map data to match headers order
  });

  // Add the row data to the worksheet
  XLSX.utils.sheet_add_aoa(ws, rowData, { origin: -1 }); // Add data below headers

  // Create a new workbook
  const wb = XLSX.utils.book_new();
  // Add the worksheet to the workbook
  XLSX.utils.book_append_sheet(wb, ws, 'Data');

  // Write the workbook to a file (default to CSV)
  XLSX.writeFile(wb, fileName);
};
