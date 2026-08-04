const xlsx = require('xlsx');

try {
  const filePath = 'C:/Users/nisha/OneDrive/Desktop/Bhaiya/krisnnnnn.xlsx';
  const workbook = xlsx.readFile(filePath);
  
  console.log('Sheet Names:', workbook.SheetNames);
  
  workbook.SheetNames.forEach(sheetName => {
    if (sheetName.toLowerCase().includes('fpc profile')) {
      console.log(`\nSkipping sheet: ${sheetName}`);
      return;
    }
    
    console.log(`\n=== Sheet: ${sheetName} ===`);
    const sheet = workbook.Sheets[sheetName];
    // Get the first few rows to see columns and sample data
    const data = xlsx.utils.sheet_to_json(sheet, { header: 1, range: 0 });
    
    if (data.length === 0) {
      console.log('Sheet is empty.');
    } else {
      console.log('Headers:', data[0]);
      console.log('Sample Row 1:', data[1] || 'No data row');
    }
  });
} catch (error) {
  console.error('Error reading Excel file:', error.message);
}
