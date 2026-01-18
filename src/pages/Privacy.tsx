import { motion } from 'framer-motion';
import { 
  Shield, Lock, FileCheck, Eye, Scale, Building2, 
  Check, AlertTriangle, ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';

const Privacy = () => {
  const principles = [
    {
      icon: Lock,
      title: 'No Biometric Data',
      description: 'This system does not access, store, or process any biometric data (fingerprints, iris scans, or facial recognition data).',
    },
    {
      icon: Eye,
      title: 'No Identity Resolution',
      description: 'We do not attempt to identify individuals. All analysis is based on anonymized, aggregated demographic patterns.',
    },
    {
      icon: Shield,
      title: 'Consent-First Architecture',
      description: 'Citizens must explicitly consent before their Aadhaar lifecycle data is analyzed for recommendations.',
    },
    {
      icon: FileCheck,
      title: 'Anonymized Processing',
      description: 'All data is anonymized before processing. Aadhaar numbers are masked and never stored in full.',
    },
  ];

  const complianceItems = [
    {
      title: 'Aadhaar Act, 2016',
      sections: [
        'Section 29: No sharing of core biometric information',
        'Section 33: Only aggregate statistics for anonymized purposes',
        'Section 8: Consent requirements fully implemented',
      ],
    },
    {
      title: 'Digital Personal Data Protection Act, 2023',
      sections: [
        'Lawful purpose for processing established',
        'Data minimization principles followed',
        'Clear consent mechanism implemented',
        'Right to access and correction supported',
      ],
    },
    {
      title: 'IT Act & Rules',
      sections: [
        'Reasonable security practices implemented',
        'Data stored within Indian territory',
        'Encryption at rest and in transit',
      ],
    },
  ];

  const dataUsageDeclaration = [
    'Only demographic data (age, gender, region type) is analyzed',
    'Aadhaar update timestamps are used for life event detection',
    'No storage of complete Aadhaar numbers',
    'All recommendations are explainable and auditable',
    'Data retention limited to active session only',
    'No data sharing with third parties',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <GovHeader />
      
      <main className="flex-1 py-12">
        <div className="container-gov max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-display font-bold text-foreground mb-4">
              Privacy, Consent & Compliance
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to protecting citizen data while enabling predictive governance
            </p>
          </motion.div>

          {/* Demo Notice */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-accent/10 border border-accent/30 rounded-xl p-6 mb-8"
          >
            <div className="flex gap-4">
              <AlertTriangle className="w-6 h-6 text-accent flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Demo Prototype Notice</h3>
                <p className="text-sm text-muted-foreground">
                  This is a demonstration prototype. <strong>No real Aadhaar data is collected, processed, or stored.</strong> All data shown is synthetic and for illustration purposes only. This system is designed to showcase potential UIDAI-aligned predictive governance capabilities.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Core Principles */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">
              Core Privacy Principles
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {principles.map((principle, index) => (
                <Card key={principle.title} className="border-l-4 border-l-success">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="icon-container-success flex-shrink-0">
                        <principle.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">
                          {principle.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.section>

          {/* Data Usage Declaration */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-accent" />
                  Aadhaar Data Usage Declaration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {dataUsageDeclaration.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.section>

          {/* Regulatory Compliance */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
              <Scale className="w-6 h-6 text-accent" />
              Regulatory Compliance
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {complianceItems.map((item, index) => (
                <AccordionItem
                  key={item.title}
                  value={`item-${index}`}
                  className="gov-card px-6"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <span className="flex items-center gap-3">
                      <Badge variant="secondary">{index + 1}</Badge>
                      <span className="font-semibold">{item.title}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 pt-2">
                      {item.sections.map((section, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{section}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.section>

          {/* DPI Alignment */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <Building2 className="w-8 h-8 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-display font-bold mb-3">
                      Digital Public Infrastructure (DPI) Alignment
                    </h3>
                    <p className="opacity-90 mb-4">
                      This system is designed as part of India's Digital Public Infrastructure vision, leveraging Aadhaar as a foundational identity layer to enable proactive, consent-based welfare delivery.
                    </p>
                    <ul className="space-y-2 mb-6">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>Interoperable with existing government systems</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>Open standards and transparent algorithms</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>Privacy by design architecture</span>
                      </li>
                    </ul>
                    <Button variant="secondary" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Learn about India's DPI
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Contact */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-foreground mb-2">
                  Questions about privacy?
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  For privacy-related inquiries, contact the UIDAI Privacy Office
                </p>
                <Button variant="outline" className="gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Contact UIDAI
                </Button>
              </CardContent>
            </Card>
          </motion.section>
        </div>
      </main>

      <GovFooter />
    </div>
  );
};

export default Privacy;
