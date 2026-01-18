import { motion } from 'framer-motion';
import { RefreshCw, Brain, Bell, ArrowDown, Zap } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      number: '01',
      icon: RefreshCw,
      title: 'Aadhaar Updates Tracked',
      description: 'Address changes, age milestones, demographic updates, and mobile/email changes are securely analyzed using consent-based architecture.',
      gradient: 'from-primary to-primary/60',
    },
    {
      number: '02',
      icon: Brain,
      title: 'AI Prediction Engine',
      description: 'Machine learning models identify eligible schemes based on your profile patterns and life events with explainable outputs.',
      gradient: 'from-accent to-accent/60',
    },
    {
      number: '03',
      icon: Bell,
      title: 'Personalized Recommendations',
      description: 'Receive timely notifications for schemes you\'re eligible for with clear next steps and application guidance.',
      gradient: 'from-success to-success/60',
    },
  ];

  return (
    <section className="py-24 section-gradient relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(24 100% 50%) 0%, transparent 70%)' }}
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(217 71% 22%) 0%, transparent 70%)' }}
        animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container-gov relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="w-4 h-4" />
            Simple 3-Step Process
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Intelligent analysis of Aadhaar patterns to predict and recommend eligible welfare schemes
          </p>
        </motion.div>

        {/* Steps - Vertical Timeline on Mobile, Horizontal on Desktop */}
        <div className="relative">
          {/* Desktop Connection Line */}
          <div className="hidden lg:block absolute top-32 left-[16%] right-[16%] h-1 bg-gradient-to-r from-primary via-accent to-success rounded-full" />
          
          {/* Animated Dot on Line */}
          <motion.div
            className="hidden lg:block absolute top-[124px] w-4 h-4 rounded-full bg-accent shadow-lg"
            style={{ boxShadow: '0 0 20px hsl(24 100% 50%)' }}
            animate={{ left: ['16%', '50%', '84%', '50%', '16%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                {/* Mobile Arrow */}
                {index < steps.length - 1 && (
                  <motion.div 
                    className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowDown className="w-6 h-6 text-accent" />
                  </motion.div>
                )}

                <div className="flex flex-col items-center text-center group">
                  {/* Step Number with Ring */}
                  <motion.div 
                    className="relative mb-8"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-xl`}>
                      <span className="text-2xl font-display font-bold text-white">
                        {step.number}
                      </span>
                    </div>
                    {/* Animated Ring */}
                    <motion.div 
                      className={`absolute -inset-2 rounded-2xl border-2 border-dashed opacity-50`}
                      style={{ borderColor: `hsl(var(--${index === 0 ? 'primary' : index === 1 ? 'accent' : 'success'}))` }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    />
                  </motion.div>

                  {/* Icon */}
                  <motion.div 
                    className={`icon-container mb-6 bg-gradient-to-br ${step.gradient} text-white shadow-lg`}
                    whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <step.icon className="w-6 h-6" />
                  </motion.div>

                  {/* Content Card */}
                  <motion.div 
                    className="gov-card p-6 w-full"
                    whileHover={{ y: -5 }}
                  >
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
