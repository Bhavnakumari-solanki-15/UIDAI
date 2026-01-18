import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { ArrowRight, Check, Shield, Database, Lock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useKPIData } from '@/hooks/useKPIData';
import { formatCrore } from '@/services/kpiService';

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span ref={ref} className="counter-value">
      {displayValue.toLocaleString()}{suffix}
    </span>
  );
};

// Floating Particle Component
const FloatingParticle = ({ delay, size, x, y }: { delay: number; size: number; x: number; y: number }) => (
  <motion.div
    className="absolute rounded-full bg-accent/20"
    style={{ width: size, height: size, left: `${x}%`, top: `${y}%` }}
    animate={{
      y: [0, -30, 0],
      opacity: [0.3, 0.7, 0.3],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

const HeroSection = () => {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { data: kpiData, isLoading: kpiLoading } = useKPIData();

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const trustBadges = [
    { icon: Shield, label: 'WCAG Compliant' },
    { icon: Database, label: 'Data Secure' },
    { icon: Lock, label: 'Privacy First' },
  ];

  // Use real data from Supabase or fallback to defaults
  const stats = [
    {
      value: kpiData?.totalEnrollment || 2500000,
      suffix: '',
      label: 'Total Enrollment',
      formatted: undefined,
    },
    {
      value: kpiData?.activeSchemes || 156,
      suffix: '',
      label: 'Active Schemes',
      formatted: undefined,
    },
    {
      value: kpiData?.statesCovered || 0,
      suffix: '',
      label: 'States Covered',
      formatted: undefined,
    },
  ];

  const particles = Array.from({ length: 8 }, (_, i) => ({
    delay: i * 0.5,
    size: Math.random() * 20 + 10,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <section
      className="relative gradient-hero pt-6 pb-20 lg:pt-10 lg:pb-28 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Pattern */}
      <div className="hero-pattern" />

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Gradient Orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(24 100% 50% / 0.3) 0%, transparent 70%)',
          left: `${mousePosition.x * 20}%`,
          top: `${mousePosition.y * 20}%`,
        }}
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute right-0 bottom-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(217 71% 22% / 0.4) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1.1, 1, 1.1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="container-gov relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="w-2.5 h-2.5 rounded-full bg-accent"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-semibold text-foreground">
                UIDAI Initiative
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-2 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Unlocking Societal Trends.
            </motion.h1>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight gradient-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Empowering Citizens.
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-lg text-muted-foreground mb-10 max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Aadhaar-based social service recommendation engine that analyzes enrolment and update patterns to predict eligible welfare schemes.
              <span className="text-accent font-semibold"> Data-driven insights for citizens and administrators.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                onClick={() => navigate('/citizen/login')}
              >
                Citizen Login
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base px-8 py-6 rounded-xl border-2 hover:bg-secondary transition-all duration-300 hover:-translate-y-1"
                onClick={() => navigate('/government/login')}
              >
                Government Dashboard
                <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>

          </motion.div>

          {/* Right Content - Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Logos Above Card */}
            <motion.div
              className="flex items-center justify-center -space-x-1 mb-12 lg:mb-16 -mt-8 lg:-mt-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.img
                src="/bharat.png"
                alt="Government of India"
                className="h-32 md:h-44 lg:h-56 xl:h-64 w-auto object-contain drop-shadow-2xl z-10"
                whileHover={{ scale: 1.05, zIndex: 50 }}
                transition={{ duration: 0.3 }}
              />
              <motion.img
                src="/sewasathi-logo-removebg-preview.png"
                alt="SewaSathi Logo"
                className="h-32 md:h-44 lg:h-56 xl:h-64 w-auto object-contain drop-shadow-2xl z-20"
                whileHover={{ scale: 1.05, zIndex: 50 }}
                transition={{ duration: 0.3 }}
              />
              <motion.img
                src="/aadhar.png"
                alt="Aadhaar Logo"
                className="h-20 md:h-28 lg:h-36 xl:h-44 w-auto object-contain drop-shadow-2xl z-10 ml-4"
                whileHover={{ scale: 1.05, zIndex: 50 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            <motion.div
              className="glass-card p-3 overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 p-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.15 }}
                    className="text-center group"
                  >
                    {kpiLoading ? (
                      <div className="text-2xl md:text-3xl font-display font-bold mb-1 text-muted-foreground">
                        ...
                      </div>
                    ) : (
                      <>
                        <div className="text-2xl md:text-3xl font-display font-bold mb-1">
                          {stat.formatted ? (
                            <>
                              <div className="text-[#0F172A]">
                                {stat.value.toLocaleString('en-IN')}
                                {stat.suffix}
                              </div>
                              <div className="text-xs md:text-sm font-normal text-[#64748B] mt-0.5">
                                {stat.formatted}
                              </div>
                            </>
                          ) : (
                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                          )}
                        </div>
                        <div className="text-xs font-medium text-[#475569] group-hover:text-accent transition-colors">
                          {stat.label}
                        </div>
                      </>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              className="absolute -z-10 -top-8 -right-8 w-80 h-80 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, hsl(24 100% 50% / 0.15) 0%, transparent 70%)' }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div
              className="absolute -z-10 -bottom-8 -left-8 w-64 h-64 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, hsl(217 71% 22% / 0.15) 0%, transparent 70%)' }}
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
