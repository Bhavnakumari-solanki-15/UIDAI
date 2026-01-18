import { AadhaarData } from '@/types/database';

// Cache for the data promise so we don't fetch multiple times
let dataPromise: Promise<AdminData> | null = null;

interface AdminData {
  enrollment: any[];
  biometric: any[];
  demographic: any[];
}

// Fetch the full dataset once
const getLocalData = async (): Promise<AdminData> => {
  if (dataPromise) return dataPromise;

  dataPromise = fetch('/admin-data.json')
    .then(res => {
      if (!res.ok) throw new Error('Failed to load admin-data.json');
      return res.json();
    })
    .catch(err => {
      console.error('Error loading local data:', err);
      // Return empty structure on error to prevent crashes
      return { enrollment: [], biometric: [], demographic: [] };
    });

  return dataPromise;
};

// Helper to convert date string to Date object
const parseDate = (dateStr: string): Date => {
  // Handle DD-MM-YYYY or YYYY-MM-DD
  if (dateStr.includes('-')) {
    const parts = dateStr.split('-');
    if (parts[0].length === 4) return new Date(dateStr); // YYYY-MM-DD
    // Asume DD-MM-YYYY
    const [day, month, year] = parts.map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date(dateStr);
};

// Fetch all Aadhaar data (Combined view)
export const fetchAadhaarData = async (tableName?: string): Promise<AadhaarData[]> => {
  try {
    const data = await getLocalData();

    // If specific table requested, map to AadhaarData format
    // But usually this function was used to get everything.
    // We'll combine all lists for a "master list" view if needed, 
    // or just return enrollment as the base if no table specified.

    // Flatten and normalize
    // Prioritize Enrollment as the base for "AadhaarData" listing
    const combined: AadhaarData[] = [
      ...data.enrollment.map((r: any) => ({
        date: r.date,
        state: r.state,
        district: r.district,
        pincode: '',
        age_0_5: r.age_0_5,
        age_5_17: r.age_5_17,
        age_18_greater: r.age_18_greater
      })),
      ...data.biometric.map((r: any) => ({
        date: r.date,
        state: r.state,
        district: r.district,
        pincode: '',
        bio_age_5_17: r.bio_age_5_17,
        bio_age_17_: r.bio_age_17_
      })),
      ...data.demographic.map((r: any) => ({
        date: r.date,
        state: r.state,
        district: r.district,
        pincode: '',
        demo_age_5_17: r.demo_age_5_17,
        demo_age_17_: r.demo_age_17_
      }))
    ];

    return combined;
  } catch (error) {
    console.error('Error fetching Aadhaar data:', error);
    return [];
  }
};

// Fetch data by date range
export const fetchAadhaarDataByDateRange = async (
  startDate: string,
  endDate: string
): Promise<AadhaarData[]> => {
  try {
    const allData = await fetchAadhaarData();
    const start = new Date(startDate);
    const end = new Date(endDate);

    return allData.filter(d => {
      if (!d.date) return false;
      const current = parseDate(d.date);
      return current >= start && current <= end;
    });
  } catch (error) {
    console.error('Error fetching Aadhaar data by date range:', error);
    return [];
  }
};

// Fetch data by state
export const fetchAadhaarDataByState = async (state: string): Promise<AadhaarData[]> => {
  try {
    const allData = await fetchAadhaarData();
    return allData.filter(d => d.state === state);
  } catch (error) {
    console.error('Error fetching Aadhaar data by state:', error);
    return [];
  }
};

// Get all unique states
export const getUniqueStates = async (): Promise<string[]> => {
  try {
    const data = await getLocalData();
    const states = new Set<string>();

    [...data.enrollment, ...data.biometric, ...data.demographic].forEach(r => {
      if (r.state) states.add(r.state);
    });

    return Array.from(states).sort();
  } catch (error) {
    console.error('Error fetching unique states:', error);
    return [];
  }
};

// Get aggregated data by month and state
export const getMonthlyAggregatedData = async (): Promise<any[]> => {
  try {
    const data = await getLocalData();
    // Aggregate by month
    const monthlyDataMap: Record<string, any> = {};

    // Helper to aggregate
    const aggregate = (rows: any[], type: 'enrollment' | 'biometric' | 'demographic') => {
      rows.forEach(row => {
        if (!row.date) return;
        const date = parseDate(row.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        if (!monthlyDataMap[monthKey]) {
          monthlyDataMap[monthKey] = {
            month: date.toLocaleString('default', { month: 'short' }),
            year: date.getFullYear().toString(),
            total: 0,
            bio_age_5_17: 0,
            bio_age_17_: 0,
            age_0_5: 0,
            age_5_17: 0,
            age_18_greater: 0,
            rural: 0, // Mock/Estimate
            urban: 0 // Mock/Estimate
          };
        }

        const entry = monthlyDataMap[monthKey];

        if (type === 'enrollment') {
          const sum = (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0);
          entry.age_0_5 += row.age_0_5 || 0;
          entry.age_5_17 += row.age_5_17 || 0;
          entry.age_18_greater += row.age_18_greater || 0;
          entry.total += sum;
          // Estimate rural/urban split logic
          entry.daily_rural_estimate = (entry.daily_rural_estimate || 0) + sum * 0.6;
        } else if (type === 'biometric') {
          entry.bio_age_5_17 += row.bio_age_5_17 || 0;
          entry.bio_age_17_ += row.bio_age_17_ || 0;
        }
      });
    };

    aggregate(data.enrollment, 'enrollment');
    aggregate(data.biometric, 'biometric');

    return Object.values(monthlyDataMap).sort((a: any, b: any) =>
      `${a.year}-${a.month}`.localeCompare(`${b.year}-${b.month}`)
    );
  } catch (error) {
    console.error('Error aggregating monthly data:', error);
    return [];
  }
};

// Mock subscription (empty)
export const subscribeToAadhaarData = (
  callback: (payload: any) => void
) => {
  // No-op for local data
  return () => { };
};
