import { useQuery } from '@tanstack/react-query';
import { fetchAllAdminData } from '@/services/adminAnalyticsService';

export const useAdminData = () => {
  return useQuery({
    queryKey: ['adminData'],
    queryFn: fetchAllAdminData,
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000, // Consider stale after 30 seconds
  });
};
