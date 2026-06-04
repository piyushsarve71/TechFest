import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Shield, Users, Globe, Play, Server, Zap, Compass, Terminal, ShieldAlert } from 'lucide-react';

interface StatCounterProps {
  value: number;
  suffix: string;
  duration?: number;
}

function StatCounter({ value, suffix, duration = 1.5 }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    requestAnimationFrame(step);
  }, [isInView, value, duration]);

  return (
    <span ref={elementRef} className="font-display text-4xl sm:text-5xl font-black text-white tracking-widest text-neon-cyan">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function DashboardSection() {
  const [liveLogs, setLiveLogs] = useState<string[]>([
    "INITIALIZING MAINFRAME HANDSHAKE...",
    "NODE SECURED AT LOCATION: DELHI_GRID (PING 28ms)",
    "CA DIRECTORY DATABASE CONNECTED [15,820 ENTRIES FOUND]",
    "STABLE HANDSHAKE AT BHOPAL_GRID",
    "VERIFIED ONBOARDING: CADET_0182 (ANURAG SHAH)",
  ]);

  const stats = [
    {
      id: "ambassadors",
      label: "TOTAL AMBASSADORS",
      value: 15450,
      suffix: "+",
      description: "Distributed cyber nodes active",
      icon: Users,
    },
    {
      id: "colleges",
      label: "COLLEGES SIGNED",
      value: 2840,
      suffix: "+",
      description: "Regional grid segments online",
      icon: Globe,
    },
    {
      id: "events",
      label: "COORDINATED ACTIONS",
      value: 350,
      suffix: "+",
      description: "Workshops and sessions hosted",
      icon: Play,
    },
    {
      id: "rewards",
      label: "REWARDS DISTRIBUTED",
      value: 500000,
      suffix: "/-",
      description: "INR worth of cadet items allocated",
      icon: Zap,
    }
  ];

  // Random log generator to simulate real-time cyber telemetry
  useEffect(() => {
    const handleLogInterval = setInterval(() => {
      const places = ["MUMBAI_NODE", "DELHI_GRID", "BANGALORE_CORE", "PUNE_SEGMENT", "HYDERABAD_HUB", "CHENN_PORT", "KOLKATA_LINE", "GUWAH_GRID"];
      const names = ["Aarati G.", "Devendra P.", "Rohit K.", "Sneha S.", "Pranav M.", "Krish D.", "Rishita W."];
      const items = ["Certificate allocated", "Bonus badge active", "Event approval broadcasted", "CA packet verified", "Level 2 elevation verified"];
      
      const randomPlace = places[Math.floor(Math.random() * places.length)];
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomItem = items[Math.floor(Math.random() * items.length)];

      const freshLog = `[${new Date().toLocaleTimeString()}] TF-NODE_${Math.floor(10 + Math.random() * 90)}: Onboarding update by ${randomName} @ ${randomPlace} -> ${randomItem}`;
      
      setLiveLogs((prev) => {
        const sliced = prev.slice(-4);
        return [...sliced, freshLog];
      });
    }, 4500);

    return () => clearInterval(handleLogInterval);
  }, []);

  return (
    <section id="dashboard" className="py-24 px-4 md:px-8 border-b border-[#06b6d4]/10 relative bg-[#040409]">
      {/* Background vector pattern lines */}
      <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none opacity-20">
        <svg width="100%" height="100%">
          <line x1="10%" y1="0" x2="30%" y2="100%" stroke="rgba(0, 240, 255, 0.1)" strokeWidth="1" />
          <line x1="90%" y1="0" x2="70%" y2="100%" stroke="rgba(209, 54, 255, 0.1)" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-zinc-950/80 border border-cyan-500/30 font-mono text-xs text-cyan-400 uppercase tracking-widest">
            <Server className="w-3.5 h-3.5 animate-pulse" /> LIVE CYBERNETIC MAINFRAME
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-neutral-100 uppercase tracking-tight">
            MISSION <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#bc39fa] text-neon-cyan select-none">DASHBOARD</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed font-light">
            Real-time status updates from the IIT Bombay Techfest Campus Ambassador mainframe servers database indicating node density and active regional grids.
          </p>
        </div>

        {/* Dashboard Grid Container: Left Side Core Counters / Right Side Terminal Stream */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: 4 Stat Counters */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={stat.id}
                  className="relative overflow-hidden rounded-xl bg-zinc-950/60 border border-zinc-800/80 p-6 flex flex-col justify-between shadow-lg hover:border-cyan-400/35 transition-all duration-300"
                >
                  {/* Glowing vertical outline decoration */}
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-l" />

                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider">TELEMETRY_STAT_0{idx + 1}</span>
                      <IconComponent className="w-5 h-5 text-cyan-400/70" />
                    </div>

                    <div className="space-y-1">
                      <StatCounter value={stat.value} suffix={stat.suffix} />
                      <h4 className="font-display font-black text-xs text-zinc-400 uppercase tracking-widest">
                        {stat.label}
                      </h4>
                    </div>

                    <p className="font-sans text-xs text-zinc-500 font-light">
                      {stat.description}
                    </p>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute bottom-1 right-2 font-mono text-[8px] text-zinc-700/80 uppercase">
                    SYS_READ_SECURE
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Panel: Holographic Terminal Readout */}
          <div className="lg:col-span-5 flex">
            <div className="w-full flex flex-col justify-between rounded-xl border border-[#bc39fa]/20 bg-[#070715]/75 p-5 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#bc39fa]/60" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#bc39fa]/60" />

              {/* Grid backdrop */}
              <div className="absolute inset-0 scanlines opacity-10 pointer-events-none" />

              <div className="space-y-4 w-full">
                {/* Header terminal status */}
                <div className="flex justify-between items-center border-b border-[#bc39fa]/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    <span className="font-mono text-xs text-purple-300 tracking-wider font-bold">PORT LOGS [SECURE_CORE]</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
                    <span className="font-mono text-[9px] text-zinc-400 font-bold uppercase">SYNC_OK</span>
                  </div>
                </div>

                {/* Simulated text feeds */}
                <div className="space-y-3 font-mono text-[10px] sm:text-xs">
                  {liveLogs.map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`pb-1.5 border-b border-zinc-900/60 last:border-0 ${
                        index === liveLogs.length - 1
                          ? 'text-cyan-400 font-bold'
                          : 'text-zinc-400 font-light'
                      }`}
                    >
                      <span className="text-[#bc39fa] mr-1.5">&gt;</span> {log}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Small graphic statistics indicator or chart mock */}
              <div className="pt-4 mt-4 border-t border-zinc-900">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest">REGIONAL BUFFER ENHANCEMENT</span>
                  <span className="font-mono text-[9px] text-cyan-400 font-bold">94.2% POWER</span>
                </div>
                {/* Simulated vector loading line wrapper using HTML divs */}
                <div className="h-1.5 bg-zinc-950 border border-zinc-800 rounded overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 animate-[pulse-slow_3s_infinite]" style={{ width: '94.2%' }} />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
