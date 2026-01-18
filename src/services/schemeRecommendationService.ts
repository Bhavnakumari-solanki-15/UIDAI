import { CitizenProfile, WelfareScheme, FutureEligibility } from '@/data/mockData';

/**
 * Scheme Recommendation Service
 * Dynamically generates eligible schemes based on user profile
 */

// All available welfare schemes database
const ALL_SCHEMES: WelfareScheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    category: 'Social Security',
    description: 'Direct income support of ₹6,000 per year to small and marginal farmer families.',
    eligibilityCriteria: ['Small or marginal farmer', 'Valid land ownership documents', 'Age 18+'],
    benefits: '₹6,000 per year in 3 equal installments',
    matchScore: 0, // Will be calculated
    reasoning: [],
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    applicationUrl: 'https://pmkisan.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Land ownership documents', 'Bank account details', 'Mobile number'],
    eligibilityAge: { min: 18 },
  },
  {
    id: 'pmjjby',
    name: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
    category: 'Healthcare',
    description: 'Life insurance scheme providing life cover of ₹2 lakh at premium of ₹436/year.',
    eligibilityCriteria: ['Age 18-55 years', 'Bank account with auto-debit', 'Aadhaar linked'],
    benefits: '₹2 Lakh life insurance cover',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Finance',
    applicationUrl: 'https://jansuraksha.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Bank account details', 'Mobile number'],
    eligibilityAge: { min: 18, max: 55 },
  },
  {
    id: 'pmvvy',
    name: 'Pradhan Mantri Vaya Vandana Yojana (PMVVY)',
    category: 'Pension & Finance',
    description: 'Pension scheme for senior citizens (60+) providing guaranteed pension.',
    eligibilityCriteria: ['Age 60+ years', 'Indian citizen', 'Bank account'],
    benefits: 'Guaranteed pension of ₹1,000-9,000 per month',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Finance',
    applicationUrl: 'https://licindia.in',
    requiredDocuments: ['Aadhaar Card', 'Bank account details', 'Age proof'],
    eligibilityAge: { min: 60 },
  },
  {
    id: 'apy',
    name: 'Atal Pension Yojana (APY)',
    category: 'Pension & Finance',
    description: 'Pension scheme for unorganized sector workers.',
    eligibilityCriteria: ['Age 18-40 years', 'Bank account', 'Aadhaar linked'],
    benefits: 'Guaranteed pension ₹1,000-5,000 per month after 60',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Finance',
    applicationUrl: 'https://npscra.nsdl.co.in',
    requiredDocuments: ['Aadhaar Card', 'Bank account details'],
    eligibilityAge: { min: 18, max: 40 },
  },
  {
    id: 'pmsym',
    name: 'PM Shram Yogi Maan-Dhan (PM-SYM)',
    category: 'Pension & Finance',
    description: 'Pension scheme for unorganized workers earning up to ₹15,000/month.',
    eligibilityCriteria: ['Age 18-40 years', 'Monthly income ≤ ₹15,000', 'Unorganized sector worker'],
    benefits: 'Guaranteed pension ₹3,000 per month after 60',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Labour & Employment',
    applicationUrl: 'https://maandhan.in',
    requiredDocuments: ['Aadhaar Card', 'Bank account details', 'Mobile number'],
    eligibilityAge: { min: 18, max: 40 },
  },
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
    applicationUrl: 'https://pmaymis.gov.in',
    requiredDocuments: ['Aadhaar Card', 'SECC data', 'Land documents'],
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
    applicationUrl: 'https://nrega.nic.in',
    requiredDocuments: ['Aadhaar Card', 'Job card'],
  },
  {
    id: 'pmay-u',
    name: 'Pradhan Mantri Awaas Yojana - Urban',
    category: 'Housing',
    description: 'Housing for all in urban areas.',
    eligibilityCriteria: ['Urban resident', 'EWS/LIG category', 'No pucca house'],
    benefits: 'Interest subsidy up to ₹2.67 lakh',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Housing & Urban Affairs',
    applicationUrl: 'https://pmaymis.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Income certificate'],
  },
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana',
    category: 'Healthcare',
    description: 'Health insurance coverage of ₹5 lakh per family per year.',
    eligibilityCriteria: ['SECC 2011 identified families', 'Rural/Urban poor', 'Aadhaar linked'],
    benefits: '₹5 Lakh health insurance coverage per family',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Health & Family Welfare',
    applicationUrl: 'https://pmjay.gov.in',
    requiredDocuments: ['Aadhaar Card', 'SECC data'],
  },
  {
    id: 'pradhan-mantri-matru-vandana',
    name: 'Pradhan Mantri Matru Vandana Yojana',
    category: 'Social Security',
    description: 'Maternity benefit scheme for pregnant and lactating mothers.',
    eligibilityCriteria: ['Pregnant/Lactating mother', 'Age 19+', 'First living child'],
    benefits: '₹5,000 in 3 installments',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Women & Child Development',
    applicationUrl: 'https://wcd.nic.in',
    requiredDocuments: ['Aadhaar Card', 'MCP card', 'Bank account'],
    eligibilityAge: { min: 19 },
  },
  // Student Schemes
  {
    id: 'merit-cum-means-scholarship',
    name: 'Merit-cum-Means Scholarship',
    category: 'Education',
    description: 'Financial assistance for meritorious students from economically weaker sections pursuing higher education.',
    eligibilityCriteria: ['Annual family income ≤ ₹2.5 lakh', 'Enrolled in recognized institution', 'Minimum 50% marks'],
    benefits: 'Up to ₹20,000 per year for degree courses',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Minority Affairs',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Income certificate', 'Mark sheets', 'Admission proof'],
    eligibilityAge: { min: 16, max: 30 },
  },
  {
    id: 'post-matric-scholarship',
    name: 'Post Matric Scholarship for SC/ST/OBC',
    category: 'Education',
    description: 'Scholarship for SC/ST/OBC students pursuing post-matriculation courses.',
    eligibilityCriteria: ['SC/ST/OBC category', 'Annual family income ≤ ₹2.5 lakh', 'Enrolled in recognized institution'],
    benefits: 'Maintenance allowance + tuition fee reimbursement',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Social Justice & Empowerment',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Caste certificate', 'Income certificate', 'Admission proof'],
    eligibilityAge: { min: 16, max: 30 },
  },
  {
    id: 'pre-matric-scholarship',
    name: 'Pre Matric Scholarship',
    category: 'Education',
    description: 'Scholarship for students studying in classes 9th and 10th.',
    eligibilityCriteria: ['Annual family income ≤ ₹2.5 lakh', 'Enrolled in class 9 or 10', 'Minimum 50% marks'],
    benefits: 'Up to ₹150 per month + admission fee reimbursement',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Minority Affairs',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Income certificate', 'Previous year mark sheet', 'School admission proof'],
    eligibilityAge: { min: 14, max: 18 },
  },
  {
    id: 'national-means-cum-merit',
    name: 'National Means-cum-Merit Scholarship (NMMS)',
    category: 'Education',
    description: 'Scholarship for meritorious students of class 9th to 12th from economically weaker sections.',
    eligibilityCriteria: ['Annual family income ≤ ₹1.5 lakh', 'Class 9th student', 'Minimum 55% marks in class 8'],
    benefits: '₹12,000 per year for classes 9-12',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Education',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Income certificate', 'Class 8 mark sheet', 'School certificate'],
    eligibilityAge: { min: 14, max: 18 },
  },
  {
    id: 'pm-yasasvi',
    name: 'PM Young Achievers Scholarship Award Scheme (PM-YASASVI)',
    category: 'Education',
    description: 'Scholarship for OBC, EBC, and DNT students pursuing higher education.',
    eligibilityCriteria: ['OBC/EBC/DNT category', 'Annual family income ≤ ₹2.5 lakh', 'Enrolled in recognized institution'],
    benefits: 'Up to ₹75,000 per year for degree courses',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Social Justice & Empowerment',
    applicationUrl: 'https://yasasvi.nic.in',
    requiredDocuments: ['Aadhaar Card', 'Caste certificate', 'Income certificate', 'Admission proof'],
    eligibilityAge: { min: 18, max: 30 },
  },
  {
    id: 'central-sector-scholarship',
    name: 'Central Sector Scholarship Scheme',
    category: 'Education',
    description: 'Scholarship for meritorious students pursuing higher education.',
    eligibilityCriteria: ['Minimum 80% marks in class 12', 'Annual family income ≤ ₹8 lakh', 'Enrolled in recognized institution'],
    benefits: '₹10,000-20,000 per year based on course',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Education',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Income certificate', 'Class 12 mark sheet', 'Admission proof'],
    eligibilityAge: { min: 17, max: 25 },
  },
  {
    id: 'aicte-scholarship',
    name: 'AICTE Pragati Scholarship for Girls',
    category: 'Education',
    description: 'Scholarship for girl students pursuing technical education.',
    eligibilityCriteria: ['Girl student', 'Annual family income ≤ ₹8 lakh', 'Enrolled in AICTE approved institution'],
    benefits: '₹50,000 per year for technical courses',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Education',
    applicationUrl: 'https://www.aicte-india.org',
    requiredDocuments: ['Aadhaar Card', 'Income certificate', 'Admission proof', 'Previous year mark sheet'],
    eligibilityAge: { min: 18, max: 30 },
  },
  {
    id: 'pm-scholarship',
    name: 'PM Scholarship Scheme for Wards of Ex-Servicemen',
    category: 'Education',
    description: 'Scholarship for children of ex-servicemen pursuing higher education.',
    eligibilityCriteria: ['Ward of ex-serviceman', 'Enrolled in recognized institution', 'Minimum 60% marks'],
    benefits: '₹2,500 per month for boys, ₹3,000 per month for girls',
    matchScore: 0,
    reasoning: [],
    ministry: 'Ministry of Defence',
    applicationUrl: 'https://www.ksb.gov.in',
    requiredDocuments: ['Aadhaar Card', 'Ex-serviceman certificate', 'Admission proof', 'Mark sheets'],
    eligibilityAge: { min: 18, max: 25 },
  },
];

