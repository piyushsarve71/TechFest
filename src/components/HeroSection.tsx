import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Flame, Shield, Terminal, Cpu, Sparkles, Network } from 'lucide-react';

interface HeroSectionProps {
  onOpenApply: () => void;
}

export default function HeroSection({ onOpenApply }: HeroSectionProps) {
  const typingTexts = [
    "Recruiting Future Leaders...",
    "Building India's Innovation Network...",
    "Join the Tech Revolution..."
  ];

  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = typingTexts[currentTextIndex];

    const tick = () => {
      if (!isDeleting) {
        // Typing: add character
        setCurrentText(fullText.substring(0, currentText.length + 1));
        
        if (currentText === fullText) {
          // Pause at peak
          setTypingSpeed(2000);
          setIsDeleting(true);
        } else {
          setTypingSpeed(80);
        }
      } else {
        // Deleting: remove character
        setCurrentText(fullText.substring(0, currentText.length - 1));
        
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % typingTexts.length);
          setTypingSpeed(150);
        } else {
          setTypingSpeed(40);
        }
      }
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, typingSpeed]);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden px-4 md:px-8 border-b border-[#06b6d4]/10"
    >
      <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(6,182,212,0.03),transparent_70%) pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left Side: Typography and Core Pitch */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#06b6d4]/30 bg-cyan-950/20 backdrop-blur-sm"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="font-mono text-[10px] md:text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              IIT Bombay Techfest • CA Registration 2026-27
            </span>
          </motion.div>

          {/* Core Headline with futuristic styling */}
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] uppercase"
          >
            Become the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00e5ff] to-purple-500 text-neon-cyan select-none">
              Cyber Ambassador
            </span> <br />
            of IIT Bombay Techfest
          </motion.h1>

          {/* Typing Effect Indicator */}
          <div className="h-7 flex items-center">
            <span className="font-mono text-sm md:text-base text-zinc-400/90 font-medium tracking-wider flex items-center gap-2">
              <span className="text-cyan-400">&gt;&gt;</span>
              {currentText}
              <span className="w-1.5 h-4 bg-cyan-400 animate-pulse inline-block" />
            </span>
          </div>

          {/* Subheading text */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm sm:text-base lg:text-lg text-zinc-400 max-w-2xl font-light leading-relaxed"
          >
            Lead Innovation. Build Communities. Represent India's Largest Science & Technology Festival. Empower your peers and secure exclusive credentials directly from the IIT Bombay tech legacy.
          </motion.p>

          {/* Actions & Core CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-4 flex flex-wrap gap-4"
          >
            <button
              onClick={onOpenApply}
              className="px-8 py-3.5 cursor-pointer rounded bg-cyan-400 hover:bg-cyan-300 text-black font-mono font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] active:scale-95 duration-150"
            >
              [ APPLY NOW ]
            </button>
            
            <a
              href="#about"
              className="px-8 py-3.5 text-center font-mono font-semibold text-xs text-zinc-300 uppercase tracking-widest border border-zinc-700 rounded hover:border-cyan-400 hover:text-white transition-all backdrop-blur-sm"
            >
              LEARN MORE
            </a>
          </motion.div>

          {/* Live system monitoring stats footer */}
          <div className="pt-8 border-t border-zinc-800/60 max-w-lg grid grid-cols-3 gap-4 font-mono">
            <div>
              <span className="block text-[10px] text-zinc-500 uppercase tracking-wider">UP-TIME</span>
              <span className="text-xs text-[#00e5ff] font-bold">100.00% SECURE</span>
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 uppercase tracking-wider">NETWORK NODE</span>
              <span className="text-xs text-[#bc39fa] font-bold">BOMBAY_CORE</span>
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 uppercase tracking-wider">SLOTS RANGE</span>
              <span className="text-xs text-amber-400 font-bold">LIMITED_CADETS</span>
            </div>
          </div>

        </div>

        {/* Right Side: Floating Holographic Command Center Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative flex items-center justify-center p-2"
        >
          {/* Background holographic rings */}
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-cyan-500/10 animate-[spin_60s_linear_infinite]" />
          <div className="absolute w-60 h-60 md:w-80 md:h-80 rounded-full border border-purple-500/10 animate-[spin_30s_linear_infinite_reverse]" />
          <div className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full border border-dashed border-cyan-400/20 animate-pulse" />

          {/* Centered Glowing Hologram Shell Widget */}
          <div className="relative w-full max-w-sm cyber-glass rounded-2xl p-6 border-cyan-500/30 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.1)]">
            {/* Corner Bracket Decorations */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00e5ff]" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00e5ff]" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00e5ff]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00e5ff]" />

            {/* Glowing Scanlines over graphic */}
            <div className="absolute inset-0 scanlines opacity-10 pointer-events-none" />

            {/* Simulated mainframe readout interface */}
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                <span className="font-mono text-[10px] text-cyan-400/80 tracking-widest uppercase">DIAGNOSTIC TELEMETRY</span>
                <span className="font-mono text-[9px] bg-cyan-950/60 text-cyan-400 px-2 py-0.5 border border-cyan-500/20 rounded">ONLINE</span>
              </div>

              {/* Graphical radar target or visual hologram */}
              <div className="flex justify-center py-6 relative">
                <div className="w-28 h-28 rounded-full border-4 border-dashed border-cyan-400/30 flex items-center justify-center relative animate-[spin_20s_linear_infinite]">
                  <div className="absolute inset-2 rounded-full border border-purple-500/40" />
                  <div className="absolute inset-4 rounded-full border-2 border-dashed border-cyan-300/40" />
                  <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center">
                    <Network className="w-5 h-5 text-cyan-400" />
                  </div>
                </div>
                {/* Ping lines radiating */}
                <div className="absolute -top-1 left-16 text-[9px] font-mono text-zinc-500 uppercase">SYS_LOCK: CA_2026</div>
                <div className="absolute bottom-3 right-12 text-[9px] font-mono text-purple-400 font-bold bg-purple-950/40 px-2 py-0.5 border border-purple-500/20 rounded">
                  MAIN_SECURE
                </div>
              </div>

              {/* Data streams readout */}
              <div className="space-y-2 font-mono text-[10px] text-zinc-400">
                <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                  <span className="text-zinc-500 uppercase">Host Mainframe</span>
                  <span className="text-zinc-300">IIT Bombay Techfest</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                  <span className="text-zinc-500 uppercase">Network Encryption</span>
                  <span className="text-[#00e5ff] font-bold">SHA-256 COGNITIVE</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                  <span className="text-zinc-500 uppercase">Status Allocation</span>
                  <span className="text-[#bc39fa] font-bold">LIMITED_SLOTS_LIVE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">Dossier Access</span>
                  <span className="text-amber-400 font-bold uppercase">OPEN_LEVEL_01</span>
                </div>
              </div>

              {/* Button interaction inside readout simulating a click scan */}
              <button
                onClick={onOpenApply}
                className="w-full mt-2 py-2.5 font-mono text-[10px] text-center uppercase tracking-widest text-cyan-400 border border-cyan-400/30 bg-cyan-950/20 rounded hover:bg-cyan-400 hover:text-black hover:border-cyan-400 font-bold transition-all cursor-pointer"
              >
                &gt;&gt; START SCANNER LINK &lt;&lt;
              </button>
            </div>
          </div>

          {/* Mini cyber floating badges around */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 -right-4 font-mono text-[9px] bg-[#0c0f20]/90 border border-cyan-500/30 text-cyan-400 px-3 py-1.5 rounded-lg shadow-lg"
          >
            🛡️ LEVEL_1 SHIELD
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -left-4 font-mono text-[9px] bg-[#0c0f20]/90 border border-purple-500/30 text-purple-400 px-3 py-1.5 rounded-lg shadow-lg"
          >
            ⚡ CORE_SYNC_READY
          </motion.div>
        </motion.div>

      </div>

      {/* Floating scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 z-20">
        <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">SCROLL TRACK SCANNER</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#00e5ff]" />
        </motion.div>
      </div>
    </section>
  );
}
