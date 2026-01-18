// Mock Aadhaar Data - Anonymized & Non-Sensitive
// IMPORTANT: This is purely synthetic data for demonstration purposes
// No real Aadhaar numbers or personal identifiable information

export interface CitizenProfile {
  maskedAadhaar: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  region: 'Urban' | 'Rural';
  state: string;
  district: string;
  lastUpdated: string;
  enrollmentDate: string;
  updateHistory: UpdateEvent[];
}

export interface UpdateEvent {
  date: string;
  type: 'Address' | 'Demographic' | 'Biometric' | 'Mobile' | 'Email';
  status: 'Completed' | 'Pending';
  details?: string; // Additional context like "Rural to Urban", "Age update"
}

export interface FutureEligibility {
  schemeId: string;
  schemeName: string;
  estimatedTimeframe: string; // e.g., "6-12 months"
  reasoning: string[];
  confidenceScore: number; // 0-100
  triggerFactors: string[]; // e.g., "Age threshold", "Residency duration"
}

export interface WelfareScheme {
  id: string;
  name: string;
  category: 'Healthcare' | 'Education' | 'Pension & Finance' | 'Social Security' | 'Housing' | 'Employment';
  description: string;
  eligibilityCriteria: string[];
  benefits: string;
  matchScore: number;
  reasoning: string[];
  ministry: string;
  applicationUrl?: string;
  requiredDocuments?: string[];
  eligibilityAge?: { min?: number; max?: number };
}

export interface AnalyticsData {
  totalCitizens: number;
  schemesActive: number;
  recommendationsGenerated: number;
  successRate: number;
  regionDistribution: { name: string; value: number }[];
  schemeUtilization: { name: string; applications: number; approved: number }[];
  ageGroupDistribution: { ageGroup: string; count: number }[];
  monthlyTrends: { month: string; recommendations?: number; enrollments?: number; enrollment?: number; biometric?: number; demographic?: number; total?: number }[];
  // Time-variant Aadhaar data
  enrolmentTrends: { year: string; month: string; rural: number; urban: number; total: number }[];
  updatePatterns: { month: string; address: number; biometric: number; mobile: number; email: number }[];
  migrationTrends: { month: string; ruralToUrban: number; urbanToRural: number; interState: number }[];
  digitalInclusion: { month: string; mobileLinked: number; emailLinked: number; both: number; none: number }[];
  // Scheme demand prediction
  schemeDemandForecast: { schemeName: string; currentDemand: number; predictedDemand: number; growth: number }[];
  // Anomaly detection
  anomalies: { region: string; type: string; description: string; severity: 'low' | 'medium' | 'high' }[];
  // State-wise detailed data
  stateWiseTrends: { state: string; enrolment: number; updates: number; mobileLinkage: number; schemeUptake: number }[];
  districtWiseTrends?: { district: string; enrolment: number; performance: string }[];
  scores?: { digitalAdoption: string; serviceReach: string };
  correlationMatrix?: { from: string; to: string; correlation: number; status: string }[];
  exclusionRisk?: number;
  growthSector?: { name: string; percentage: number };
}

