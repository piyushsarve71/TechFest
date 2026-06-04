import { useState, useEffect } from 'react';
import { Terminal, Shield, Zap, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenApply: () => void;
}

export default function Navbar({ onOpenApply }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'Leaderboard', href: '#leaderboard' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Rewards', href: '#rewards' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030307]/80 backdrop-blur-md border-b border-cyan-500/15 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* IIT Bombay Techfest Branding */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-9 h-9 rounded border border-cyan-400 bg-cyan-950/20 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
              <span className="font-display font-black text-xs text-cyan-400 group-hover:scale-110 transition-transform">TF</span>
              <div className="absolute inset-0 border border-cyan-500/30 rounded-sm animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-display text-[15px] font-black tracking-widest text-[#f8fafc] group-hover:text-cyan-300 transition-colors">
                  TECHFEST
                </span>
                <span className="font-mono text-[9px] text-[#00e5ff] border border-cyan-400/40 px-1 py-0.2 rounded font-extrabold">
                  CA
                </span>
              </div>
              <span className="block font-mono text-[8px] text-zinc-500 uppercase tracking-widest leading-none mt-0.5">
                IIT BOMBAY Mainframe
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-[11px] text-zinc-400 uppercase tracking-widest hover:text-cyan-400 transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right Header Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              PORT SECURE
            </span>
            <button
              onClick={onOpenApply}
              className="relative overflow-hidden font-mono text-[11px] font-extrabold tracking-widest bg-cyan-400 text-black px-5 py-2.5 rounded hover:bg-cyan-300 transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)] active:scale-95 duration-150"
            >
              [ APPLY NOW ]
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center md:hidden gap-3">
            <button
              onClick={onOpenApply}
              className="font-mono text-[9px] font-extrabold tracking-widest bg-cyan-400 text-black px-3 py-1.5 rounded cursor-pointer"
            >
              APPLY
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 border border-zinc-800 text-zinc-400 hover:text-white rounded hover:border-cyan-500/40"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Slide-down */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070712] border-b border-cyan-500/20 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-mono text-xs text-zinc-400 uppercase tracking-widest py-1.5 hover:text-cyan-400 hover:pl-2 transition-all"
            >
              &gt; {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-cyan-500/10 flex justify-between items-center">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
              CA REGISTRY v2.6
            </span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApply();
              }}
              className="font-mono text-xs bg-cyan-400 text-black px-4 py-2 rounded font-extrabold tracking-wider"
            >
              [ SECURE ACCESS ]
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
