import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, Lock, User, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';
import { demoCitizenProfiles } from '@/data/mockData';

const CitizenLogin = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'aadhaar' | 'otp'>('aadhaar');
  const [maskedAadhaar, setMaskedAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAadhaarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (maskedAadhaar.length >= 4 && consent) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep('otp');
      }, 1000);
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem('selectedAadhaar', maskedAadhaar);
        navigate('/citizen/dashboard');
      }, 1500);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      <GovHeader />

      <main className="flex-1 flex items-start justify-center p-4 lg:p-8 pt-2 lg:pt-4 overflow-hidden relative">
        {/* Abstract Background Glows */}
        <div className="absolute top-1/4 left-0 w-[40%] h-[40%] bg-blue-100/30 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-[40%] h-[40%] bg-orange-100/20 rounded-full blur-3xl -z-10 animate-pulse delay-1000" />

        <div className="w-full max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 h-full">

          {/* Left Side: Mascot & Welcome Message (7/12 cols) */}
          <div className="relative hidden lg:flex lg:col-span-7 flex-col items-start justify-start pt-2 pl-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Mascot Image with Floating Animation - Prominent Left Position */}
              <motion.img
                src="/image.png"
                alt="SewaSathi Mascot"
                className="w-80 md:w-96 lg:w-[460px] object-contain drop-shadow-2xl z-10 relative"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Speech Bubble - Near mascot head, positioned right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 150 }}
                className="absolute top-8 -right-40 bg-white px-6 py-4 rounded-[2rem] rounded-bl-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-50 max-w-[220px] z-20"
              >
                <div className="flex flex-col gap-1">
                  <motion.p
                    className="text-lg font-bold text-slate-800 flex items-center gap-2"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    Namaste! <span className="text-2xl">🙏</span>
                  </motion.p>
                  <p className="text-base text-slate-500 font-medium leading-snug">
                    I'm <span className="text-blue-600 font-black">SewaSathi</span>. <br />
                    Let's find your benefits!
                  </p>
                </div>
                {/* Bubble Tip */}
                <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-white rotate-45 border-b border-l border-slate-50"></div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 space-y-4 text-left pl-6"
            >
              <h2 className="text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-[1.1]">
                Welcome to <br />
                <span className="text-blue-700 underline decoration-blue-100 underline-offset-8">SewaSathi</span> Gateway
              </h2>
              <p className="text-slate-500 text-xl max-w-lg leading-relaxed font-medium">
                The smart authentication portal for India's digital welfare ecosystem.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Login Card (5/12 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] border border-slate-100 overflow-hidden relative">
              {/* Official Tricolor Accent - Subtle and Clean */}
              <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-white to-green-600" />

              <div className="p-6 lg:p-8">
                <div className="flex flex-col items-center mb-6">
                  <div className="relative">
                    <div className="relative">
                      <div className="w-16 h-16 bg-blue-700 rounded-3xl flex items-center justify-center mb-3 shadow-xl shadow-blue-100">
                        <User className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                        <Shield className="w-3.5 h-3.5 text-green-600" />
                      </div>
                    </div>
                  </div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight">Citizen Login</h1>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="h-px w-6 bg-slate-200" />
                    <p className="text-slate-400 text-[8px] font-black uppercase tracking-[0.3em]">Official Digital Gateway</p>
                    <div className="h-px w-6 bg-slate-200" />
                  </div>
                </div>

                {/* Demo Selection Toggle */}
                <details className="mb-5 group">
                  <summary className="flex items-center justify-center gap-2 cursor-pointer list-none text-[9px] font-bold text-blue-600/70 hover:text-blue-700 transition-colors uppercase tracking-[0.1em]">
                    <span>Try Demo Profiles</span>
                    <ArrowRight className="w-3 h-3 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-3 space-y-1.5 max-h-32 overflow-y-auto pr-1 animate-in slide-in-from-top-1 duration-200">
                    {demoCitizenProfiles.slice(0, 3).map((p) => (
                      <button
                        key={p.maskedAadhaar}
                        type="button"
                        onClick={() => setMaskedAadhaar(p.maskedAadhaar.slice(-4))}
                        className="flex justify-between items-center w-full p-2.5 bg-slate-50 hover:bg-white hover:shadow-md border border-slate-100 rounded-xl transition-all"
                      >
                        <span className="text-[11px] font-bold text-slate-700">{p.name}</span>
                        <span className="text-[10px] font-mono text-blue-600 font-black">XXX-*{p.maskedAadhaar.slice(-4)}</span>
                      </button>
                    ))}
                  </div>
                </details>

                {step === 'aadhaar' ? (
                  <form onSubmit={handleAadhaarSubmit} className="space-y-6 text-center">
                    <div className="space-y-4">
                      <div className="flex justify-center flex-col gap-1">
                        <Label className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Aadhaar Number</Label>
                        <p className="text-[9px] text-slate-400">Enter the last 4 digits of your Aadhaar</p>
                      </div>

                      {/* Segmented Input - Prevents messy overlap */}
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-20 h-16 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                          <span className="font-mono text-slate-300 text-lg">XXXX</span>
                        </div>
                        <div className="w-20 h-16 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                          <span className="font-mono text-slate-300 text-lg">XXXX</span>
                        </div>
                        <div className="relative">
                          <Input
                            id="aadhaar"
                            placeholder="4532"
                            maxLength={4}
                            value={maskedAadhaar}
                            onChange={(e) => setMaskedAadhaar(e.target.value.replace(/\D/g, ''))}
                            className="w-24 h-16 text-center text-2xl font-black font-mono bg-white border-2 border-blue-600 rounded-2xl focus-visible:ring-8 focus-visible:ring-blue-100 transition-all text-blue-700 p-0"
                          />
                          {maskedAadhaar.length === 4 && (
                            <div className="absolute -top-3 -right-3 p-1 bg-green-500 rounded-full shadow-sm">
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-orange-50/30 rounded-2xl border border-orange-100/50">
                      <div className="flex items-start gap-2.5">
                        <Checkbox
                          id="consent"
                          checked={consent}
                          onCheckedChange={(checked) => setConsent(checked as boolean)}
                          className="mt-0.5 border-orange-200 data-[state=checked]:bg-orange-500 rounded-md"
                        />
                        <Label htmlFor="consent" className="text-[9px] text-slate-500 leading-relaxed cursor-pointer font-bold uppercase tracking-tight text-left">
                          I consent to identify verification for welfare scheme accessibility as per Govt. guidelines.
                        </Label>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white h-14 text-base font-black rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-[0.98]"
                      disabled={maskedAadhaar.length < 4 || !consent || loading}
                    >
                      {loading ? 'Authenticating...' : 'Get Security OTP'}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleOtpSubmit} className="space-y-6">
                    <div className="space-y-6 text-center">
                      <div className="inline-block px-3 py-1 bg-green-50 rounded-full border border-green-100">
                        <span className="text-[9px] text-green-600 font-bold uppercase tracking-widest">OTP Sent to Mobile ******56</span>
                      </div>

                      <Input
                        type="text"
                        placeholder="000000"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        className="text-center font-mono text-5xl tracking-[0.2em] h-24 bg-white border-2 border-slate-200 rounded-3xl focus:ring-8 focus:ring-green-100 focus:border-green-600 transition-all font-black text-slate-900"
                        autoFocus
                      />

                      <div className="flex items-center justify-center gap-4">
                        <button type="button" className="text-[10px] text-blue-600 font-bold hover:underline">Resend OTP</button>
                        <div className="h-3 w-px bg-slate-200" />
                        <button type="button" onClick={() => setStep('aadhaar')} className="text-[10px] text-slate-500 font-bold hover:underline">Change Account</button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-green-600 hover:bg-green-700 text-white h-16 font-black rounded-2xl shadow-xl shadow-green-100 text-lg transition-all active:scale-[0.98]"
                      disabled={otp.length < 6 || loading}
                    >
                      {loading ? 'Verifying...' : 'Login Securely'}
                    </Button>
                  </form>
                )}
              </div>

              {/* Premium Secure Footer */}
              <div className="bg-slate-900 px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-[9px] text-blue-200 font-black uppercase tracking-widest leading-none text-left">AES-256 <br />SSL SECURED</span>
                </div>
                <div className="h-4 w-px bg-slate-800" />
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest text-right">CERTIFIED <br />UIDAI PORTAL</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="py-3 text-center text-[10px] text-slate-400 bg-white border-t border-slate-100 hidden lg:block font-medium">
        © 2025 SewaSathi Gateway. Powering Digital Inclusion. Digital India Initiative by MeitY & UIDAI.
      </footer>
    </div>
  );
};

export default CitizenLogin;


