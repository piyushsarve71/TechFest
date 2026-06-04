import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Bot, X, Send, Zap, Trash2, ArrowDown, HelpCircle, Shield, Volume2, VolumeX } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AetherChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "[AETHER-MAINFRAME-CONNECTIVITY: OK]\nGreetings, Cadet. I am **AETHER (Autonomous Engineering Taskforce & Helper)**, IIT Bombay Techfest's neural conversational proxy.\n\nI am configured to answer FAQs, list reward specifications, and buffer your application diagnostics. How can I assist your terminal today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showScrollDown, setShowScrollDown] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Web Audio synth for retro-cyber sound bytes
  const playBeep = (freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.03) => {
    if (!soundEnabled) return;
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
      // Browser autoplay restriction, ignore
    }
  };

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
    setShowScrollDown(!isAtBottom);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      playBeep(600, 0.15, 'sawtooth', 0.04);
      setTimeout(() => playBeep(850, 0.12, 'sine', 0.04), 100);
    } else {
      playBeep(400, 0.1, 'sine', 0.03);
    }
  }, [isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);
    playBeep(700, 0.05, 'sine', 0.03);

    // Prepare message array for API proxy
    const textHistory = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: textHistory })
      });

      const data = await response.json();
      
      // Delay response slightly to simulate neural routing decryption
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `aeth-${Date.now()}`,
            role: 'assistant',
            content: data.text || "[ERROR] Transmission distorted. Retrying handshake...",
            timestamp: new Date()
          }
        ]);
        setIsLoading(false);
        playBeep(900, 0.15, 'sine', 0.03);
      }, 700);

    } catch (err) {
      console.error("Neural sync failed:", err);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: "[Neural Routing Interrupted]\nLocal database backup active. It seems my direct uplink is experiencing noise, but my local archives indicate:\n\n- College students worldwide of any year can join.\n- Score CA Points by initializing events, student outreach, and logging active referrals.\n- Tiers provide direct certification, elite hoodies, and IIT Bombay trophies.\n- Tap **[ APPLY NOW ]** in the navbar to open the application module.",
            timestamp: new Date()
          }
        ]);
        setIsLoading(false);
        playBeep(250, 0.3, 'triangle', 0.05);
      }, 800);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "[MAIN-DIRECTORY TERMINALS RESET]\nGreetings. Ready for new diagnostic queries.",
        timestamp: new Date()
      }
    ]);
    playBeep(200, 0.15, 'sawtooth', 0.04);
  };

  // Helper template questions
  const quickQuestions = [
    { label: "⚙️ How to Apply?", text: "How can I apply for the Campus Ambassador Program?" },
    { label: "🏆 Reward Tiers", text: "What are the reward tiers and points achievements?" },
    { label: "🎓 Who can join?", text: "Who is eligible to join the program? Am I eligible?" },
    { label: "📞 Support Coordinates", text: "How do I contact the support council or discord?" }
  ];

  return (
    <>
      {/* 1. Pulsing Floating Assistant Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          id="aether-pulse-trigger"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 text-black shadow-[0_0_25px_rgba(6,182,212,0.5)] cursor-pointer group"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-neutral-900 group-hover:rotate-90 transition-transform duration-200" />
          ) : (
            <div className="relative">
              <MessageSquare className="w-6 h-6 text-neutral-900" />
              <span className="absolute -top-1.5 -right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
            </div>
          )}
          
          {/* Animated Background Ring glow */}
          <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ping opacity-25 pointer-events-none" />
        </motion.button>
      </div>

      {/* 2. Chat Terminal Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed bottom-24 right-4 md:right-6 z-40 w-[calc(100vw-32px)] sm:w-[420px] h-[550px] bg-[#05050f]/95 border border-cyan-500/30 rounded-xl shadow-[0_0_50px_rgba(188,57,250,0.15)] overflow-hidden flex flex-col backdrop-blur-md">
            
            {/* Holographic grid lines background overlay */}
            <div className="absolute inset-0 bg-cyber-grid opacity-[0.03] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400" />

            {/* HEADER FRAME */}
            <div className="relative px-4 py-3.5 border-b border-cyan-500/20 bg-zinc-950/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Holographic avatar wave animation container */}
                <div className="relative w-9 h-9 rounded border border-cyan-500/40 bg-cyan-900/10 flex items-center justify-center overflow-hidden">
                  <Bot className="w-5 h-5 text-cyan-400 animate-pulse" />
                  {/* Micro neural heartbeat beam */}
                  <div className="absolute bottom-1 left-2 right-2 h-[2px] bg-cyan-400/60 rounded animate-bounce" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="font-display text-sm font-black text-white tracking-widest leading-none">AETHER.AI</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <span className="block font-mono text-[8px] text-cyan-400 uppercase tracking-wider mt-0.5">
                    IITB TE_NEURAL_UPLINK
                  </span>
                </div>
              </div>

              {/* Toolbar */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSoundEnabled(!soundEnabled);
                    playBeep(800, 0.05, 'sine');
                  }}
                  title={soundEnabled ? "Disable interface beeps" : "Enable interface beeps"}
                  className="p-1.5 border border-zinc-800 rounded bg-zinc-900/40 hover:bg-[#00e5ff]/10 hover:text-cyan-400 text-zinc-400 transition-all cursor-pointer"
                >
                  {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={clearChat}
                  title="Wipe transmission logs"
                  className="p-1.5 border border-zinc-800 rounded bg-zinc-900/40 hover:bg-red-500/10 hover:text-red-400 text-zinc-400 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 border border-zinc-800 rounded bg-zinc-900/40 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* MESSAGE CHRONOLOGY FEED */}
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-hide relative"
            >
              <div className="text-[10px] text-center font-mono text-cyan-400/40 border-b border-dashed border-cyan-500/10 pb-2 mb-4 uppercase tracking-widest flex items-center justify-center gap-1.5">
                <Shield className="w-3 h-3 text-cyan-400/40" /> Handshake Completed - Encrypted Dialogue Secure
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed border relative font-sans ${
                      msg.role === 'user'
                        ? 'bg-zinc-950/80 border-cyan-500/20 text-slate-100 shadow-[inset_0_0_10px_rgba(6,182,212,0.02)]'
                        : 'bg-zinc-950/45 border-purple-500/20 text-zinc-300'
                    }`}
                  >
                    {/* Visual indicators for role decoration */}
                    {msg.role === 'assistant' && (
                      <span className="absolute -top-1.5 -left-1 px-1 py-0.2 rounded bg-purple-950/50 border border-purple-400/40 font-mono text-[7px] text-purple-400 font-extrabold uppercase">
                        AETH
                      </span>
                    )}

                    {/* Pre-formatted message body renderer supporting markdown-style line breaks and list structures */}
                    <div className="space-y-1.5 whitespace-pre-wrap">
                      {msg.content.split('\n').map((line, key) => {
                        // Support bold headers with ** text
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return (
                            <strong key={key} className="block font-display text-xs text-white uppercase tracking-wider pt-1">
                              {line.replace(/\*\*/g, '')}
                            </strong>
                          );
                        }
                        // Support list items with - bullet styles
                        if (line.startsWith('- ')) {
                          return (
                            <div key={key} className="flex gap-1.5 pl-1">
                              <span className="text-[#00e5ff] font-mono select-none">&gt;</span>
                              <span>{line.substring(2)}</span>
                            </div>
                          );
                        }
                        return <p key={key} className="font-light">{line}</p>;
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {/* Generating typing block loader queue */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-950/45 border border-purple-500/20 rounded-xl px-4 py-3 w-16 flex items-center justify-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce delay-75" />
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce delay-150" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce delay-300" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* FLOATING ACTION CHIPS (QUICK DIALOGUES) */}
            <div className="px-4 py-2 border-t border-zinc-900 bg-zinc-950/55 flex gap-2 overflow-x-auto scrollbar-hide shrink-0">
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(q.text)}
                  className="shrink-0 font-mono text-[9px] font-extrabold text-cyan-400 bg-cyan-950/20 border border-cyan-400/30 px-2.5 py-1.5 rounded-md hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all cursor-pointer select-none"
                >
                  {q.label}
                </button>
              ))}
            </div>

            {/* GLOWING INPUT CONTROLLER PANEL */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputMessage);
              }}
              className="p-3 border-t border-cyan-500/20 bg-zinc-950 flex items-center gap-2 relative"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Query ambassador database..."
                className="flex-grow bg-[#0c0d1b] border border-cyan-500/25 rounded-lg px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 font-sans"
              />

              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="bg-gradient-to-tr from-purple-600 to-cyan-500 text-black font-extrabold p-2.5 rounded-lg transition-all duration-150 active:scale-95 hover:brightness-110 cursor-pointer disabled:opacity-40 shrink-0 shadow-[0_0_10px_rgba(0,229,255,0.2)]"
              >
                <Send className="w-3.5 h-3.5" />
              </button>

              {/* Scroll down capsule bubble inside body */}
              {showScrollDown && (
                <button
                  type="button"
                  onClick={scrollToBottom}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-1 font-mono text-[8px] bg-cyan-500 text-black px-2 py-1 rounded-full text-center hover:brightness-110 select-none cursor-pointer duration-150 transition-transform"
                >
                  LATEST LOGS <ArrowDown className="w-2.5 h-2.5" />
                </button>
              )}
            </form>

            {/* Corner details decoration */}
            <div className="absolute bottom-1 right-2 pointer-events-none font-mono text-[6px] text-zinc-600 select-none">
              AETHER CORE v3.5 // CONVERSATIONAL
            </div>

          </div>
        )}
      </AnimatePresence>
    </>
  );
}
