import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const menuData = [
  { id: 1, title: "White Forest", price: "700", category: "The Classics", img: "/Cakes/w (2).jpeg" },
  { id: 2, title: "Black Forest", price: "700", category: "The Classics", img: "/Cakes/b.jpeg" },
  { id: 3, title: "Red Velvet", price: "900", category: "Signature", img: "/Cakes/r.jpeg" },
  { id: 4, title: "Butter Scotch", price: "1000", category: "Artisan", img: "/Cakes/but.jpeg" },
  { id: 5, title: "Chocolate Cream", price: "900", category: "The Classics", img: "/Cakes/cre.jpeg" },
  { id: 6, title: "Honey Almond", price: "1100", category: "Specialty", img: "/Cakes/1.jpeg" },
  { id: 7, title: "Vancho", price: "1000", category: "Artisan", img: "/Cakes/van.jpeg" },
  { id: 8, title: "Milk Cake", price: "1200", category: "Signature", img: "/Cakes/4.jpeg" },
  { id: 9, title: "Raffaello", price: "1300", category: "Signature", img: "/Cakes/raf.jpeg" },
  { id: 10, title: "Choconut / Chocotruffle", price: "1100", category: "Chocolate", img: "/Cakes/tru.jpeg" },
  { id: 11, title: "Choco Caramel", price: "1250", category: "Chocolate", img: "/Cakes/caramel.jpeg" },
  { id: 12, title: "Tender Coconut", price: "1100", category: "Specialty", img: "/Cakes/w.jpeg" },
  { id: 13, title: "Brownie", price: "800", category: "Bestseller", img: "/Cakes/brow.jpeg" },
  { id: 14, title: "Fresh Fruit Cake", price: "1200", category: "Seasonal", img: "/Cakes/fresh.jpeg" },
  { id: 15, title: "Wedding Cake", price: "2000+", category: "Couture", img: "/Cakes/wed.jpeg" },
];
const SajnazMenu = () => {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id="menu" className="bg-[#F9F8F6] py-3 px-6 md:px-20 min-h-screen relative text-[#1a1a1a] ">
      
      <div className="max-w-7xl mx-auto mb-20 border-l-2 border-[#8B0000] pl-8">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-[#8B0000] font-bold uppercase tracking-[0.6em] text-[10px]"
        >
          Sajna'z Cakes
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="font-serif text-6xl md:text-9xl text-[#1a1a1a] mt-4 italic tracking-tighter leading-none"
        >
          le menu
        </motion.h2>
      </div>

      <div className="flex flex-col max-w-7xl mx-auto relative">
        {menuData.map((item, index) => (
          <motion.div
            key={item.id}
            onMouseEnter={() => setActiveId(item.id)}
            onMouseLeave={() => setActiveId(null)}
            onViewportEnter={() => setActiveId(item.id)}
            viewport={{ amount: 0.6 }}
            className="group relative border-b border-black/10 py-12 md:py-16 flex flex-col md:flex-row md:justify-between md:items-center transition-all duration-500"
          >
            {/* Cherry Red Highlight Line */}
            <motion.div 
              animate={{ width: activeId === item.id ? "100%" : "0%" }}
              className="absolute left-0 bottom-0 h-[2px] bg-[#8B0000] z-20 transition-all duration-700 ease-out"
            />

            <div className={`flex flex-col gap-2 relative z-20 transition-transform duration-500 ${activeId === item.id ? 'translate-x-4' : ''}`}>
              <div className="flex items-center gap-6">
                <span className={`font-serif italic text-sm font-bold ${activeId === item.id ? 'text-[#8B0000]' : 'text-black/30'}`}>
                  {index < 9 ? `0${index + 1}` : index + 1}
                </span>
                <h3 className={`text-4xl md:text-7xl font-serif tracking-tight ${activeId === item.id ? 'text-[#1a1a1a]' : 'text-black/30'}`}>
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="flex items-end justify-between md:flex-col md:items-end mt-6 md:mt-0 relative z-20">
              <span className={`text-3xl md:text-5xl font-serif font-bold ${activeId === item.id ? 'text-[#8B0000]' : 'text-black/20'}`}>
                ₹{item.price}
              </span>
              <span className={`text-[10px] uppercase tracking-[0.4em] font-black mt-2 ${activeId === item.id ? 'text-black' : 'text-black/10'}`}>
                {item.category}
              </span>
            </div>

            {/* 🖼 Responsive Floating Image (Now visible on ALL screens) */}
           <AnimatePresence>
  {activeId === item.id && (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 10, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "circOut" }}
      /* 
         Positioning: 
         right-4: Anchors it to the right edge with a small margin.
         top-1/2: Keeps it vertically centered relative to the text.
      */
      className="absolute right-4 md:right-20 top-1/2 -translate-y-1/2 w-28 h-36 md:w-40 md:h-52 pointer-events-none z-10 overflow-hidden rounded shadow-xl border border-black/5"
    >
      <img 
        src={item.img} 
        className="w-full h-full object-cover" 
        alt={item.title} 
      />
    </motion.div>
  )}
</AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* <footer className="mt-32 border-t-2 border-[#8B0000]/10 pt-20">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left text-black font-bold text-[11px] uppercase tracking-widest leading-loose">
          <p>Customized cakes / fondant cakes are priced based on complexity.</p>
          <p>Order 48 hours prior to the event. 50% deposit required.</p>
        </div>

        <div className="mt-32 flex flex-col items-center gap-8">
          <div className="flex gap-16 text-[12px] font-black tracking-[0.3em] text-[#8B0000]">
             <a href="tel:9895465797">9895465797</a>
             <a href="https://instagram.com/sajnazcakes">@SAJNAZCAKES</a>
          </div>
          <p className="text-[10px] uppercase tracking-[0.8em] text-black/20 italic">Homemade Excellence • Kerala</p>
        </div>
      </footer> */}
    </section>
  );
};

export default SajnazMenu;