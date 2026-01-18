import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  User, Clock, MapPin, Calendar, Shield, FileText,
  ChevronRight, Lightbulb, TrendingUp, AlertCircle,
  CheckCircle2, Info, Mail, Phone, Fingerprint, Home,
  ArrowRight, Target, Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';
import { mockCitizenProfile, WelfareScheme, getProfileByAadhaar } from '@/data/mockData';
import { generateEligibleSchemes, generateFutureEligibility } from '@/services/schemeRecommendationService';

const CitizenDashboard = () => {
  const navigate = useNavigate();
  const [selectedScheme, setSelectedScheme] = useState<WelfareScheme | null>(null);
  const [activeTab, setActiveTab] = useState<'eligible' | 'future'>('eligible');

  // Get profile based on Aadhaar from login, or use default
  const selectedAadhaar = sessionStorage.getItem('selectedAadhaar') || '4532';
  const profile = getProfileByAadhaar(selectedAadhaar) || mockCitizenProfile;

  // Generate schemes dynamically based on user profile (memoized for performance)
  const schemes = useMemo(() => generateEligibleSchemes(profile), [profile]);
  const futureEligibility = useMemo(() => generateFutureEligibility(profile), [profile]);

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'Address': return Home;
      case 'Mobile': return Phone;
      case 'Email': return Mail;
      case 'Biometric': return Fingerprint;
      case 'Demographic': return User;
      default: return CheckCircle2;
    }
  };

  const getInferredLifeEvent = (update: typeof profile.updateHistory[0]) => {
    if (update.details) {
      if (update.details.includes('Age milestone')) return 'Age milestone crossed';
      if (update.details.includes('Rural to Urban')) return 'Migration: Rural → Urban';
      if (update.details.includes('Urban to Rural')) return 'Migration: Urban → Rural';
      if (update.type === 'Mobile' && !profile.updateHistory.find(u => u.type === 'Mobile' && new Date(u.date) < new Date(update.date))) {
        return 'First mobile linkage';
      }
    }
    return null;
  };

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

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-accent';
    return 'text-muted-foreground';
  };

  // PDF Export Function
  const exportToPDF = async () => {
    try {
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import('jspdf'),
        import('html2canvas')
      ]);

      // Create a temporary container for PDF content
      const pdfContainer = document.createElement('div');
      pdfContainer.style.width = '210mm'; // A4 width
      pdfContainer.style.padding = '20mm';
      pdfContainer.style.backgroundColor = '#ffffff';
      pdfContainer.style.fontFamily = 'Inter, sans-serif';
      pdfContainer.style.color = '#1f2937';

      // Load mascot image for watermark
      const mascotImg = new Image();
      mascotImg.crossOrigin = 'anonymous';
      mascotImg.src = '/image.png';

      // Wait for mascot image to load (with timeout)
      await Promise.race([
        new Promise((resolve) => {
          mascotImg.onload = resolve;
          mascotImg.onerror = resolve; // Continue even if image fails
        }),
        new Promise(resolve => setTimeout(resolve, 2000)) // 2 second timeout
      ]);

      // Create PDF content HTML
      pdfContainer.innerHTML = `
        <div style="position: relative; width: 100%; min-height: 297mm;">
          <!-- Watermark Mascot -->
          <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); opacity: 0.08; z-index: 0; pointer-events: none;">
            <img src="/image.png" style="width: 400px; height: auto;" />
          </div>
          
          <!-- Content -->
          <div style="position: relative; z-index: 1;">
            <!-- Header -->
            <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #2563eb; padding-bottom: 20px;">
              <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 10px;">
                <div style="width: 50px; height: 50px; background: #2563eb; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h1 style="font-size: 28px; font-weight: bold; color: #1e40af; margin: 0;">SewaSathi</h1>
              </div>
              <p style="font-size: 16px; color: #64748b; margin: 5px 0;">Personalized Welfare Recommendations Report</p>
              <p style="font-size: 12px; color: #94a3b8; margin: 5px 0;">Generated on ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>

            <!-- User Profile Section -->
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #2563eb;">
              <h2 style="font-size: 20px; font-weight: bold; color: #1e40af; margin-bottom: 15px;">Citizen Profile</h2>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <div>
                  <p style="font-size: 12px; color: #64748b; margin: 0 0 5px 0;">Name</p>
                  <p style="font-size: 16px; font-weight: 600; color: #1f2937; margin: 0;">${profile.name}</p>
                </div>
                <div>
                  <p style="font-size: 12px; color: #64748b; margin: 0 0 5px 0;">Aadhaar</p>
                  <p style="font-size: 16px; font-weight: 600; color: #1f2937; margin: 0;">${profile.maskedAadhaar}</p>
                </div>
                <div>
                  <p style="font-size: 12px; color: #64748b; margin: 0 0 5px 0;">Age</p>
                  <p style="font-size: 16px; font-weight: 600; color: #1f2937; margin: 0;">${profile.age} years</p>
                </div>
                <div>
                  <p style="font-size: 12px; color: #64748b; margin: 0 0 5px 0;">Gender</p>
                  <p style="font-size: 16px; font-weight: 600; color: #1f2937; margin: 0;">${profile.gender}</p>
                </div>
                <div>
                  <p style="font-size: 12px; color: #64748b; margin: 0 0 5px 0;">Region</p>
                  <p style="font-size: 16px; font-weight: 600; color: #1f2937; margin: 0;">${profile.region}</p>
                </div>
                <div>
                  <p style="font-size: 12px; color: #64748b; margin: 0 0 5px 0;">Location</p>
                  <p style="font-size: 16px; font-weight: 600; color: #1f2937; margin: 0;">${profile.district}, ${profile.state}</p>
                </div>
              </div>
            </div>

            <!-- Eligible Schemes Section -->
            <div style="margin-bottom: 25px;">
              <h2 style="font-size: 22px; font-weight: bold; color: #1e40af; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">💡</span>
                Eligible Schemes (${schemes.length} Found)
              </h2>
              ${schemes.map((scheme, index) => `
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 20px; border-left: 4px solid #2563eb;">
                  <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                    <div style="flex: 1;">
                      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                        <span style="background: ${scheme.category === 'Education' ? '#dbeafe' : scheme.category === 'Healthcare' ? '#fee2e2' : scheme.category === 'Pension & Finance' ? '#fef3c7' : scheme.category === 'Social Security' ? '#d1fae5' : scheme.category === 'Housing' ? '#e9d5ff' : '#cffafe'}; color: ${scheme.category === 'Education' ? '#1e40af' : scheme.category === 'Healthcare' ? '#991b1b' : scheme.category === 'Pension & Finance' ? '#92400e' : scheme.category === 'Social Security' ? '#065f46' : scheme.category === 'Housing' ? '#6b21a8' : '#155e75'}; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">${scheme.category}</span>
                        <span style="color: ${scheme.matchScore >= 90 ? '#059669' : scheme.matchScore >= 75 ? '#f59e0b' : '#6b7280'}; font-size: 14px; font-weight: 600;">${scheme.matchScore}% Match</span>
                      </div>
                      <h3 style="font-size: 18px; font-weight: bold; color: #1f2937; margin: 0 0 8px 0;">${scheme.name}</h3>
                      <p style="font-size: 14px; color: #64748b; margin: 0 0 12px 0; line-height: 1.6;">${scheme.description}</p>
                      <div style="background: #f0fdf4; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
                        <p style="font-size: 14px; color: #059669; margin: 0; font-weight: 600;">💰 Benefit: ${scheme.benefits}</p>
                      </div>
                      <div style="margin-bottom: 12px;">
                        <p style="font-size: 13px; font-weight: 600; color: #1f2937; margin: 0 0 8px 0;">Eligibility Criteria:</p>
                        <ul style="margin: 0; padding-left: 20px; color: #475569; font-size: 13px; line-height: 1.8;">
                          ${scheme.eligibilityCriteria.map(criteria => `<li>${criteria}</li>`).join('')}
                        </ul>
                      </div>
                      ${scheme.reasoning && scheme.reasoning.length > 0 ? `
                        <div style="background: #f8fafc; padding: 12px; border-radius: 6px; margin-top: 12px;">
                          <p style="font-size: 13px; font-weight: 600; color: #1f2937; margin: 0 0 8px 0;">Why this recommendation?</p>
                          <ul style="margin: 0; padding-left: 20px; color: #64748b; font-size: 12px; line-height: 1.8;">
                            ${scheme.reasoning.map(reason => `<li>${reason}</li>`).join('')}
                          </ul>
                        </div>
                      ` : ''}
                      <p style="font-size: 12px; color: #94a3b8; margin: 15px 0 0 0; padding-top: 12px; border-top: 1px solid #e2e8f0;">Ministry: ${scheme.ministry}</p>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Future Eligibility Section -->
            ${futureEligibility.length > 0 ? `
              <div style="margin-bottom: 25px;">
                <h2 style="font-size: 22px; font-weight: bold; color: #1e40af; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                  <span style="font-size: 24px;">🎯</span>
                  Future Eligibility Predictions
                </h2>
                ${futureEligibility.map((prediction, index) => `
                  <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 8px; padding: 18px; margin-bottom: 15px; border-left: 4px solid #f59e0b;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                      <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                          <h3 style="font-size: 16px; font-weight: bold; color: #1f2937; margin: 0;">${prediction.schemeName}</h3>
                          <span style="background: #fef3c7; color: #92400e; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 600;">${prediction.estimatedTimeframe}</span>
                        </div>
                        <p style="font-size: 13px; color: #64748b; margin: 0 0 10px 0;">Confidence: <span style="font-weight: 600; color: #1f2937;">${prediction.confidenceScore}%</span></p>
                        <div style="background: #ffffff; padding: 10px; border-radius: 6px; margin-top: 10px;">
                          <p style="font-size: 12px; font-weight: 600; color: #1f2937; margin: 0 0 8px 0;">Why this prediction?</p>
                          <ul style="margin: 0; padding-left: 18px; color: #475569; font-size: 12px; line-height: 1.8;">
                            ${prediction.reasoning.map(reason => `<li>${reason}</li>`).join('')}
                          </ul>
                        </div>
                        ${prediction.triggerFactors && prediction.triggerFactors.length > 0 ? `
                          <div style="margin-top: 10px;">
                            <p style="font-size: 12px; font-weight: 600; color: #64748b; margin: 0 0 6px 0;">Key Factors:</p>
                            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                              ${prediction.triggerFactors.map(factor => `<span style="background: #f1f5f9; color: #475569; padding: 4px 8px; border-radius: 6px; font-size: 11px;">${factor}</span>`).join('')}
                            </div>
                          </div>
                        ` : ''}
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- Footer -->
            <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #e2e8f0; text-align: center;">
              <p style="font-size: 11px; color: #94a3b8; margin: 5px 0;">This is a computer-generated report based on Aadhaar enrollment and update patterns.</p>
              <p style="font-size: 11px; color: #94a3b8; margin: 5px 0;">For official scheme applications, please visit the respective ministry portals.</p>
              <p style="font-size: 10px; color: #cbd5e1; margin: 10px 0 0 0;">© ${new Date().getFullYear()} SewaSathi - UIDAI Predictive Social Service Engine</p>
            </div>
          </div>
        </div>
      `;

      // Append to body temporarily
      document.body.appendChild(pdfContainer);

      // Wait for images to load
      await new Promise(resolve => setTimeout(resolve, 500));

      // Convert to canvas
      const canvas = await html2canvas(pdfContainer, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: pdfContainer.scrollWidth,
        height: pdfContainer.scrollHeight,
      });

      // Remove temporary container
      document.body.removeChild(pdfContainer);

      // Create PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgData = canvas.toDataURL('image/png');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add watermark to each page
      const addWatermark = () => {
        if (mascotImg.complete && mascotImg.naturalWidth > 0) {
          const watermarkSize = 80;
          const watermarkX = pdfWidth - watermarkSize - 10;
          const watermarkY = pdfHeight - watermarkSize - 10;
          pdf.setGState(pdf.GState({ opacity: 0.1 }));
          pdf.addImage(mascotImg.src, 'PNG', watermarkX, watermarkY, watermarkSize, watermarkSize);
          pdf.setGState(pdf.GState({ opacity: 1.0 }));
        }
      };

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      addWatermark();
      heightLeft -= pdfHeight;

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        addWatermark();
        heightLeft -= pdfHeight;
      }

      // Save PDF
      const fileName = `SewaSathi-Eligible-Schemes-${profile.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <GovHeader isLoggedIn userType="citizen" onLogout={() => window.location.href = '/'} />

      <main className="flex-1 py-4 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Banner - Refined Design */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-6 sm:p-8 mb-8 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black mb-2 text-white">
                  Namaste, {profile.name}!
                </h1>
                <p className="text-blue-100 text-base sm:text-lg">
                  Your personalized welfare recommendations are ready
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20 text-center sm:text-left">
                  <p className="text-blue-100 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Aadhaar</p>
                  <p className="text-white font-mono font-black text-sm sm:text-base">{profile.maskedAadhaar}</p>
                </div>
                <Button
                  onClick={exportToPDF}
                  className="bg-white text-blue-900 hover:bg-blue-50 font-bold shadow-lg gap-2 h-12 sm:h-auto"
                >
                  <Download className="w-4 h-4" />
                  Export PDF
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Tab Toggle Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          >
            <button
              onClick={() => setActiveTab('eligible')}
              className={`w-full sm:w-auto flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-black text-base sm:text-lg transition-all ${activeTab === 'eligible'
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-xl scale-105'
                : 'bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-200'
                }`}
            >
              <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Eligible Schemes</span>
              <Badge className={`${activeTab === 'eligible'
                ? 'bg-white/20 text-white'
                : 'bg-green-500 text-white'
                }`}>
                {schemes.length}
              </Badge>
            </button>

            <button
              onClick={() => setActiveTab('future')}
              className={`w-full sm:w-auto flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-black text-base sm:text-lg transition-all ${activeTab === 'future'
                ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-xl scale-105'
                : 'bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-200'
                }`}
            >
              <Target className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Future Eligibility</span>
              <Badge className={`${activeTab === 'future'
                ? 'bg-white/20 text-white'
                : 'bg-purple-500 text-white'
                }`}>
                {futureEligibility.length}
              </Badge>
            </button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-1 lg:gap-2">
            {/* Left Column - Profile & History */}
            <div className="lg:col-span-1 space-y-2 lg:space-y-3">
              {/* Profile Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="gov-card p-6"
              >
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-accent" />
                  Demographic Snapshot
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Age</span>
                    <span className="font-medium">{profile.age} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gender</span>
                    <span className="font-medium">{profile.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Region</span>
                    <Badge variant="secondary">{profile.region}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">State</span>
                    <span className="font-medium">{profile.state}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">District</span>
                    <span className="font-medium">{profile.district}</span>
                  </div>
                </div>
              </motion.div>

              {/* Visual Aadhaar Update Timeline */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="gov-card p-6"
              >
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-accent" />
                  Aadhaar Update Timeline
                </h2>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

                  <div className="space-y-6">
                    {profile.updateHistory.map((update, index) => {
                      const UpdateIcon = getUpdateIcon(update.type);
                      const lifeEvent = getInferredLifeEvent(update);
                      const isFirst = index === 0;
                      const isLast = index === profile.updateHistory.length - 1;

                      return (
                        <div key={index} className="relative pl-12">
                          {/* Timeline dot */}
                          <div className={`absolute left-0 top-1 w-8 h-8 rounded-full border-4 border-background flex items-center justify-center ${isFirst ? 'bg-primary' : isLast ? 'bg-success' : 'bg-accent'
                            }`}>
                            <UpdateIcon className="w-4 h-4 text-background" />
                          </div>

                          {/* Content */}
                          <div className="pb-2">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div className="flex-1">
                                <p className="text-sm font-semibold text-foreground">
                                  {update.type} Update
                                </p>
                                {lifeEvent && (
                                  <Badge variant="secondary" className="mt-1 text-xs bg-accent/20 text-accent border-accent/30">
                                    {lifeEvent}
                                  </Badge>
                                )}
                                {update.details && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {update.details}
                                  </p>
                                )}
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {update.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{update.date}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Enrollment Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="gov-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Enrolled Since</p>
                    <p className="font-semibold">{profile.enrollmentDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Last Updated</p>
                    <p className="font-semibold">{profile.lastUpdated}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Recommendations */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                {activeTab === 'eligible' ? (
                  /* Eligible Schemes Section */
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
                        <Lightbulb className="w-6 h-6 text-accent" />
                        Eligible Schemes
                      </h2>
                      <Badge className="bg-success text-success-foreground">
                        {schemes.length} Found
                      </Badge>
                    </div>

                    {/* Recommendations List */}
                    <div className="space-y-4">
                      {schemes.map((scheme, index) => (
                        <motion.div
                          key={scheme.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                          className="scheme-card hover:shadow-md transition-shadow"
                        >
                          <div className="flex flex-col gap-4">
                            {/* Header */}
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge className={getCategoryColor(scheme.category)}>
                                    {scheme.category}
                                  </Badge>
                                  <span className={`text-sm font-semibold ${getMatchScoreColor(scheme.matchScore)}`}>
                                    {scheme.matchScore}% Match
                                  </span>
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-1">
                                  {scheme.name}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                  {scheme.description}
                                </p>
                              </div>
                              <div className="hidden sm:block">
                                <Progress value={scheme.matchScore} className="w-20 h-2" />
                              </div>
                            </div>

                            {/* Benefits */}
                            <div className="flex items-center gap-2 text-sm">
                              <TrendingUp className="w-4 h-4 text-success" />
                              <span className="text-foreground font-medium">
                                Benefit: {scheme.benefits}
                              </span>
                            </div>

                            {/* Explainable AI Section */}
                            <Accordion type="single" collapsible className="w-full">
                              <AccordionItem value={`reasoning-${scheme.id}`} className="border-0">
                                <AccordionTrigger className="py-2 text-sm text-accent hover:text-accent/80">
                                  <span className="flex items-center gap-2">
                                    <Info className="w-4 h-4" />
                                    Why this recommendation?
                                  </span>
                                </AccordionTrigger>
                                <AccordionContent>
                                  <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                                    {scheme.reasoning.map((reason, idx) => (
                                      <div key={idx} className="flex items-start gap-2 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">{reason}</span>
                                      </div>
                                    ))}
                                  </div>
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>

                            {/* Actions */}
                            <div className="flex items-center justify-between pt-2 border-t border-border">
                              <span className="text-xs text-muted-foreground">
                                {scheme.ministry}
                              </span>
                              <Button
                                size="sm"
                                variant="outline"
                                className="gap-1"
                                onClick={() => navigate(`/citizen/scheme/${scheme.id}`)}
                              >
                                View Details
                                <ChevronRight className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Future Eligibility Section */
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <Target className="w-6 h-6 text-accent" />
                      <h2 className="text-xl font-display font-bold text-foreground">
                        Future Eligibility
                      </h2>
                    </div>

                    {futureEligibility.length > 0 ? (
                      <div className="space-y-4">
                        {futureEligibility.map((prediction, index) => (
                          <motion.div
                            key={prediction.schemeId}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + index * 0.1 }}
                            className="gov-card p-5 border-l-4 border-l-accent"
                          >
                            <div className="flex items-start justify-between gap-4 mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="font-semibold text-foreground text-base">
                                    {prediction.schemeName}
                                  </h3>
                                  <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/30 text-xs">
                                    {prediction.estimatedTimeframe}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">
                                  Confidence: <span className="font-semibold text-foreground">{prediction.confidenceScore}%</span>
                                </p>
                                <Progress value={prediction.confidenceScore} className="h-2 mb-3" />
                              </div>
                            </div>

                            {/* Reasoning */}
                            <div className="space-y-2 mb-3">
                              <p className="text-xs font-semibold text-muted-foreground">Why this prediction?</p>
                              <ul className="space-y-1">
                                {prediction.reasoning.map((reason, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-sm">
                                    <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                                    <span className="text-muted-foreground">{reason}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Trigger Factors */}
                            {prediction.triggerFactors.length > 0 && (
                              <div className="pt-3 border-t border-border">
                                <p className="text-xs font-semibold text-muted-foreground mb-2">Key Factors:</p>
                                <div className="flex flex-wrap gap-2">
                                  {prediction.triggerFactors.map((factor, idx) => (
                                    <Badge key={idx} variant="outline" className="text-xs">
                                      {factor}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="gov-card p-6 text-center">
                        <Target className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                        <p className="text-sm text-muted-foreground">
                          No future eligibility predictions available at this time.
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          All eligible schemes are currently displayed in the recommendations.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CitizenDashboard;
