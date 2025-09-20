import { REMOVE_FIELDS } from 'src/constant/constant';
import * as XLSX from 'xlsx';

export const downloadSampleFile = async (schema, getSampleData) => {
  // Example headers for the sample file
  let sampleData = [];
  if (typeof getSampleData === 'function') {
    try {
      sampleData = await getSampleData(); // Fetch sample data from API
    } catch (error) {
      console.error('Error fetching sample data:', error);
    }
  }

  let headers = sampleData.length
    ? Object.keys(sampleData[0]) // Use sample data keys as headers
    : Object.keys(schema || {}).filter((item) => !REMOVE_FIELDS.includes(item)); // Fallback to filtered schema headers

  const ws = XLSX.utils.aoa_to_sheet([headers]);

  const startDate = new Date('2000-01-01');
  const endDate = new Date();
  const timeDiff = endDate.getTime() - startDate.getTime();

  const getRandomDate = () => {
    const randomTime = startDate.getTime() + Math.random() * timeDiff;
    return new Date(randomTime).toISOString().split('T')[0];
  };

  if (!sampleData.length) {
    sampleData = Array.from({ length: 5 }, () =>
      headers?.map((header) => {
        const type = schema[header]?.instance;
        switch (type) {
          case 'String':
            return 'String Value';
          case 'Number':
            return Math.floor(Math.random() * 100) + 1;
          case 'ObjectID':
            return '663dd3f8ec554f707085b8ea';
          case 'Array':
            return ['Item 1', 'Item 2', 'Item 3'];
          case 'Boolean':
            return Math.random() < 0.5 ? 'Yes' : 'No';
          case 'Date':
            return getRandomDate();
          default:
            return '';
        }
      })
    );
  } else {
    // If sample data is fetched, map the data to an array of arrays
    sampleData = sampleData.map((row) =>
      headers.map((header) =>
        row?.[header] !== undefined && row?.[header] !== null ? row[header] : ''
      )
    );
  }

  // Add sample data to the worksheet
  // -1 means append after the existing data
  XLSX.utils.sheet_add_aoa(ws, sampleData, { origin: -1 });

  // Create a new workbook
  // Add the worksheet to the workbook
  // Write the workbook to a file
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'SampleData');
  XLSX.writeFile(wb, 'sample.csv');
};
