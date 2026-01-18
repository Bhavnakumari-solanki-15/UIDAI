import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ExternalLink, CheckCircle2, FileText,
  Calendar, Users, Shield, TrendingUp, Sparkles, Home, MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';
import { mockCitizenProfile, getProfileByAadhaar } from '@/data/mockData';
import { getSchemeById } from '@/services/schemeRecommendationService';

const SchemeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const scheme = id ? getSchemeById(id) : null;

  if (!scheme) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <GovHeader isLoggedIn userType="citizen" onLogout={() => window.location.href = '/'} />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground mb-4">Scheme not found</p>
              <Button onClick={() => navigate('/citizen/dashboard')}>
                Back to Dashboard
              </Button>
            </CardContent>
          </Card>
        </main>
        <GovFooter />
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Healthcare': 'bg-red-100 text-red-700 border-red-200',
      'Education': 'bg-blue-100 text-blue-700 border-blue-200',
      'Pension & Finance': 'bg-amber-100 text-amber-700 border-amber-200',
      'Social Security': 'bg-green-100 text-green-700 border-green-200',
      'Housing': 'bg-purple-100 text-purple-700 border-purple-200',
      'Employment': 'bg-cyan-100 text-cyan-700 border-cyan-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const handleApply = () => {
    if (scheme.applicationUrl) {
      window.open(scheme.applicationUrl, '_blank');
    }
  };

  const selectedAadhaar = sessionStorage.getItem('selectedAadhaar') || '4532';
  const profile = getProfileByAadhaar(selectedAadhaar) || mockCitizenProfile;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <GovHeader isLoggedIn userType="citizen" onLogout={() => window.location.href = '/'} />

      <main className="flex-1 py-8">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Button
              variant="ghost"
              onClick={() => navigate('/citizen/dashboard')}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </motion.div>

          {/* Scheme Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-slate-200 mb-6"
          >
            <Badge className={getCategoryColor(scheme.category)} style={{ marginBottom: '12px' }}>
              {scheme.category}
            </Badge>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">{scheme.name}</h1>
            <p className="text-slate-600">{scheme.description}</p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-slate-200 mb-6"
          >
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Benefits
            </h2>
            <p className="text-slate-700">{scheme.benefits}</p>
          </motion.div>

          {/* Eligibility Criteria */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-slate-200 mb-6"
          >
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-orange-600" />
              Eligibility Criteria
            </h2>
            <ul className="space-y-2">
              {scheme.eligibilityCriteria.map((criterion, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{criterion}</span>
                </li>
              ))}
              {scheme.eligibilityAge && (
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">
                    Age: {scheme.eligibilityAge.min ? `${scheme.eligibilityAge.min}+` : ''}
                    {scheme.eligibilityAge.max ? ` to ${scheme.eligibilityAge.max}` : ''} years
                  </span>
                </li>
              )}
            </ul>
          </motion.div>

          {/* Required Documents */}
          {scheme.requiredDocuments && scheme.requiredDocuments.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-lg p-6 shadow-sm border border-slate-200 mb-6"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Required Documents
              </h2>
              <ul className="grid md:grid-cols-2 gap-2">
                {scheme.requiredDocuments.map((doc, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-sm text-slate-700">{doc}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Apply Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-slate-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Ministry</p>
                <p className="font-bold text-slate-900">{scheme.ministry}</p>
              </div>
              {scheme.applicationUrl ? (
                <Button
                  onClick={handleApply}
                  className="gap-2 bg-blue-600 hover:bg-blue-700"
                >
                  <ExternalLink className="w-4 h-4" />
                  Apply Now
                </Button>
              ) : (
                <Button variant="outline" disabled>
                  Application Not Available
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default SchemeDetail;
