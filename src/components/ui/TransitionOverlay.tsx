import { motion, AnimatePresence } from 'framer-motion';

interface TransitionOverlayProps {
  isVisible: boolean;
  toNether: boolean;
}

const TransitionOverlay = ({ isVisible, toNether }: TransitionOverlayProps) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
        >
          {/* Background flash */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.5, 3],
              opacity: [0, 1, 0.8]
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0"
            style={{
              background: toNether 
                ? 'radial-gradient(circle, #8A2BE2 0%, #4B0082 50%, #200505 100%)'
                : 'radial-gradient(circle, #75A9F9 0%, #56AC4D 50%, #75A9F9 100%)'
            }}
          />

          {/* Glitch effect lines */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: '-100%', opacity: 0 }}
                animate={{ 
                  x: ['-100%', '200%'],
                  opacity: [0, 1, 0]
                }}
                transition={{ 
                  duration: 0.3,
                  delay: i * 0.05,
                  ease: 'linear'
                }}
                className={`absolute h-1 w-full ${toNether ? 'bg-accent' : 'bg-primary'}`}
                style={{ top: `${10 + i * 8}%` }}
              />
            ))}
          </div>

          {/* Portal text */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ 
              scale: [0, 1.2, 1],
              rotate: [-180, 0]
            }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10 text-center"
          >
            <motion.div
              animate={{ 
                textShadow: [
                  '0 0 10px rgba(138, 43, 226, 0.8)',
                  '0 0 30px rgba(138, 43, 226, 1)',
                  '0 0 10px rgba(138, 43, 226, 0.8)',
                ]
              }}
              transition={{ repeat: 2, duration: 0.2 }}
              className="font-pixel text-2xl md:text-4xl text-foreground"
            >
              {toNether ? 'ENTERING NETHER...' : 'RETURNING...'}
            </motion.div>
          </motion.div>

          {/* Particle explosion effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: '50%', 
                  y: '50%', 
                  scale: 0,
                  opacity: 1
                }}
                animate={{ 
                  x: `${Math.random() * 100}%`,
                  y: `${Math.random() * 100}%`,
                  scale: [0, 1, 0],
                  opacity: [1, 1, 0]
                }}
                transition={{ 
                  duration: 0.8,
                  delay: 0.1 + Math.random() * 0.3,
                  ease: 'easeOut'
                }}
                className={`absolute w-2 h-2 rounded-sm ${toNether ? 'bg-accent' : 'bg-primary'}`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TransitionOverlay;
