import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Bot } from 'lucide-react';
import { FaqItem } from '../types';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const faqs: FaqItem[] = [
    {
      id: "faq-1",
      category: "Eligibility Details",
      question: "Who is eligible to apply for the Campus Ambassador Program?",
      answer: "Any active college student enrolled in a registered university or technical institution worldwide can apply. Whether you are in your 1st year or final year, if you have a passion for technology, community organization, and leadership, we welcome your application dossier."
    },
    {
      id: "faq-2",
      category: "Registration Process",
      question: "What does the selection process look like?",
      answer: "After launching your Secure Applicator dossier on our portal (by clicking Apply Now), our Techfest regional mainframe scans your credentials. Successful applicants are shortlisted for a brief digital interview based on their interest statements and tech event experience. Candidates will receive their Level-1 Cadet Pass shortly after."
    },
    {
      id: "faq-3",
      category: "Rewards Allocation",
      question: "How are rewards and certificates distributed?",
      answer: "Ambassadors score CA points by executing various campus milestone missions (such as student outreach, organizing regional hackathons, or hosting tech webinars). Credentials and physical rewards (hoodies, Certificates, VIP Concert tickets, and Trophies) are authorized and shipped directly to your node coordinates based on your accrued points audit."
    },
    {
      id: "faq-4",
      category: "Time Commitment",
      question: "What is the expected weekly time commitment?",
      answer: "The program is designed to fit smoothly into a college student's schedule. You can expect to spend about 3 to 5 hours per week managing communications, hosting sessions, or propagating Techfest outreach. It is fully self-paced, allowing you to maximize points on your own terms."
    },
    {
      id: "faq-5",
      category: "Contact Support",
      question: "How do I contact the IIT Bombay Techfest Mainframe?",
      answer: "For instant support, queries, or node configuration assistance, you can mail our executive council directly at ca@techfest.org. Alternatively, you can drop an encrypted query on our Discord operations buffer to interface with a Senior Ambassador administrator."
    }
  ];

  return (
    <section id="faq" className="py-24 px-4 md:px-8 border-b border-[#bc39fa]/10 relative">
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full pointer-events-none blur-[120px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#bc39fa]/10 border border-[#bc39fa]/20 font-mono text-xs text-purple-400 uppercase tracking-widest">
            <Bot className="w-3.5 h-3.5" /> SECURE DIALOGUE BUFFERS
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-neutral-100 uppercase tracking-tight">
            FREQUENTLY <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-neon-purple select-none font-black">ASKED QUESTIONS</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed font-light">
            Quickly resolve inquiries and decrypt administrative rules regarding ambassador permissions, rewards, selection protocols, and timelines.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-cyan-400/50 bg-gradient-to-r from-cyan-950/20 to-zinc-950/70 shadow-[0_0_15px_rgba(6,182,212,0.06)]'
                    : 'border-zinc-800/60 bg-zinc-950/35 hover:border-zinc-700/60'
                }`}
              >
                {/* Accordion Toggle Header */}
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer focus:outline-none"
                >
                  <div className="space-y-1 pr-4">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">
                      {faq.category}
                    </span>
                    <h3 className={`font-display text-sm md:text-base font-bold tracking-wide uppercase ${
                      isOpen ? 'text-[#00e5ff]' : 'text-zinc-200'
                    }`}>
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`p-1.5 rounded-lg border bg-zinc-950 shrink-0 ${
                    isOpen ? 'border-[#00e5ff] text-[#00e5ff]' : 'border-zinc-800 text-zinc-500'
                  }`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated Body Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 border-t border-zinc-900/60 pt-4">
                        <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
