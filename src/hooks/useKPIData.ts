import { useQuery } from '@tanstack/react-query';
import { fetchKPIData, KPIData } from '@/services/kpiService';

/**
 * Query keys for KPI data
 */
export const kpiQueryKeys = {
  all: ['kpi'] as const,
  kpi: () => [...kpiQueryKeys.all, 'data'] as const,
};

/**
 * React hook to fetch KPI data
 * Provides cached data with automatic refetching
 */
export function useKPIData() {
  const query = useQuery<KPIData>({
    queryKey: kpiQueryKeys.kpi(),
    queryFn: fetchKPIData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    refetchInterval: 10 * 60 * 1000, // Refetch every 10 minutes
    refetchOnWindowFocus: true,
  });

  return query;
}
