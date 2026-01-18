const fs = require('fs');
const files = [
  'c:/Users/Bhavna Solanki/Desktop/UIDAI/seva-sathi-guide-main/Data/api_data_aadhar_enrolment/api_data_aadhar_enrolment/api_data_aadhar_enrolment_1000000_1006029.csv',
  'c:/Users/Bhavna Solanki/Desktop/UIDAI/seva-sathi-guide-main/Data/api_data_aadhar_biometric/api_data_aadhar_biometric/api_data_aadhar_biometric_500000_1000000.csv',
  'c:/Users/Bhavna Solanki/Desktop/UIDAI/seva-sathi-guide-main/Data/api_data_aadhar_demographic/api_data_aadhar_demographic/api_data_aadhar_demographic_2000000_2071700.csv'
];

files.forEach(f => {
  try {
    const data = fs.readFileSync(f, 'utf-8');
    const lines = data.split('\n');
    console.log(`\nFile: ${f.split('/').pop()}`);
    console.log(`header: ${lines[0].trim()}`);
    console.log(`first row: ${lines[1].trim()}`);
    console.log(`total lines: ${lines.length}`);
  } catch (e) {
    console.error(`Error reading ${f}:`, e.message);
  }
});
