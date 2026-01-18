import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Download,
    Shield,
    Sparkles,
    TrendingUp,
    Filter,
    ChevronDown,
    ChevronUp,
    ExternalLink,
    Bookmark,
    Bell,
    BellOff,
    CheckCircle2,
    Clock,
    MapPin,
    User,
    Briefcase,
    Heart,
    Home,
    GraduationCap,
    Zap,
    Target,
    ArrowUpRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';

interface SchemeRecommendation {
    id: string;
    category: string;
    categoryIcon: any;
    matchScore: number;
    name: string;
    tagline: string;
    benefit: string;
    benefitAmount: string;
    ministry: string;
    aiReasons: string[];
    eligibilityCriteria: string[];
    applicationUrl: string;
    saved: boolean;
}

interface FutureOpportunity {
    id: string;
    schemeName: string;
    confidence: number;
    timeline: string;
    keyFactors: string[];
    reasoning: string[];
    notifyEnabled: boolean;
}

const SchemeRecommendations = () => {
    const [selectedFilter, setSelectedFilter] = useState<string>('All');
    const [sortBy, setSortBy] = useState<string>('match');
    const [expandedScheme, setExpandedScheme] = useState<string | null>(null);
    const [savedSchemes, setSavedSchemes] = useState<Set<string>>(new Set());
    const [notifications, setNotifications] = useState<Set<string>>(new Set());

    // Mock citizen data
    const citizenData = {
        name: "Rajesh Kumar",
        maskedAadhaar: "XXXX-XXXX-4532",
        age: 62,
        region: "Rural",
        state: "Madhya Pradesh"
    };

    const filters = ['All', 'Central', 'State', 'Pension', 'Health', 'Finance', 'Housing'];
    const sortOptions = [
        { value: 'match', label: 'Best Match' },
        { value: 'benefit', label: 'Highest Benefit' }
    ];

    const schemes: SchemeRecommendation[] = [
        {
            id: '1',
            category: 'Pension & Finance',
            categoryIcon: Briefcase,
            matchScore: 95,
            name: 'Pradhan Mantri Vaya Vandana Yojana (PMVVY)',
            tagline: 'Guaranteed pension for senior citizens with assured returns',
            benefit: 'Monthly Pension',
            benefitAmount: '₹1,000 - ₹9,000',
            ministry: 'Ministry of Finance',
            aiReasons: [
                'Age 62 matches senior citizen eligibility (60+ years)',
                'Rural location qualifies for priority enrollment',
                'No existing pension scheme detected in Aadhaar update history',
                'High confidence based on demographic and regional patterns'
            ],
            eligibilityCriteria: [
                'Age: 60 years or above',
                'One-time investment: ₹1.5 lakh to ₹15 lakh',
                'Indian citizen with valid Aadhaar',
                'Policy period: 10 years'
            ],
            applicationUrl: '#',
            saved: false
        },
        {
            id: '2',
            category: 'Healthcare',
            categoryIcon: Heart,
            matchScore: 88,
            name: 'Ayushman Bharat - PM Jan Arogya Yojana',
            tagline: 'Comprehensive health coverage for your family',
            benefit: 'Annual Coverage',
            benefitAmount: '₹5,00,000',
            ministry: 'Ministry of Health and Family Welfare',
            aiReasons: [
                'Rural residence qualifies for automatic inclusion',
                'Age group (60+) matches preventive healthcare focus',
                'No health insurance detected in profile',
                'State (Madhya Pradesh) has active implementation'
            ],
            eligibilityCriteria: [
                'Economically vulnerable families',
                'Rural or urban slum residents',
                'Valid Aadhaar card required',
                'Covers pre and post-hospitalization'
            ],
            applicationUrl: '#',
            saved: false
        },
        {
            id: '3',
            category: 'Housing',
            categoryIcon: Home,
            matchScore: 82,
            name: 'Pradhan Mantri Awas Yojana - Gramin',
            tagline: 'Financial assistance for building pucca house',
            benefit: 'Construction Grant',
            benefitAmount: '₹1,20,000',
            ministry: 'Ministry of Rural Development',
            aiReasons: [
                'Rural location in Madhya Pradesh qualifies',
                'Income bracket matches eligibility criteria',
                'District (Indore) has active scheme implementation',
                'Recent address update suggests potential housing need'
            ],
            eligibilityCriteria: [
                'Rural resident without pucca house',
                'BPL or economically weaker section',
                'Land ownership or legal possession',
                'Aadhaar-linked bank account'
            ],
            applicationUrl: '#',
            saved: false
        },
        {
            id: '4',
            category: 'Agriculture',
            categoryIcon: GraduationCap,
            matchScore: 75,
            name: 'PM Kisan Samman Nidhi',
            tagline: 'Direct income support for small farmers',
            benefit: 'Annual Income',
            benefitAmount: '₹6,000',
            ministry: 'Ministry of Agriculture',
            aiReasons: [
                'Rural location indicates potential agricultural activity',
                'Age and experience suitable for farming',
                'District has high scheme adoption rate',
                'Aadhaar-bank linkage completed for direct transfer'
            ],
            eligibilityCriteria: [
                'Small and marginal farmer families',
                'Cultivable land ownership',
                'Aadhaar-linked bank account',
                'Three installments of ₹2,000 each'
            ],
            applicationUrl: '#',
            saved: false
        }
    ];

    const futureOpportunities: FutureOpportunity[] = [
        {
            id: '1',
            schemeName: 'Senior Citizen Savings Scheme (SCSS)',
            confidence: 92,
            timeline: 'Eligible in 3 months',
            keyFactors: ['Age milestone', 'Savings pattern', 'Tax benefits'],
            reasoning: [
                'Turning 65 soon - optimal age for SCSS enrollment',
                'Aadhaar update pattern suggests stable income',
                'High tax-saving potential based on age bracket'
            ],
            notifyEnabled: false
        },
        {
            id: '2',
            schemeName: 'Pradhan Mantri Suraksha Bima Yojana',
            confidence: 85,
            timeline: 'Eligible now - Enrollment window open',
            keyFactors: ['Age eligibility', 'Bank account', 'Low premium'],
            reasoning: [
                'Age 18-70 bracket - currently eligible',
                'Aadhaar-linked bank account verified',
                'Accident insurance at ₹20/year premium'
            ],
            notifyEnabled: false
        }
    ];

    const toggleSave = (schemeId: string) => {
        setSavedSchemes(prev => {
            const newSet = new Set(prev);
            if (newSet.has(schemeId)) {
                newSet.delete(schemeId);
            } else {
                newSet.add(schemeId);
            }
            return newSet;
        });
    };

    const toggleNotification = (opportunityId: string) => {
        setNotifications(prev => {
            const newSet = new Set(prev);
            if (newSet.has(opportunityId)) {
                newSet.delete(opportunityId);
            } else {
                newSet.add(opportunityId);
            }
            return newSet;
        });
    };

    const getMatchColor = (score: number) => {
        if (score >= 90) return 'text-green-600';
        if (score >= 80) return 'text-blue-600';
        if (score >= 70) return 'text-orange-600';
        return 'text-slate-600';
    };

    const getMatchBgColor = (score: number) => {
        if (score >= 90) return 'from-green-500 to-emerald-600';
        if (score >= 80) return 'from-blue-500 to-blue-600';
        if (score >= 70) return 'from-orange-500 to-orange-600';
        return 'from-slate-500 to-slate-600';
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <GovHeader />

            <main className="flex-1">
                {/* Hero Header */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 relative overflow-hidden"
                >
                    {/* Animated background pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
                        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-300 rounded-full blur-3xl animate-pulse delay-1000" />
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-12">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                            <div className="flex-1">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="flex items-center gap-3 mb-4"
                                >
                                    <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                                        <Sparkles className="w-6 h-6 text-yellow-300" />
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                                        <Shield className="w-4 h-4 text-green-300" />
                                        <span className="text-white text-sm font-bold">Aadhaar-secured</span>
                                        <div className="w-1 h-1 bg-white/50 rounded-full" />
                                        <Zap className="w-4 h-4 text-yellow-300" />
                                        <span className="text-white text-sm font-bold">AI Verified</span>
                                    </div>
                                </motion.div>

                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-4xl lg:text-5xl font-black text-white mb-3"
                                >
                                    Namaste, {citizenData.name}! 🙏
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-xl text-blue-100 mb-2"
                                >
                                    Your AI-powered welfare recommendations are ready
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-blue-200"
                                >
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        <span>Age: {citizenData.age}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4" />
                                        <span>{citizenData.region}, {citizenData.state}</span>
                                    </div>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 }}
                                className="flex flex-col gap-3"
                            >
                                <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20">
                                    <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">Aadhaar Number</p>
                                    <p className="text-white text-xl font-mono font-black">{citizenData.maskedAadhaar}</p>
                                </div>
                                <Button className="bg-white text-blue-900 hover:bg-blue-50 font-black shadow-2xl h-12">
                                    <Download className="w-5 h-5 mr-2" />
                                    Export Recommendations
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">

                    {/* Recommended Schemes Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="mb-12"
                    >
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                        <Target className="w-6 h-6 text-white" />
                                    </div>
                                    Recommended Schemes for You
                                </h2>
                                <p className="text-slate-600 text-base sm:text-lg">
                                    Based on age, region, Aadhaar updates, and eligibility rules
                                </p>
                            </div>

                            {/* Filters and Sort */}
                            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                                <div className="flex items-center gap-1 bg-white rounded-xl p-1 shadow-md border border-slate-200 overflow-x-auto no-scrollbar">
                                    <Filter className="w-4 h-4 text-slate-400 ml-2 flex-shrink-0" />
                                    {filters.map(filter => (
                                        <button
                                            key={filter}
                                            onClick={() => setSelectedFilter(filter)}
                                            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${selectedFilter === filter
                                                ? 'bg-blue-700 text-white shadow-lg'
                                                : 'text-slate-600 hover:bg-slate-100'
                                                }`}
                                        >
                                            {filter}
                                        </button>
                                    ))}
                                </div>

                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="px-4 py-2 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-700 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {sortOptions.map(option => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Scheme Cards Grid */}
                        <div className="grid lg:grid-cols-2 gap-6">
                            {schemes.map((scheme, index) => {
                                const Icon = scheme.categoryIcon;
                                const isExpanded = expandedScheme === scheme.id;
                                const isSaved = savedSchemes.has(scheme.id);

                                return (
                                    <motion.div
                                        key={scheme.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8 + index * 0.1 }}
                                        className="bg-white rounded-3xl shadow-xl border-2 border-slate-100 overflow-hidden hover:shadow-2xl hover:border-blue-200 transition-all group"
                                    >
                                        {/* Card Header with Match Score */}
                                        <div className="relative p-6 pb-4">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        <Icon className="w-6 h-6 text-blue-600" />
                                                    </div>
                                                    <div>
                                                        <Badge className="bg-blue-50 text-blue-700 border border-blue-200 font-black text-xs uppercase tracking-wider">
                                                            {scheme.category}
                                                        </Badge>
                                                    </div>
                                                </div>

                                                {/* Circular AI Match Indicator */}
                                                <div className="relative">
                                                    <svg className="w-20 h-20 transform -rotate-90">
                                                        <circle
                                                            cx="40"
                                                            cy="40"
                                                            r="32"
                                                            fill="none"
                                                            stroke="#e2e8f0"
                                                            strokeWidth="6"
                                                        />
                                                        <circle
                                                            cx="40"
                                                            cy="40"
                                                            r="32"
                                                            fill="none"
                                                            stroke="url(#gradient)"
                                                            strokeWidth="6"
                                                            strokeDasharray={`${scheme.matchScore * 2.01} 201`}
                                                            strokeLinecap="round"
                                                            className="transition-all duration-1000"
                                                        />
                                                        <defs>
                                                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                                <stop offset="0%" className={`${getMatchBgColor(scheme.matchScore)}`} />
                                                            </linearGradient>
                                                        </defs>
                                                    </svg>
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                        <span className={`text-2xl font-black ${getMatchColor(scheme.matchScore)}`}>
                                                            {scheme.matchScore}%
                                                        </span>
                                                        <span className="text-[9px] text-slate-400 font-bold uppercase">Match</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Scheme Name and Tagline */}
                                            <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight">
                                                {scheme.name}
                                            </h3>
                                            <p className="text-sm text-slate-600 mb-4">
                                                {scheme.tagline}
                                            </p>

                                            {/* Benefit Highlight */}
                                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-2xl p-5 mb-4">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-xs font-black text-green-700 uppercase tracking-wider mb-1">
                                                            {scheme.benefit}
                                                        </p>
                                                        <p className="text-3xl font-black text-slate-900">
                                                            {scheme.benefitAmount}
                                                        </p>
                                                    </div>
                                                    <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center">
                                                        <TrendingUp className="w-6 h-6 text-white" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* AI Recommendation Explanation */}
                                            <button
                                                onClick={() => setExpandedScheme(isExpanded ? null : scheme.id)}
                                                className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 rounded-2xl transition-all border border-orange-100"
                                            >
                                                <div className="flex items-center gap-2">
                                                    <Sparkles className="w-5 h-5 text-orange-600" />
                                                    <span className="text-sm font-black text-orange-900">Why AI recommended this?</span>
                                                </div>
                                                {isExpanded ? (
                                                    <ChevronUp className="w-5 h-5 text-orange-600" />
                                                ) : (
                                                    <ChevronDown className="w-5 h-5 text-orange-600" />
                                                )}
                                            </button>

                                            <AnimatePresence>
                                                {isExpanded && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="mt-4 space-y-3"
                                                    >
                                                        <div className="bg-white rounded-2xl p-4 border border-slate-100">
                                                            <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3">AI Analysis</p>
                                                            {scheme.aiReasons.map((reason, idx) => (
                                                                <div key={idx} className="flex items-start gap-3 mb-2 last:mb-0">
                                                                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                                                    <span className="text-sm text-slate-700">{reason}</span>
                                                                </div>
                                                            ))}
                                                        </div>

                                                        <div className="bg-slate-50 rounded-2xl p-4">
                                                            <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3">Eligibility Criteria</p>
                                                            <ul className="space-y-2">
                                                                {scheme.eligibilityCriteria.map((criteria, idx) => (
                                                                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                                                                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                                                                        <span>{criteria}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>

                                                        <p className="text-xs text-slate-400 font-bold pt-2 border-t border-slate-100">
                                                            Ministry: {scheme.ministry}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="p-6 pt-0 flex flex-col sm:flex-row gap-3">
                                            <Button
                                                className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-black h-12 rounded-xl shadow-lg order-1 sm:order-none"
                                            >
                                                Apply Now
                                                <ArrowUpRight className="w-4 h-4 ml-2" />
                                            </Button>
                                            <Button
                                                variant="outline"
                                                className="flex-1 border-2 border-slate-200 hover:border-blue-300 hover:bg-blue-50 font-bold h-12 rounded-xl order-2 sm:order-none"
                                            >
                                                View Details
                                                <ExternalLink className="w-4 h-4 ml-2" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                onClick={() => toggleSave(scheme.id)}
                                                className={`h-12 w-12 rounded-xl self-end sm:self-auto order-3 sm:order-none ${isSaved ? 'bg-orange-100 text-orange-600' : 'hover:bg-slate-100'}`}
                                            >
                                                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                                            </Button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Future Eligibility Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                                <Clock className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-slate-900">Upcoming Opportunities for You</h2>
                                <p className="text-slate-600">Predictive insights based on your profile</p>
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-6">
                            {futureOpportunities.map((opportunity, index) => {
                                const notifyEnabled = notifications.has(opportunity.id);

                                return (
                                    <motion.div
                                        key={opportunity.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1.3 + index * 0.1 }}
                                        className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-3xl p-6 border-2 border-purple-100 shadow-lg"
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-black text-slate-900 mb-2">{opportunity.schemeName}</h3>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <Badge className="bg-purple-200 text-purple-900 border-purple-300 font-bold">
                                                        {opportunity.timeline}
                                                    </Badge>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => toggleNotification(opportunity.id)}
                                                className={`p-3 rounded-xl transition-all ${notifyEnabled
                                                    ? 'bg-purple-600 text-white shadow-lg'
                                                    : 'bg-white text-slate-400 hover:bg-purple-100'
                                                    }`}
                                            >
                                                {notifyEnabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
                                            </button>
                                        </div>

                                        {/* Confidence Score */}
                                        <div className="mb-4">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-bold text-slate-600">AI Confidence</span>
                                                <span className="text-2xl font-black text-purple-600">{opportunity.confidence}%</span>
                                            </div>
                                            <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${opportunity.confidence}%` }}
                                                    transition={{ duration: 1, delay: 1.5 + index * 0.1 }}
                                                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full"
                                                />
                                            </div>
                                        </div>

                                        {/* Key Factors */}
                                        <div className="mb-4">
                                            <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Key Factors</p>
                                            <div className="flex flex-wrap gap-2">
                                                {opportunity.keyFactors.map((factor, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1 bg-white text-purple-700 rounded-lg text-xs font-bold border border-purple-100"
                                                    >
                                                        {factor}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Reasoning */}
                                        <div className="bg-white rounded-2xl p-4">
                                            <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3">Why this prediction?</p>
                                            {opportunity.reasoning.map((reason, idx) => (
                                                <div key={idx} className="flex items-start gap-2 mb-2 last:mb-0">
                                                    <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-sm text-slate-700">{reason}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default SchemeRecommendations;
