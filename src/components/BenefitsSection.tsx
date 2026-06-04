import { motion } from 'motion/react';
import { Award, Trophy, Users, Shirt, Briefcase, Zap, Ticket, Star } from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      id: "certificate",
      title: "Official IIT Bombay Certificate",
      desc: "Earn an authentic, globally recognized credential validated directly by India's premier science and technology festival, IIT Bombay.",
      icon: Award,
      color: "from-cyan-400 to-sky-500",
      accent: "text-cyan-400"
    },
    {
      id: "leadership",
      title: "Leadership Experience",
      desc: "Architect technology networks, coordinate campus workshops, configure public representation channels, and enhance your core management competencies.",
      icon: Trophy,
      color: "from-purple-400 to-fuchsia-500",
      accent: "text-purple-400"
    },
    {
      id: "networking",
      title: "Elite Networking Connections",
      desc: "Coordinate directly with industry pioneers, eminent speakers, Techfest administrators, and brilliant peers from all major regional universities.",
      icon: Users,
      color: "from-[#00e5ff] to-cyan-500",
      accent: "text-[#00e5ff]"
    },
    {
      id: "merchandise",
      title: "Exclusive Cyber Merchandise",
      desc: "Secure limited-edition, custom manufactured Techfest jackets, branded shirts, hoodies, premium cyborg stickers, and high-tech utility gear.",
      icon: Shirt,
      color: "from-amber-400 to-orange-500",
      accent: "text-amber-400"
    },
    {
      id: "internships",
      title: "Internship Opportunities",
      desc: "Fast-track your career prospects with direct eligibility routes or executive recommendations with partnering tech giants and corporate sponsors.",
      icon: Briefcase,
      color: "from-emerald-400 to-teal-500",
      accent: "text-emerald-400"
    },
    {
      id: "rewards",
      title: "Performance Based Rewards",
      desc: "Earn cash allowances, high-value tech devices, secure vouchers, and physical gear based on the periodic audit points scored by your nodes.",
      icon: Zap,
      color: "from-rose-400 to-pink-500",
      accent: "text-rose-400"
    },
    {
      id: "access",
      title: "Direct Access to Events",
      desc: "Access premium restricted zones, exclusive concerts, international tech exhibitions, keynote lectures, and private masterclasses during Techfest.",
      icon: Ticket,
      color: "from-[#bc39fa] to-purple-500",
      accent: "text-[#bc39fa]"
    }
  ];

  return (
    <section id="benefits" className="py-24 px-4 md:px-8 border-b border-[#06b6d4]/10 relative">
      {/* Visual background spot lights */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-cyan-500/5 rounded-full pointer-events-none blur-[100px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-950/40 border border-cyan-500/20 font-mono text-xs text-cyan-400 uppercase tracking-widest">
            <Star className="w-3.5 h-3.5" /> SYSTEM BENCHMARK PERKS
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-neutral-100 tracking-tight uppercase">
            RECRUIT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#00e5ff] text-neon-cyan font-black">BENEFITS</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed font-light">
            Each ambassador is fully provisioned with critical high-tier rewards, direct physical assets, and authoritative credentials computed live based on node contribution metrics.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative rounded-xl border border-zinc-800/60 bg-gradient-to-b from-zinc-950/70 to-[#070712] p-5 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Embedded scanline background in each card */}
                <div className="absolute inset-0 scanlines opacity-5 pointer-events-none rounded-xl" />

                <div className="space-y-4">
                  {/* Top line indicator with hover glow */}
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">PERK_NODE_0{idx + 1}</span>
                    <span className="w-2 h-2 rounded-full bg-cyan-500/20 group-hover:bg-cyan-400 transition-colors duration-300 shadow-[0_0_10px_rgba(0,229,255,0.7)]" />
                  </div>

                  {/* Icon Frame */}
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 shadow-inner text-cyan-400 transition-transform duration-300 group-hover:scale-110">
                      <IconComp className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="font-display text-sm md:text-base font-bold text-slate-100 tracking-wide uppercase transition-colors duration-300 group-hover:text-cyan-300 leading-tight">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                {/* Footer specs */}
                <div className="border-t border-zinc-900/80 pt-3 mt-5 flex justify-between items-center text-[9px] font-mono text-zinc-500">
                  <span>CRYPTO_VERIFIED_SIGN</span>
                  <span className={`${item.accent} font-extrabold uppercase`}>READY_HASH</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
