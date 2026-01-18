import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { 
  fetchAadhaarData, 
  fetchAadhaarDataByDateRange, 
  fetchAadhaarDataByState,
  getUniqueStates,
  getMonthlyAggregatedData,
  subscribeToAadhaarData
} from '@/services/aadhaarDataService';
import { AadhaarData } from '@/types/database';

// Hook to fetch all Aadhaar data
export const useAadhaarData = () => {
  return useQuery<AadhaarData[]>({
    queryKey: ['aadhaarData'],
    queryFn: fetchAadhaarData,
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 15000, // Consider data stale after 15 seconds
  });
};

// Hook to fetch data by date range
export const useAadhaarDataByDateRange = (startDate: string, endDate: string) => {
  return useQuery<AadhaarData[]>({
    queryKey: ['aadhaarData', 'dateRange', startDate, endDate],
    queryFn: () => fetchAadhaarDataByDateRange(startDate, endDate),
    enabled: !!startDate && !!endDate,
    refetchInterval: 30000,
  });
};

// Hook to fetch data by state
export const useAadhaarDataByState = (state: string) => {
  return useQuery<AadhaarData[]>({
    queryKey: ['aadhaarData', 'state', state],
    queryFn: () => fetchAadhaarDataByState(state),
    enabled: !!state,
    refetchInterval: 30000,
  });
};

// Hook to get unique states
export const useUniqueStates = () => {
  return useQuery<string[]>({
    queryKey: ['aadhaarStates'],
    queryFn: getUniqueStates,
    staleTime: 300000, // States don't change often
  });
};

// Hook to get monthly aggregated data
export const useMonthlyAggregatedData = () => {
  return useQuery({
    queryKey: ['aadhaarMonthly'],
    queryFn: getMonthlyAggregatedData,
    refetchInterval: 60000, // Refetch every minute
  });
};

// Hook with real-time subscription
export const useAadhaarDataRealtime = () => {
  const queryClient = useQueryClient();
  
  useEffect(() => {
    const unsubscribe = subscribeToAadhaarData((payload) => {
      console.log('Real-time update received:', payload);
      
      // Invalidate queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['aadhaarData'] });
      queryClient.invalidateQueries({ queryKey: ['aadhaarMonthly'] });
    });
    
    return () => {
      unsubscribe();
    };
  }, [queryClient]);
  
  return useAadhaarData();
};
