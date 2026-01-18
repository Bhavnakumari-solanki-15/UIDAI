// Database types based on Supabase schema

export interface AadhaarBioData {
  id?: number;
  date: string;
  state: string;
  district: string;
  pincode: string;
  bio_age_5_17?: number;
  bio_age_17_?: number;
}

export interface AadhaarDemoData {
  id?: number;
  date: string;
  state: string;
  district: string;
  pincode: string;
  demo_age_5_17?: number;
  demo_age_17_?: number;
}

export interface AadhaarAgeData {
  id?: number;
  date: string;
  state: string;
  district: string;
  pincode: string;
  age_0_5?: number;
  age_5_17?: number;
  age_18_greater?: number;
}

// Combined type for aggregated queries
export interface AadhaarData {
  date: string;
  state: string;
  district: string;
  pincode: string;
  bio_age_5_17?: number;
  bio_age_17_?: number;
  demo_age_5_17?: number;
  demo_age_17_?: number;
  age_0_5?: number;
  age_5_17?: number;
  age_18_greater?: number;
}