/**
 * Calculate match score for a scheme based on user profile
 */
const calculateMatchScore = (scheme: WelfareScheme, profile: CitizenProfile): number => {
  let score = 0;
  const reasoning: string[] = [];

  // Age-based eligibility (40% weight)
  if (scheme.eligibilityAge) {
    const { min, max } = scheme.eligibilityAge;
    if (min && profile.age >= min) {
      if (max && profile.age <= max) {
        score += 40;
        reasoning.push(`Age ${profile.age} - Within eligible range (${min}-${max} years)`);
      } else if (!max && profile.age >= min) {
        score += 40;
        reasoning.push(`Age ${profile.age} - Meets minimum age requirement (${min}+ years)`);
      } else {
        score += 0;
        reasoning.push(`Age ${profile.age} - Outside eligible range`);
      }
    } else {
      score += 0;
    }
  } else {
    // No age restriction - neutral
    score += 20;
  }

  // Region-based eligibility (25% weight)
  if (scheme.category === 'Housing') {
    if (scheme.id === 'pmay-g' && profile.region === 'Rural') {
      score += 25;
      reasoning.push(`Rural region - Eligible for rural housing schemes`);
    } else if (scheme.id === 'pmay-u' && profile.region === 'Urban') {
      score += 25;
      reasoning.push(`Urban region - Eligible for urban housing schemes`);
    }
  } else if (scheme.category === 'Employment') {
    if (scheme.id === 'mgnrega' && profile.region === 'Rural') {
      score += 25;
      reasoning.push(`Rural region - High demand for employment guarantee schemes`);
    }
  } else {
    // General region match
    score += 15;
  }

  // Update history indicators (20% weight)
  const hasMobileLinkage = profile.updateHistory.some(u => u.type === 'Mobile' && u.status === 'Completed');
  const hasRecentUpdate = profile.updateHistory.some(u => {
    const updateDate = new Date(u.date);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    return updateDate > sixMonthsAgo;
  });

  if (hasMobileLinkage) {
    score += 10;
    reasoning.push(`Mobile linkage completed - Digital inclusion indicator`);
  }
  if (hasRecentUpdate) {
    score += 10;
    reasoning.push(`Recent Aadhaar updates indicate active usage`);
  }

  // Category-specific logic (15% weight)
  if (scheme.category === 'Pension & Finance' && profile.age >= 60) {
    score += 15;
    reasoning.push(`Senior citizen - Priority for pension schemes`);
  } else if (scheme.category === 'Social Security' && profile.region === 'Rural') {
    score += 10;
    reasoning.push(`Rural demographic - Often eligible for social security schemes`);
  } else if (scheme.category === 'Healthcare' && profile.age >= 50) {
    score += 10;
    reasoning.push(`Age group benefits from health insurance schemes`);
  } else if (scheme.category === 'Education' && profile.age >= 14 && profile.age <= 30) {
    score += 15;
    reasoning.push(`Student age group (${profile.age} years) - Eligible for education scholarships`);
  }

  // Ensure score is between 0-100
  return Math.min(100, Math.max(0, score));
};

