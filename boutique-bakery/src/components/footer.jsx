import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const LOGO_URL = "/logo2.png"; 
  const WHATSAPP_NUMBER = "919895465797"; 

  const icons = {
    instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c.796 0 1.441.645 1.441 1.44s-.645 1.44-1.441 1.44c-.795 0-1.439-.645-1.439-1.44s.644-1.44 1.439-1.44z",
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.432h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
  };

  return (
    <footer className="relative bg-[#2D1B0D] pt-15 pb-5 px-10 overflow-hidden text-[#F9F8F6]">
      
      {/* BACKGROUND LOGO: Subtler Parallax-style pulse */}
     {/* BACKGROUND LOGO: Cinematic Infinite Slide */}
<div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
  <motion.img 
    src={LOGO_URL} 
    alt="" 
    initial={{ x: "-100%", opacity: 0 }}
    animate={{ 
      x: ["-100%", "0%", "100%"],
      opacity: [0, 0.05, 0], // Peak visibility at the center
      scale: [0.9, 1.1, 0.9] // Slight swelling as it passes the center
    }}
    transition={{ 
      duration: 25, 
      repeat: Infinity, 
      ease: "linear" 
    }}
    className="w-[90%] object-contain grayscale invert select-none absolute" 
  />

  {/* SECONDARY LOGO: Following for a continuous flow */}
  <motion.img 
    src={LOGO_URL} 
    alt="" 
    initial={{ x: "-100%", opacity: 0 }}
    animate={{ 
      x: ["-100%", "0%", "100%"],
      opacity: [0, 0.05, 0]
    }}
    transition={{ 
      duration: 25, 
      repeat: Infinity, 
      ease: "linear",
      delay: 12.5 // Halfway through the first logo's cycle
    }}
    className="w-[90%] object-contain grayscale invert select-none absolute" 
  />
</div>
      <div className="relative z-10 max-w-7xl mx-auto ">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-10 ">
          
          {/* BRAND COLUMN: Editorial Layout with Glassmorphism */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10"
          >
            <img src={LOGO_URL} alt="Sajnaz'z" className="h-12 brightness-0 invert" />
            <div className="space-y-3">
             <p className="text-[10px] uppercase tracking-[0.7em] text-[#F3E5AB]/60 font-light leading-relaxed">
  Bespoke Homemade Patisserie
</p>
<div className="flex items-center gap-4">
  <span className="w-10 h-[1px] bg-[#D4AF37]"></span>
  <p className="text-[9px] uppercase tracking-[0.5em] text-[#D4AF37] font-bold">
    Malappuram • Kerala 
  </p>

              </div>
            </div>
          </motion.div>

          {/* SOCIAL MEDIA: Refined Interaction */}
          <div className="flex items-center gap-12 ml-15">
            {[
              { path: icons.instagram, label: 'Instagram', url: "https://instagram.com/sajnazcakes" },
              { path: icons.whatsapp, label: 'WhatsApp', url: `https://wa.me/${WHATSAPP_NUMBER}` }
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -12, scale: 1.1 }}
                className="flex flex-col items-center gap-4 text-white/40 transition-all duration-700 group"
              >
                <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/10 transition-all shadow-xl">
                  <svg 
                    viewBox="0 0 24 24" 
                    className="w-6 h-6 fill-current group-hover:text-[#F3E5AB]"
                  >
                    <path d={social.path} />
                  </svg>
                </div>
                <span className="text-[8px] uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-opacity text-[#F3E5AB]">
                  {social.label}
                </span>
              </motion.a>
            ))}
          </div>
        </div>

        {/* BOTTOM UTILITY */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10">
          <div className="text-[9px] uppercase tracking-[0.8em] text-white/20 italic font-light">
            Crafted for the fine palates
          </div>
          
          <div className="flex items-center gap-10 mt-6 md:mt-0">
            <span className="text-[9px] uppercase tracking-[0.4em] text-white/30">
              © 2026 Sajnaz'z Homemade Cakes
            </span>
            <div className="h-5 w-[1px] bg-white/10" />
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
              EST. 2018
            </span>
          </div>
        </div>
      </div>

      {/* LUXE TOP ACCENT: Gold/Champagne Pulse */}
      <motion.div 
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" 
      />
    </footer>
  );
};

export default Footer;