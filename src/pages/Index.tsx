import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Scene from '@/components/three/Scene';
import Navbar from '@/components/ui/Navbar';
import HeroOverlay from '@/components/ui/HeroOverlay';
import ThemeCards from '@/components/ui/ThemeCards';
import TransitionOverlay from '@/components/ui/TransitionOverlay';
import AboutSection from '@/components/ui/AboutSection';
import ContactSection from '@/components/ui/ContactSection';

const Index = () => {
  const [inNether, setInNether] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handlePortalClick = useCallback(() => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    
    // Start transition animation
    setTimeout(() => {
      setInNether(true);
    }, 600);
    
    // End transition
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1200);
  }, [isTransitioning]);

  const handleReturnToOverworld = useCallback(() => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    
    setTimeout(() => {
      setInNether(false);
    }, 600);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1200);
  }, [isTransitioning]);

  return (
    <main className={`transition-colors duration-1000 ${inNether ? 'nether' : ''}`}>
      {/* SEO */}
      <h1 className="sr-only">GDGOC SATI Vidisha Hackathon - Build Your Reality</h1>
      
      {/* Hero Section - Full viewport */}
      <section id="home" className="relative h-screen">
        {/* 3D Scene Background */}
        <Scene 
          inNether={inNether} 
          onPortalClick={handlePortalClick}
          isTransitioning={isTransitioning}
        />

        {/* Navigation */}
        <Navbar inNether={inNether} />

        {/* Transition Effect */}
        <TransitionOverlay 
          isVisible={isTransitioning} 
          toNether={!inNether}
        />

        {/* Content Layer */}
        <AnimatePresence mode="wait">
          {!inNether && !isTransitioning && (
            <motion.div
              key="overworld"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HeroOverlay onPortalClick={handlePortalClick} />
            </motion.div>
          )}

          {inNether && !isTransitioning && (
            <motion.div
              key="nether"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ThemeCards onReturn={handleReturnToOverworld} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ember particles for Nether */}
        {inNether && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-ember rounded-full animate-ember"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 8}s`,
                  animationDuration: `${6 + Math.random() * 4}s`,
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Contact Section */}
      <ContactSection />
    </main>
  );
};

export default Index;
