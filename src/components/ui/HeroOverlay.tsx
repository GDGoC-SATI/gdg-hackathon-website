import { motion } from 'framer-motion';

interface HeroOverlayProps {
  onPortalClick: () => void;
}

const HeroOverlay = ({ onPortalClick }: HeroOverlayProps) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
      {/* Main Content */}
      <div className="text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 pointer-events-auto"
        >
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm font-medium text-foreground">
            Coming January 2025
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-pixel text-3xl md:text-5xl lg:text-6xl text-foreground mb-4 glitch leading-tight"
          style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.3)' }}
        >
          BUILD YOUR
          <br />
          <span className="text-accent">REALITY</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-lg md:text-xl text-foreground/90 mb-2 font-medium"
        >
          36 Hours Open Innovation Hackathon
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-sm md:text-base text-foreground/70 mb-8"
        >
          by GDGOC SATI Vidisha • Minecraft Multiverse Edition
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPortalClick}
          className="portal-btn pointer-events-auto"
        >
          ENTER THE PORTAL
        </motion.button>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-12"
        >
          <p className="text-foreground/50 text-xs mb-2">Click the portal to explore themes</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="flex justify-center"
          >
            <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute top-1/4 left-10 hidden lg:block"
      >
        <div className="w-8 h-8 bg-primary/30 rounded-sm rotate-12" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-1/4 right-10 hidden lg:block"
      >
        <div className="w-6 h-6 bg-accent/30 rounded-sm -rotate-12" />
      </motion.div>

      {/* Stats bar at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-0 right-0 flex justify-center gap-8 md:gap-16 pointer-events-auto"
      >
        {[
          { value: '36', label: 'Hours' },
          { value: '5', label: 'Themes' },
          { value: '∞', label: 'Possibilities' },
        ].map((stat, index) => (
          <div key={index} className="text-center glass-card px-4 py-2">
            <div className="font-pixel text-xl md:text-2xl text-accent">{stat.value}</div>
            <div className="text-xs text-foreground/70">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default HeroOverlay;
