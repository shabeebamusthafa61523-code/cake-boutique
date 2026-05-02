import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useRef } from 'react';

const Bestseller = () => {
  const containerRef = useRef(null);

  // Constants for WhatsApp integration
  const WHATSAPP_NUMBER = "919895465797"; 
  const MESSAGE = encodeURIComponent("Hi Sajna'z, I'm interested in your Classic Brownie Bestseller! Could you provide more details?");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 30,
    restDelta: 0.001
  });

  const yChunk1 = useTransform(smoothProgress, [0, 1], ["0vh", "-30vh"]);
  const yChunk2 = useTransform(smoothProgress, [0, 1], ["0vh", "-50vh"]);
  const bgScale = useTransform(smoothProgress, [0, 0.5], [0.9, 1.1]);
  const bgOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.02, 0.08, 0.02]);
  const imageScale = useTransform(smoothProgress, [0, 0.4], [0.95, 1.05]);
  const imageRotate = useTransform(smoothProgress, [0, 0.4], [-1, 0]);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rotateX.set(-(y - rect.height / 2) / 25);
    rotateY.set((x - rect.width / 2) / 25);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);

  const handleBtnMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    btnX.set(dx * 0.15);
    btnY.set(dy * 0.15);
  };

  const resetBtn = () => {
    btnX.set(0);
    btnY.set(0);
  };

  return (
    <section ref={containerRef} className="relative min-h-[110vh] bg-[#fdf6f0] overflow-hidden">
      <div className="sticky top-0 h-screen flex items-center justify-center pt-20 ">
        <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay bg-[url('/noise.png')]" />
        
        <motion.h2
          style={{ opacity: bgOpacity, scale: bgScale }}
          className="absolute inset-0 flex items-center justify-center font-serif text-[20vw] md:text-[26vw] text-[#3b1f1f] uppercase pointer-events-none"
        >
          Signature
        </motion.h2>

        <motion.img
          style={{ y: yChunk1, rotate: 25 }}
          src="/brownie2.png"
          className="absolute top-[10%] left-[3%] w-12 md:w-36 opacity-40"
        />

        <motion.img
          style={{ y: yChunk2, rotate: -25 }}
          src="/brownie2.png"
          className="absolute bottom-[10%] right-[3%] w-16 md:w-48 opacity-60"
        />

        <div className="relative z-20 w-full max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
            
            {/* IMAGE COMPONENT */}
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                scale: imageScale,
                rotate: imageRotate,
                rotateX: smoothRotateX,
                rotateY: smoothRotateY
              }}
              className="relative w-full max-w-[260px] sm:max-w-sm md:max-w-md mx-auto"
            >
              <motion.div
                whileHover={{ boxShadow: "0px 20px 60px rgba(120,30,30,0.35)" }}
                className="overflow-hidden rounded-[2rem] shadow-xl"
              >
                <motion.img
                  initial={{ scale: 1.2 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1.2 }}
                  src="/brownie.jpeg"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-3 -right-3 bg-red-500 text-white h-16 w-16 md:h-20 md:w-20 rounded-full flex items-center justify-center text-[8px] md:text-[10px] font-bold uppercase text-center shadow-lg"
              >
                Best Seller
              </motion.div>
            </motion.div>

            {/* TEXT COMPONENT */}
            <div className="text-center lg:text-left flex flex-col gap-4 md:gap-6">
              <span className="text-red-500 font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs">
                The Crown Jewel
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-[#3b1f1f] italic leading-tight">
                Classic Brownie
              </h1>

              <p className="text-[#3b1f1f]/70 text-sm md:text-base max-w-md mx-auto lg:mx-0">
                Our legendary fudgy brownie with a rich chocolate core
                that melts perfectly in every bite.
              </p>

              <div className="flex items-center justify-center lg:justify-start gap-6 mt-2">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#3b1f1f]/40">Price</p>
                  <p className="text-2xl md:text-4xl font-serif text-[#3b1f1f]">₹800</p>
                </div>

                {/* MODIFIED BUTTON: Changed to <a> tag for WhatsApp redirect */}
                <motion.a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ x: btnX, y: btnY }}
                  onMouseMove={handleBtnMove}
                  onMouseLeave={resetBtn}
                  whileTap={{ scale: 0.95 }}
                  className="bg-red-500 text-white px-6 md:px-10 py-3 md:py-4 rounded-full text-[10px] md:text-xs uppercase tracking-widest font-bold shadow-md inline-block"
                >
                  Order Now
                </motion.a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Bestseller;