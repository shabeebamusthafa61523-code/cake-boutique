import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Order = () => {
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState('');

  // Verified number from menu image
  const WHATSAPP_NUMBER = "919895465797"; 

  // Updated flavors based on the official menu
  const cakeMenu = [
    'White Forest', 'Black Forest', 'Red Velvet', 'Butter Scotch', 
    'Chocolate Cream', 'Honey Almond', 'Vancho', 'MilkCake', 
    'Raffeallo', 'Choconut', 'Chocotruffle', 'Choco Caramell', 
    'Tender Coconut', 'Brownie', 'Fresh Fruit Cake', 'Wedding Cake'
  ];

  const handleFinalize = (palette) => {
    const message = `Hello! I'm interested in ordering a cake.%0A%0A*Occasion:* ${occasion}%0A*Flavor Palette:* ${palette}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } }
  };

  const stagger = {
    animate: { transition: { staggerChildren: 0.05 } }
  };

  return (
    <section id="order"className="py-8 md:py-24 px-6 md:px-12 bg-[#F9F8F6] min-h-screen flex items-center justify-center font-sans overflow-hidden">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        
        {/* Left Side: Editorial Header */}
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="sticky top-0 lg:top-24 z-10 bg-[#F9F8F6]/80 backdrop-blur-md lg:backdrop-blur-none py-4 lg:py-0"
        >
          <motion.span variants={fadeInUp} className="text-[#8B0000] tracking-[0.5em] md:tracking-[0.6em] text-[10px] font-bold uppercase block mb-4 lg:mb-6">
            Bespoke Patisserie
          </motion.span>
          <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-serif text-[#1a1a1a] leading-[0.9] mb-6 lg:mb-8">
            Crafting <br className="hidden lg:block" /> 
            <span className="italic text-[#8B0000]">Your Story</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="hidden md:block text-[#1a1a1a]/40 max-w-xs text-sm leading-relaxed font-light tracking-wide">
            Select a flavor from our signature menu and transition to a private consultation for your {occasion || 'celebration'}.
          </motion.p>
        </motion.div>

        {/* Right Side: Interactive Flow */}
        <div className="relative min-h-[500px] w-full">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={stagger}
                className="space-y-6"
              >
                <motion.div variants={fadeInUp} className="lg:hidden">
                  <h2 className="text-3xl font-serif italic text-[#1a1a1a]/60">Select Occasion</h2>
                </motion.div>

                <div className="flex flex-col border-t border-[#1a1a1a]/10">
                  {['Wedding', 'Birthday', 'Anniversary', 'Corporate'].map((item, index) => (
                    <motion.button
                      key={item}
                      variants={fadeInUp}
                      whileHover={{ x: 15 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => { setOccasion(item); setStep(2); }}
                      className="group py-6 md:py-8 border-b border-[#1a1a1a]/10 flex justify-between items-baseline text-left"
                    >
                      <span className="text-2xl md:text-4xl font-serif text-[#1a1a1a]/20 group-hover:text-[#1a1a1a] transition-all duration-500 mr-6">
                        0{index + 1}
                      </span>
                      <span className="text-xl md:text-3xl font-serif italic text-[#1a1a1a] group-hover:text-[#8B0000] transition-colors duration-500 flex-1">
                        {item}
                      </span>
                      <span className="text-xl opacity-0 group-hover:opacity-100 transition-all duration-500 text-[#8B0000]">→</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={stagger}
                className="space-y-8"
              >
                <motion.div variants={fadeInUp}>
                  <button 
                    onClick={() => setStep(1)}
                    className="text-[#8B0000] tracking-[0.3em] text-[10px] font-bold uppercase mb-4 hover:opacity-60 transition-opacity flex items-center gap-2"
                  >
                    <span>←</span> Change Occasion
                  </button>
                  <h2 className="text-4xl md:text-6xl font-serif text-[#1a1a1a]">
                    {occasion}  <span className="italic text-[#8B0000]">Menu</span>
                  </h2>
                </motion.div>

                {/* Updated Grid with Glassmorphism for a "Premium" look */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                  {cakeMenu.map((flavor) => (
                    <motion.button
                      key={flavor}
                      variants={fadeInUp}
                      whileHover={{ backgroundColor: "rgba(26, 26, 26, 1)", color: "#F9F8F6", y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleFinalize(flavor)}
                      className="p-5 border border-[#1a1a1a]/5 rounded-md flex justify-between items-center transition-all duration-500 group bg-white/40 backdrop-blur-sm shadow-sm"
                    >
                      <span className="text-base md:text-lg font-serif italic">{flavor}</span>
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] font-light">Order</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Order;