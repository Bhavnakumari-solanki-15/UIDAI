

/**
 * KPI Data Interface
 */
export interface KPIData {
  totalEnrollment: number;
  totalCitizensServed: number;
  activeSchemes: number;
  accuracyRate: number;
  statesCovered: number;
}

/**
 * Format number to Crore format (Indian numbering system)
 * Example: 56150044 → "5.6 Crore"
 */
export const formatCrore = (num: number): string => {
  if (num >= 10000000) {
    const crore = num / 10000000;
    return crore.toFixed(1) + ' Crore';
  }
  if (num >= 100000) {
    const lakh = num / 100000;
    return lakh.toFixed(1) + ' Lakh';
  }
  return num.toLocaleString('en-IN');
};

/**
 * Fetch KPI Data from local JSON (replacing Supabase RPC)
 */
export const fetchKPIData = async (): Promise<KPIData> => {
  try {
    console.log('🚀 Fetching KPI data from local JSON...');

    const response = await fetch('/admin-data.json');
    if (!response.ok) {
      throw new Error(`Failed to load admin data: ${response.statusText}`);
    }
    const data = await response.json();

    // Calculate Totals
    const enrollmentTotal = data.enrollment.reduce((sum: number, row: any) =>
      sum + (row.age_0_5 || 0) + (row.age_5_17 || 0) + (row.age_18_greater || 0), 0);

    const biometricTotal = data.biometric.reduce((sum: number, row: any) =>
      sum + (row.bio_age_5_17 || 0) + (row.bio_age_17_ || 0), 0);

    const demographicTotal = data.demographic.reduce((sum: number, row: any) =>
      sum + (row.demo_age_5_17 || 0) + (row.demo_age_17_ || 0), 0);

    const totalCitizensServed = enrollmentTotal + Math.max(biometricTotal, demographicTotal);

    // Calculate Unique States
    const statesCovered = new Set(data.enrollment.map((row: any) => row.state)).size;

    // Calculate Schemes (Approximate logic based on demographics)
    const age0_5 = data.enrollment.reduce((sum: number, row: any) => sum + (row.age_0_5 || 0), 0);
    const age5_17 = data.enrollment.reduce((sum: number, row: any) => sum + (row.age_5_17 || 0), 0);
    const age18Plus = data.enrollment.reduce((sum: number, row: any) => sum + (row.age_18_greater || 0), 0);

    const activeSchemes = calculateActiveSchemes(age0_5, age5_17, age18Plus, biometricTotal, demographicTotal);

    // Calculate Accuracy
    const accuracyRate = calculateAccuracyRate(enrollmentTotal, biometricTotal, demographicTotal);

    return {
      totalEnrollment: enrollmentTotal,
      totalCitizensServed,
      activeSchemes,
      accuracyRate,
      statesCovered,
    };
  } catch (error) {
    console.error('Error fetching KPI data:', error);
    return getDefaultKPIData();
  }
};

/**
 * Helper: Calculate active schemes
 */
const calculateActiveSchemes = (
  age0_5: number,
  age5_17: number,
  age18Plus: number,
  totalBiometric: number,
  totalDemographic: number
): number => {
  let schemeCount = 0;
  if (age0_5 > 0) schemeCount += 15;
  if (age5_17 > 0) schemeCount += 25;
  if (age18Plus > 0) schemeCount += 40;
  if (totalBiometric > 0) schemeCount += 30;
  if (totalDemographic > 0) schemeCount += 20;
  // Fallback/Base schemes
  return Math.min(200, Math.max(50, schemeCount + 26));
};

/**
 * Helper: Calculate accuracy rate
 */
const calculateAccuracyRate = (
  totalEnrollments: number,
  totalBiometric: number,
  totalDemographic: number
): number => {
  const totalUpdates = totalBiometric + totalDemographic;
  // Heuristic: More updates vs enrollments implies keeping data up to date, but excessively high might mean errors.
  // Assuming a baseline of 85% + update activity factor
  const updateSuccessRate = totalEnrollments > 0
    ? Math.min(99.9, 85 + (totalUpdates / totalEnrollments) * 10)
    : 94.7;
  return Math.round(updateSuccessRate * 10) / 10;
};

/**
 * Helper: Get default KPI data
 */
const getDefaultKPIData = (): KPIData => {
  return {
    totalEnrollment: 0,
    totalCitizensServed: 0,
    activeSchemes: 0,
    accuracyRate: 0,
    statesCovered: 0,
  };
};

// Deprecated functions (kept to avoid breakages if imported elsewhere, but now unused)
export const fetchKPIDataOptimized = fetchKPIData;
export const fetchKPIDataFallback = fetchKPIData;
