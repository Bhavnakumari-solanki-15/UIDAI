/**
 * Enhanced Intelligent Analytics Hook
 * Provides real-time, predictive, and explainable insights from Supabase data
 */

import { useMemo } from 'react';
import { useAdminData } from './useAdminData';
import {
  calculateRealKPIs,
  calculateSchemeUtilization,
  calculateMonthlyTrends,
  generatePredictiveInsights,
  calculateExplainableAlerts,
  calculateAgeGroupRegionIntelligence,
} from '@/services/intelligentAnalyticsService';

export const useIntelligentAnalytics = () => {
  const { data: adminData, isLoading, error } = useAdminData();

  const analytics = useMemo(() => {
    if (!adminData || !adminData.enrollment || !adminData.biometric || !adminData.demographic) {
      return {
        kpis: {
          totalCitizens: 0,
          activeSchemes: 0,
          recommendationsGenerated: 0,
          successRate: 0,
        },
        schemeUtilization: [],
        monthlyTrends: [],
        predictiveInsights: [],
        explainableAlerts: [],
        ageGroupRegionIntelligence: {},
      };
    }

    try {
      const kpis = calculateRealKPIs(
        adminData.enrollment,
        adminData.biometric,
        adminData.demographic
      );

      const schemeUtilization = calculateSchemeUtilization(
        adminData.enrollment,
        adminData.biometric,
        adminData.demographic
      );

      const monthlyTrends = calculateMonthlyTrends(
        adminData.enrollment,
        adminData.biometric,
        adminData.demographic
      );

      const predictiveInsights = generatePredictiveInsights(
        adminData.enrollment,
        adminData.biometric,
        adminData.demographic
      );

      const explainableAlerts = calculateExplainableAlerts(
        adminData.enrollment,
        adminData.biometric,
        adminData.demographic
      );

      const ageGroupRegionIntelligence = calculateAgeGroupRegionIntelligence(
        adminData.enrollment
      );

      return {
        kpis,
        schemeUtilization,
        monthlyTrends,
        predictiveInsights,
        explainableAlerts,
        ageGroupRegionIntelligence,
      };
    } catch (err) {
      console.error('Error calculating intelligent analytics:', err);
      return {
        kpis: {
          totalCitizens: 0,
          activeSchemes: 0,
          recommendationsGenerated: 0,
          successRate: 0,
        },
        schemeUtilization: [],
        monthlyTrends: [],
        predictiveInsights: [],
        explainableAlerts: [],
        ageGroupRegionIntelligence: {},
      };
    }
  }, [adminData]);

  return {
    ...analytics,
    isLoading,
    error,
    isRealTime: adminData && !error,
  };
};
