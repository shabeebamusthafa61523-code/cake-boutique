import React from 'react';
import { motion } from 'framer-motion';

// 1. Animation Configurations
const transitions = {
  main: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  stagger: { staggerChildren: 0.2, delayChildren: 0.5 }
};

const variants = {
  container: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: transitions.stagger }
  },
  itemUp: {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: transitions.main }
  },
  revealLeft: {
    hidden: { x: -60, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: transitions.main }
  }
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#1A0505] flex items-center justify-center">
      
      {/* --- BACKGROUND LAYER --- 
          Added pointer-events-none to prevent background from intercepting clicks on mobile */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay loop muted playsInline
          className="h-full w-full object-cover scale-110 brightness-[0.4]"
        >
          <source src="/videos/making.mp4" type="video/mp4" />
        </video>
        {/* Artistic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0505]/80 via-transparent to-[#F9F8F6] z-10" />
      </div>

      {/* --- CONTENT LAYER --- 
          Increased Z-index to 40 for higher priority over background layers */}
      <motion.div 
        className="relative z-40 text-center px-6 max-w-6xl mx-auto"
        variants={variants.container}
        initial="hidden"
        animate="visible"
      >
        {/* Updated Label with Location Context */}
        <motion.div variants={variants.itemUp} className="flex flex-col items-center mb-8">
           {/* <span className="text-[#D21F3C] uppercase text-[10px] md:text-xs font-black tracking-[0.8em] opacity-80">
            Artisanal Pastries & Cakes
          </span> */}
          <div className="flex items-center gap-3 mt-4">
             {/* <span className="w-8 h-[1px] bg-[#D21F3C]/30"></span> */}
             {/* <p className="text-[9px] uppercase tracking-[0.5em] text-[#D21F3C]/60 font-bold">
               Malappuram • Kerala • India
             </p> */}
             {/* <span className="w-8 h-[1px] bg-[#D21F3C]/30"></span> */}
          </div>
        </motion.div>

        {/* Main Title */}
        <h1 className="font-serif text-[#F9F8F6] leading-[0.85] font-black drop-shadow-2xl">
          <motion.span 
            variants={variants.revealLeft}
            className="block text-6xl md:text-[140px] tracking-tighter"
          >
            Delicious
          </motion.span>
          
          <motion.span 
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...transitions.main, delay: 0.7 }}
            className="block italic font-light text-[#D21F3C] text-5xl md:text-[110px] md:mt-4"
          >
            Dipped in Beauty
          </motion.span>
        </h1>

        {/* Description */}
        <motion.p 
          variants={variants.itemUp}
          className="text-[#F9F8F6]/70 font-light max-w-lg mx-auto mt-12 text-sm md:text-lg leading-relaxed tracking-wide"
        >
          Experience the fusion of traditional Kerala warmth and modern aesthetic baking. 
          Every bite tells a story of passion.
        </motion.p>

        {/* Actions - Wrapped in a higher relative z-index for mobile interaction */}
        <motion.div 
          variants={variants.itemUp}
          className="relative z-50 mt-14 flex flex-col md:flex-row gap-8 justify-center items-center"
        >
          {/* Explore Menu Button */}
          <button 
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative overflow-hidden bg-[#D21F3C] text-[#F9F8F6] px-14 py-5 rounded-full text-[10px] uppercase tracking-[0.3em] font-black transition-all duration-500 hover:shadow-[0_20px_50px_rgba(210,31,60,0.3)] z-50"
          >
            <span className="relative z-10">Explore Menu</span>
            <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="absolute inset-0 flex items-center justify-center text-[#D21F3C] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
              Explore Menu
            </span>
          </button>

          {/* Our Story (About) Button */}
          <button 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="relative z-50 text-[#F9F8F6] px-10 py-5 text-[10px] uppercase tracking-[0.3em] font-bold border-b border-[#F9F8F6]/20 hover:border-[#D21F3C] transition-all duration-500 cursor-pointer"
          >
            Our Story
          </button>
        </motion.div>
      </motion.div>

      {/* --- SCROLL INDICATOR --- */}
      <motion.div 
        animate={{ y: [0, 12, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 pointer-events-none"
      >
        <span className="text-[#D21F3C] text-[8px] uppercase tracking-[1em] font-black">Scroll</span>
        <div className="w-[1px] h-14 bg-gradient-to-b from-[#D21F3C] to-transparent" />
      </motion.div>

      {/* Luxury Edge Frame */}
      <div className="absolute inset-10 border border-[#F9F8F6]/5 pointer-events-none z-30 hidden md:block" />
    </section>
  );
};

export default Hero;