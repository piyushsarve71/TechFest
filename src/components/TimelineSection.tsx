import { motion } from 'motion/react';
import { Share2, Users, Volume2, Calendar, TrendingUp, ShieldAlert, Layers } from 'lucide-react';

export default function TimelineSection() {
  const steps = [
    {
      id: 1,
      title: "Promote Techfest Outreach",
      timelineLabel: "PHASE_01",
      desc: "Broadcast official Techfest media campaigns, share graphic announcements, and manage digital student buffers inside your regional campus channel.",
      icon: Share2,
      color: "border-cyan-500/20 text-cyan-400 group-hover:border-cyan-400",
      accent: "bg-cyan-400"
    },
    {
      id: 2,
      title: "Build Campus Tech Community",
      timelineLabel: "PHASE_02",
      desc: "Establish a central regional node/club on your campus. Connect students fascinated by coding, robotics, aerospace engineering, or digital design.",
      icon: Users,
      color: "border-purple-500/20 text-purple-400 group-hover:border-purple-400",
      accent: "bg-purple-400"
    },
    {
      id: 3,
      title: "Conduct Awareness Campaigns",
      timelineLabel: "PHASE_03",
      desc: "Distribute details about Techfest competitions, hackathons, and global visual showpieces to increase interest and student attention metrics.",
      icon: Volume2,
      color: "border-[#00e5ff]/20 text-[#00e5ff] group-hover:border-[#00e5ff]",
      accent: "bg-[#00e5ff]"
    },
    {
      id: 4,
      title: "Organize Local Workshops",
      timelineLabel: "PHASE_04",
      desc: "Collaborate directly with the IIT Bombay tech team to curate and execute coding seminars, robotics classes, or interactive web dev showcases in your college.",
      icon: Calendar,
      color: "border-amber-500/20 text-amber-400 group-hover:border-amber-400",
      accent: "bg-amber-400"
    },
    {
      id: 5,
      title: "Increase Festival Representation",
      timelineLabel: "PHASE_05",
      desc: "Coordinate transport buffers or group registers, ensuring maximum registration counts from your institution, leading to premium Level-4 status.",
      icon: TrendingUp,
      color: "border-emerald-500/20 text-emerald-400 group-hover:border-emerald-400",
      accent: "bg-emerald-400"
    }
  ];

  return (
    <section id="roadmap" className="py-24 px-4 md:px-8 border-b border-[#06b6d4]/10 relative bg-zinc-950/30">
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full pointer-events-none blur-[120px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#00e5ff]/10 border border-[#00e5ff]/20 font-mono text-xs text-[#00e5ff] uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" /> CORE CADET ROADMAP
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-neutral-100 uppercase tracking-tight">
            RESPONSIBILITIES <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00e5ff] to-cyan-400 text-neon-cyan select-none">TIMELINE</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-400 font-light">
            An established cyber timeline designed to systematically develop your leadership credentials, from broadcasting outreach channels to hosting regional events.
          </p>
        </div>

        {/* Timeline Path Structure */}
        <div className="relative border-l-2 border-zinc-800/80 ml-4 md:ml-32 space-y-12">
          
          {/* Cyber nodes */}
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12 group"
              >
                
                {/* Node marker circle */}
                <span className="absolute -left-[11px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#030307] border-2 border-zinc-800 z-10 transition-colors duration-300 group-hover:border-cyan-400 shadow-[0_0_10px_rgba(3,3,7,0.8)]">
                  <span className={`h-1.5 w-1.5 rounded-full ${step.accent} animate-pulse`} />
                </span>

                {/* Left side label for DESKTOP (displays nicely formatted dates or labels) */}
                <div className="hidden md:block absolute right-[100%] mr-12 top-1.5 text-right w-20 font-mono">
                  <span className="block text-[11px] text-zinc-500 font-extrabold uppercase tracking-widest">{step.timelineLabel}</span>
                  <span className="block text-[9px] text-[#00e5ff] uppercase tracking-wider font-medium">CADET_DUTY</span>
                </div>

                {/* Mobile phase indicator badge inline */}
                <div className="md:hidden inline-block mb-2 font-mono text-[9px] bg-cyan-950/40 text-cyan-400 px-2.5 py-0.5 border border-cyan-500/20 rounded-md font-bold tracking-widest uppercase">
                  {step.timelineLabel} • CADET DUTY
                </div>

                {/* Card Container */}
                <div className="relative rounded-xl border border-zinc-900 bg-[#070715]/40 hover:bg-[#070715]/70 p-5 md:p-6 transition-all duration-300 hover:border-cyan-400/30 shadow-md">
                  {/* Glowing vertical lines in hover card */}
                  <div className={`absolute top-0 bottom-0 left-0 w-0.5 ${step.accent} opacity-0 group-hover:opacity-100 transition-opacity rounded`} />
                  
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    {/* Icon container */}
                    <div className={`p-2.5 rounded border ${step.color} bg-zinc-950/60 shadow-lg mt-0.5`}>
                      <IconComponent className="w-5.5 h-5.5" />
                    </div>
                    {/* Details content */}
                    <div className="space-y-1">
                      <h3 className="font-display font-medium text-base sm:text-lg text-neutral-100 tracking-wide uppercase transition-colors duration-300 group-hover:text-[#00e5ff]">
                        {step.title}
                      </h3>
                      <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
