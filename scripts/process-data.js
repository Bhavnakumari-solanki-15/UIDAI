import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

// ESM fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DATA_ROOT = path.resolve(PROJECT_ROOT, '../Data');
const OUTPUT_FILE = path.join(PROJECT_ROOT, 'public/admin-data.json');

const DIRS = {
    enrollment: path.join(DATA_ROOT, 'api_data_aadhar_enrolment/api_data_aadhar_enrolment'),
    biometric: path.join(DATA_ROOT, 'api_data_aadhar_biometric/api_data_aadhar_biometric'),
    demographic: path.join(DATA_ROOT, 'api_data_aadhar_demographic/api_data_aadhar_demographic')
};

// Aggregation Structures
const aggregatedData = {
    enrollment: [],
    biometric: [],
    demographic: []
};

// Helper: Parse a Number (handles commas, strings)
const parseNum = (val) => {
    if (!val) return 0;
    if (typeof val === 'number') return val;
    return parseInt(val.replace(/,/g, ''), 10) || 0;
};

// Helper: Get Files
const getCsvFiles = (dir) => {
    try {
        if (!fs.existsSync(dir)) {
            console.warn(`Directory not found: ${dir}`);
            return [];
        }
        return fs.readdirSync(dir)
            .filter(f => f.endsWith('.csv'))
            .map(f => path.join(dir, f));
    } catch (e) {
        console.error(`Error reading dir ${dir}:`, e.message);
        return [];
    }
};

// Processor
const processFile = async (filePath, type) => {
    console.log(`Processing ${type} file: ${path.basename(filePath)}`);

    const fileStream = fs.createReadStream(filePath);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    let header = null;
    // Temporary storage to aggregation by State/District/Date to reduce size
    const batchMap = {};

    for await (const line of rl) {
        if (!line.trim()) continue;

        // Parse CSV line 
        const cols = line.split(',');

        if (!header) {
            header = cols.map(c => c.trim().toLowerCase());
            continue;
        }

        const row = {};
        cols.forEach((val, idx) => {
            if (header[idx]) row[header[idx]] = val.trim();
        });

        // Parse date to YYYY-MM for monthly aggregation
        let monthKey = row.date;
        const dateParts = row.date.includes('-') ? row.date.split('-') : [];
        if (dateParts.length === 3) {
            // Check for DD-MM-YYYY or YYYY-MM-DD
            if (dateParts[0].length === 4) {
                // YYYY-MM-DD -> YYYY-MM
                monthKey = `${dateParts[0]}-${dateParts[1]}`;
            } else {
                // DD-MM-YYYY -> YYYY-MM
                monthKey = `${dateParts[2]}-${dateParts[1]}`;
            }
        }

        // Use monthKey instead of full date
        const key = `${monthKey}|${row.state}|${row.district}`;

        // Default date for the aggregate (use 1st of month)
        const dateStr = `${monthKey}-01`;

        if (!batchMap[key]) {
            batchMap[key] = {
                date: dateStr, // Normalized date
                state: row.state,
                district: row.district,
                // Enrollment fields
                age_0_5: 0,
                age_5_17: 0,
                age_18_greater: 0,
                // Biometric fields
                bio_age_5_17: 0,
                bio_age_17_: 0,
                // Demographic fields
                demo_age_5_17: 0,
                demo_age_17_: 0
            };
        }

        if (type === 'enrollment') {
            batchMap[key].age_0_5 += parseNum(row.age_0_5);
            batchMap[key].age_5_17 += parseNum(row.age_5_17);
            batchMap[key].age_18_greater += parseNum(row.age_18_greater);
        } else if (type === 'biometric') {
            batchMap[key].bio_age_5_17 += parseNum(row['age_5_17'] || row['bio_age_5_17'] || row['5_17'] || 0);
            batchMap[key].bio_age_17_ += parseNum(row['age_18_greater'] || row['age_17_'] || row['bio_age_17_'] || row['18+'] || 0);
        } else if (type === 'demographic') {
            batchMap[key].demo_age_5_17 += parseNum(row['age_5_17'] || row['demo_age_5_17'] || row['5_17'] || 0);
            batchMap[key].demo_age_17_ += parseNum(row['age_18_greater'] || row['age_17_'] || row['demo_age_17_'] || row['18+'] || 0);
        }
    }

    // Convert map back to array
    Object.values(batchMap).forEach(item => {
        if (type === 'enrollment') aggregatedData.enrollment.push(item);
        if (type === 'biometric') aggregatedData.biometric.push(item);
        if (type === 'demographic') aggregatedData.demographic.push(item);
    });
};

const main = async () => {
    try {
        console.log('Starting data processing...');

        // Enrollment
        const enrollmentFiles = getCsvFiles(DIRS.enrollment);
        for (const f of enrollmentFiles) await processFile(f, 'enrollment');

        // Biometric
        const biometricFiles = getCsvFiles(DIRS.biometric);
        for (const f of biometricFiles) await processFile(f, 'biometric');

        // Demographic
        const demographicFiles = getCsvFiles(DIRS.demographic);
        for (const f of demographicFiles) await processFile(f, 'demographic');

        console.log(`Writing data to ${OUTPUT_FILE}...`);
        console.log(`Stats:`);
        console.log(`- Enrollment records: ${aggregatedData.enrollment.length}`);
        console.log(`- Biometric records: ${aggregatedData.biometric.length}`);
        console.log(`- Demographic records: ${aggregatedData.demographic.length}`);

        // Ensure directory exists
        const dir = path.dirname(OUTPUT_FILE);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(aggregatedData, null, 2));
        console.log('Done!');

    } catch (error) {
        console.error('Fatal Error:', error);
    }
};

main();
