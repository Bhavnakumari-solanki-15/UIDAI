/**
 * State to Zone Mapping for India
 * Maps Indian states/UTs to their respective zones
 * Updated to match exact state names from Supabase
 */

export const STATE_ZONE_MAPPING: Record<string, 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast'> = {
  // North Zone
  'Delhi': 'North',
  'Haryana': 'North',
  'Himachal Pradesh': 'North',
  'Jammu and Kashmir': 'North',
  'Ladakh': 'North',
  'Punjab': 'North',
  'Rajasthan': 'North',
  'Uttarakhand': 'North',
  'Uttar Pradesh': 'North',
  'Chandigarh': 'North',
  
  // South Zone
  'Andhra Pradesh': 'South',
  'Karnataka': 'South',
  'Kerala': 'South',
  'Tamil Nadu': 'South',
  'Telangana': 'South',
  'Puducherry': 'South',
  'Lakshadweep': 'South',
  'Andaman and Nicobar Islands': 'South',
  
  // East Zone
  'Bihar': 'East',
  'Jharkhand': 'East',
  'Odisha': 'East',
  'West Bengal': 'East',
  'Sikkim': 'East',
  
  // West Zone
  'Goa': 'West',
  'Gujarat': 'West',
  'Maharashtra': 'West',
  'Dadra and Nagar Haveli': 'West',
  'Daman and Diu': 'West',
  
  // Central Zone
  'Chhattisgarh': 'Central',
  'Madhya Pradesh': 'Central',
  
  // Northeast Zone
  'Arunachal Pradesh': 'Northeast',
  'Assam': 'Northeast',
  'Manipur': 'Northeast',
  'Meghalaya': 'Northeast',
  'Mizoram': 'Northeast',
  'Nagaland': 'Northeast',
  'Tripura': 'Northeast',
};

export const ZONES = ['North', 'South', 'East', 'West', 'Central', 'Northeast'] as const;

export type ZoneType = typeof ZONES[number];

/**
 * Get states for a specific zone
 */
export const getStatesForZone = (zone: string): string[] => {
  if (zone === 'All India') return [];
  
  return Object.entries(STATE_ZONE_MAPPING)
    .filter(([_, zoneValue]) => zoneValue === zone)
    .map(([state, _]) => state);
};

/**
 * Check if a state belongs to a zone
 */
export const isStateInZone = (state: string, zone: string): boolean => {
  if (zone === 'All India') return true;
  const stateZone = STATE_ZONE_MAPPING[state];
  return stateZone === zone;
};

/**
 * Get zone for a state
 */
export const getZoneForState = (state: string): string | undefined => {
  return STATE_ZONE_MAPPING[state];
};

/**
 * Get all unique states from data and map them to zones
 * This function helps identify states that might not be in our mapping
 */
export const getStatesFromData = (data: Array<{ state?: string }>): string[] => {
  const states = new Set<string>();
  data.forEach(row => {
    if (row.state && row.state.trim()) {
      states.add(row.state.trim());
    }
  });
  return Array.from(states).sort();
};