/**
 * Generate eligible schemes for a user profile
 */
export const generateEligibleSchemes = (profile: CitizenProfile): WelfareScheme[] => {
  const eligibleSchemes: WelfareScheme[] = [];

  for (const scheme of ALL_SCHEMES) {
    const matchScore = calculateMatchScore(scheme, profile);
    
    // Only include schemes with match score >= 50
    if (matchScore >= 50) {
      const reasoning: string[] = [];
      
      // Age check
      if (scheme.eligibilityAge) {
        const { min, max } = scheme.eligibilityAge;
        if (min && profile.age >= min) {
          if (max && profile.age <= max) {
            reasoning.push(`Age ${profile.age} - Within eligible range (${min}-${max} years)`);
          } else if (!max) {
            reasoning.push(`Age ${profile.age} - Meets minimum age requirement (${min}+ years)`);
          }
        }
      }

      // Region check
      if (scheme.id === 'pmay-g' && profile.region === 'Rural') {
        reasoning.push(`Rural region - Eligible for rural housing schemes`);
      } else if (scheme.id === 'pmay-u' && profile.region === 'Urban') {
        reasoning.push(`Urban region - Eligible for urban housing schemes`);
      } else if (scheme.id === 'mgnrega' && profile.region === 'Rural') {
        reasoning.push(`Rural region - High demand for employment guarantee schemes`);
      } else if (profile.region === 'Rural') {
        reasoning.push(`Rural region detected - High agricultural activity area`);
      }

      // Update history
      const hasMobileLinkage = profile.updateHistory.some(u => u.type === 'Mobile' && u.status === 'Completed');
      if (hasMobileLinkage) {
        reasoning.push(`Mobile linkage completed - Digital inclusion indicator`);
      }

      const hasRecentUpdate = profile.updateHistory.some(u => {
        const updateDate = new Date(u.date);
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        return updateDate > sixMonthsAgo;
      });
      if (hasRecentUpdate) {
        reasoning.push(`Recent Aadhaar updates indicate active usage`);
      }

      // Category-specific reasoning
      if (scheme.category === 'Pension & Finance' && profile.age >= 60) {
        reasoning.push(`Senior citizen - Priority for pension schemes`);
      } else if (scheme.category === 'Social Security' && profile.region === 'Rural') {
        reasoning.push(`Rural demographic - Often eligible for social security schemes`);
      }

      eligibleSchemes.push({
        ...scheme,
        matchScore: Math.round(matchScore),
        reasoning: reasoning.length > 0 ? reasoning : [`Based on profile analysis: Age ${profile.age}, ${profile.region} region, ${profile.state}`],
      });
    }
  }

  // Sort by match score (highest first)
  return eligibleSchemes.sort((a, b) => b.matchScore - a.matchScore);
};