// Demo Citizen Profiles Database (15-20 profiles)
export const demoCitizenProfiles: CitizenProfile[] = [
  {
    maskedAadhaar: 'XXXX-XXXX-4532',
    name: 'Rajesh Kumar',
    age: 62,
    gender: 'Male',
    region: 'Rural',
    state: 'Madhya Pradesh',
    district: 'Indore',
    lastUpdated: '2025-08-15',
    enrollmentDate: '2012-03-20',
    updateHistory: [
      { date: '2025-08-15', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-12-10', type: 'Address', status: 'Completed', details: 'Rural to Urban migration detected' },
      { date: '2024-06-05', type: 'Biometric', status: 'Completed', details: 'Biometric update - fingerprint re-enrollment' },
      { date: '2023-09-22', type: 'Demographic', status: 'Completed', details: 'Age milestone - turned 60 years' },
      { date: '2022-04-18', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
      { date: '2020-11-15', type: 'Address', status: 'Completed', details: 'Address correction' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-1234',
    name: 'Priya Sharma',
    age: 28,
    gender: 'Female',
    region: 'Urban',
    state: 'Maharashtra',
    district: 'Mumbai',
    lastUpdated: '2025-01-10',
    enrollmentDate: '2015-07-15',
    updateHistory: [
      { date: '2025-01-10', type: 'Address', status: 'Completed', details: 'Address update - new apartment' },
      { date: '2024-08-20', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2023-12-05', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
      { date: '2022-06-18', type: 'Biometric', status: 'Completed', details: 'Biometric update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-5678',
    name: 'Amit Patel',
    age: 35,
    gender: 'Male',
    region: 'Urban',
    state: 'Gujarat',
    district: 'Ahmedabad',
    lastUpdated: '2024-11-25',
    enrollmentDate: '2013-02-10',
    updateHistory: [
      { date: '2024-11-25', type: 'Demographic', status: 'Completed', details: 'Name correction' },
      { date: '2024-05-12', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2023-09-30', type: 'Address', status: 'Completed', details: 'Address update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-9012',
    name: 'Sunita Devi',
    age: 45,
    gender: 'Female',
    region: 'Rural',
    state: 'Bihar',
    district: 'Patna',
    lastUpdated: '2025-02-05',
    enrollmentDate: '2011-05-20',
    updateHistory: [
      { date: '2025-02-05', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-10-15', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2023-03-22', type: 'Biometric', status: 'Completed', details: 'Biometric update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-3456',
    name: 'Ravi Singh',
    age: 19,
    gender: 'Male',
    region: 'Urban',
    state: 'Delhi',
    district: 'New Delhi',
    lastUpdated: '2024-12-20',
    enrollmentDate: '2018-09-10',
    updateHistory: [
      { date: '2024-12-20', type: 'Mobile', status: 'Completed', details: 'First mobile linkage' },
      { date: '2024-08-05', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
      { date: '2023-11-15', type: 'Address', status: 'Completed', details: 'Address update - college hostel' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-7890',
    name: 'Kavita Reddy',
    age: 32,
    gender: 'Female',
    region: 'Urban',
    state: 'Telangana',
    district: 'Hyderabad',
    lastUpdated: '2025-01-15',
    enrollmentDate: '2014-03-25',
    updateHistory: [
      { date: '2025-01-15', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-07-10', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2023-12-18', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-2345',
    name: 'Mohammed Ali',
    age: 55,
    gender: 'Male',
    region: 'Rural',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    lastUpdated: '2024-09-30',
    enrollmentDate: '2010-11-15',
    updateHistory: [
      { date: '2024-09-30', type: 'Biometric', status: 'Completed', details: 'Biometric update' },
      { date: '2024-03-20', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2023-06-10', type: 'Address', status: 'Completed', details: 'Address update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-6789',
    name: 'Anjali Mehta',
    age: 25,
    gender: 'Female',
    region: 'Urban',
    state: 'Karnataka',
    district: 'Bangalore',
    lastUpdated: '2025-02-10',
    enrollmentDate: '2016-08-20',
    updateHistory: [
      { date: '2025-02-10', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-10-25', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-04-15', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-0123',
    name: 'Suresh Yadav',
    age: 68,
    gender: 'Male',
    region: 'Rural',
    state: 'Rajasthan',
    district: 'Jaipur',
    lastUpdated: '2024-11-05',
    enrollmentDate: '2009-04-10',
    updateHistory: [
      { date: '2024-11-05', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-05-20', type: 'Demographic', status: 'Completed', details: 'Age milestone - turned 65 years' },
      { date: '2023-08-15', type: 'Address', status: 'Completed', details: 'Address update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-4567',
    name: 'Deepika Nair',
    age: 30,
    gender: 'Female',
    region: 'Urban',
    state: 'Kerala',
    district: 'Kochi',
    lastUpdated: '2024-12-30',
    enrollmentDate: '2015-01-15',
    updateHistory: [
      { date: '2024-12-30', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-06-20', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2023-09-10', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-8901',
    name: 'Vikram Malhotra',
    age: 42,
    gender: 'Male',
    region: 'Urban',
    state: 'Punjab',
    district: 'Chandigarh',
    lastUpdated: '2025-01-20',
    enrollmentDate: '2012-06-25',
    updateHistory: [
      { date: '2025-01-20', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-08-10', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2023-11-25', type: 'Biometric', status: 'Completed', details: 'Biometric update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-1357',
    name: 'Meera Joshi',
    age: 38,
    gender: 'Female',
    region: 'Rural',
    state: 'Himachal Pradesh',
    district: 'Shimla',
    lastUpdated: '2024-10-15',
    enrollmentDate: '2013-09-05',
    updateHistory: [
      { date: '2024-10-15', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-04-20', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2023-07-12', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-2468',
    name: 'Ramesh Iyer',
    age: 50,
    gender: 'Male',
    region: 'Urban',
    state: 'Tamil Nadu',
    district: 'Chennai',
    lastUpdated: '2024-12-05',
    enrollmentDate: '2011-08-20',
    updateHistory: [
      { date: '2024-12-05', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-07-18', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2023-10-30', type: 'Biometric', status: 'Completed', details: 'Biometric update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-3691',
    name: 'Lakshmi Rao',
    age: 22,
    gender: 'Female',
    region: 'Rural',
    state: 'Andhra Pradesh',
    district: 'Vijayawada',
    lastUpdated: '2025-01-05',
    enrollmentDate: '2017-05-15',
    updateHistory: [
      { date: '2025-01-05', type: 'Mobile', status: 'Completed', details: 'First mobile linkage' },
      { date: '2024-09-20', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
      { date: '2024-03-10', type: 'Address', status: 'Completed', details: 'Address update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-4826',
    name: 'Arjun Thakur',
    age: 16,
    gender: 'Male',
    region: 'Rural',
    state: 'Jharkhand',
    district: 'Ranchi',
    lastUpdated: '2024-11-20',
    enrollmentDate: '2019-12-10',
    updateHistory: [
      { date: '2024-11-20', type: 'Mobile', status: 'Completed', details: 'First mobile linkage' },
      { date: '2024-05-15', type: 'Demographic', status: 'Completed', details: 'Age update' },
      { date: '2023-08-25', type: 'Address', status: 'Completed', details: 'Address update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-5927',
    name: 'Sakshi Gupta',
    age: 29,
    gender: 'Female',
    region: 'Urban',
    state: 'Haryana',
    district: 'Gurgaon',
    lastUpdated: '2025-02-15',
    enrollmentDate: '2014-10-05',
    updateHistory: [
      { date: '2025-02-15', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-08-30', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-01-20', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-6048',
    name: 'Rajendra Prasad',
    age: 58,
    gender: 'Male',
    region: 'Rural',
    state: 'Odisha',
    district: 'Bhubaneswar',
    lastUpdated: '2024-10-25',
    enrollmentDate: '2010-07-30',
    updateHistory: [
      { date: '2024-10-25', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-04-12', type: 'Biometric', status: 'Completed', details: 'Biometric update' },
      { date: '2023-09-18', type: 'Address', status: 'Completed', details: 'Address update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-7159',
    name: 'Neha Verma',
    age: 26,
    gender: 'Female',
    region: 'Urban',
    state: 'West Bengal',
    district: 'Kolkata',
    lastUpdated: '2025-01-25',
    enrollmentDate: '2016-03-20',
    updateHistory: [
      { date: '2025-01-25', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-09-15', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-02-28', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-8260',
    name: 'Gopal Das',
    age: 48,
    gender: 'Male',
    region: 'Rural',
    state: 'Assam',
    district: 'Guwahati',
    lastUpdated: '2024-11-10',
    enrollmentDate: '2011-12-05',
    updateHistory: [
      { date: '2024-11-10', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-06-25', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2023-10-12', type: 'Biometric', status: 'Completed', details: 'Biometric update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-9371',
    name: 'Pooja Shah',
    age: 33,
    gender: 'Female',
    region: 'Urban',
    state: 'Gujarat',
    district: 'Surat',
    lastUpdated: '2024-12-15',
    enrollmentDate: '2013-05-10',
    updateHistory: [
      { date: '2024-12-15', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-07-20', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2023-11-05', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  // Student Profiles
  {
    maskedAadhaar: 'XXXX-XXXX-1111',
    name: 'Ananya Singh',
    age: 17,
    gender: 'Female',
    region: 'Urban',
    state: 'Delhi',
    district: 'New Delhi',
    lastUpdated: '2024-12-10',
    enrollmentDate: '2018-05-15',
    updateHistory: [
      { date: '2024-12-10', type: 'Mobile', status: 'Completed', details: 'First mobile linkage' },
      { date: '2024-08-20', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
      { date: '2024-06-15', type: 'Address', status: 'Completed', details: 'Address update - college hostel' },
      { date: '2023-11-10', type: 'Demographic', status: 'Completed', details: 'Age update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-2222',
    name: 'Rohit Mehta',
    age: 19,
    gender: 'Male',
    region: 'Urban',
    state: 'Maharashtra',
    district: 'Mumbai',
    lastUpdated: '2025-01-15',
    enrollmentDate: '2016-08-20',
    updateHistory: [
      { date: '2025-01-15', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-09-25', type: 'Address', status: 'Completed', details: 'Address update - university hostel' },
      { date: '2024-05-10', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-3333',
    name: 'Kavya Reddy',
    age: 16,
    gender: 'Female',
    region: 'Rural',
    state: 'Telangana',
    district: 'Hyderabad',
    lastUpdated: '2024-11-20',
    enrollmentDate: '2019-03-10',
    updateHistory: [
      { date: '2024-11-20', type: 'Mobile', status: 'Completed', details: 'First mobile linkage' },
      { date: '2024-07-15', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2023-12-05', type: 'Demographic', status: 'Completed', details: 'Age update' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-4444',
    name: 'Arjun Desai',
    age: 20,
    gender: 'Male',
    region: 'Urban',
    state: 'Gujarat',
    district: 'Ahmedabad',
    lastUpdated: '2024-12-05',
    enrollmentDate: '2015-11-25',
    updateHistory: [
      { date: '2024-12-05', type: 'Address', status: 'Completed', details: 'Address update - college address' },
      { date: '2024-08-30', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-03-20', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-5555',
    name: 'Sneha Patel',
    age: 18,
    gender: 'Female',
    region: 'Rural',
    state: 'Gujarat',
    district: 'Surat',
    lastUpdated: '2025-02-01',
    enrollmentDate: '2017-06-15',
    updateHistory: [
      { date: '2025-02-01', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-10-15', type: 'Address', status: 'Completed', details: 'Address update' },
      { date: '2024-04-10', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
  {
    maskedAadhaar: 'XXXX-XXXX-6666',
    name: 'Vikram Joshi',
    age: 21,
    gender: 'Male',
    region: 'Urban',
    state: 'Karnataka',
    district: 'Bangalore',
    lastUpdated: '2024-11-30',
    enrollmentDate: '2014-09-10',
    updateHistory: [
      { date: '2024-11-30', type: 'Mobile', status: 'Completed', details: 'Mobile number linkage completed' },
      { date: '2024-07-25', type: 'Address', status: 'Completed', details: 'Address update - university address' },
      { date: '2024-02-15', type: 'Email', status: 'Completed', details: 'Email linkage completed' },
    ],
  },
];

// Get profile by Aadhaar last 4 digits
export const getProfileByAadhaar = (last4Digits: string): CitizenProfile | null => {
  const profile = demoCitizenProfiles.find(p => p.maskedAadhaar.endsWith(last4Digits));
  return profile || null;
};

// Default profile (for backward compatibility)
export const mockCitizenProfile: CitizenProfile = demoCitizenProfiles[0];

// Future Eligibility Predictions
export const mockFutureEligibility: FutureEligibility[] = [
  {
    schemeId: 'apy',
    schemeName: 'Atal Pension Yojana (APY)',
    estimatedTimeframe: 'Already Eligible',
    reasoning: [
      'Age 62 - Eligible for pension schemes',
      'Rural region - pension coverage gap identified',
      'Mobile linkage indicates financial inclusion readiness',
    ],
    confidenceScore: 92,
    triggerFactors: ['Age eligibility', 'Rural demographic', 'Digital inclusion'],
  },
  {
    schemeId: 'pmsym',
    schemeName: 'PM Shram Yogi Maan-Dhan (PM-SYM)',
    estimatedTimeframe: '6-12 months',
    reasoning: [
      'Eligible if self-employed in unorganized sector',
      'Age 62 - within 18-40 enrollment window requirement',
      'Recent mobile linkage supports enrollment process',
    ],
    confidenceScore: 65,
    triggerFactors: ['Employment verification needed', 'Unorganized sector eligibility'],
  },
];

// Mock Recommended Schemes
export const mockRecommendedSchemes: WelfareScheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    category: 'Social Security',
    description: 'Direct income support of ₹6,000 per year to small and marginal farmer families.',
    eligibilityCriteria: ['Small or marginal farmer', 'Valid land ownership documents', 'Age 18+'],
    benefits: '₹6,000 per year in 3 equal installments',
    matchScore: 95,
    reasoning: [
      'Rural region detected - High agricultural activity area',
      'Age group eligible for farmer support schemes',
      'Recent address update indicates active Aadhaar usage',
    ],
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    applicationUrl: 'https://pmkisan.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Land ownership documents', 'Bank account details', 'Mobile number'],
  },
  {
    id: 'pmjjby',
    name: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
    category: 'Healthcare',
    description: 'Life insurance scheme providing life cover of ₹2 lakh at premium of ₹436/year.',
    eligibilityCriteria: ['Age 18-55 years', 'Bank account with auto-debit', 'Aadhaar linked'],
    benefits: '₹2 Lakh life insurance cover',
    matchScore: 88,
    reasoning: [
      'Age within eligible range for life insurance',
      'Aadhaar linked bank account likely available',
      'Rural demographic - often underinsured',
    ],
    ministry: 'Ministry of Finance',
    applicationUrl: 'https://jansuraksha.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Bank account details', 'Mobile number'],
    eligibilityAge: { min: 18, max: 55 },
  },
  {
    id: 'pmvvy',
    name: 'Pradhan Mantri Vaya Vandana Yojana (PMVVY)',
    category: 'Pension & Finance',
    description: 'Pension scheme for senior citizens providing assured monthly pension.',
    eligibilityCriteria: ['Age 60+ years', 'Indian citizen'],
    benefits: 'Guaranteed pension from 7.4% to 7.66% p.a.',
    matchScore: 92,
    reasoning: [
      'Age 62 - Eligible for senior citizen schemes',
      'Recent milestone: Crossed 60 years threshold',
      'Rural region - pension security important',
    ],
    ministry: 'Ministry of Finance',
    applicationUrl: 'https://pmjjy.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Family details', 'Income certificate (if applicable)'],
    eligibilityAge: { min: 60 },
  },
  {
    id: 'ab-pmjay',
    name: 'Ayushman Bharat PM-JAY',
    category: 'Healthcare',
    description: 'Health insurance coverage up to ₹5 lakh per family per year for secondary and tertiary care.',
    eligibilityCriteria: ['SECC database inclusion', 'No other health insurance'],
    benefits: '₹5 Lakh health coverage per family annually',
    matchScore: 85,
    reasoning: [
      'Rural household - likely eligible under SECC criteria',
      'Healthcare coverage gap detected',
      'Age group with higher health requirements',
    ],
    ministry: 'Ministry of Health & Family Welfare',
    applicationUrl: 'https://pmjay.gov.in',
    requiredDocuments: ['Aadhaar Card', 'SECC data verification', 'Family photo'],
  },
  {
    id: 'nsap',
    name: 'National Social Assistance Programme (NSAP)',
    category: 'Pension & Finance',
    description: 'Social pension for elderly, widows, and disabled in BPL category.',
    eligibilityCriteria: ['Age 60+ for elderly pension', 'BPL category'],
    benefits: '₹200-500 per month pension',
    matchScore: 78,
    reasoning: [
      'Senior citizen status confirmed',
      'Rural region - higher BPL coverage',
      'Central scheme with state top-up available',
    ],
    ministry: 'Ministry of Rural Development',
    applicationUrl: 'https://nsap.nic.in',
    requiredDocuments: ['Aadhaar Card', 'BPL certificate', 'Age proof', 'Bank account details'],
    eligibilityAge: { min: 60 },
  },
];

// All Available Schemes Database
export const allSchemes: WelfareScheme[] = [
  ...mockRecommendedSchemes,
  {
    id: 'pmay-g',
    name: 'Pradhan Mantri Awaas Yojana - Gramin',
    category: 'Housing',
    description: 'Financial assistance for construction of pucca house for rural poor.',
    eligibilityCriteria: ['Rural homeless families', 'SECC 2011 data inclusion', 'No pucca house'],
    benefits: '₹1.20 lakh in plain areas, ₹1.30 lakh in hilly areas',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Rural Development',
  },
  {
    id: 'mgnrega',
    name: 'MGNREGA',
    category: 'Employment',
    description: '100 days of guaranteed wage employment per year to rural households.',
    eligibilityCriteria: ['Adult rural household member', 'Willing to do unskilled manual work'],
    benefits: '100 days guaranteed work, state-wise wages',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Rural Development',
  },
  {
    id: 'scholarship',
    name: 'National Scholarship Portal Schemes',
    category: 'Education',
    description: 'Various scholarships for students from pre-matric to post-doctoral level.',
    eligibilityCriteria: ['Student enrolled in recognized institution', 'Income criteria as per scheme'],
    benefits: 'Scholarship amounts vary by scheme',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Education',
  },
];

// Mock Analytics Data
export const mockAnalyticsData: AnalyticsData = {
  totalCitizens: 2547832,
  schemesActive: 156,
  recommendationsGenerated: 1823456,
  successRate: 94.7,
  regionDistribution: [
    { name: 'Rural', value: 68 },
    { name: 'Urban', value: 32 },
  ],
  schemeUtilization: [
    { name: 'PM-KISAN', applications: 450000, approved: 423000 },
    { name: 'PM-JAY', applications: 380000, approved: 352000 },
    { name: 'PMJJBY', applications: 290000, approved: 278000 },
    { name: 'NSAP', applications: 220000, approved: 198000 },
    { name: 'PMVVY', applications: 180000, approved: 167000 },
  ],
  ageGroupDistribution: [
    { ageGroup: '0-18', count: 312000 },
    { ageGroup: '18-30', count: 578000 },
    { ageGroup: '30-45', count: 692000 },
    { ageGroup: '45-60', count: 534000 },
    { ageGroup: '60+', count: 431832 },
  ],
  monthlyTrends: [
    { month: 'Jul', recommendations: 145000, enrollments: 98000 },
    { month: 'Aug', recommendations: 162000, enrollments: 112000 },
    { month: 'Sep', recommendations: 178000, enrollments: 125000 },
    { month: 'Oct', recommendations: 195000, enrollments: 138000 },
    { month: 'Nov', recommendations: 210000, enrollments: 152000 },
    { month: 'Dec', recommendations: 223000, enrollments: 168000 },
  ],
  // Time-variant Aadhaar enrolment patterns
  enrolmentTrends: [
    { year: '2024', month: 'Jan', rural: 125000, urban: 68000, total: 193000 },
    { year: '2024', month: 'Feb', rural: 132000, urban: 72000, total: 204000 },
    { year: '2024', month: 'Mar', rural: 145000, urban: 78000, total: 223000 },
    { year: '2024', month: 'Apr', rural: 138000, urban: 75000, total: 213000 },
    { year: '2024', month: 'May', rural: 142000, urban: 77000, total: 219000 },
    { year: '2024', month: 'Jun', rural: 150000, urban: 82000, total: 232000 },
    { year: '2024', month: 'Jul', rural: 148000, urban: 81000, total: 229000 },
    { year: '2024', month: 'Aug', rural: 152000, urban: 83000, total: 235000 },
    { year: '2024', month: 'Sep', rural: 155000, urban: 85000, total: 240000 },
    { year: '2024', month: 'Oct', rural: 158000, urban: 87000, total: 245000 },
    { year: '2024', month: 'Nov', rural: 162000, urban: 89000, total: 251000 },
    { year: '2024', month: 'Dec', rural: 165000, urban: 91000, total: 256000 },
  ],
  // Update patterns over time
  updatePatterns: [
    { month: 'Jan 2024', address: 125000, biometric: 89000, mobile: 210000, email: 95000 },
    { month: 'Feb 2024', address: 132000, biometric: 92000, mobile: 225000, email: 102000 },
    { month: 'Mar 2024', address: 148000, biometric: 98000, mobile: 238000, email: 108000 },
    { month: 'Apr 2024', address: 142000, biometric: 95000, mobile: 232000, email: 105000 },
    { month: 'May 2024', address: 155000, biometric: 101000, mobile: 245000, email: 112000 },
    { month: 'Jun 2024', address: 162000, biometric: 105000, mobile: 252000, email: 118000 },
    { month: 'Jul 2024', address: 158000, biometric: 103000, mobile: 248000, email: 115000 },
    { month: 'Aug 2024', address: 168000, biometric: 108000, mobile: 258000, email: 122000 },
    { month: 'Sep 2024', address: 172000, biometric: 112000, mobile: 265000, email: 125000 },
    { month: 'Oct 2024', address: 175000, biometric: 115000, mobile: 270000, email: 128000 },
    { month: 'Nov 2024', address: 180000, biometric: 118000, mobile: 275000, email: 132000 },
    { month: 'Dec 2024', address: 185000, biometric: 122000, mobile: 282000, email: 135000 },
  ],
  // Migration trends
  migrationTrends: [
    { month: 'Jan 2024', ruralToUrban: 32000, urbanToRural: 8500, interState: 18500 },
    { month: 'Feb 2024', ruralToUrban: 34500, urbanToRural: 9200, interState: 19200 },
    { month: 'Mar 2024', ruralToUrban: 38500, urbanToRural: 10100, interState: 21000 },
    { month: 'Apr 2024', ruralToUrban: 36200, urbanToRural: 9500, interState: 19800 },
    { month: 'May 2024', ruralToUrban: 39500, urbanToRural: 10400, interState: 21800 },
    { month: 'Jun 2024', ruralToUrban: 41200, urbanToRural: 10800, interState: 22500 },
    { month: 'Jul 2024', ruralToUrban: 40500, urbanToRural: 10600, interState: 22200 },
    { month: 'Aug 2024', ruralToUrban: 42800, urbanToRural: 11200, interState: 23500 },
    { month: 'Sep 2024', ruralToUrban: 44500, urbanToRural: 11600, interState: 24200 },
    { month: 'Oct 2024', ruralToUrban: 45200, urbanToRural: 11800, interState: 24800 },
    { month: 'Nov 2024', ruralToUrban: 46800, urbanToRural: 12200, interState: 25500 },
    { month: 'Dec 2024', ruralToUrban: 48200, urbanToRural: 12500, interState: 26200 },
  ],
  // Digital inclusion trends
  digitalInclusion: [
    { month: 'Jan 2024', mobileLinked: 1820000, emailLinked: 825000, both: 745000, none: 125000 },
    { month: 'Feb 2024', mobileLinked: 1852000, emailLinked: 842000, both: 758000, none: 118000 },
    { month: 'Mar 2024', mobileLinked: 1885000, emailLinked: 862000, both: 772000, none: 110000 },
    { month: 'Apr 2024', mobileLinked: 1878000, emailLinked: 855000, both: 768000, none: 112000 },
    { month: 'May 2024', mobileLinked: 1902000, emailLinked: 875000, both: 785000, none: 105000 },
    { month: 'Jun 2024', mobileLinked: 1925000, emailLinked: 892000, both: 802000, none: 98000 },
    { month: 'Jul 2024', mobileLinked: 1918000, emailLinked: 888000, both: 798000, none: 101000 },
    { month: 'Aug 2024', mobileLinked: 1942000, emailLinked: 908000, both: 815000, none: 94000 },
    { month: 'Sep 2024', mobileLinked: 1965000, emailLinked: 925000, both: 832000, none: 87000 },
    { month: 'Oct 2024', mobileLinked: 1982000, emailLinked: 938000, both: 845000, none: 82000 },
    { month: 'Nov 2024', mobileLinked: 1998000, emailLinked: 952000, both: 858000, none: 78000 },
    { month: 'Dec 2024', mobileLinked: 2015000, emailLinked: 968000, both: 872000, none: 73000 },
  ],
  // Scheme demand prediction
  schemeDemandForecast: [
    { schemeName: 'PM-KISAN', currentDemand: 450000, predictedDemand: 532000, growth: 18.2 },
    { schemeName: 'PM-JAY', currentDemand: 380000, predictedDemand: 445000, growth: 17.1 },
    { schemeName: 'PMJJBY', currentDemand: 290000, predictedDemand: 328000, growth: 13.1 },
    { schemeName: 'NSAP', currentDemand: 220000, predictedDemand: 258000, growth: 17.3 },
    { schemeName: 'PMVVY', currentDemand: 180000, predictedDemand: 215000, growth: 19.4 },
    { schemeName: 'MGNREGA', currentDemand: 520000, predictedDemand: 598000, growth: 15.0 },
  ],
  // Anomaly detection
  anomalies: [
    { region: 'Bihar', type: 'Low Enrolment', description: 'Enrolment rate 15% below national average', severity: 'high' },
    { region: 'Uttar Pradesh', type: 'High Migration', description: 'Rural to urban migration spike detected (+28%)', severity: 'medium' },
    { region: 'Tamil Nadu', type: 'Digital Gap', description: 'Mobile linkage rate below state average', severity: 'low' },
    { region: 'Rajasthan', type: 'Update Spike', description: 'Unusual spike in address updates (+35%)', severity: 'medium' },
  ],
  // State-wise detailed trends
  stateWiseTrends: [
    { state: 'Uttar Pradesh', enrolment: 425000, updates: 312000, mobileLinkage: 78, schemeUptake: 285000 },
    { state: 'Maharashtra', enrolment: 312000, updates: 245000, mobileLinkage: 85, schemeUptake: 268000 },
    { state: 'Bihar', enrolment: 287000, updates: 198000, mobileLinkage: 65, schemeUptake: 172000 },
    { state: 'Madhya Pradesh', enrolment: 245000, updates: 192000, mobileLinkage: 72, schemeUptake: 168000 },
    { state: 'Rajasthan', enrolment: 223000, updates: 178000, mobileLinkage: 74, schemeUptake: 145000 },
    { state: 'Tamil Nadu', enrolment: 198000, updates: 165000, mobileLinkage: 82, schemeUptake: 158000 },
    { state: 'Gujarat', enrolment: 187000, updates: 152000, mobileLinkage: 79, schemeUptake: 142000 },
    { state: 'Karnataka', enrolment: 176000, updates: 148000, mobileLinkage: 81, schemeUptake: 138000 },
  ],
};

// State-wise mock data
export const stateWiseData = [
  { state: 'Uttar Pradesh', citizens: 425000, schemes: 45, coverage: 78 },
  { state: 'Maharashtra', citizens: 312000, schemes: 52, coverage: 82 },
  { state: 'Bihar', citizens: 287000, schemes: 38, coverage: 71 },
  { state: 'Madhya Pradesh', citizens: 245000, schemes: 41, coverage: 75 },
  { state: 'Rajasthan', citizens: 223000, schemes: 44, coverage: 79 },
  { state: 'Tamil Nadu', citizens: 198000, schemes: 56, coverage: 88 },
  { state: 'Gujarat', citizens: 187000, schemes: 48, coverage: 84 },
  { state: 'Karnataka', citizens: 176000, schemes: 51, coverage: 86 },
];

// Helper function to get scheme by ID
export const getSchemeById = (id: string): WelfareScheme | undefined => {
  return allSchemes.find(scheme => scheme.id === id);
};
