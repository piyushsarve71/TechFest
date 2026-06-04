import { motion } from 'motion/react';
import { Shield, Sparkles, Terminal, Rocket, Command, FileText } from 'lucide-react';

interface CtaSectionProps {
  onOpenApply: () => void;
}

export default function CtaSection({ onOpenApply }: CtaSectionProps) {
  return (
    <section id="cta-gateway" className="py-24 px-4 md:px-8 relative overflow-hidden border-b border-[#06b6d4]/10 bg-gradient-to-b from-[#030307] via-[#050510] to-[#030307]">
      {/* Immersive background glowing spots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-[#00f0ff]/10 to-[#bc39fa]/10 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10 text-center">
        
        {/* Glowing holographic block card wrapper */}
        <div className="relative rounded-2xl border border-cyan-500/30 bg-black/60 p-8 md:p-14 overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.1)]">
          {/* Neon Corner Ornaments */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />

          {/* Core styling grid overlay */}
          <div className="absolute inset-0 scanlines opacity-5 pointer-events-none" />

          {/* Futuristic Telemetries */}
          <span className="block font-mono text-[9px] text-[#00e5ff] tracking-widest uppercase mb-4 animate-pulse">
            &gt; SECURE ENCRYPTED ENROLLMENT BUFFER REGISTERED &lt;
          </span>

          {/* Core Large Pitch */}
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-neutral-100 uppercase tracking-tight leading-none mb-4 select-none">
            READY TO JOIN <br className="sm:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00e5ff] to-purple-500 text-neon-cyan">
              THE FUTURE?
            </span>
          </h2>

          <p className="font-sans text-xs sm:text-sm md:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light mb-8">
            Deploy your cognitive credentials onto the IIT Bombay Techfest Ambassador portal network today. Empower student networks, organize legendary workshops, and earn prestigious certificates.
          </p>

          {/* Two Responsive CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-sm mx-auto">
            <button
              onClick={onOpenApply}
              className="w-full sm:flex-1 py-3.5 cursor-pointer font-mono text-xs font-bold uppercase tracking-wider bg-cyan-400 text-black rounded hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-95 duration-100"
            >
              [ APPLY NOW ]
            </button>
            <button
              onClick={onOpenApply}
              className="w-full sm:flex-1 py-3.5 cursor-pointer font-mono text-xs font-semibold uppercase tracking-wider text-[#bc39fa] border border-[#bc39fa]/40 bg-[#bc39fa]/5 rounded hover:bg-[#bc39fa] hover:text-white hover:border-[#bc39fa] transition-all"
            >
              REGISTER TODAY
            </button>
          </div>

          {/* Terminal prompt footer info */}
          <div className="pt-8 mt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-zinc-500 gap-4">
            <div className="flex items-center gap-2">
              <Command className="w-3.5 h-3.5 text-zinc-500" />
              <span>COMMAND SYSTEM STATUS: WAITING_FOR_CADET_INPUT</span>
            </div>
            <span>PORT_3000 // SECURE MAIN_NODE</span>
          </div>

        </div>

      </div>
    </section>
  );
}
