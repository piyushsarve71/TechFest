import { Shield, Sparkles, Youtube, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

export default function FooterSection() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/techfest_iitbombay' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com' }
  ];

  const quickLinks1 = [
    { name: 'About Team', href: '#about' },
    { name: 'Roadmap Milestone', href: '#roadmap' },
    { name: 'CA Dashboard', href: '#dashboard' }
  ];

  const quickLinks2 = [
    { name: 'Eligibility', href: '#faq' },
    { name: 'Perks Database', href: '#benefits' },
    { name: 'Accreditation Tiers', href: '#rewards' }
  ];

  return (
    <footer className="relative bg-[#030307] border-t border-[#06b6d4]/10 pt-20 pb-8 px-4 md:px-8 overflow-hidden">
      {/* Background horizontal styling lines */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-cyan-500/20 via-[#bc39fa]/20 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 mb-12 border-b border-zinc-900">
          
          {/* Col 1: Techfest Logo branding profile */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded border border-cyan-400 bg-cyan-950/20 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                <span className="font-display font-black text-sm text-[#00e5ff]">TF</span>
              </div>
              <div>
                <h3 className="font-display text-lg font-black tracking-widest text-[#f8fafc] leading-none mb-0.5">
                  TECHFEST
                </h3>
                <span className="block font-mono text-[9px] text-[#00e5ff] uppercase tracking-widest">
                  IIT Bombay Mainframe v2.60
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-zinc-500 leading-relaxed font-light max-w-sm">
              Asia's pre-eminent science & technology festival. Over 175,000+ technical minds cooperating nationwide to establish the blueprint of future innovations.
            </p>

            {/* Social Grid icons */}
            <div className="pt-2 flex items-center gap-3">
              {socials.map((soc) => {
                const IconComponent = soc.icon;
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 border border-zinc-850 hover:border-cyan-500/50 rounded bg-zinc-950 text-cyan-400/80 hover:text-cyan-400 transition-colors"
                    aria-label={`Visit Techfest ${soc.name}`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Navigation Map 1 */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display text-xs font-bold text-zinc-400 uppercase tracking-widest">
              SYSTEM LINKS
            </h4>
            <ul className="space-y-1.5">
              {quickLinks1.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-mono text-xs text-zinc-500 hover:text-[#00e5ff] transition-colors"
                  >
                    &gt; {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation Map 2 */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display text-xs font-bold text-zinc-400 uppercase tracking-widest">
              INFO SCHEMAS
            </h4>
            <ul className="space-y-1.5">
              {quickLinks2.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.href}
                    className="font-mono text-xs text-zinc-500 hover:text-[#00e5ff] transition-colors"
                  >
                    &gt; {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info Details */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs text-zinc-500">
            <h4 className="font-display text-xs font-bold text-zinc-400 uppercase tracking-widest">
              CONTACT MAIN_PORT
            </h4>
            
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400/80 shrink-0" />
                <span className="leading-tight">Techfest Office, Students Activity Centre, IIT Bombay, Powai, Mumbai - 400076</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400/80 shrink-0" />
                <a href="mailto:ca@techfest.org" className="hover:text-[#00e5ff] transition-colors">ca@techfest.org</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400/80 shrink-0" />
                <a href="tel:+912225764022" className="hover:text-[#00e5ff] transition-colors">+91 (22) 2576 4022</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright details and auxiliary links */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] sm:text-xs font-mono text-zinc-600 gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p>© 2026 IIT Bombay Techfest Campus Ambassador Mainframe. All rights reserved.</p>
            <p className="text-[9px] text-zinc-700 uppercase tracking-tight">Designed in compliance with Cyber Ambassador Protocol Level 26</p>
          </div>

          {/* Terms & Privacy */}
          <div className="flex items-center gap-4">
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                alert("Security Disclaimer: All data provided during Ambassador registration remains encrypted in secure cookies / volatile memory buffer in strict compliance with virtual rights standard 2026.");
              }}
              className="hover:text-cyan-400 transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-zinc-800">|</span>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                alert("Terms: By registering as an ambassador Cadet you agree to diligently execute campus outreach missions and promote creative digital engineering.");
              }}
              className="hover:text-cyan-400 transition-colors"
            >
              Terms & Conditions
            </a>
            
            {/* Scroll-to-Top trigger button */}
            <button
              onClick={handleScrollTop}
              className="p-2 border border-zinc-800 hover:border-cyan-400 text-zinc-500 hover:text-cyan-400 rounded transition-all cursor-pointer bg-zinc-950"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
