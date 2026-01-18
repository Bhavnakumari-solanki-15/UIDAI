# Supabase Integration Guide

## Configuration

The application is now integrated with Supabase for real-time Aadhaar data. The configuration is stored in `src/lib/supabase.ts`.

**Supabase URL:** `https://tkwunoahmmxyujvwgsor.supabase.co`

## Table Structure

Based on the images provided, the database tables should have the following columns:

### Common Columns:
- `date` (string, format: DD-MM-YYYY)
- `state` (string)
- `district` (string)
- `pincode` (string)

### Age Group Columns (varies by table):
- `bio_age_5_17` (number) - Biometric updates for ages 5-17
- `bio_age_17_` (number) - Biometric updates for ages 17+
- `demo_age_5_17` (number) - Demographic updates for ages 5-17
- `demo_age_17_` (number) - Demographic updates for ages 17+
- `age_0_5` (number) - Enrolments for ages 0-5
- `age_5_17` (number) - Enrolments for ages 5-17
- `age_18_greater` (number) - Enrolments for ages 18+

## Table Name Detection

The service tries multiple table names automatically:
- `aadhaar_data`
- `aadhaar_enrollment`
- `enrollment_data`
- `aadhaar_updates`
- `bio_data`
- `demo_data`
- `age_data`

If your table has a different name, you can:
1. Update `POSSIBLE_TABLE_NAMES` in `src/services/aadhaarDataService.ts`
2. Or pass the table name directly to `fetchAadhaarData(tableName)`

## Usage

### In Components

```typescript
import { useAadhaarData } from '@/hooks/useAadhaarData';
import { useSupabaseAnalytics } from '@/hooks/useSupabaseAnalytics';

// Fetch raw data
const { data, isLoading, error } = useAadhaarData();

// Get transformed analytics data
const { data: analyticsData, isRealTime } = useSupabaseAnalytics();
```

### Data Transformations

The raw Supabase data is automatically transformed into analytics-ready formats:
- Enrolment trends (rural vs urban)
- Update patterns (address, biometric, mobile, email)
- Migration trends
- Digital inclusion trends
- Age group distributions
- State-wise aggregations

## Real-Time Updates

The application subscribes to real-time updates from Supabase. Changes to the database will automatically refresh the dashboard data.

## Fallback to Mock Data

If Supabase connection fails or no data is found, the application automatically falls back to mock data to ensure the dashboard remains functional.

## Troubleshooting

1. **No data showing**: Check browser console for errors. Verify table name matches one of the `POSSIBLE_TABLE_NAMES`.
2. **Connection errors**: Verify Supabase URL and anon key in `src/lib/supabase.ts`.
3. **Table not found**: Add your table name to `POSSIBLE_TABLE_NAMES` array in `aadhaarDataService.ts`.
