import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <section ref={containerRef} id="about" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">The Collective</span>
              <h2 className="text-5xl md:text-7xl font-black mb-8 leading-[0.9] tracking-tighter">
                WE ARE <br />
                <span className="text-gradient">VIBESHIFT</span>
              </h2>
            </motion.div>

            <div className="space-y-8 text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
              {[
                "Founded in 2022, VibeShift was born from a desire to break the mold of traditional wedding entertainment. We combine world-class musicianship with cutting-edge production technology.",
                "Our 6-piece ensemble features powerhouse vocals, a high-octane brass section, and a custom-built electronic percussion rig that brings the energy of a festival stage to your intimate celebration.",
                "From soulful jazz during cocktails to high-energy dance anthems that keep the floor packed until 2 AM, we curate every note to match your vision."
              ].map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </div>

          <motion.div
            style={{ y, rotate }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-primary/10 blur-[100px] rounded-full animate-pulse" />
            
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border border-white/5 rounded-[2.5rem] pointer-events-none" />
            <div className="absolute -inset-8 border border-white/5 rounded-[3rem] pointer-events-none opacity-50" />

            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 glass group">
              <img 
                src="https://picsum.photos/seed/band-performance/1000/1250" 
                alt="Band performing" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            </div>

            {/* Stats Overlay - Floating */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-12 -left-12 glass p-8 rounded-3xl border-white/10 neon-glow backdrop-blur-2xl"
            >
              <div className="text-5xl font-black text-primary tracking-tighter">150+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Weddings Played</div>
            </motion.div>

            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="absolute -top-12 -right-12 glass p-8 rounded-3xl border-white/10 backdrop-blur-2xl"
            >
              <div className="text-5xl font-black text-white tracking-tighter">100%</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Happy Couples</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
