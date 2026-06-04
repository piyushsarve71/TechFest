import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Search, Trophy, Users, Star, Flame, Sparkles, RefreshCw, Zap, Bot, Shield, ArrowUpRight, GraduationCap } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  cadetId: string;
  name: string;
  college: string;
  points: number;
  eventsOrganized: number;
  referrals: number;
  achievements: string[];
  tier: 'Elite' | 'Gold' | 'Silver' | 'Bronze';
  status: string;
}

export default function InteractiveLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [filterTier, setFilterTier] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [simulationActive, setSimulationActive] = useState<boolean>(false);
  const [justSimulatedRow, setJustSimulatedRow] = useState<string | null>(null);
  const [simulationLog, setSimulationLog] = useState<string>('AWAITING SIMULATION TRIGGER...');
  const [onboardedCadetMessage, setOnboardedCadetMessage] = useState<string | null>(null);

  const statsIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Sound generator
  const playTechSound = (freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.03) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gainNode.gain.setValueAtTime(gainVal, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio blocked or unsupported
    }
  };

  const fetchLeaderboard = async (isSync = false) => {
    if (isSync) setSyncing(true);
    try {
      const res = await fetch('/api/leaderboard');
      const data = await res.json();
      if (data.success) {
        setLeaderboard(data.leaderboard);
      }
    } catch (err) {
      console.error("Failed to load neural grid leaderboard:", err);
    } finally {
      setIsLoading(false);
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();

    // Dynamically catch custom cadet-onboarded event from the applicator form!
    const handleNewCadetOnboarded = (e: Event) => {
      const customEvent = e as CustomEvent;
      const cadet = customEvent.detail;
      
      if (cadet) {
        playTechSound(880, 0.4, 'sine', 0.05);
        setOnboardedCadetMessage(`CONNECTION SECURED: Cadet ${cadet.name} registered at ${cadet.college}. Added to Leaderboard directory!`);
        
        // Reload details
        fetchLeaderboard();

        // Expire message on short timeout
        setTimeout(() => {
          setOnboardedCadetMessage(null);
        }, 5000);
      }
    };

    window.addEventListener('cadet-onboarded', handleNewCadetOnboarded);
    return () => {
      window.removeEventListener('cadet-onboarded', handleNewCadetOnboarded);
    };
  }, []);

  // Handle simulation ticketing pulse
  const triggerTelemetrySimulation = async () => {
    try {
      const res = await fetch('/api/leaderboard/simulate', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        playTechSound(1200, 0.15, 'triangle', 0.04);
        setLeaderboard(data.leaderboard);
        setJustSimulatedRow(data.target);
        setSimulationLog(`[SIMULATION-UPDATE] Ambassador ${data.target} scored +${data.addedPoints} points from promotional actions!`);
        
        // Remove highlighting after 2.5 seconds
        setTimeout(() => {
          setJustSimulatedRow(null);
        }, 2200);
      }
    } catch (err) {
      console.error("Simulation trigger failed:", err);
    }
  };

  // Toggle active periodic tickers
  useEffect(() => {
    if (simulationActive) {
      playTechSound(500, 0.1, 'sawtooth', 0.02);
      statsIntervalRef.current = setInterval(() => {
        triggerTelemetrySimulation();
      }, 7000); // simulation interval pulse
    } else {
      if (statsIntervalRef.current) {
        clearInterval(statsIntervalRef.current);
      }
    }
    return () => {
      if (statsIntervalRef.current) {
        clearInterval(statsIntervalRef.current);
      }
    };
  }, [simulationActive]);

  // Filtering list based on Query and Category selection
  const filteredLeaderboard = leaderboard.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.cadetId.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterTier === 'All') return matchesSearch;
    return matchesSearch && c.tier === filterTier;
  });

  // Render Tier emblem indicators
  const renderTierBadge = (tier: string) => {
    switch (tier) {
      case 'Elite':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-purple-500/40 bg-purple-950/40 font-mono text-[9px] text-purple-400 font-extrabold uppercase tracking-widest shadow-[0_0_10px_rgba(188,57,250,0.25)]">
            <Star className="w-2.5 h-2.5" /> ELITE
          </span>
        );
      case 'Gold':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-amber-500/40 bg-amber-950/40 font-mono text-[9px] text-amber-400 font-extrabold uppercase tracking-widest">
            <Shield className="w-2.5 h-2.5" /> GOLD
          </span>
        );
      case 'Silver':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-cyan-500/40 bg-cyan-950/40 font-mono text-[9px] text-cyan-400 font-extrabold uppercase tracking-widest">
            <Award className="w-2.5 h-2.5" /> SILVER
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-orange-600/40 bg-orange-950/20 font-mono text-[9px] text-orange-400 font-bold uppercase tracking-widest">
            <Flame className="w-2.5 h-2.5" /> BRONZE
          </span>
        );
    }
  };

  const getPointsTarget = (points: number) => {
    if (points >= 7000) return 10000;
    if (points >= 4500) return 7000;
    if (points >= 3000) return 4500;
    return 3000;
  };

  return (
    <section id="leaderboard" className="py-24 px-4 md:px-8 border-b border-[#bc39fa]/10 relative">
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-cyan-500/5 rounded-full pointer-events-none blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* INTERACTION NOTIFIER BLOCK */}
        <AnimatePresence>
          {onboardedCadetMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="mb-8 p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.15)] flex items-center justify-between"
            >
              <div className="flex items-center gap-3 font-mono text-xs text-emerald-400">
                <Bot className="w-5 h-5 text-emerald-400 animate-bounce" />
                <span className="uppercase tracking-wider font-bold">{onboardedCadetMessage}</span>
              </div>
              <span className="font-mono text-[8px] text-emerald-400/60 uppercase">ONLINE SYNCHRONIZED</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 font-mono text-xs text-cyan-400 uppercase tracking-widest">
              <Trophy className="w-3.5 h-3.5" /> LIVE RECRUIT CLASSIFICATIONS
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-black text-neutral-100 uppercase tracking-tight">
              INTERACTIVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 text-neon-purple font-black select-none">LEADERBOARD</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed font-light max-w-2xl">
              Monitor top active ambassadors across regions. Simulate active promotional telemetry or submit your form to join the rankings list instantly.
            </p>
          </div>

          {/* TELEMETRY SIMULATION CONTROLS */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Live Ticker log readout */}
            <div className="hidden lg:block font-mono text-[9px] border border-zinc-800 bg-zinc-950/60 rounded px-3 py-2 text-zinc-500 text-right uppercase max-w-sm overflow-hidden whitespace-nowrap">
              <span className="text-cyan-400/80 mr-2">LOG:</span> 
              {simulationLog}
            </div>

            <button
              onClick={() => {
                playTechSound(700, 0.1, 'sine');
                triggerTelemetrySimulation();
              }}
              className="flex items-center gap-2 cursor-pointer font-mono text-[11px] border border-cyan-400/30 bg-cyan-950/15 hover:bg-cyan-500 hover:text-black py-2.5 px-4 rounded font-extrabold uppercase tracking-wider transition-all duration-150 shadow-[0_0_10px_rgba(6,182,212,0.1)] hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:border-cyan-400"
            >
              <Zap className="w-3.5 h-3.5" /> TRIGGER SIMULATION
            </button>

            <button
              onClick={() => {
                setSimulationActive(!simulationActive);
              }}
              className={`flex items-center gap-2 cursor-pointer font-mono text-[11px] py-2.5 px-4 rounded font-extrabold uppercase tracking-wider border transition-all duration-150 ${
                simulationActive
                  ? 'bg-emerald-500 text-black border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-pulse'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800'
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${simulationActive ? 'bg-black animate-ping' : 'bg-red-500'}`} />
              {simulationActive ? 'SIM TICK ACTIVE' : 'RUN SIM TICK'}
            </button>
          </div>
        </div>

        {/* FILTERS & SEARCH ACTIONS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
          
          {/* Search Area */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by cadet, college node, ID..."
              className="w-full bg-zinc-950/45 border border-zinc-800 text-sm text-zinc-200 placeholder-zinc-500 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-cyan-400 transition-colors font-sans"
            />
          </div>

          {/* Category Tabs */}
          <div className="md:col-span-7 flex gap-1.5 overflow-x-auto scrollbar-hide py-1">
            {['All', 'Elite', 'Gold', 'Silver', 'Bronze'].map((tier) => (
              <button
                key={tier}
                onClick={() => {
                  playTechSound(1000, 0.05, 'sine');
                  setFilterTier(tier);
                }}
                className={`font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-lg border transition-all cursor-pointer ${
                  filterTier === tier
                    ? 'border-cyan-400/50 bg-cyan-950/40 text-cyan-400 shadow-[inset_0_0_10px_rgba(6,182,212,0.15)] font-bold'
                    : 'border-zinc-800/60 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300 bg-zinc-950/20'
                }`}
              >
                {tier} {tier !== 'All' && 'TIER'}
              </button>
            ))}
          </div>

          {/* Sync Trigger button */}
          <div className="md:col-span-1 justify-end flex">
            <button
              onClick={() => fetchLeaderboard(true)}
              disabled={syncing}
              className="w-full relative flex items-center justify-center p-2.5 border border-zinc-800 bg-zinc-950/45 hover:bg-[#00e5ff]/5 rounded-lg text-zinc-400 hover:text-cyan-400 cursor-pointer duration-150 select-none disabled:opacity-40"
              title="Synchronize registry records"
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin text-cyan-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* HIGH CONTRAST MATRIX CLASSIFICATION LIST TABLE */}
        <div className="rounded-xl border border-zinc-800/70 bg-zinc-950/20 overflow-hidden backdrop-blur-sm">
          
          {/* Mobile view instructions warning */}
          <div className="xl:hidden px-4 py-2.5 bg-zinc-950/80 border-b border-zinc-900 font-mono text-[9px] text-zinc-500 text-center uppercase">
            &gt;&gt; Swipe row horizontal to scan complete metrics registries &lt;&lt;
          </div>

          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full text-left border-collapse font-sans">
              
              {/* Header registry designation parameters */}
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950/80 text-zinc-500 font-mono text-[10px] uppercase tracking-wider select-none">
                  <th className="py-4 px-6 text-center w-16">RANK</th>
                  <th className="py-4 px-4 w-32">CADET_ID</th>
                  <th className="py-4 px-4">AMBASSADOR DIRECTORY NODE</th>
                  <th className="py-4 px-4 text-center w-36">TIER ACHIEVEMENT</th>
                  <th className="py-4 px-4 text-center w-32 font-bold text-neutral-300">POINTS CODES</th>
                  <th className="py-4 px-4 text-center w-28">ACTIONS</th>
                  <th className="py-4 px-4 text-center w-24">REF</th>
                  <th className="py-4 px-6 w-96 font-light">BADGES ACTIVE</th>
                </tr>
              </thead>

              {/* Body */}
              <tbody className="divide-y divide-zinc-900">
                {isLoading ? (
                  <tr>
                    <td colSpan={8} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
                        <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest">WIPING TRANS_BUFFERS... HANDSHAKING REGISTRIES</span>
                      </div>
                    </td>
                  </tr>
                ) : filteredLeaderboard.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-16 text-center">
                      <p className="font-mono text-xs text-zinc-400 uppercase">NO CORRELATIVE NODES SIGNED ONLINE IN FILTER PRESETS</p>
                    </td>
                  </tr>
                ) : (
                  filteredLeaderboard.map((cadet, i) => {
                    const isTopThree = cadet.rank <= 3;
                    const isHighlighted = justSimulatedRow === cadet.name;

                    // Rank indicators
                    const renderRankVisuals = () => {
                      if (cadet.rank === 1) {
                        return (
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500 text-amber-400 font-display font-black text-xs shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                            01
                          </div>
                        );
                      }
                      if (cadet.rank === 2) {
                        return (
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-300/10 border border-slate-300 text-slate-300 font-display font-black text-xs">
                            02
                          </div>
                        );
                      }
                      if (cadet.rank === 3) {
                        return (
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-800/20 border border-amber-800 text-amber-700 font-display font-black text-xs">
                            03
                          </div>
                        );
                      }
                      return (
                        <div className="font-mono text-xs font-semibold text-zinc-500 text-center">
                          {cadet.rank < 10 ? `0${cadet.rank}` : cadet.rank}
                        </div>
                      );
                    };

                    // Compute Tier Progress bar percent
                    const pointsTarget = getPointsTarget(cadet.points);
                    const percent = Math.min((cadet.points / pointsTarget) * 100, 100);

                    return (
                      <tr
                        key={cadet.cadetId}
                        className={`transition-all duration-500 hover:bg-[#bc39fa]/5 select-none ${
                          isHighlighted 
                            ? 'bg-cyan-500/10 border-y border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)] font-bold' 
                            : 'bg-zinc-950/20'
                        }`}
                      >
                        {/* Rank cell */}
                        <td className="py-4 px-6 text-center">{renderRankVisuals()}</td>

                        {/* ID identifier cell */}
                        <td className="py-4 px-4">
                          <span className="font-mono text-[11px] font-bold text-[#00e5ff] tracking-widest">{cadet.cadetId}</span>
                        </td>

                        {/* Name / University cell */}
                        <td className="py-4 px-4 pr-10">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-display text-sm font-bold text-neutral-100 tracking-wide uppercase">
                                {cadet.name}
                              </span>
                              
                              {/* New Cadet Marker */}
                              {cadet.eventsOrganized === 0 && cadet.points === 500 && (
                                <span className="font-mono text-[7px] font-extrabold bg-emerald-500 text-black px-1 py-0.2 rounded animate-pulse select-none">NEW</span>
                              )}
                            </div>
                            <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block mt-0.5 whitespace-nowrap flex items-center gap-1">
                              <GraduationCap className="w-3.5 h-3.5 text-zinc-600 inline" /> {cadet.college}
                            </span>
                          </div>
                        </td>

                        {/* Tier classification cell */}
                        <td className="py-4 px-4 text-center">{renderTierBadge(cadet.tier)}</td>

                        {/* Points progress and score counter cell */}
                        <td className="py-4 px-4 text-center font-mono">
                          <div className="inline-block text-left w-24">
                            <div className="flex justify-between text-[11px] font-bold text-neutral-100 mb-1">
                              <span>{cadet.points}</span>
                              <span className="text-zinc-600 text-[9px]">/ {pointsTarget}</span>
                            </div>
                            {/* Visual Progress bar */}
                            <div className="w-full h-1 bg-zinc-900 rounded-full border border-zinc-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  cadet.tier === 'Elite'
                                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500'
                                    : cadet.tier === 'Gold'
                                    ? 'bg-amber-400'
                                    : 'bg-cyan-400'
                                }`}
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Coordinated Events organized cell */}
                        <td className="py-4 px-4 text-center">
                          <span className="font-mono text-xs text-neutral-200">{cadet.eventsOrganized}</span>
                        </td>

                        {/* Coordinated Referrals organized cell */}
                        <td className="py-4 px-4 text-center">
                          <span className="font-mono text-xs text-neutral-200">{cadet.referrals}</span>
                        </td>

                        {/* Badges and milestones array cell */}
                        <td className="py-4 px-6 pr-4">
                          <div className="flex flex-wrap gap-1.5 max-w-sm">
                            {cadet.achievements.map((badge, idx) => (
                              <span
                                key={idx}
                                className="font-mono text-[9px] uppercase tracking-wider bg-zinc-900/90 border border-zinc-800 rounded text-zinc-400 px-2 py-0.5 leading-relaxed font-light whitespace-nowrap"
                              >
                                {badge}
                              </span>
                            ))}
                          </div>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>

            </table>
          </div>

          {/* Table footer information row */}
          <div className="px-6 py-4 bg-zinc-950/60 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500">
            <span>GRID SYNCHRONIZATION: TF_CA_DATABASE_PORT ONLINE v2.60</span>
            <div className="flex items-center gap-4">
              <span>ACTIVE METRIC PARAMS: [ POINTS, EVENTS_ORG, REFERRALS ]</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> LIVE STREAM SECURITIES VERIFIED
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
