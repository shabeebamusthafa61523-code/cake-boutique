import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CakeCard = ({ name, price, category, img }) => {
  return (
    <div className="group cursor-none">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cocoa/5">
        <motion.img 
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          src={img} 
          alt={name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:opacity-90"
        />
        <div className="absolute top-6 left-6">
          <span className="bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] uppercase tracking-widest text-cocoa">
            {category}
          </span>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between items-end">
        <div>
          <h3 className="font-serif text-3xl text-cocoa mb-1">{name}</h3>
          <p className="font-sans text-gold font-medium">{price}</p>
        </div>
        <motion.div 
          whileHover={{ x: 5 }}
          className="w-12 h-12 rounded-full border border-cocoa/10 flex items-center justify-center text-cocoa group-hover:bg-cocoa group-hover:text-white transition-all duration-500"
        >
          <ArrowRight size={18} />
        </motion.div>
      </div>
    </div>
  );
};

export default CakeCard;