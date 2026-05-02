import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './sections/Menu';
import About from './sections/About';
import Gallery from './sections/Gallery';
import Bestsellers from './sections/Bestsellers';
import Order from './sections/Order';
import WhatsApp from './components/WhatsApp'; // Make sure this file exists!
import Footer from './components/footer';

function App() {
  return (
    <div className="antialiased">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Interactive Page Sections */}
      <main>
        <Hero />
        
        {/* We use a wrapper for smooth section transitions */}
        <div className="relative z-20">
          
          <Bestsellers />
                              <Gallery />

          <Menu />

          <About />
          <Order />
        </div>
      </main>

      {/* 3. Floating Utilities */}
      <WhatsApp />

      {/* 4. Minimalist Footer */}
     
      <Footer/>
    </div>
  );
}

export default App;