/**
 * Generate future eligibility predictions
 */
export const generateFutureEligibility = (profile: CitizenProfile): FutureEligibility[] => {
  const predictions: FutureEligibility[] = [];
  const currentSchemes = generateEligibleSchemes(profile);
  const currentSchemeIds = new Set(currentSchemes.map(s => s.id));

  // Check schemes user will become eligible for
  for (const scheme of ALL_SCHEMES) {
    if (scheme.eligibilityAge) {
      const { min, max } = scheme.eligibilityAge;
      
      // User is too young - will become eligible in future
      if (min && profile.age < min) {
        const yearsUntilEligible = min - profile.age;
        const confidence = Math.max(60, 100 - (yearsUntilEligible * 5));
        
        predictions.push({
          schemeId: scheme.id,
          schemeName: scheme.name,
          estimatedTimeframe: yearsUntilEligible <= 1 ? '6-12 months' : `${yearsUntilEligible}-${yearsUntilEligible + 1} years`,
          reasoning: [
            `Age ${profile.age} - Will be eligible at age ${min}`,
            `${profile.region} region - ${scheme.category} schemes often available`,
            profile.updateHistory.some(u => u.type === 'Mobile') 
              ? 'Mobile linkage indicates financial inclusion readiness'
              : 'Consider mobile linkage for better scheme access',
          ],
          confidenceScore: Math.min(95, confidence),
          triggerFactors: [
            'Age threshold',
            `${profile.region} demographic`,
            'Digital inclusion',
          ],
        });
      }
      
      // User is too old (for schemes with max age) - skip
      if (max && profile.age > max) {
        continue;
      }
      
      // User is already eligible but not in current recommendations
      if (min && profile.age >= min && (!max || profile.age <= max)) {
        if (!currentSchemeIds.has(scheme.id)) {
          predictions.push({
            schemeId: scheme.id,
            schemeName: scheme.name,
            estimatedTimeframe: 'Already Eligible',
            reasoning: [
              `Age ${profile.age} - Eligible for ${scheme.category} schemes`,
              `${profile.region} region - ${scheme.category} coverage gap identified`,
              profile.updateHistory.some(u => u.type === 'Mobile')
                ? 'Mobile linkage indicates financial inclusion readiness'
                : 'Consider mobile linkage for better scheme access',
            ],
            confidenceScore: 92,
            triggerFactors: [
              'Age eligibility',
              `${profile.region} demographic`,
              'Digital inclusion',
            ],
          });
        }
      }
    } else {
      // Schemes without age restrictions - check if not already recommended
      if (!currentSchemeIds.has(scheme.id)) {
        // Only add if there's a good reason (region match, etc.)
        if ((scheme.id === 'pmay-g' && profile.region === 'Rural') ||
            (scheme.id === 'pmay-u' && profile.region === 'Urban') ||
            (scheme.id === 'mgnrega' && profile.region === 'Rural')) {
          predictions.push({
            schemeId: scheme.id,
            schemeName: scheme.name,
            estimatedTimeframe: 'Check Eligibility',
            reasoning: [
              `${profile.region} region - May be eligible for ${scheme.category} schemes`,
              'Additional documentation may be required',
              profile.updateHistory.some(u => u.type === 'Mobile')
                ? 'Mobile linkage completed - Digital inclusion indicator'
                : 'Consider mobile linkage for better scheme access',
            ],
            confidenceScore: 75,
            triggerFactors: [
              `${profile.region} demographic`,
              'Documentation required',
              'Digital inclusion',
            ],
          });
        }
      }
    }
  }

  // Add age milestone predictions for users under 60
  if (profile.age < 60) {
    const yearsUntil60 = 60 - profile.age;
    predictions.push({
      schemeId: 'senior-citizen-benefits',
      schemeName: 'Senior Citizen Benefits (Multiple Schemes)',
      estimatedTimeframe: yearsUntil60 <= 1 ? '6-12 months' : `${yearsUntil60}-${yearsUntil60 + 1} years`,
      reasoning: [
        `Age ${profile.age} - Will reach senior citizen status at 60`,
        'Multiple pension and healthcare schemes become available',
        'Early planning recommended for financial security',
      ],
      confidenceScore: 95,
      triggerFactors: [
        'Age milestone (60 years)',
        'Pension eligibility',
        'Healthcare benefits',
      ],
    });
  }

  // For users 60+, add predictions about schemes they might have missed
  if (profile.age >= 60) {
    // Check for schemes that might not be in current recommendations
    const pensionSchemes = ALL_SCHEMES.filter(s => 
      s.category === 'Pension & Finance' && 
      s.eligibilityAge?.min && 
      profile.age >= s.eligibilityAge.min &&
      !currentSchemeIds.has(s.id)
    );

    if (pensionSchemes.length > 0) {
      pensionSchemes.forEach(scheme => {
        predictions.push({
          schemeId: scheme.id,
          schemeName: scheme.name,
          estimatedTimeframe: 'Already Eligible',
          reasoning: [
            `Age ${profile.age} - Eligible for pension schemes`,
            `${profile.region} region - Pension coverage important`,
            profile.updateHistory.some(u => u.type === 'Mobile')
              ? 'Mobile linkage indicates financial inclusion readiness'
              : 'Consider mobile linkage for better scheme access',
          ],
          confidenceScore: 90,
          triggerFactors: [
            'Age eligibility',
            `${profile.region} demographic`,
            'Pension benefits',
          ],
        });
      });
    }

    // Add general senior citizen benefits reminder
    if (predictions.length === 0) {
      predictions.push({
        schemeId: 'senior-citizen-reminder',
        schemeName: 'Senior Citizen Benefits Review',
        estimatedTimeframe: 'Ongoing',
        reasoning: [
          `Age ${profile.age} - Senior citizen status confirmed`,
          'Multiple pension, healthcare, and social security schemes available',
          'Regular review recommended to ensure all benefits are accessed',
        ],
        confidenceScore: 95,
        triggerFactors: [
          'Senior citizen status',
          'Benefit optimization',
          'Regular review',
        ],
      });
    }
  }

  // Sort by confidence score and timeframe
  return predictions
    .sort((a, b) => {
      // Prioritize "Already Eligible"
      if (a.estimatedTimeframe === 'Already Eligible') return -1;
      if (b.estimatedTimeframe === 'Already Eligible') return 1;
      // Then by confidence
      return b.confidenceScore - a.confidenceScore;
    })
    .slice(0, 5); // Limit to top 5 predictions
};

/**
 * Get scheme by ID from the database
 * This function ensures all schemes (including dynamically generated ones) can be found
 */
export const getSchemeById = (id: string): WelfareScheme | undefined => {
  return ALL_SCHEMES.find(scheme => scheme.id === id);
};

/**
 * Get all available schemes (for reference)
 */
export const getAllSchemes = (): WelfareScheme[] => {
  return ALL_SCHEMES;
};
