-- ============================================
-- Supabase SQL Functions for KPI Data
-- ============================================
-- These functions aggregate data from all tables
-- Run these in Supabase SQL Editor to enable RPC calls
-- ============================================

-- Function 1: Get Total Enrollments
-- Aggregates all age groups from Enrollment table
-- Table Schema: age_0_5, age_5_17, age_18_greater are TEXT columns
-- This function sums ALL rows in the Enrollment table
CREATE OR REPLACE FUNCTION get_total_enrollments()
RETURNS TABLE (
  total_enrollments BIGINT,
  age_0_5_total BIGINT,
  age_5_17_total BIGINT,
  age_18_plus_total BIGINT,
  total_rows BIGINT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    -- Total enrollment = sum of all three age groups across ALL rows
    SUM(
      COALESCE(NULLIF(REGEXP_REPLACE(age_0_5, '[^0-9]', '', 'g'), '')::BIGINT, 0) +
      COALESCE(NULLIF(REGEXP_REPLACE(age_5_17, '[^0-9]', '', 'g'), '')::BIGINT, 0) +
      COALESCE(NULLIF(REGEXP_REPLACE(age_18_greater, '[^0-9]', '', 'g'), '')::BIGINT, 0)
    )::BIGINT AS total_enrollments,
    -- Individual age group totals
    SUM(COALESCE(NULLIF(REGEXP_REPLACE(age_0_5, '[^0-9]', '', 'g'), '')::BIGINT, 0))::BIGINT AS age_0_5_total,
    SUM(COALESCE(NULLIF(REGEXP_REPLACE(age_5_17, '[^0-9]', '', 'g'), '')::BIGINT, 0))::BIGINT AS age_5_17_total,
    SUM(COALESCE(NULLIF(REGEXP_REPLACE(age_18_greater, '[^0-9]', '', 'g'), '')::BIGINT, 0))::BIGINT AS age_18_plus_total,
    -- Count of rows processed
    COUNT(*)::BIGINT AS total_rows
  FROM "Enrollment"
  WHERE age_0_5 IS NOT NULL OR age_5_17 IS NOT NULL OR age_18_greater IS NOT NULL;
END;
$$;

-- Function 2: Get Total Biometric Updates
-- Aggregates all biometric updates from Biometric table
CREATE OR REPLACE FUNCTION get_total_biometric_updates()
RETURNS TABLE (
  total_updates BIGINT,
  bio_age_5_17_total BIGINT,
  bio_age_17_plus_total BIGINT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    SUM(
      COALESCE(CAST(bio_age_5_17 AS INTEGER), 0) +
      COALESCE(CAST(bio_age_17_ AS INTEGER), 0)
    )::BIGINT AS total_updates,
    SUM(COALESCE(CAST(bio_age_5_17 AS INTEGER), 0))::BIGINT AS bio_age_5_17_total,
    SUM(COALESCE(CAST(bio_age_17_ AS INTEGER), 0))::BIGINT AS bio_age_17_plus_total
  FROM "Biometric";
END;
$$;

-- Function 3: Get Total Demographic Updates
-- Aggregates all demographic updates from Demographic table
CREATE OR REPLACE FUNCTION get_total_demographic_updates()
RETURNS TABLE (
  total_updates BIGINT,
  demo_age_5_17_total BIGINT,
  demo_age_17_plus_total BIGINT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    SUM(
      COALESCE(CAST(demo_age_5_17 AS INTEGER), 0) +
      COALESCE(CAST(demo_age_17_ AS INTEGER), 0)
    )::BIGINT AS total_updates,
    SUM(COALESCE(CAST(demo_age_5_17 AS INTEGER), 0))::BIGINT AS demo_age_5_17_total,
    SUM(COALESCE(CAST(demo_age_17_ AS INTEGER), 0))::BIGINT AS demo_age_17_plus_total
  FROM "Demographic";
END;
$$;

-- Function 4: Get Combined KPI Data (All-in-one)
-- Returns all KPI metrics in a single call
CREATE OR REPLACE FUNCTION get_kpi_data()
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
  enrollment_total BIGINT;
  biometric_total BIGINT;
  demographic_total BIGINT;
  total_citizens BIGINT;
BEGIN
  -- Get enrollment total
  SELECT SUM(
    COALESCE(CAST(age_0_5 AS INTEGER), 0) +
    COALESCE(CAST(age_5_17 AS INTEGER), 0) +
    COALESCE(CAST(age_18_greater AS INTEGER), 0)
  )::BIGINT INTO enrollment_total
  FROM "Enrollment";

  -- Get biometric total
  SELECT SUM(
    COALESCE(CAST(bio_age_5_17 AS INTEGER), 0) +
    COALESCE(CAST(bio_age_17_ AS INTEGER), 0)
  )::BIGINT INTO biometric_total
  FROM "Biometric";

  -- Get demographic total
  SELECT SUM(
    COALESCE(CAST(demo_age_5_17 AS INTEGER), 0) +
    COALESCE(CAST(demo_age_17_ AS INTEGER), 0)
  )::BIGINT INTO demographic_total
  FROM "Demographic";

  -- Calculate total citizens served
  total_citizens := COALESCE(enrollment_total, 0) + 
                    GREATEST(COALESCE(biometric_total, 0), COALESCE(demographic_total, 0));

  -- Return JSON object
  RETURN json_build_object(
    'totalCitizensServed', total_citizens,
    'totalEnrollments', COALESCE(enrollment_total, 0),
    'totalBiometricUpdates', COALESCE(biometric_total, 0),
    'totalDemographicUpdates', COALESCE(demographic_total, 0),
    'activeSchemes', 156, -- Can be made dynamic if you have a schemes table
    'accuracyRate', 94.7  -- Can be calculated from actual metrics
  );
END;
$$;

-- ============================================
-- Usage Examples:
-- ============================================
-- SELECT * FROM get_total_enrollments();
-- SELECT * FROM get_total_biometric_updates();
-- SELECT * FROM get_total_demographic_updates();
-- SELECT get_kpi_data();
-- ============================================
