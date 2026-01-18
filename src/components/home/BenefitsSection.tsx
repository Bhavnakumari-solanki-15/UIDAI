import { motion } from 'framer-motion';
import { Users, Building2, Target, TrendingUp, Clock, Shield, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const BenefitsSection = () => {
  const navigate = useNavigate();

  const citizenBenefits = [
    {
      icon: Target,
      title: 'Proactive Discovery',
      description: 'No more searching - schemes find you automatically based on your eligibility',
      stat: '95%',
      statLabel: 'Match Rate',
    },
    {
      icon: TrendingUp,
      title: 'Life Event Alerts',
      description: 'Timely notifications as you become eligible for new schemes',
      stat: '24hr',
      statLabel: 'Response Time',
    },
    {
      icon: Clock,
      title: 'Faster Processing',
      description: 'Pre-verified eligibility speeds up your application process',
      stat: '3x',
      statLabel: 'Faster Approval',
    },
  ];

  const governmentBenefits = [
    {
      icon: Users,
      title: 'Better Targeting',
      description: 'Reach eligible citizens who might otherwise miss benefits',
      stat: '40%',
      statLabel: 'Better Reach',
    },
    {
      icon: TrendingUp,
      title: 'Demand Prediction',
      description: 'Forecast scheme utilization for better resource planning',
      stat: '89%',
      statLabel: 'Accuracy',
    },
    {
      icon: Shield,
      title: 'Reduced Fraud',
      description: 'Aadhaar-verified recommendations ensure authenticity',
      stat: '60%',
      statLabel: 'Fraud Reduction',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container-gov">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-success/10 text-success text-sm font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Win-Win Solution
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Benefits for Everyone
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Bridging the gap between welfare schemes and eligible beneficiaries with AI-powered precision
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Citizens Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative gov-card p-8 lg:p-10 border-t-4 border-t-accent">
              <div className="flex items-center gap-4 mb-8">
                <motion.div 
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                >
                  <Users className="w-8 h-8 text-white" />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    For Citizens
                  </h3>
                  <p className="text-muted-foreground">Discover benefits you deserve</p>
                </div>
              </div>

              <motion.div 
                className="space-y-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {citizenBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    variants={itemVariants}
                    className="flex gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-colors group/item"
                  >
                    <div className="icon-container-accent flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <benefit.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">
                            {benefit.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {benefit.description}
                          </p>
                        </div>
                        <div className="text-right ml-4">
                          <span className="text-xl font-bold text-accent">{benefit.stat}</span>
                          <p className="text-xs text-muted-foreground">{benefit.statLabel}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="mt-8"
                whileHover={{ x: 5 }}
              >
                <Button 
                  className="w-full bg-accent hover:bg-accent/90 text-white gap-2 py-6 text-base rounded-xl"
                  onClick={() => navigate('/citizen/login')}
                >
                  Check Your Eligibility
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Government Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative gov-card p-8 lg:p-10 border-t-4 border-t-primary">
              <div className="flex items-center gap-4 mb-8">
                <motion.div 
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                >
                  <Building2 className="w-8 h-8 text-white" />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    For Government
                  </h3>
                  <p className="text-muted-foreground">Optimize welfare delivery</p>
                </div>
              </div>

              <motion.div 
                className="space-y-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {governmentBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    variants={itemVariants}
                    className="flex gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-colors group/item"
                  >
                    <div className="icon-container-primary flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <benefit.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">
                            {benefit.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {benefit.description}
                          </p>
                        </div>
                        <div className="text-right ml-4">
                          <span className="text-xl font-bold text-primary">{benefit.stat}</span>
                          <p className="text-xs text-muted-foreground">{benefit.statLabel}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="mt-8"
                whileHover={{ x: 5 }}
              >
                <Button 
                  variant="outline"
                  className="w-full gap-2 py-6 text-base rounded-xl border-2 hover:bg-primary hover:text-white"
                  onClick={() => navigate('/government/login')}
                >
                  Access Admin Dashboard
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
