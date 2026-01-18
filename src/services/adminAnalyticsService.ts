import { supabase } from '@/lib/supabase';
import { AadhaarData } from '@/types/database';

// Fetch all data using local JSON file (processed from CSVs)
export const fetchAllAdminData = async () => {
  try {
    console.log('🚀 Fetching admin data from local JSON file...');

    // Fetch from public folder
    const response = await fetch('/admin-data.json');
    if (!response.ok) {
      throw new Error(`Failed to load admin data: ${response.statusText}`);
    }
    const adminData = await response.json();
    console.log('✅ Local data loaded successfully');

    return {
      biometric: adminData.biometric || [],
      demographic: adminData.demographic || [],
      enrollment: adminData.enrollment || [],
      errors: {
        biometric: null,
        demographic: null,
        enrollment: null,
      },
    };
  } catch (error) {
    console.error('Error fetching admin data:', error);
    return {
      biometric: [],
      demographic: [],
      enrollment: [],
      errors: { biometric: error, demographic: error, enrollment: error },
    };
  }
};

// Calculate summary statistics
export const calculateAdminSummary = (biometric: any[], demographic: any[], enrollment: any[]) => {
  const parseNumber = (val: any): number => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') return parseInt(val) || 0;
    return 0;
  };

  // Total enrollments
  const totalEnrollments = enrollment.reduce((sum, row) => {
    return sum + parseNumber(row.age_0_5) + parseNumber(row.age_5_17) + parseNumber(row.age_18_greater);
  }, 0);

  // Total biometric updates
  const totalBiometric = biometric.reduce((sum, row) => {
    return sum + parseNumber(row.bio_age_5_17) + parseNumber(row.bio_age_17_);
  }, 0);

  // Total demographic updates
  const totalDemographic = demographic.reduce((sum, row) => {
    return sum + parseNumber(row.demo_age_5_17) + parseNumber(row.demo_age_17_);
  }, 0);

  // Unique states
  const states = new Set<string>();
  [...biometric, ...demographic, ...enrollment].forEach(row => {
    if (row.state) states.add(row.state);
  });

  // Unique districts
  const districts = new Set<string>();
  [...biometric, ...demographic, ...enrollment].forEach(row => {
    if (row.state && row.district) districts.add(`${row.state}_${row.district}`);
  });

  return {
    totalEnrollments,
    totalBiometric,
    totalDemographic,
    statesCovered: states.size,
    districtsCovered: districts.size,
    uniqueStates: Array.from(states).sort(),
    uniqueDistricts: Array.from(districts).map(d => {
      const [state, district] = d.split('_');
      return { state, district };
    }),
  };
};

