import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Music2, Mic2, Zap, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import React, { useRef } from "react";

const services = [
  {
    title: "Wedding Ceremony",
    description: "Elegant acoustic arrangements and soulful vocals to set the perfect mood for your walk down the aisle.",
    icon: Heart,
    color: "text-pink-500",
  },
  {
    title: "Cocktail Hour",
    description: "Sophisticated jazz and chill-out grooves that allow your guests to mingle in style.",
    icon: Music2,
    color: "text-blue-500",
  },
  {
    title: "The Reception",
    description: "Our signature high-energy performance with custom light shows and non-stop dance floor anthems.",
    icon: Zap,
    color: "text-primary",
    popular: true,
  },
  {
    title: "MC Services",
    description: "Professional hosting to ensure your evening flows seamlessly from first dance to final farewell.",
    icon: Mic2,
    color: "text-purple-500",
  },
];

function ServiceCard({ service, index }: { service: any, index: number, key?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1]
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group"
    >
      <Card className="h-full glass border-white/5 hover:border-primary/50 transition-colors duration-500 relative overflow-hidden">
        {/* Scanning Light Effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] transition-transform" />
        </div>

        {service.popular && (
          <div className="absolute top-4 right-4 z-20">
            <Badge className="bg-primary text-white border-none neon-glow animate-pulse">POPULAR</Badge>
          </div>
        )}
        
        <CardHeader className="relative z-10">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-primary/50 transition-colors`}
          >
            <service.icon className={`w-7 h-7 ${service.color}`} />
          </motion.div>
          <CardTitle className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">
            {service.title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="relative z-10">
          <p className="text-muted-foreground leading-relaxed text-lg font-light">
            {service.description}
          </p>
        </CardContent>

        {/* Bottom Glow */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Card>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.3em] uppercase border rounded-full border-primary/30 text-primary"
          >
            Capabilities
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">
            OUR <span className="text-gradient">SERVICES</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-light">
            We offer comprehensive entertainment packages tailored to every stage of your special day, 
            powered by cutting-edge technology and world-class talent.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
