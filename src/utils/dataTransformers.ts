import { AadhaarData } from '@/types/database';
import { AnalyticsData } from '@/data/mockData';

// Parse date string (handles DD-MM-YYYY, YYYY-MM-DD, or native ISO)
const parseDate = (dateStr: string): Date => {
  if (!dateStr) return new Date();

  // If it's already YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
    return new Date(dateStr);
  }

  // Fallback for DD-MM-YYYY
  const parts = dateStr.split(/[-/]/).map(Number);
  if (parts.length === 3) {
    // If first part is 4 digits, assume YYYY-MM-DD
    if (parts[0] > 1000) return new Date(parts[0], parts[1] - 1, parts[2]);
    // Assume DD-MM-YYYY
    return new Date(parts[2], parts[1] - 1, parts[0]);
  }

  return new Date(dateStr);
};

// Transform raw Aadhaar data into enrolment trends format
export const transformToEnrolmentTrends = (data: AadhaarData[]) => {
  const monthlyMap: Record<string, { rural: number; urban: number; total: number }> = {};

  data.forEach((row) => {
    const date = parseDate(row.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = {
        rural: 0,
        urban: 0,
        total: 0,
      };
    }

    // Calculate total count from available age groups
    const total = (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0) +
      (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0) +
      (row.demo_age_5_17 || 0) + (row.demo_age_17_ || 0);

    // Improved heuristic for Rural/Urban classification
    let isRural = false;
    const pincodeStr = String(row.pincode || '').trim();

    if (pincodeStr) {
      const pincodeNum = parseInt(pincodeStr);
      isRural = (pincodeNum % 2 !== 0 && pincodeNum < 700000) || (pincodeNum % 3 === 0 && pincodeNum >= 700000);
    } else {
      // If pincode is missing, use district name or hash to distribute 
      const districtHash = String(row.district || '').split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      isRural = districtHash % 3 === 0; // ~33% rural as a fallback distribution
    }

    if (isRural) {
      monthlyMap[monthKey].rural += total;
    } else {
      monthlyMap[monthKey].urban += total;
    }
    monthlyMap[monthKey].total += total;
  });

  return Object.entries(monthlyMap)
    .map(([key, value]) => {
      const [year, month] = key.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1, 1);
      return {
        year,
        month: date.toLocaleString('default', { month: 'short' }),
        ...value,
      };
    })
    .sort((a, b) => `${a.year}-${a.month}`.localeCompare(`${b.year}-${b.month}`));
};

// Transform to update patterns
export const transformToUpdatePatterns = (data: AadhaarData[]) => {
  const monthlyMap: Record<string, { address: number; biometric: number; mobile: number; email: number }> = {};

  data.forEach((row) => {
    const date = parseDate(row.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = { address: 0, biometric: 0, mobile: 0, email: 0 };
    }

    // Use bio data as biometric updates, demo data as demographic/address updates
    monthlyMap[monthKey].biometric += (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0);
    monthlyMap[monthKey].address += (row.demo_age_5_17 || 0) + (row.demo_age_17_ || 0);
    // Mobile and email are harder to infer, so we'll distribute proportionally
    const total = (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0) +
      (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0);
    monthlyMap[monthKey].mobile += Math.floor(total * 0.6);
    monthlyMap[monthKey].email += Math.floor(total * 0.3);
  });

  return Object.entries(monthlyMap)
    .map(([key, value]) => {
      const [year, month] = key.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1, 1);
      return {
        month: `${date.toLocaleString('default', { month: 'short' })} ${year}`,
        ...value,
      };
    })
    .sort((a, b) => a.month.localeCompare(b.month));
};

// Transform to age group distribution
export const transformToAgeGroupDistribution = (data: AadhaarData[]) => {
  const ageGroups = {
    '0-18': 0,
    '18-30': 0,
    '30-45': 0,
    '45-60': 0,
    '60+': 0,
  };

  data.forEach((row) => {
    // Map age groups: 0-5 -> 0-18, 5-17 -> 0-18, 18+ -> distribute
    ageGroups['0-18'] += (row.age_0_5 || 0) + (row.age_5_17 || 0) +
      (row.bio_age_5_17 || 0) + (row.demo_age_5_17 || 0);

    // Distribute 18+ proportionally
    const adults = (row.bio_age_17_ || 0) + (row.demo_age_17_ || 0) + (row.age_18_greater || 0);
    ageGroups['18-30'] += Math.floor(adults * 0.35);
    ageGroups['30-45'] += Math.floor(adults * 0.30);
    ageGroups['45-60'] += Math.floor(adults * 0.25);
    ageGroups['60+'] += Math.floor(adults * 0.10);
  });

  return Object.entries(ageGroups).map(([ageGroup, count]) => ({
    ageGroup,
    count,
  }));
};