// Get enrollment analytics
export const getEnrollmentAnalytics = (enrollment: any[]) => {
  const parseNumber = (val: any): number => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') return parseInt(val) || 0;
    return 0;
  };

  const ageGroups = {
    '0-5': 0,
    '5-17': 0,
    '18+': 0,
  };

  enrollment.forEach(row => {
    ageGroups['0-5'] += parseNumber(row.age_0_5);
    ageGroups['5-17'] += parseNumber(row.age_5_17);
    ageGroups['18+'] += parseNumber(row.age_18_greater);
  });

  // Group by date for trends
  const dateMap: Record<string, { '0-5': number; '5-17': number; '18+': number; total: number }> = {};
  enrollment.forEach(row => {
    const date = row.date || 'Unknown';
    if (!dateMap[date]) {
      dateMap[date] = { '0-5': 0, '5-17': 0, '18+': 0, total: 0 };
    }
    const age0_5 = parseNumber(row.age_0_5);
    const age5_17 = parseNumber(row.age_5_17);
    const age18 = parseNumber(row.age_18_greater);
    dateMap[date]['0-5'] += age0_5;
    dateMap[date]['5-17'] += age5_17;
    dateMap[date]['18+'] += age18;
    dateMap[date].total += age0_5 + age5_17 + age18;
  });

  const trends = Object.entries(dateMap)
    .map(([date, values]) => ({ date, ...values }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // State-wise aggregation
  const stateMap: Record<string, { '0-5': number; '5-17': number; '18+': number; total: number }> = {};
  enrollment.forEach(row => {
    const state = row.state || 'Unknown';
    if (!stateMap[state]) {
      stateMap[state] = { '0-5': 0, '5-17': 0, '18+': 0, total: 0 };
    }
    const age0_5 = parseNumber(row.age_0_5);
    const age5_17 = parseNumber(row.age_5_17);
    const age18 = parseNumber(row.age_18_greater);
    stateMap[state]['0-5'] += age0_5;
    stateMap[state]['5-17'] += age5_17;
    stateMap[state]['18+'] += age18;
    stateMap[state].total += age0_5 + age5_17 + age18;
  });

  const stateWise = Object.entries(stateMap)
    .map(([state, values]) => ({ state, ...values }))
    .sort((a, b) => b.total - a.total);

  return {
    ageGroups,
    trends,
    stateWise,
  };
};

// Get biometric analytics
export const getBiometricAnalytics = (biometric: any[]) => {
  const parseNumber = (val: any): number => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') return parseInt(val) || 0;
    return 0;
  };

  const ageGroups = {
    '5-17': 0,
    '17+': 0,
  };

  biometric.forEach(row => {
    ageGroups['5-17'] += parseNumber(row.bio_age_5_17);
    ageGroups['17+'] += parseNumber(row.bio_age_17_);
  });

  // Date trends
  const dateMap: Record<string, { '5-17': number; '17+': number; total: number }> = {};
  biometric.forEach(row => {
    const date = row.date || 'Unknown';
    if (!dateMap[date]) {
      dateMap[date] = { '5-17': 0, '17+': 0, total: 0 };
    }
    const age5_17 = parseNumber(row.bio_age_5_17);
    const age17 = parseNumber(row.bio_age_17_);
    dateMap[date]['5-17'] += age5_17;
    dateMap[date]['17+'] += age17;
    dateMap[date].total += age5_17 + age17;
  });

  const trends = Object.entries(dateMap)
    .map(([date, values]) => ({ date, ...values }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // State-wise (for hotspot detection)
  const stateMap: Record<string, { '5-17': number; '17+': number; total: number }> = {};
  biometric.forEach(row => {
    const state = row.state || 'Unknown';
    if (!stateMap[state]) {
      stateMap[state] = { '5-17': 0, '17+': 0, total: 0 };
    }
    const age5_17 = parseNumber(row.bio_age_5_17);
    const age17 = parseNumber(row.bio_age_17_);
    stateMap[state]['5-17'] += age5_17;
    stateMap[state]['17+'] += age17;
    stateMap[state].total += age5_17 + age17;
  });

  const stateWise = Object.entries(stateMap)
    .map(([state, values]) => ({ state, ...values }))
    .sort((a, b) => b.total - a.total);

  return {
    ageGroups,
    trends,
    stateWise,
  };
};

// Get demographic analytics
export const getDemographicAnalytics = (demographic: any[]) => {
  const parseNumber = (val: any): number => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') return parseInt(val) || 0;
    return 0;
  };

  const ageGroups = {
    '5-17': 0,
    '17+': 0,
  };

  demographic.forEach(row => {
    ageGroups['5-17'] += parseNumber(row.demo_age_5_17);
    ageGroups['17+'] += parseNumber(row.demo_age_17_);
  });

  // Date trends
  const dateMap: Record<string, { '5-17': number; '17+': number; total: number }> = {};
  demographic.forEach(row => {
    const date = row.date || 'Unknown';
    if (!dateMap[date]) {
      dateMap[date] = { '5-17': 0, '17+': 0, total: 0 };
    }
    const age5_17 = parseNumber(row.demo_age_5_17);
    const age17 = parseNumber(row.demo_age_17_);
    dateMap[date]['5-17'] += age5_17;
    dateMap[date]['17+'] += age17;
    dateMap[date].total += age5_17 + age17;
  });

  const trends = Object.entries(dateMap)
    .map(([date, values]) => ({ date, ...values }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // State-wise
  const stateMap: Record<string, { '5-17': number; '17+': number; total: number }> = {};
  demographic.forEach(row => {
    const state = row.state || 'Unknown';
    if (!stateMap[state]) {
      stateMap[state] = { '5-17': 0, '17+': 0, total: 0 };
    }
    const age5_17 = parseNumber(row.demo_age_5_17);
    const age17 = parseNumber(row.demo_age_17_);
    stateMap[state]['5-17'] += age5_17;
    stateMap[state]['17+'] += age17;
    stateMap[state].total += age5_17 + age17;
  });

  const stateWise = Object.entries(stateMap)
    .map(([state, values]) => ({ state, ...values }))
    .sort((a, b) => b.total - a.total);

  return {
    ageGroups,
    trends,
    stateWise,
  };
};

// Cross-table insights
export const getCrossTableInsights = (
  enrollment: any[],
  biometric: any[],
  demographic: any[]
) => {
  const parseNumber = (val: any): number => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') return parseInt(val) || 0;
    return 0;
  };

  const insights: Array<{
    type: string;
    severity: 'low' | 'medium' | 'high';
    title: string;
    description: string;
    location: string;
    data: any;
  }> = [];

  // Group data by state and district
  const locationMap: Record<string, {
    enrollment: { '0-5': number; '5-17': number; '18+': number; total: number };
    biometric: { '5-17': number; '17+': number; total: number };
    demographic: { '5-17': number; '17+': number; total: number };
  }> = {};

  enrollment.forEach(row => {
    const key = `${row.state}_${row.district}`;
    if (!locationMap[key]) {
      locationMap[key] = {
        enrollment: { '0-5': 0, '5-17': 0, '18+': 0, total: 0 },
        biometric: { '5-17': 0, '17+': 0, total: 0 },
        demographic: { '5-17': 0, '17+': 0, total: 0 },
      };
    }
    locationMap[key].enrollment['0-5'] += parseNumber(row.age_0_5);
    locationMap[key].enrollment['5-17'] += parseNumber(row.age_5_17);
    locationMap[key].enrollment['18+'] += parseNumber(row.age_18_greater);
    locationMap[key].enrollment.total += parseNumber(row.age_0_5) + parseNumber(row.age_5_17) + parseNumber(row.age_18_greater);
  });

  biometric.forEach(row => {
    const key = `${row.state}_${row.district}`;
    if (!locationMap[key]) {
      locationMap[key] = {
        enrollment: { '0-5': 0, '5-17': 0, '18+': 0, total: 0 },
        biometric: { '5-17': 0, '17+': 0, total: 0 },
        demographic: { '5-17': 0, '17+': 0, total: 0 },
      };
    }
    locationMap[key].biometric['5-17'] += parseNumber(row.bio_age_5_17);
    locationMap[key].biometric['17+'] += parseNumber(row.bio_age_17_);
    locationMap[key].biometric.total += parseNumber(row.bio_age_5_17) + parseNumber(row.bio_age_17_);
  });

  demographic.forEach(row => {
    const key = `${row.state}_${row.district}`;
    if (!locationMap[key]) {
      locationMap[key] = {
        enrollment: { '0-5': 0, '5-17': 0, '18+': 0, total: 0 },
        biometric: { '5-17': 0, '17+': 0, total: 0 },
        demographic: { '5-17': 0, '17+': 0, total: 0 },
      };
    }
    locationMap[key].demographic['5-17'] += parseNumber(row.demo_age_5_17);
    locationMap[key].demographic['17+'] += parseNumber(row.demo_age_17_);
    locationMap[key].demographic.total += parseNumber(row.demo_age_5_17) + parseNumber(row.demo_age_17_);
  });

  // Generate insights
  Object.entries(locationMap).forEach(([key, data]) => {
    const [state, district] = key.split('_');
    const location = `${district}, ${state}`;

    // High child enrollment but low biometric updates
    if (data.enrollment['5-17'] > 500 && data.biometric['5-17'] < data.enrollment['5-17'] * 0.3) {
      insights.push({
        type: 'enrollment_biometric_gap',
        severity: 'high',
        title: 'High Child Enrollment, Low Biometric Updates',
        description: `${district} has ${data.enrollment['5-17']} child enrollments (5-17) but only ${data.biometric['5-17']} biometric updates. Possible revalidation camp needed.`,
        location,
        data: {
          enrollment: data.enrollment['5-17'],
          biometric: data.biometric['5-17'],
          gap: data.enrollment['5-17'] - data.biometric['5-17'],
        },
      });
    }

    // High biometric update spike for 5-17 age group (school season)
    if (data.biometric['5-17'] > 300 && data.biometric['5-17'] > data.biometric['17+'] * 1.5) {
      insights.push({
        type: 'biometric_spike',
        severity: 'medium',
        title: 'Biometric Update Spike - School Season',
        description: `${district} shows ${data.biometric['5-17']} biometric updates for age 5-17, indicating school admission season.`,
        location,
        data: {
          age5_17: data.biometric['5-17'],
          age17: data.biometric['17+'],
          ratio: (data.biometric['5-17'] / (data.biometric['17+'] || 1)).toFixed(2),
        },
      });
    }

    // High demographic changes
    if (data.demographic.total > 200) {
      insights.push({
        type: 'demographic_spike',
        severity: 'medium',
        title: 'High Demographic Update Activity',
        description: `${district} has ${data.demographic.total} demographic updates, indicating significant address/name changes.`,
        location,
        data: {
          total: data.demographic.total,
          age5_17: data.demographic['5-17'],
          age17: data.demographic['17+'],
        },
      });
    }
  });

  return insights.sort((a, b) => {
    const severityOrder = { high: 3, medium: 2, low: 1 };
    return severityOrder[b.severity] - severityOrder[a.severity];
  });
};

// Predictive insights
export const getPredictiveInsights = (
  enrollment: any[],
  biometric: any[],
  demographic: any[]
) => {
  const parseNumber = (val: any): number => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') return parseInt(val) || 0;
    return 0;
  };

  const predictions: Array<{
    type: string;
    location: string;
    timeframe: string;
    confidence: number;
    description: string;
    ageGroup: string;
  }> = [];

  // Analyze trends to predict upcoming demand
  // Group by date and calculate growth
  const recentDates = [...new Set([...enrollment, ...biometric, ...demographic].map(r => r.date))]
    .sort()
    .slice(-3); // Last 3 dates

  // State-wise predictions
  const stateTotals: Record<string, { enrollment: number; biometric: number; demographic: number }> = {};

  enrollment.forEach(row => {
    if (!stateTotals[row.state]) {
      stateTotals[row.state] = { enrollment: 0, biometric: 0, demographic: 0 };
    }
    stateTotals[row.state].enrollment += parseNumber(row.age_5_17) + parseNumber(row.age_18_greater);
  });

  biometric.forEach(row => {
    if (!stateTotals[row.state]) {
      stateTotals[row.state] = { enrollment: 0, biometric: 0, demographic: 0 };
    }
    stateTotals[row.state].biometric += parseNumber(row.bio_age_5_17) + parseNumber(row.bio_age_17_);
  });

  demographic.forEach(row => {
    if (!stateTotals[row.state]) {
      stateTotals[row.state] = { enrollment: 0, biometric: 0, demographic: 0 };
    }
    stateTotals[row.state].demographic += parseNumber(row.demo_age_5_17) + parseNumber(row.demo_age_17_);
  });

  // Generate predictions
  Object.entries(stateTotals).forEach(([state, data]) => {
    if (data.enrollment > 1000 && data.biometric < data.enrollment * 0.5) {
      predictions.push({
        type: 'biometric_demand',
        location: state,
        timeframe: '1-3 months',
        confidence: 75,
        description: `High enrollment but low biometric updates. Expected ${Math.floor(data.enrollment * 0.4)} biometric update requests.`,
        ageGroup: '5-17, 18+',
      });
    }
  });

  return predictions;
};
