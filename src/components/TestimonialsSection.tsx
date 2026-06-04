import { motion } from 'motion/react';
import { Star, MessageSquareCode, Quote } from 'lucide-react';
import { Testimonial } from '../types';

export default function TestimonialsSection() {
  const reviews: Testimonial[] = [
    {
      id: "review1",
      name: "Rohan Deoskar",
      role: "Elite CA 2024",
      college: "IIT Bombay",
      quote: "Representing Techfest as an Elite Ambassador was a defining vector of my university years. I mentored over 20+ regional colleges and organized critical robotics workshops that brought in thousands of students. The professional network I built helped me land an elite internship fast-track!",
      rating: 5,
      avatarUrl: "https://picsum.photos/seed/ambassador-rohan/120/120"
    },
    {
      id: "review2",
      name: "Sneha Nair",
      role: "Gold Ambassador 2025",
      college: "BITS Pilani",
      quote: "The sheer scale of IIT Bombay Techfest is phenomenal. Acting as the BITS Pilani central node was incredibly rewarding. Earning the Gold credential and the custom Techfest Cyber Hoodie was awesome, but managing communication channels at a nationwide level gave me solid leadership skillsets.",
      rating: 5,
      avatarUrl: "https://picsum.photos/seed/ambassador-sneha/120/120"
    },
    {
      id: "review3",
      name: "Aman Preet Singh",
      role: "Elite CA 2025",
      college: "DTU Delhi",
      quote: "The Techfest command center treats Campus Ambassadors like true partners in technology propagation. Beyond the certificates, coordinates, and exclusive rewards, the direct access to VIP exhibition areas and physical trophies made me feel like an elite tech specialist from 2050.",
      rating: 5,
      avatarUrl: "https://picsum.photos/seed/ambassador-aman/120/120"
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-4 md:px-8 border-b border-[#06b6d4]/10 relative bg-zinc-950/20">
      <div className="absolute top-1/2 left-10 w-92 h-92 bg-cyan-500/5 rounded-full pointer-events-none blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-950/40 border border-cyan-500/20 font-mono text-xs text-cyan-400 uppercase tracking-widest">
            <MessageSquareCode className="w-3.5 h-3.5" /> ARCHIVED CADET LOGS
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-neutral-100 uppercase tracking-tight">
            CADET <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#00e5ff] text-neon-cyan select-none">TESTIMONIALS</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed font-light">
            Hear straight from the previous operational leaders who scaled their regional colleges into highly synchronized tech nodes of the Techfest mainframe.
          </p>
        </div>

        {/* Testimonials List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="cyber-glass relative p-6 md:p-8 rounded-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Embedded Big Quotes Icon Background */}
                <Quote className="absolute top-4 right-6 w-12 h-12 text-[#00e5ff]/5 pointer-events-none" />

                {/* Stars and Rating */}
                <div className="flex gap-1 items-center pb-3 border-b border-zinc-900">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider mr-2">VERIFIED CA REVIEW:</span>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="font-sans text-xs md:text-sm text-zinc-300 leading-relaxed italic font-light">
                  "{rev.quote}"
                </p>

              </div>

              {/* Profile Card Footer */}
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-zinc-900">
                <img
                  src={rev.avatarUrl}
                  alt={rev.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg border border-cyan-400/40 bg-zinc-950 p-0.5 object-cover shrink-0"
                />
                <div className="space-y-0.5 max-w-[190px]">
                  <h4 className="font-display text-sm font-bold text-neutral-100 uppercase tracking-wide leading-none">
                    {rev.name}
                  </h4>
                  <p className="font-mono text-[10px] text-cyan-400 uppercase font-bold">
                    {rev.role}
                  </p>
                  <p className="font-mono text-[9px] text-zinc-500 uppercase truncate">
                    {rev.college}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