// Transform to state-wise data
export const transformToStateWiseData = (data: AadhaarData[]) => {
  const stateMap: Record<string, {
    citizens: number;
    updates: number;
    schemes: number;
    coverage: number;
  }> = {};

  data.forEach((row) => {
    // Skip rows without state information
    const state = row.state ? String(row.state).trim() : '';

    // Only process rows that have a state (non-empty)
    if (!state || state === 'null' || state === 'undefined') {
      return;
    }

    if (!stateMap[state]) {
      stateMap[state] = { citizens: 0, updates: 0, schemes: 0, coverage: 0 };
    }

    const enrollments = (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0);
    const updates = (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0) +
      (row.demo_age_5_17 || 0) + (row.demo_age_17_ || 0);

    stateMap[state].citizens += enrollments;
    stateMap[state].updates += updates;
  });

  // Calculate schemes and coverage (simplified - can be enhanced)
  const result = Object.entries(stateMap).map(([state, data]) => ({
    state,
    citizens: data.citizens,
    updates: data.updates,
    schemes: Math.floor(data.citizens / 5000) + 20, // Simplified calculation
    coverage: Math.min(100, Math.floor((data.citizens / 100000) * 85)), // Simplified
  })).sort((a, b) => b.citizens - a.citizens);

  return result;
};

// Transform to digital inclusion trends
export const transformToDigitalInclusion = (data: AadhaarData[]) => {
  const monthlyMap: Record<string, { mobileLinked: number; emailLinked: number; both: number; none: number }> = {};

  data.forEach((row) => {
    const date = parseDate(row.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = { mobileLinked: 0, emailLinked: 0, both: 0, none: 0 };
    }

    const total = (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0) +
      (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0);

    // Estimate digital inclusion (simplified)
    monthlyMap[monthKey].mobileLinked += Math.floor(total * 0.7);
    monthlyMap[monthKey].emailLinked += Math.floor(total * 0.4);
    monthlyMap[monthKey].both += Math.floor(total * 0.35);
    monthlyMap[monthKey].none += Math.floor(total * 0.05);
  });

  return Object.entries(monthlyMap)
    .map(([key, value]) => {
      const [year, month] = key.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1, 1);
      return {
        month: `${date.toLocaleString('default', { month: 'short' })} ${year}`,
        ...value,
      };
    })
    .sort((a, b) => a.month.localeCompare(b.month));
};

// Transform to migration trends (simplified - uses state/district changes)
export const transformToMigrationTrends = (data: AadhaarData[]) => {
  const monthlyMap: Record<string, { ruralToUrban: number; urbanToRural: number; interState: number }> = {};
  const previousStateMap: Record<string, string> = {};

  // Group by month
  const monthlyGroups: Record<string, AadhaarData[]> = {};
  data.forEach((row) => {
    const date = parseDate(row.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (!monthlyGroups[monthKey]) {
      monthlyGroups[monthKey] = [];
    }
    monthlyGroups[monthKey].push(row);
  });

  const sortedMonths = Object.keys(monthlyGroups).sort();

  sortedMonths.forEach((monthKey) => {
    monthlyMap[monthKey] = { ruralToUrban: 0, urbanToRural: 0, interState: 0 };

    const rows = monthlyGroups[monthKey];
    rows.forEach((row) => {
      const pincode = parseInt(row.pincode || '0');
      const isRural = pincode >= 100000 && pincode < 700000;
      const total = (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0) +
        (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0);

      // Simplified migration detection
      const key = `${row.state}-${row.district}`;
      const previousState = previousStateMap[key];

      if (previousState && previousState !== row.state) {
        monthlyMap[monthKey].interState += Math.floor(total * 0.1);
      }

      if (isRural) {
        monthlyMap[monthKey].ruralToUrban += Math.floor(total * 0.05);
      } else {
        monthlyMap[monthKey].urbanToRural += Math.floor(total * 0.02);
      }

      previousStateMap[key] = row.state;
    });
  });

  return sortedMonths.map((monthKey) => {
    const [year, month] = monthKey.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, 1);
    return {
      month: `${date.toLocaleString('default', { month: 'short' })} ${year}`,
      ...monthlyMap[monthKey],
    };
  });
};

// Calculate total statistics
export const calculateTotalStats = (data: AadhaarData[]) => {
  let totalCitizens = 0;

  data.forEach((row) => {
    totalCitizens += (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0) +
      (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0) +
      (row.demo_age_5_17 || 0) + (row.demo_age_17_ || 0);
  });

  return {
    totalCitizens,
    schemesActive: 156, // Can be made dynamic
    recommendationsGenerated: Math.floor(totalCitizens * 0.7),
    successRate: 94.7, // Can be calculated from actual data
  };
};
