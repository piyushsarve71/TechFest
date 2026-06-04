import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Terminal, Cpu, CheckCircle2, User, Mail, School, GraduationCap, Github, Linkedin, Award, Share2, Zap, ArrowRight, ArrowLeft } from 'lucide-react';

interface ApplicationFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplicationForm({ isOpen, onClose }: ApplicationFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    academicYear: '2nd Year',
    github: '',
    linkedin: '',
    twitter: '',
    majorInterest: 'Community Growth',
    cyberPower: 'Event Coordination',
    visionStatement: '',
    referralCode: ''
  });

  const [serialCode, setSerialCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sound effect generator using Web Audio API
  const playCyberSound = (type: 'click' | 'success' | 'error' | 'scan') => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'scan') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(450, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'success') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.06); // E5
        osc1.frequency.setValueAtTime(783.99, ctx.currentTime + 0.12); // G5
        osc1.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.18); // C6
        
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        
        osc1.connect(gain);
        gain.connect(ctx.destination);
        osc1.start();
        osc1.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      // Audio context may be blocked by user gesture restrictions, ignore gracefully
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      playCyberSound('scan');
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    playCyberSound('click');
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    playCyberSound('click');
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playCyberSound('click');
    setIsSubmitting(true);

    // Post dossier to live backend server database
    fetch('/api/leaderboard/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        college: formData.college
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && window.dispatchEvent) {
          // Dispatch a custom event so the leaderboard can automatically reload its metrics
          window.dispatchEvent(new CustomEvent('cadet-onboarded', { detail: data.cadet }));
        }
      })
      .catch(err => console.error("Leaderboard node transmission failure:", err));

    // Simulate cyber-network validation
    setTimeout(() => {
      // Generate secure unique credential key
      const randNum = Math.floor(100000 + Math.random() * 900000);
      const initials = formData.name ? formData.name.substring(0, 2).toUpperCase() : 'CA';
      setSerialCode(`TF-2026-${initials}-${randNum}`);
      setIsSubmitting(false);
      setIsSuccess(true);
      playCyberSound('success');
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="cyber-portal-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/85 backdrop-blur-md">
          {/* Neon Grid Border Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 150 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-cyan-500/30 bg-[#070712] p-6 shadow-[0_0_50px_rgba(6,182,212,0.15)] md:p-8"
          >
            {/* Holographic scanner laser line effect when scanning */}
            {isSubmitting && (
              <div className="absolute top-0 bottom-0 left-0 right-0 z-30 pointer-events-none">
                <div className="w-full h-1 bg-cyan-400 absolute top-0 left-0 right-0 opacity-80 animate-scan shadow-[0_0_15px_rgba(0,229,255,0.8)]" />
              </div>
            )}

            {/* Futuristic Tech Corner Ornaments */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />

            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 border border-cyan-400/30 bg-cyan-950/40 rounded text-cyan-400">
                  <Terminal className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-neutral-100 tracking-wider">
                    CA SECURE APPLICATOR
                  </h3>
                  <p className="font-mono text-xs text-cyan-400/75 uppercase tracking-widest">
                    RECRUITMENT PROTOCOL v2.60
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  playCyberSound('click');
                  onClose();
                }}
                className="font-mono text-xs border border-red-500/30 text-red-400 bg-red-950/20 px-3 py-1 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
              >
                [ TERMINATE ]
              </button>
            </div>

            {/* Progress indicators - Hidden in Success State */}
            {!isSuccess && !isSubmitting && (
              <div className="grid grid-cols-3 gap-2 mb-6">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex flex-col gap-1">
                    <div 
                      className={`h-1.5 transition-all duration-300 rounded-sm ${
                        step >= s ? 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-neutral-800'
                      }`} 
                    />
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                      PHASE 0{s}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Forms body */}
            <AnimatePresence mode="wait">
              {isSubmitting ? (
                <motion.div
                  key="submitting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <Cpu className="w-16 h-16 text-cyan-400 animate-spin mb-4" />
                  <h4 className="font-display font-medium text-xl text-neutral-100">
                    TRANSMITTING CA DOSSIER
                  </h4>
                  <p className="font-mono text-xs text-neutral-400 mt-2 max-w-sm">
                    Encrypting packet buffers and logging verification hash to IIT Bombay mainframe database...
                  </p>
                  <div className="w-48 bg-zinc-900 border border-cyan-500/30 h-2 rounded-full overflow-hidden mt-6">
                    <div className="h-full bg-cyan-400 animate-[pulse-slow_1.5s_infinite]" style={{ width: '70%' }} />
                  </div>
                </motion.div>
              ) : isSuccess ? (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-4"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 mb-4 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  
                  <h4 className="font-display text-2xl font-bold text-center text-zinc-100 tracking-wide uppercase text-neon-cyan">
                    Dossier Verified
                  </h4>
                  <p className="font-mono text-xs text-center text-emerald-400 mt-1 uppercase tracking-widest">
                    Cyber Ambassador Authorization: Active
                  </p>

                  {/* Holographic ID Pass Card Render */}
                  <div className="relative w-full max-w-md mx-auto mt-6 overflow-hidden rounded-xl border border-cyan-500/40 bg-gradient-to-br from-[#0c0f20] to-[#04050a] p-5 shadow-[0_0_30px_rgba(0,229,255,0.15)]">
                    {/* Glowing holographic watermarks */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(188,57,250,0.15),transparent_60%)] pointer-events-none" />
                    <div className="absolute top-2 right-4 text-[10px] font-mono text-cyan-400/30 font-bold uppercase tracking-widest">
                      IIT BOMBAY TECHFEST 2026/2027
                    </div>
                    
                    {/* Card Front Content Header */}
                    <div className="flex justify-between items-start border-b border-cyan-500/20 pb-3 mb-4">
                      <div>
                        <h5 className="font-display text-[11px] font-black uppercase text-amber-400 tracking-widest">
                          Campus Ambassador Pass
                        </h5>
                        <p className="font-mono text-[9px] text-[#00f0ff]/80">Level 01 CA Cadet Status</p>
                      </div>
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                        <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-wider">LIVE_ID</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 items-center">
                      {/* Left: Futuristic Avatar Outline */}
                      <div className="col-span-1 flex flex-col items-center">
                        <div className="relative w-20 h-20 rounded-lg border-2 border-dashed border-cyan-400/40 bg-zinc-950/70 overflow-hidden flex items-center justify-center group">
                          {/* Inner scanner line */}
                          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-400 animate-bounce opacity-60" />
                          <User className="w-10 h-10 text-cyan-400/50" />
                          {/* Circle overlays */}
                          <div className="absolute inset-1 border border-cyan-500/20 rounded pointer-events-none" />
                        </div>
                        <span className="font-mono text-[8px] text-center text-zinc-500 uppercase mt-1 tracking-wider">SECURE AVATAR</span>
                      </div>

                      {/* Right: Dynamic Identity Specs */}
                      <div className="col-span-2 space-y-2">
                        <div>
                          <label className="block font-mono text-[8px] text-zinc-500 uppercase tracking-widest">AMBASSADOR ASSIGNEE</label>
                          <p className="font-display text-sm font-bold text-neutral-100 truncate uppercase">
                            {formData.name || 'ANONYMOUS DETECTED'}
                          </p>
                        </div>
                        <div>
                          <label className="block font-mono text-[8px] text-zinc-500 uppercase tracking-widest">CAMPUS LOCATION</label>
                          <p className="font-mono text-[10px] text-cyan-300 truncate uppercase font-medium">
                            {formData.college || 'SECURE INSTITUTE'}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          <div>
                            <label className="block font-mono text-[8px] text-zinc-500 uppercase tracking-widest">YEAR</label>
                            <p className="font-mono text-[10px] text-zinc-200">{formData.academicYear}</p>
                          </div>
                          <div>
                            <label className="block font-mono text-[8px] text-zinc-500 uppercase tracking-widest">CLASS ROLE</label>
                            <p className="font-mono text-[9px] text-[#bc39fa] font-bold truncate">{formData.majorInterest}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Barcode and Hex Hash Footer */}
                    <div className="border-t border-cyan-500/20 pt-3 mt-4 flex justify-between items-center bg-zinc-950/40 px-3 py-2 rounded">
                      <div className="space-y-0.5">
                        <span className="block font-mono text-[8px] text-zinc-500 uppercase tracking-wider">SECURE SERIAL HASH</span>
                        <span className="block font-mono text-[10px] text-cyan-400 font-bold tracking-widest">
                          {serialCode}
                        </span>
                      </div>
                      {/* Simulated Barcode */}
                      <div className="flex items-center gap-0.5 h-6">
                        {[1, 3, 2, 1, 4, 1, 2, 3, 1, 3, 2, 1, 1].map((bar, i) => (
                          <div
                            key={i}
                            className="bg-cyan-400"
                            style={{
                              width: `${bar * 1}px`,
                              height: '100%',
                              opacity: i % 2 === 0 ? 0.9 : 0.4
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="font-mono text-[11px] text-center text-zinc-400 max-w-sm mt-6">
                    Congratulations! Your details have been queued for processing. Download or showcase this access card on social media and tag <span className="text-cyan-400">@techfest_iitbombay</span> to amplify your candidate profile score!
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full max-w-md">
                    <button
                      onClick={() => {
                        playCyberSound('click');
                        alert(`Access Credentials [ ${serialCode} ] stored in browser memory buffer. Complete formal onboarding via the link sent to your digital mailing box: ${formData.email || 'assignee@college.edu'}`);
                      }}
                      className="flex-1 font-mono text-xs text-center border border-cyber-cyan text-cyber-cyan bg-cyan-950/20 py-2.5 rounded hover:bg-cyan-400 hover:text-black transition-all cursor-pointer font-bold tracking-wider"
                    >
                      [ DOWNLOAD PASS ]
                    </button>
                    <button
                      onClick={() => {
                        playCyberSound('click');
                        onClose();
                      }}
                      className="flex-1 font-mono text-xs text-center bg-cyan-400 text-black py-2.5 rounded hover:bg-cyan-300 transition-all cursor-pointer font-bold tracking-wider"
                    >
                      CLOSE PORTAL
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form key="form-steps" onSubmit={handleSubmit} className="space-y-6">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="flex gap-2 items-center text-cyan-400 pb-1 border-b border-cyan-500/10">
                        <User className="w-4 h-4" />
                        <h4 className="font-display text-sm font-bold tracking-wider uppercase">PHASE 01: CADET BIOMETRICS</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="e.g. Vikram Sharma"
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Official Email *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="vikram@college.edu"
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">University / College *</label>
                        <input
                          type="text"
                          name="college"
                          required
                          value={formData.college}
                          onChange={handleInputChange}
                          placeholder="e.g. Indian Institute of Technology Bombay"
                          className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Mobile Vector/Phone *</label>
                          <input
                            type="text"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+91 XXXXX XXXXX"
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Academic Year *</label>
                          <select
                            name="academicYear"
                            value={formData.academicYear}
                            onChange={handleInputChange}
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                          >
                            <option value="1st Year">1st Year (Cadet)</option>
                            <option value="2nd Year">2nd Year (Initiate)</option>
                            <option value="3rd Year">3rd Year (Guardian)</option>
                            <option value="4th Year">4th Year (Master)</option>
                            <option value="Post-Graduate">Post-Graduate (Elder)</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-4 flex justify-end">
                        <button
                          type="button"
                          disabled={!formData.name || !formData.email || !formData.college || !formData.phone}
                          onClick={handleNext}
                          className="flex items-center gap-2 cursor-pointer font-mono text-xs bg-cyan-400 hover:bg-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed text-black font-extrabold px-6 py-2.5 rounded uppercase tracking-wider"
                        >
                          NEXT PHASE <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="flex gap-2 items-center text-cyan-400 pb-1 border-b border-cyan-500/10">
                        <Cpu className="w-4 h-4" />
                        <h4 className="font-display text-sm font-bold tracking-wider uppercase">PHASE 02: CYBERNETIC CAPABILITIES</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide flex items-center gap-1">
                            <Github className="w-3.5 h-3.5" /> GitHub Profile URLs
                          </label>
                          <input
                            type="url"
                            name="github"
                            value={formData.github}
                            onChange={handleInputChange}
                            placeholder="https://github.com/username"
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide flex items-center gap-1">
                            <Linkedin className="w-3.5 h-3.5" /> LinkedIn Profile
                          </label>
                          <input
                            type="url"
                            name="linkedin"
                            value={formData.linkedin}
                            onChange={handleInputChange}
                            placeholder="https://linkedin.com/in/username"
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Core CA Focus Sector</label>
                          <select
                            name="majorInterest"
                            value={formData.majorInterest}
                            onChange={handleInputChange}
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                          >
                            <option value="Community Growth">Campus Community Building</option>
                            <option value="Social Broadcast">Digital PR & Outreach</option>
                            <option value="Event Orchestration">Workshop Coordination</option>
                            <option value="Content Scribe">Creative Writing & Content</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Signature Technical Skill</label>
                          <select
                            name="cyberPower"
                            value={formData.cyberPower}
                            onChange={handleInputChange}
                            className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                          >
                            <option value="Event Coordination">Event Strategy & Leadership</option>
                            <option value="Design & Multimedia">Holographic Design & video</option>
                            <option value="Coding & Tech">Full-stack React / Dev</option>
                            <option value="Social Analytics">Social Media Dominance</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Digital ID Avatar / Instagram Vector</label>
                        <input
                          type="text"
                          name="twitter"
                          value={formData.twitter}
                          onChange={handleInputChange}
                          placeholder="@insta_handle"
                          className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div className="pt-4 flex justify-between">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="flex items-center gap-2 cursor-pointer font-mono text-xs border border-zinc-700 hover:border-cyan-400/50 text-zinc-300 px-6 py-2.5 rounded uppercase tracking-wider"
                        >
                          <ArrowLeft className="w-4 h-4" /> REVERT
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="flex items-center gap-2 cursor-pointer font-mono text-xs bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold px-6 py-2.5 rounded uppercase tracking-wider"
                        >
                          NEXT PHASE <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="flex gap-2 items-center text-cyan-400 pb-1 border-b border-cyan-500/10">
                        <Award className="w-4 h-4" />
                        <h4 className="font-display text-sm font-bold tracking-wider uppercase">PHASE 03: ARCHITECT RECRUIT DEED</h4>
                      </div>

                      <div className="space-y-1">
                        <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">
                          Why do you want to represent IIT Bombay Techfest in your campus? *
                        </label>
                        <textarea
                          name="visionStatement"
                          required
                          value={formData.visionStatement}
                          onChange={handleInputChange}
                          rows={4}
                          placeholder="Tell us about your strategy to mobilize students, promote innovation, or your experience in hosting hackathons..."
                          className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 scrollbar-hide"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block font-mono text-xs text-zinc-400 uppercase tracking-wide">Holographic Referral Dossier Code (Optional)</label>
                        <input
                          type="text"
                          name="referralCode"
                          value={formData.referralCode}
                          onChange={handleInputChange}
                          placeholder="TF-REF-XXXX"
                          className="w-full bg-[#0d0f22] border border-cyan-500/20 text-zinc-100 rounded p-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div className="rounded border border-dashed border-cyan-500/20 bg-cyan-950/20 p-4 text-xs font-mono text-cyan-400/90 flex gap-2.5">
                        <Shield className="w-6 h-6 shrink-0 text-cyan-400" />
                        <div>
                          <p className="font-bold uppercase tracking-wider mb-1">CANDIDATE DISCLOSURE STATEMENT</p>
                          I hereby pledge that the cataloged attributes are valid. If appointed, I pledge to discharge the duties of an IIT Bombay Techfest Campus Ambassador diligently with absolute digital ethics and honor.
                        </div>
                      </div>

                      <div className="pt-4 flex justify-between">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="flex items-center gap-2 cursor-pointer font-mono text-xs border border-zinc-700 hover:border-cyan-400/50 text-zinc-300 px-6 py-2.5 rounded uppercase tracking-wider"
                        >
                          <ArrowLeft className="w-4 h-4" /> REVERT
                        </button>
                        <button
                          type="submit"
                          disabled={!formData.visionStatement}
                          className="flex items-center gap-2 cursor-pointer font-mono text-xs bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 text-black font-black px-8 py-2.5 rounded uppercase tracking-wider shadow-[0_0_15px_rgba(188,57,250,0.3)] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          [ SUBMIT DOSSIER ] <Zap className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
