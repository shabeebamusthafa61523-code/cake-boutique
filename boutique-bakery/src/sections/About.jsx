import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const yParallax = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const rotateParallax = useTransform(scrollYProgress, [0, 1], [-1, 1]);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="py-20 md:py-32 px-6 md:px-20 bg-[#F9F8F6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        
        {/* Left Side: Portrait Composition (Reduced Size) */}
        <div className="relative order-2 lg:order-1 flex justify-center lg:justify-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            /* Reduced max-width from md to sm for a more delicate look */
            className="relative z-10 aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#8B0000]/5 to-transparent z-0" />
            
            <motion.img 
              src="/image3.png" 
              alt="Sajna - The Baker" 
              className="w-full h-full object-cover object-top relative z-10"
              style={{ scale: 1.05 }}
            />
          </motion.div>

          {/* Smaller, Subtle Framing Elements */}
          <motion.div 
            style={{ y: yParallax, rotate: rotateParallax }}
            className="absolute -top-8 -left-6 w-32 h-32 border-l border-t border-[#8B0000]/30 hidden lg:block z-0"
          />
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80%" }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute -bottom-2 left-0 h-[1px] bg-[#8B0000]/10 z-0"
          />
        </div>

        {/* Right Side: Narrative Content */}
        <div className="flex flex-col space-y-8 order-1 lg:order-2 lg:pl-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#8B0000] font-sans uppercase tracking-[0.5em] text-[9px] font-black">
              The Soul of Sajnaz
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#1a1a1a] mt-4 italic tracking-tighter leading-[0.95]">
              Baked with <br />
              <span className="text-[#8B0000]">Heart</span> <span className="text-black/10 text-3xl md:text-5xl not-italic font-sans font-light">&</span> Home.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-5"
          >
            <p className="text-[#1a1a1a]/70 font-serif leading-relaxed text-base italic md:text-lg font-light max-w-md">
              "Every cake tells a story of patience, precision, and the warmth of a home kitchen."
            </p>
            <div className="h-px w-16 bg-[#8B0000]/20" />
            <p className="text-[#1a1a1a]/50 font-sans leading-relaxed text-xs tracking-wide max-w-sm">
              Founded in Kerala, Sajnaz Cakes brings artisanal excellence to your doorstep. We specialize in bespoke creations where luxury aesthetics meet authentic, homemade flavors.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="pt-4"
          >
            {/* <button className="group flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-[#8B0000]/20 flex items-center justify-center group-hover:bg-[#8B0000] group-hover:border-[#8B0000] transition-all duration-500">
                <span className="text-[#8B0000] group-hover:text-white transition-colors text-xs">→</span>
              </div>
              <span className="text-[#1a1a1a] font-sans uppercase tracking-[0.4em] text-[9px] font-black group-hover:tracking-[0.5em] transition-all duration-500">
                Explore Our Story
              </span>
            </button> */}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;