import React from 'react';
import { Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsApp = () => {
  // Verified number from official menu
  const WHATSAPP_NUMBER = "919895465797"; 

  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center justify-center">
      {/* Premium Ping Effect (Subtle pulse to draw attention) */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366]/30 animate-ping" />
      
      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center p-4 rounded-full shadow-[0_20px_50px_rgba(37,211,102,0.3)] bg-[#25D366] text-white group border border-white/20 backdrop-blur-sm"
      >
        {/* Editorial Style Tooltip */}
        <div className="absolute right-full mr-6 py-2 px-4 bg-white/90 backdrop-blur-md border border-[#1a1a1a]/5 rounded-sm shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 pointer-events-none">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8B0000] whitespace-nowrap">
            Bespoke Consultation
          </p>
          <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-widest text-center">
            Order via WhatsApp
          </p>
        </div>
        
        {/* Icon with subtle glow */}
        <Phone 
          size={24} 
          className="drop-shadow-md transition-transform duration-500 group-hover:rotate-12" 
          fill="currentColor" 
        />
      </motion.a>
    </div>
  );
};

export default WhatsApp;