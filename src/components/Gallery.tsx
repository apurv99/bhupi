import { motion } from "motion/react";

const images = [
  { src: "https://picsum.photos/seed/wedding-band-1/800/600", alt: "Live Performance", size: "large" },
  { src: "https://picsum.photos/seed/wedding-band-2/600/800", alt: "Vocalist", size: "tall" },
  { src: "https://picsum.photos/seed/wedding-band-3/800/800", alt: "Crowd Energy", size: "square" },
  { src: "https://picsum.photos/seed/wedding-band-4/800/600", alt: "Instruments", size: "large" },
  { src: "https://picsum.photos/seed/wedding-band-5/600/800", alt: "Stage Setup", size: "tall" },
  { src: "https://picsum.photos/seed/wedding-band-6/800/600", alt: "Happy Couple", size: "large" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 relative overflow-hidden">
      <div className="container px-6 mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Visuals</span>
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">VISUAL <span className="text-gradient">ENERGY</span></h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              A glimpse into the atmosphere we create. High-definition sound meets cinematic visuals, 
              captured in the heat of the moment.
            </p>
          </motion.div>
          <div className="hidden lg:block">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.05 }}
              viewport={{ once: true }}
              className="text-[12rem] font-black font-heading leading-none select-none"
            >
              GALLERY
            </motion.div>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="relative group overflow-hidden rounded-[2rem] border border-white/10 glass cursor-none"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInHover={{ y: 0, opacity: 1 }}
                  className="space-y-2"
                >
                  <div className="w-8 h-px bg-primary" />
                  <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary">{image.alt}</p>
                  <p className="text-sm text-white/60 font-light">Live at The Grand Ballroom</p>
                </motion.div>
              </div>

              {/* Futuristic Corner Detail */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-white/20 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-white/20 rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
