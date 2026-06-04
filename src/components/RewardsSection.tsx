import { motion } from 'motion/react';
import { Shield, Award, Terminal, Cpu, CheckSquare } from 'lucide-react';
import { RewardCard } from '../types';

export default function RewardsSection() {
  const tiers: RewardCard[] = [
    {
      tier: "LEVEL 01",
      badgeTitle: "Bronze Ambassador",
      badgeCode: "TF-CA-BRONZE",
      pointsRequired: "1,000+ CA Points",
      colorStyle: 'bronze',
      perks: [
        "Official Digital Achievement Certificate",
        "Base Social Branding Credentials Pack",
        "Ambassador listing on official Techfest directory",
        "Direct access to Techfest Ambassador discord buffer"
      ]
    },
    {
      tier: "LEVEL 02",
      badgeTitle: "Silver Ambassador",
      badgeCode: "TF-CA-SILVER",
      pointsRequired: "3,000+ CA Points",
      colorStyle: 'silver',
      perks: [
        "Earn Physical Onboarding Kit (Sticker Packs, Diary, Pen)",
        "Official Campus Ambassador Techfest Branded T-Shirt",
        "15% Discount on restricted workshop access passes",
        "Fast-track verification on digital portals"
      ]
    },
    {
      tier: "LEVEL 03",
      badgeTitle: "Gold Ambassador",
      badgeCode: "TF-CA-GOLD",
      pointsRequired: "6,000+ CA Points",
      colorStyle: 'gold',
      perks: [
        "Physical Framed Merit Certificate from IIT Bombay",
        "Premium Branded Techfest Cyber Hoodie/Jacket",
        "Direct travel allowances for event coordinations",
        "Guaranteed fast-track entry to Techfest Exhibitions"
      ]
    },
    {
      tier: "LEVEL 04 (APEX)",
      badgeTitle: "Elite Cyber Ambassador",
      badgeCode: "TF-CA-ELITE",
      pointsRequired: "10,000+ CA Points",
      colorStyle: 'elite',
      perks: [
        "Top-Premium Cyber Trophy & Cash Reward Allowances",
        "Official executive letter of industrial recommendation",
        "Full board VIP pass to limited restriction Concerts",
        "Exclusive invitation directly to IIT Bombay VIP lounges",
        "Direct fast-track interview with corporate sponsors"
      ]
    }
  ];

  const getStyleClasses = (style: 'bronze' | 'silver' | 'gold' | 'elite') => {
    switch (style) {
      case 'bronze':
        return {
          glow: 'border-amber-700/30 group-hover:border-amber-500/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.06)]',
          badgeBg: 'bg-amber-950/40 text-amber-500 border-amber-500/20',
          titleColor: 'text-amber-500',
          gradientBg: 'from-amber-900/10 to-transparent'
        };
      case 'silver':
        return {
          glow: 'border-zinc-500/30 group-hover:border-zinc-300/50 hover:shadow-[0_0_20px_rgba(240,240,240,0.06)]',
          badgeBg: 'bg-zinc-950/40 text-zinc-400 border-zinc-500/20',
          titleColor: 'text-zinc-300',
          gradientBg: 'from-zinc-800/10 to-transparent'
        };
      case 'gold':
        return {
          glow: 'border-yellow-600/30 group-hover:border-yellow-400/50 hover:shadow-[0_0_20px_rgba(234,179,8,0.07)]',
          badgeBg: 'bg-yellow-950/40 text-yellow-400 border-yellow-500/20',
          titleColor: 'text-yellow-400',
          gradientBg: 'from-yellow-900/10 to-transparent'
        };
      case 'elite':
        return {
          glow: 'border-cyan-500/40 group-hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,229,255,0.15)] bg-gradient-to-br from-[#0c122b] to-[#04050a]',
          badgeBg: 'bg-cyan-950/50 text-[#00e5ff] border-cyan-400/30',
          titleColor: 'text-transparent bg-clip-text bg-gradient-to-r from-[#00e5ff] to-[#bc39fa]',
          gradientBg: 'from-cyan-950/20 via-purple-950/15 to-transparent'
        };
    }
  };

  return (
    <section id="rewards" className="py-24 px-4 md:px-8 border-b border-[#bc39fa]/10 relative bg-[#040409]/60">
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full pointer-events-none blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#bc39fa]/10 border border-[#bc39fa]/20 font-mono text-xs text-purple-400 uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" /> REWARD ACCREDITATIONS
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-neutral-100 uppercase tracking-tight">
            CADET <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#bc39fa] text-neon-purple select-none">ACHIEVEMENTS</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed font-light">
            Score CA points throughout your roadmap timeline to advance your verification levels and unlock high-tier physical perks and credential bonuses.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tiers.map((t, idx) => {
            const styles = getStyleClasses(t.colorStyle);
            return (
              <motion.div
                key={t.badgeTitle}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`group relative rounded-xl border p-5 flex flex-col justify-between transition-all duration-300 ${t.colorStyle === 'elite' ? styles.glow : 'bg-zinc-950/65 ' + styles.glow}`}
              >
                {/* Internal gradient light background overlay */}
                <div className={`absolute inset-0 bg-gradient-to-b ${styles.gradientBg} opacity-60 pointer-events-none rounded-xl`} />

                {/* Corner ornament marks */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-zinc-800 group-hover:border-cyan-400 transition-colors" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-zinc-800 group-hover:border-cyan-400 transition-colors" />

                <div className="space-y-4 relative z-10">
                  
                  {/* Phase Metadata Header */}
                  <div className="flex justify-between items-center text-[9px] font-mono border-b border-zinc-900 pb-2 mb-2">
                    <span className="text-zinc-500 font-bold uppercase tracking-widest">{t.tier} Status</span>
                    <span className="text-[#00e5ff]/80 font-bold tracking-widest">{t.pointsRequired}</span>
                  </div>

                  {/* Icon badge or code readout */}
                  <div className={`inline-block border px-2 py-0.5 rounded font-mono text-[9px] font-bold tracking-wider ${styles.badgeBg}`}>
                    {t.badgeCode}
                  </div>

                  {/* Title */}
                  <h3 className={`font-display text-lg font-black uppercase tracking-wide ${styles.titleColor}`}>
                    {t.badgeTitle}
                  </h3>

                  {/* Perks list inside */}
                  <div className="pt-2">
                    <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-2.5">EQUIPPED PERKS:</span>
                    <ul className="space-y-2.5">
                      {t.perks.map((p, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs font-sans font-light text-zinc-300 leading-tight">
                          <CheckSquare className="w-3.5 h-3.5 shrink-0 text-cyan-400/90 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Footer metrics in card */}
                <div className="border-t border-zinc-900/60 pt-4 mt-6 flex justify-between items-center text-[10px] font-mono text-zinc-500 relative z-10">
                  <span>AUDIT_LEVEL_VERIFIED</span>
                  <span className="text-zinc-400">CLASS_CA_0{idx + 1}</span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
