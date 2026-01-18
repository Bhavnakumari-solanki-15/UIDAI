import { motion } from 'framer-motion';
import { useState } from 'react';
import { Shield } from 'lucide-react';

interface MascotProps {
  side: 'left' | 'right';
  isLoggedIn?: boolean;
  className?: string;
}

/**
 * Aadhaar Mascot Component
 * Decorative illustration for trust and friendliness
 * 
 * @param side - 'left' or 'right' for positioning
 * @param isLoggedIn - Optional: fade slightly on successful login
 * @param className - Additional CSS classes
 */
export const Mascot = ({ side, isLoggedIn = false, className = '' }: MascotProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // Aadhaar mascot image URL
  const mascotImageUrl = '/image.png'; // Aadhaar mascot image from public folder
  
  // Floating animation - very slow and professional
  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  // Wave animation for right side (mirrored)
  const waveAnimation = side === 'right' 
    ? {
        rotate: [0, 2, 0, -2, 0],
        transition: {
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }
    : {};

  // Scale animation on successful login (subtle welcome pose)
  const welcomeAnimation = isLoggedIn
    ? {
        scale: [1, 1.05, 1],
        transition: {
          duration: 0.6,
          ease: 'easeOut',
        },
      }
    : {};

  return (
    <motion.div
      className={`flex items-center justify-center ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: isLoggedIn ? 0.7 : 1,
        ...welcomeAnimation,
      }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="relative"
        animate={{
          ...floatingAnimation,
          ...waveAnimation,
        }}
        style={{
          transformOrigin: 'center bottom',
        }}
      >
        {/* Fallback: If image doesn't load, show a styled placeholder */}
        {(!imageLoaded || imageError) && (
          <div 
            className="w-80 h-96 md:w-96 md:h-[500px] lg:w-[400px] lg:h-[600px] bg-gradient-to-br from-primary/10 via-accent/5 to-success/10 rounded-2xl flex items-center justify-center border-2 border-dashed border-primary/20"
            style={{
              minWidth: '320px',
              minHeight: '384px',
            }}
          >
            <div className="text-center p-4">
              {/* Aadhaar-inspired placeholder icon */}
              <div className="w-40 h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-3 flex items-center justify-center shadow-lg">
                <Shield className="w-20 h-20 text-primary/50" />
              </div>
              <p className="text-base font-medium text-muted-foreground">Aadhaar Mascot</p>
              <p className="text-sm text-muted-foreground/70 mt-1">Trust & Security</p>
            </div>
          </div>
        )}
        
        {/* Actual mascot image - Large size for proper coverage */}
        <img
          src={mascotImageUrl}
          alt=""
          className={`w-80 h-auto md:w-96 md:h-auto lg:w-[400px] lg:h-auto object-contain transition-opacity duration-300 ${imageLoaded && !imageError ? 'opacity-100' : 'opacity-0 absolute'}`}
          style={{
            maxWidth: '400px',
            transform: side === 'right' ? 'scaleX(-1)' : 'none',
            transformOrigin: 'center',
          }}
          onLoad={() => {
            setImageLoaded(true);
            setImageError(false);
          }}
          onError={() => {
            setImageError(true);
            setImageLoaded(false);
          }}
        />
      </motion.div>
    </motion.div>
  );
};

/**
 * Left-side mascot component
 */
export const MascotLeft = ({ isLoggedIn, className }: Omit<MascotProps, 'side'>) => (
  <Mascot side="left" isLoggedIn={isLoggedIn} className={className} />
);

/**
 * Right-side mascot component (mirrored)
 */
export const MascotRight = ({ isLoggedIn, className }: Omit<MascotProps, 'side'>) => (
  <Mascot side="right" isLoggedIn={isLoggedIn} className={className} />
);
