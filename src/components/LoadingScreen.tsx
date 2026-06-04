import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Shield, Wifi, Database } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [percent, setPercent] = useState(0);
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "INITIALIZING COGNITIVE INTERFACE PROTOCOLS..."
  ]);
  const [shouldExit, setShouldExit] = useState(false);

  useEffect(() => {
    // Increment percent count
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setShouldExit(true);
            setTimeout(onComplete, 800);
          }, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8 + 3);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Append tech logger triggers based on percent loading range
  useEffect(() => {
    const logsMap: Record<number, string> = {
      15: "CONNECTING TO SECURE PROXY GATEWAY [PORT: 3000]...",
      30: "CONFIGURING MULTIPLEX NETWORK PATHS...",
      45: "FETCHING CADET CREDENTIAL DIRECTORY...",
      65: "SYNCING BHOPAL, DELHI, AND MUMBAI HUB NODES...",
      80: "ENCRYPTING APPLICATION FORM COGNITIONS...",
      90: "CORES ONLINE: SECTORS FULLY AUTHORIZED.",
    };

    const triggers = Object.keys(logsMap).map(Number).sort((a, b) => a - b);
    const triggered = triggers.find((t) => percent >= t && !terminalLines.includes(logsMap[t]));

    if (triggered) {
      setTerminalLines((prev) => [...prev, logsMap[triggered]]);
    }
  }, [percent, terminalLines]);

  return (
    <AnimatePresence>
      {!shouldExit && (
        <motion.div
          id="loading-main"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 bg-[#030307] z-[100] flex flex-col justify-center items-center p-6 select-none select-none scrollbar-hide"
        >
          {/* Subtle cyber background overlay grids */}
          <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />
          <div className="absolute inset-0 scanlines opacity-5 pointer-events-none" />

          <div className="w-full max-w-md relative p-8 rounded-xl border border-cyan-500/10 bg-[#070712]/90 shadow-[0_0_40px_rgba(0,229,255,0.05)]">
            
            {/* Tech Corner brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />

            {/* Core Animated spinning logo */}
            <div className="flex justify-center mb-8 relative">
              <div className="w-24 h-24 rounded-full border-4 border-dashed border-[#00e5ff]/20 flex items-center justify-center animate-[spin_15s_linear_infinite]">
                <div className="w-16 h-16 rounded-full border border-dashed border-[#bc39fa]/30" />
              </div>
              {/* Inner core display terminal icon */}
              <div className="absolute inset-x-0 inset-y-0 flex items-center justify-center">
                <Terminal className="w-8 h-8 text-[#00e5ff] animate-pulse" />
              </div>
            </div>

            {/* Title / Description */}
            <div className="text-center space-y-1">
              <h1 className="font-display text-xl font-black text-white tracking-widest leading-none mb-1">
                TECHFEST MAINFRAME
              </h1>
              <p className="font-mono text-[9px] text-[#00e5ff] tracking-widest uppercase font-bold">
                BOOT SEQUENCE IN PROGRESS...
              </p>
            </div>

            {/* Percentage loaded progress bar counters */}
            <div className="mt-8 space-y-2">
              <div className="flex justify-between items-center font-mono text-[10px] text-zinc-500">
                <span className="uppercase tracking-widest">COGNITIVE COMPILING</span>
                <span className="text-[#00e5ff] font-bold tracking-widest">{percent >= 100 ? 100 : percent}%</span>
              </div>
              
              {/* Core loading vector line */}
              <div className="h-1 bg-[#0c0f20] border border-cyan-500/10 rounded overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-[#bc39fa] transition-all duration-150 ease-out shadow-[0_0_8px_rgba(0,229,255,0.7)]" 
                  style={{ width: `${percent >= 100 ? 100 : percent}%` }}
                />
              </div>
            </div>

            {/* Mini Log terminal window inside loader */}
            <div className="mt-6 border border-zinc-800/40 bg-black/60 rounded-lg p-3 font-mono text-[9px] text-zinc-500 h-28 overflow-y-auto scrollbar-hide space-y-2">
              {terminalLines.map((log, listIdx) => (
                <div 
                  key={listIdx} 
                  className={listIdx === terminalLines.length - 1 ? "text-cyan-400 font-bold" : "font-light"}
                >
                  <span className="text-[#bc39fa] font-bold">&gt;&gt;</span> {log}
                </div>
              ))}
            </div>

            {/* Secure status bar footer */}
            <div className="mt-6 flex justify-between items-center text-[8px] font-mono text-zinc-600">
              <span className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-500" /> ENCRYPTION OK
              </span>
              <span className="flex items-center gap-0.5">
                <Database className="w-3 h-3" /> TF-ROOT Online
              </span>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
