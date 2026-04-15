import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="container px-6 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.3em] uppercase border rounded-full border-white/10 glass text-primary">
              <MessageSquare className="w-3 h-3" />
              Get in Touch
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-[0.9] tracking-tighter">
              LET'S MAKE <br /><span className="text-gradient">HISTORY</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed font-light">
              Ready to elevate your wedding? Get in touch for a custom quote and availability check. 
              We book up to 18 months in advance.
            </p>

            <div className="space-y-10">
              {[
                { icon: Mail, label: "Email Us", value: "hello@vibeshiftband.com" },
                { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
                { icon: MapPin, label: "Base", value: "Los Angeles, CA" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-8 group"
                >
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border-white/10 group-hover:border-primary/50 transition-all duration-500 group-hover:scale-110">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground mb-1">{item.label}</div>
                    <div className="text-xl font-medium tracking-tight group-hover:text-primary transition-colors">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="glass p-10 md:p-16 rounded-[3rem] border-white/10 neon-glow relative"
          >
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
            
            <form className="space-y-8 relative z-10">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground ml-1">Name</label>
                  <Input placeholder="John Doe" className="bg-white/5 border-white/10 h-14 rounded-2xl focus:ring-primary/20 transition-all" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground ml-1">Email</label>
                  <Input placeholder="john@example.com" className="bg-white/5 border-white/10 h-14 rounded-2xl focus:ring-primary/20 transition-all" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground ml-1">Wedding Date</label>
                <Input type="date" className="bg-white/5 border-white/10 h-14 rounded-2xl focus:ring-primary/20 transition-all" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground ml-1">Message</label>
                <Textarea placeholder="Tell us about your vision..." className="bg-white/5 border-white/10 min-h-[180px] rounded-2xl focus:ring-primary/20 transition-all resize-none" />
              </div>
              <Button className="w-full h-16 rounded-full text-lg font-bold neon-glow group relative overflow-hidden">
                <span className="relative z-10 flex items-center justify-center">
                  Send Inquiry
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
