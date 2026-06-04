import { motion } from 'motion/react';
import { HelpCircle, Gift, UserCheck, Shield, Target, Award } from 'lucide-react';

export default function AboutSection() {
  const cards = [
    {
      id: "what",
      title: "What is Campus Ambassador?",
      subtitle: "RECRUIT_DOSSIER_01",
      icon: HelpCircle,
      desc: "An elite student leadership initiative acting as the ultimate conduit between IIT Bombay Techfest and your academic institution.",
      points: [
        "Primary host and key representative of Techfest",
        "Catalyst for regional technology community coordination",
        "Main communications buffer for festival programs",
        "Strategic architect of regional tech events"
      ],
      borderGlow: "group-hover:border-cyan-400/50",
      accent: "text-cyan-400",
      bgClass: "cyber-glass"
    },
    {
      id: "why",
      title: "Why Join Techfest Team?",
      subtitle: "PERKS_PROTOCOL_02",
      icon: Gift,
      desc: "Unlock access to unparalleled organizational credentials, master modern digital strategies, and build deep professional relationships with key tech giants.",
      points: [
        "Direct mentorship from IIT Bombay experts",
        "Polished project coordination & leadership skill design",
        "Immersive corporate network introductions",
        "Substantial personal branding growth pathways"
      ],
      borderGlow: "group-hover:border-purple-400/50",
      accent: "text-purple-400",
      bgClass: "cyber-glass-purple"
    },
    {
      id: "who",
      title: "Who Can Apply?",
      subtitle: "ELIGIBILITY_SCHEMA_03",
      icon: UserCheck,
      desc: "We look for highly motivated, innovative, and proactive students eager to curate and represent technology inside their regions.",
      points: [
        "Enrolled in any registered college worldwide",
        "Exceptional digital connection buffers",
        "Genuine interest in technological developments",
        "Proactive leadership & team guiding values"
      ],
      borderGlow: "group-hover:border-amber-400/50",
      accent: "text-amber-400",
      bgClass: "cyber-glass"
    }
  ];

  return (
    <section id="about" className="py-24 px-4 md:px-8 border-b border-[#bc39fa]/10 relative">
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-500/5 rounded-full pointer-events-none blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#bc39fa]/10 border border-[#bc39fa]/20 font-mono text-xs text-purple-400 uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5" /> SECURE DOSSIER METRICS
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-neutral-100 tracking-tight uppercase">
            ABOUT THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-neon-purple font-black">PROGRAM</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed font-light">
            Understand the architectural fundamentals, prerequisites, and milestones of India's pre-eminent science & technology network of student ambassadors.
          </p>
        </div>

        {/* 3 Cyber Glass Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`group relative rounded-xl p-6 transition-all duration-300 flex flex-col justify-between ${card.bgClass}`}
              >
                {/* Visual Corner Ornaments */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-zinc-600 group-hover:border-cyan-400 transition-colors" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-zinc-600 group-hover:border-cyan-400 transition-colors" />

                <div className="space-y-4">
                  
                  {/* Top metadata Row */}
                  <div className="flex justify-between items-center bg-zinc-950/55 p-2 rounded border border-zinc-800/60">
                    <span className="font-mono text-[9px] text-zinc-500 font-bold uppercase tracking-widest">
                      {card.subtitle}
                    </span>
                    <span className="font-mono text-[8px] text-emerald-400 uppercase tracking-wider font-bold">
                      ● SCAN_ACC_OK
                    </span>
                  </div>

                  {/* Header Frame / Icon */}
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded border border-zinc-700/60 bg-zinc-950/40 ${card.accent}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-neutral-100 tracking-wide uppercase">
                      {card.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
                    {card.desc}
                  </p>

                  {/* Program Points */}
                  <div className="pt-2 space-y-2">
                    <span className="block font-mono text-[10px] text-zinc-500 uppercase tracking-wider">ROUTING OBJECTIVES:</span>
                    <ul className="space-y-2">
                      {card.points.map((p, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-zinc-300 font-mono">
                          <span className={`inline-block mt-1 w-1.5 h-1.5 rounded-sm ${card.accent} shrink-0`} />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Footer readout in card */}
                <div className="border-t border-zinc-900 pt-4 mt-6 flex justify-between items-center text-[10px] font-mono text-zinc-500">
                  <span>SEGMENT: REGION_0{idx + 1}</span>
                  <span className={`${card.accent} opacity-80 uppercase font-bold tracking-wider hover:underline cursor-pointer`}>
                    Dossier Linked &gt;
                  </span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
