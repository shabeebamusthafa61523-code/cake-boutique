import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setIsScrolled(latest > 50);
  });

  const navLinkVariants = {
    initial: { opacity: 0, y: -20 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.5 + i * 0.1,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: "100%" },
    open: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const navItems = ['Home','Gallery', 'Menu', 'About', 'Order'];

  return (
    <>
      <motion.nav 
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-100%", opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-50 px-6 md:px-20 flex justify-between items-center transition-all duration-700 ease-in-out ${
          isScrolled 
            ? "bg-[#F9F8F6]/90 backdrop-blur-2xl border-b border-[#1A0505]/5 py-4 shadow-sm" 
            : "bg-transparent py-8"
        }`}
      >
        {/* 1. Logo - Resizes on Mobile */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center cursor-pointer z-[60]"
        >
          <img 
            src="/logo2.png" 
            alt="Sajna'z Logo" 
            className={`h-12 md:h-18 w-auto object-contain transition-all duration-500 ${
              isScrolled || isMobileMenuOpen
                ? "brightness-100 invert-0" 
                : "brightness-0 invert-[1] drop-shadow-md"
            }`}
          />
        </motion.div>

        {/* 2. Desktop Navigation */}
        <div className={`hidden lg:flex gap-12 font-poppins text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-500 ${
          isScrolled ? "text-[#1A0505]" : "text-white drop-shadow-md"
        }`}>
          {navItems.map((item, i) => (
            <motion.a 
              key={item} 
              custom={i}
              variants={navLinkVariants}
              initial="initial"
              animate="animate"
              href={`#${item.toLowerCase()}`} 
              className="hover:text-[#D21F3C] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1.5px] bg-[#D21F3C] group-hover:w-full transition-all duration-500" />
            </motion.a>
          ))}
        </div>

        {/* 3. Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-6">
         <div className="flex items-center gap-6 relative z-[60]"> {/* High Z-Index for the wrapper */}
  <motion.button 
    onClick={() => {
      const message = encodeURIComponent("Hi Sajna'z, I'm interested in booking a consultation for your artisanal treats!");
      window.open(`https://wa.me/919895465797?text=${message}`, '_blank');
    }}
    whileTap={{ scale: 0.95 }}
    className={`hidden md:block px-8 py-3 rounded-full text-[9px] uppercase tracking-[0.2em] font-black transition-all duration-300 cursor-pointer relative z-[70] ${
      isScrolled 
        ? "bg-[#D21F3C] text-white shadow-lg" 
        : "bg-white/10 backdrop-blur-md text-white border border-white/20"
    }`}
  >
    Book Now
  </motion.button>
</div>

          {/* Mobile Hamburger Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex flex-col gap-1.5 z-[60] p-2"
          >
            <motion.span 
              animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className={`w-6 h-0.5 transition-colors ${isScrolled || isMobileMenuOpen ? 'bg-[#1A0505]' : 'bg-white'}`}
            />
            <motion.span 
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className={`w-6 h-0.5 transition-colors ${isScrolled || isMobileMenuOpen ? 'bg-[#1A0505]' : 'bg-white'}`}
            />
            <motion.span 
              animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className={`w-6 h-0.5 transition-colors ${isScrolled || isMobileMenuOpen ? 'bg-[#1A0505]' : 'bg-white'}`}
            />
          </button>
        </div>
      </motion.nav>

      {/* 4. Mobile Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 bg-[#F9F8F6] z-[55] flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                onClick={() => setIsMobileMenuOpen(false)}
                href={`#${item.toLowerCase()}`}
                className="text-4xl font-serif italic text-[#1A0505] hover:text-[#D21F3C]"
              >
                {item}
              </motion.a>
            ))}
            <motion.button  onClick={() => {
      const message = encodeURIComponent("Hi Sajna'z, I'm interested in booking a consultation for your artisanal treats!");
      window.open(`https://wa.me/919895465797?text=${message}`, '_blank');
    }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 bg-[#D21F3C] text-white px-12 py-4 rounded-full text-[10px] uppercase tracking-[0.3em] font-black"
            >
              Book Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;