import { motion } from 'framer-motion';

const IMAGES = [
  "/Cakes/1.jpeg",
  "/Cakes/2.jpeg",
  "/Cakes/3.jpeg",
  "/Cakes/4.jpeg",
  "/Cakes/5.jpeg",
  "/Cakes/b (13).jpeg",
  "/Cakes/b (15).jpeg",
  "/Cakes/brow.jpeg",
   "/Cakes/a (3).jpeg", "/Cakes/a (4).jpeg", "/Cakes/a (5).jpeg",  "/Cakes/a (8).jpeg", "/Cakes/a (10).jpeg", "/Cakes/a (11).jpeg", "/Cakes/a (13).jpeg",
   "/Cakes/a (15).jpeg",
];

const Gallery = () => {
  const slowImages = [...IMAGES, ...IMAGES];

  return (
    <section id="gallery" className="py-20 bg-[#F9F8F6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-serif text-[#1a1a1a] leading-none px-20"
          >
            CUSTOM <br/><span className="italic text-[#8B0000]">CAKES</span>
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="max-w-xs text-[#1a1a1a]/40 font-sans text-[10px] uppercase tracking-[0.3em] leading-relaxed"
          >
            A visual diary of our favorite creations, from intimate celebrations to grand weddings.
          </motion.p>
        </div>
      </div>

      <div className="relative flex overflow-hidden">
       <motion.div 
  className="flex gap-8" // Remove whitespace-nowrap, flex-row is default
  animate={{ x: ["0%", "-50%"] }}
  transition={{ 
    duration: 120, 
    ease: "linear", 
    repeat: Infinity,
    // Add this to prevent the "rest" at the end of a cycle
    repeatType: "loop" 
  }}
  // Use GPU acceleration
  style={{ display: "flex", width: "max-content" }}
>
  
          {slowImages.map((src, i) => (
            <motion.div 
              key={i}
              whileTap={{ scale: 0.98 }}
              /**
               * MOBILE VIEW CENTER LOGIC:
               * amount: 0.6 ensures the image is mostly visible.
               * margin: creates a horizontal "trigger strip" in the center.
               */
              initial={{ filter: "grayscale(100%)" }}
              whileInView={{ filter: "grayscale(0%)" }}
              viewport={{ once: false, amount: 0.6, margin: "0px -20% 0px -20%" }}
              transition={{ duration: 0.8 }}
              className="relative w-[280px] md:w-[450px] aspect-[4/5] flex-shrink-0 overflow-hidden rounded-2xl group border border-[#8B0000]/5"
            >
              <motion.img 
                src={src} 
                alt="Bakery Masterpiece"
                /* md:group-hover handles desktop interaction separately */
                className="w-full h-full object-cover transition-all duration-1000 md:group-hover:grayscale-0 md:group-hover:scale-105"
              />
              
              {/* Overlay: Tied to the parent's InView state for mobile auto-reveal */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.6, margin: "0px -20% 0px -20%" }}
                className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 via-transparent to-transparent md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8"
              >
                <span className="text-white font-serif italic text-xl md:text-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Signature Creation
                </span>
                {/* <span className="text-white/60 font-sans uppercase tracking-[0.2em] text-[8px] mt-2">
                  View Detail
                </span> */}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-8 mt-12">
        <div className="h-[1px] w-full bg-[#8B0000]/10 relative overflow-hidden">
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 h-full w-24 bg-[#8B0000]/40"
          />
        </div>
      </div>
    </section>
  );
};

export default Gallery;