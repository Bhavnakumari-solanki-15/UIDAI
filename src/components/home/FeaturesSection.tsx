import { motion } from 'framer-motion';

import {
  User, BarChart3, Brain, Shield, Target, TrendingUp,
  LogIn, FileText, Download, Eye, Lock, Database,
  CheckCircle2, ArrowRight, Building2
} from 'lucide-react';

const FeaturesSection = () => {
  const citizenSteps = [
    {
      step: '01',
      title: 'Login with Aadhaar',
      description: 'Enter your 12-digit Aadhaar number and provide consent for data analysis. Receive OTP on your registered mobile number for secure authentication.',
      icon: LogIn,
    },
    {
      step: '02',
      title: 'View Recommendations',
      description: 'Access your personalized dashboard showing eligible welfare schemes based on your profile, age, location, and life events with match scores.',
      icon: Eye,
    },
    {
      step: '03',
      title: 'Check Future Eligibility',
      description: 'See predictions for schemes you\'ll become eligible for in the future, such as senior citizen benefits when you turn 60 or student schemes.',
      icon: Target,
    },
    {
      step: '04',
      title: 'Export PDF Report',
      description: 'Download a comprehensive PDF report of all your eligible schemes with application details, eligibility explanations, and next steps.',
      icon: Download,
    },
  ];

  const governmentSteps = [
    {
      step: '01',
      title: 'Admin Login',
      description: 'Access the government portal using your admin credentials to view analytics and administrative dashboards with role-based access control.',
      icon: LogIn,
    },
    {
      step: '02',
      title: 'View Analytics',
      description: 'Monitor real-time KPIs including total enrollments, active schemes, accuracy rates, and enrollment trends across states and districts.',
      icon: BarChart3,
    },
    {
      step: '03',
      title: 'Analyze Patterns',
      description: 'Explore demographic distributions, state-wise enrollment data, age group patterns, and scheme performance metrics with interactive charts.',
      icon: Brain,
    },
    {
      step: '04',
      title: 'Export Reports',
      description: 'Download comprehensive analytics reports for policy planning, resource allocation, and scheme optimization in multiple formats.',
      icon: FileText,
    },
  ];

  const trustIndicators = [
    {
      icon: Lock,
      text: 'Privacy-first',
      subtext: 'No biometric storage',
    },
    {
      icon: Database,
      text: 'Built on anonymized',
      subtext: 'Aadhaar data',
    },
    {
      icon: Shield,
      text: 'WCAG Compliant',
      subtext: 'Accessible to all',
    },
  ];

  return (
    <section className="py-20 bg-[#F8FAFC] relative overflow-hidden">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F8FAFC] to-white opacity-50" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">


        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[44px] md:text-[48px] font-bold text-[#0F172A] mb-4 leading-[1.2] tracking-tight">
            How SewaSathi Works
          </h2>
          <p className="text-[16px] text-[#64748B] max-w-3xl mx-auto leading-[1.6] font-normal">
            A comprehensive predictive social service engine that analyzes Aadhaar patterns to recommend eligible welfare schemes and provide actionable insights for citizens and administrators
          </p>
        </motion.div>

        {/* Two Column Layout: Citizens and Government */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Citizens Section with Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[16px] p-8 shadow-sm border border-[#E2E8F0] hover:shadow-md transition-all duration-200"
          >
            {/* Section Badge */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-[12px] bg-gradient-to-br from-[#0B3C5D] to-[#1E40AF] flex items-center justify-center shadow-sm">
                <User className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-[#0B3C5D]/10 text-[#0B3C5D] text-[12px] font-semibold mb-2">
                  Citizen Flow
                </div>
                <h3 className="text-[32px] font-bold text-[#0F172A] leading-tight">For Citizens</h3>
                <p className="text-[14px] text-[#64748B] mt-1">Get personalized scheme recommendations</p>
              </div>
            </div>

            {/* Timeline Steps */}
            <div className="relative pl-8">
              {/* Vertical Progress Line */}
              <div className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0B3C5D] via-[#3B82F6] to-[#0B3C5D] opacity-20" />

              <div className="space-y-8">
                {citizenSteps.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative group"
                  >
                    {/* Step Connector Dot */}
                    <div className="absolute -left-[31px] top-2 w-4 h-4 rounded-full bg-white border-2 border-[#0B3C5D] z-10 group-hover:scale-125 transition-transform duration-200" />

                    {/* Step Card */}
                    <div className="bg-[#F8FAFC] rounded-[12px] p-6 border border-[#E2E8F0] hover:border-[#0B3C5D]/30 hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-[10px] bg-gradient-to-br from-[#0B3C5D] to-[#1E40AF] flex items-center justify-center shadow-sm">
                          <item.icon className="w-5 h-5 text-white" strokeWidth={2} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-[12px] font-bold text-[#0B3C5D] bg-[#0B3C5D]/10 px-2 py-1 rounded">
                              {item.step}
                            </span>
                            <h4 className="text-[18px] font-semibold text-[#0F172A] leading-tight">
                              {item.title}
                            </h4>
                          </div>
                          <p className="text-[14px] text-[#64748B] leading-[1.6] mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Government Section with Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[16px] p-8 shadow-sm border border-[#E2E8F0] hover:shadow-md transition-all duration-200"
          >
            {/* Section Badge */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-[12px] bg-gradient-to-br from-[#3B82F6] to-[#2563EB] flex items-center justify-center shadow-sm">
                <Building2 className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-[#3B82F6]/10 text-[#3B82F6] text-[12px] font-semibold mb-2">
                  Government Analytics Flow
                </div>
                <h3 className="text-[32px] font-bold text-[#0F172A] leading-tight">For Government</h3>
                <p className="text-[14px] text-[#64748B] mt-1">Access analytics and insights</p>
              </div>
            </div>

            {/* Timeline Steps */}
            <div className="relative pl-8">
              {/* Vertical Progress Line */}
              <div className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#3B82F6] via-[#60A5FA] to-[#3B82F6] opacity-20" />

              <div className="space-y-8">
                {governmentSteps.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative group"
                  >
                    {/* Step Connector Dot */}
                    <div className="absolute -left-[31px] top-2 w-4 h-4 rounded-full bg-white border-2 border-[#3B82F6] z-10 group-hover:scale-125 transition-transform duration-200" />

                    {/* Step Card */}
                    <div className="bg-[#F8FAFC] rounded-[12px] p-6 border border-[#E2E8F0] hover:border-[#3B82F6]/30 hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-[10px] bg-gradient-to-br from-[#3B82F6] to-[#2563EB] flex items-center justify-center shadow-sm">
                          <item.icon className="w-5 h-5 text-white" strokeWidth={2} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-[12px] font-bold text-[#3B82F6] bg-[#3B82F6]/10 px-2 py-1 rounded">
                              {item.step}
                            </span>
                            <h4 className="text-[18px] font-semibold text-[#0F172A] leading-tight">
                              {item.title}
                            </h4>
                          </div>
                          <p className="text-[14px] text-[#64748B] leading-[1.6] mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Indicators */}



      </div>
    </section>
  );
};

export default FeaturesSection;
