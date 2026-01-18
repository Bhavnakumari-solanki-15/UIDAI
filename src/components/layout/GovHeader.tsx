import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Shield, User, LogOut, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface GovHeaderProps {
  isLoggedIn?: boolean;
  userType?: 'citizen' | 'government';
  onLogout?: () => void;
}

const GovHeader = ({ isLoggedIn = false, userType, onLogout }: GovHeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems: Array<{ label: string; path: string }> = [];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Tricolor Stripe */}
      <div className="gov-stripe" />

      {/* Top Bar */}
      <motion.div
        className="bg-primary text-primary-foreground py-2"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container-gov flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <img
                src="/bharat.jpg"
                alt="Bharat Logo"
                className="w-6 h-6 object-contain"
              />
              Government of India Initiative
            </span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="hidden sm:inline opacity-80">भारत सरकार पहल</span>
          </div>
        </div>
      </motion.div>

      {/* Main Header */}
      <motion.div
        className="bg-card/95 backdrop-blur-lg border-b border-border/50 shadow-sm"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <div className="container-gov py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
              <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow overflow-hidden p-1 bg-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src="/sewasathi-logo-removebg-preview.png"
                  alt="SewaSathi Logo"
                  className="w-full h-full object-contain"
                />
              </motion.div>
              <div>
                <h1 className="text-lg font-display font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                  SewaSathi
                </h1>
                <p className="text-xs text-muted-foreground">
                  Predictive Social Service Engine | UIDAI
                </p>
              </div>
            </Link>

            {/* Desktop Navigation - Centered */}
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
                >
                  <span className={isActive(item.path) ? 'text-primary' : 'text-foreground hover:text-primary'}>
                    {item.label}
                  </span>
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {isLoggedIn && userType ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2 rounded-xl">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <span className="hidden sm:inline font-medium">
                        {userType === 'citizen' ? 'Citizen' : 'Admin'}
                      </span>
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="rounded-xl">
                    <DropdownMenuItem onClick={() => navigate(userType === 'citizen' ? '/citizen/dashboard' : '/government/dashboard')}>
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onLogout} className="text-destructive">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => navigate('/citizen/login')}
                    className="rounded-xl"
                  >
                    Citizen Login
                  </Button>
                  <Button
                    onClick={() => navigate('/government/login')}
                    className="rounded-xl bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all"
                  >
                    Gov Portal
                  </Button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="lg:hidden border-t border-border overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <nav className="container-gov py-4 flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      className={`block px-4 py-3 text-sm font-medium rounded-xl ${isActive(item.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-secondary'
                        }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                  <Button variant="outline" className="rounded-xl" onClick={() => { navigate('/citizen/login'); setMobileMenuOpen(false); }}>
                    Citizen Login
                  </Button>
                  <Button className="rounded-xl" onClick={() => { navigate('/government/login'); setMobileMenuOpen(false); }}>
                    Government Portal
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

export default GovHeader;
