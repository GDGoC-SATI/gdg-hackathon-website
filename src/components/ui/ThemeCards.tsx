import { motion } from 'framer-motion';
import { Ghost, Wand2, Banknote, Sword, HelpCircle } from 'lucide-react';

interface Theme {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  gradient: string;
  description: string;
}

const themes: Theme[] = [
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    subtitle: 'The Upside Down',
    icon: <Ghost className="w-10 h-10" />,
    gradient: 'from-red-900 via-red-800 to-black',
    description: 'Horror, Mystery & Supernatural Tech'
  },
  {
    id: 'harry-potter',
    title: 'Harry Potter',
    subtitle: 'Wizarding World',
    icon: <Wand2 className="w-10 h-10" />,
    gradient: 'from-amber-900 via-yellow-800 to-amber-950',
    description: 'Magic, EdTech & Spellbinding UX'
  },
  {
    id: 'money-heist',
    title: 'Money Heist',
    subtitle: 'La Casa de Papel',
    icon: <Banknote className="w-10 h-10" />,
    gradient: 'from-red-700 via-red-600 to-red-900',
    description: 'Strategy, FinTech & Security'
  },
  {
    id: 'game-of-thrones',
    title: 'Game of Thrones',
    subtitle: 'Winter is Coding',
    icon: <Sword className="w-10 h-10" />,
    gradient: 'from-slate-800 via-blue-900 to-slate-900',
    description: 'Strategy, Politics & Epic Scale'
  },
  {
    id: 'open-innovation',
    title: 'Open Innovation',
    subtitle: 'Mystery Block',
    icon: <HelpCircle className="w-10 h-10" />,
    gradient: 'from-purple-800 via-violet-700 to-purple-900',
    description: 'Anything Goes - Surprise Us!'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 60,
    rotateX: -15,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

interface ThemeCardsProps {
  onReturn: () => void;
}

const ThemeCards = ({ onReturn }: ThemeCardsProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="font-pixel text-2xl md:text-3xl text-lava mb-4 glitch">
          CHOOSE YOUR REALM
        </h2>
        <p className="text-foreground/80 text-lg max-w-2xl mx-auto">
          Each theme opens a portal to unique challenges. Pick your universe and start building.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        {themes.map((theme) => (
          <motion.div
            key={theme.id}
            variants={cardVariants}
            whileHover={{ 
              scale: 1.05, 
              y: -10,
              transition: { duration: 0.2 }
            }}
            className="theme-card group"
          >
            <div className={`
              absolute inset-0 rounded-lg bg-gradient-to-br ${theme.gradient} 
              opacity-20 group-hover:opacity-40 transition-opacity duration-300
            `} />
            
            <div className="relative z-10">
              {/* Icon */}
              <div className={`
                w-16 h-16 rounded-lg bg-gradient-to-br ${theme.gradient}
                flex items-center justify-center mb-4
                shadow-lg group-hover:shadow-xl transition-shadow duration-300
              `}>
                <span className="text-foreground">{theme.icon}</span>
              </div>

              {/* Title */}
              <h3 className="font-pixel text-sm text-lava mb-1">
                {theme.title}
              </h3>
              <p className="text-muted-foreground text-xs mb-3 font-medium">
                {theme.subtitle}
              </p>

              {/* Description */}
              <p className="text-foreground/70 text-sm leading-relaxed">
                {theme.description}
              </p>

              {/* Hover indicator */}
              <div className="mt-4 flex items-center gap-2 text-lava opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-medium">Explore Theme</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>

            {/* Corner decoration */}
            <div className="absolute top-2 right-2 w-2 h-2 bg-lava/50 rounded-sm" />
            <div className="absolute bottom-2 left-2 w-2 h-2 bg-lava/30 rounded-sm" />
          </motion.div>
        ))}
      </motion.div>

      {/* Return Button */}
      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReturn}
        className="mt-12 minecraft-btn flex items-center gap-2"
      >
        <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
        Return to Overworld
      </motion.button>
    </div>
  );
};

export default ThemeCards;
