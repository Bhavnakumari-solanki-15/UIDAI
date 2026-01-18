import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';

const GovFooter = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': [
      { label: 'Home', path: '/' },
      { label: 'Citizen Services', path: '/citizen' },
      { label: 'Government Portal', path: '/government' },
    ],
    'Legal & Privacy': [
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms of Use', path: '/privacy#terms' },
      { label: 'Aadhaar Act Compliance', path: '/privacy#aadhaar-act' },
      { label: 'DPDP Act Alignment', path: '/privacy#dpdp' },
    ],
    'External Links': [
      { label: 'UIDAI Official', url: 'https://uidai.gov.in', external: true },
      { label: 'India.gov.in', url: 'https://india.gov.in', external: true },
      { label: 'MyGov', url: 'https://mygov.in', external: true },
      { label: 'Digital India', url: 'https://digitalindia.gov.in', external: true },
    ],
  };

  return (
    <footer className="bg-gradient-to-b from-primary to-primary/95 text-primary-foreground relative overflow-hidden">
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      {/* Main Footer */}
      <div className="container-gov py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Shield className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">SewaSathi</h3>
                <p className="text-xs opacity-70">UIDAI Initiative</p>
              </div>
            </div>
            <p className="text-sm opacity-80 mb-6 leading-relaxed">
              AI-powered predictive social welfare recommendation engine, ensuring no citizen is left behind in accessing government benefits.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-xs font-medium">
                WCAG 2.1 AA
              </span>
              <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-xs font-medium">
                Privacy First
              </span>
              <span className="px-3 py-1.5 bg-accent/30 rounded-full text-xs font-medium">
                Demo Mode
              </span>
            </div>
          </motion.div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links], sectionIndex) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h4 className="font-semibold mb-5 text-accent">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm opacity-70 hover:opacity-100 hover:text-accent inline-flex items-center gap-1.5 transition-all duration-200 group"
                      >
                        {link.label}
                        <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <Link
                        to={'path' in link ? link.path : '#'}
                        className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-all duration-200 hover:translate-x-1 inline-block"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container-gov py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-70">
              © {currentYear} UIDAI - Unique Identification Authority of India. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-medium">
                🔬 Demo Prototype
              </span>
              <p className="text-xs opacity-50">
                No real Aadhaar data is collected
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tricolor Stripe */}
      <div className="gov-stripe" />
    </footer>
  );
};

export default GovFooter;
