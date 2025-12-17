import { motion } from 'framer-motion';
import { Ghost, Wand2, Banknote, Sword, HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Theme {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  gradient: string;
  description: string;
  image: string;
}

const themes: Theme[] = [
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    subtitle: 'The Upside Down',
    icon: <Ghost className="w-10 h-10" />,
    gradient: 'from-red-900 via-red-800 to-black',
    description: 'Horror, Mystery & Supernatural Tech',
    image: 'http://images.unsplash.com/photo-1562527372-00a214490a28?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RyYW5nZXIlMjB0aGluZ3N8ZW58MHx8MHx8fDA%3D',
  },
  {
    id: 'harry-potter',
    title: 'Harry Potter',
    subtitle: 'Wizarding World',
    icon: <Wand2 className="w-10 h-10" />,
    gradient: 'from-amber-900 via-yellow-800 to-amber-950',
    description: 'Magic, EdTech & Spellbinding UX',
    image: 'https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=400&h=300&fit=crop',
  },
  {
    id: 'money-heist',
    title: 'Money Heist',
    subtitle: 'La Casa de Papel',
    icon: <Banknote className="w-10 h-10" />,
    gradient: 'from-red-700 via-red-600 to-red-900',
    description: 'Strategy, FinTech & Security',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=300&fit=crop',
  },
  {
    id: 'game-of-thrones',
    title: 'Game of Thrones',
    subtitle: 'Winter is Coding',
    icon: <Sword className="w-10 h-10" />,
    gradient: 'from-slate-800 via-blue-900 to-slate-900',
    description: 'Strategy, Politics & Epic Scale',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=300&fit=crop',
  },
  {
    id: 'open-innovation',
    title: 'Open Innovation',
    subtitle: 'Mystery Block',
    icon: <HelpCircle className="w-10 h-10" />,
    gradient: 'from-purple-800 via-violet-700 to-purple-900',
    description: 'Anything Goes - Surprise Us!',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=300&fit=crop',
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.8,
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

interface ThemeCardsProps {
  onReturn: () => void;
}

const ThemeCards = ({ onReturn }: ThemeCardsProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % themes.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + themes.length) % themes.length);
  };

  useEffect(() => {
    if (scrollRef.current) {
      const isMobile = window.innerWidth < 768;
      const cardWidth = isMobile ? 280 : 320;
      const gap = 24;
      const scrollPosition = currentSlide * (cardWidth + gap);

      scrollRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  }, [currentSlide]);

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="font-pixel text-2xl md:text-3xl text-lava mb-4 glitch">
          EXAMPLE REALMS
        </h2>
        <p className="text-foreground/80 text-lg max-w-2xl mx-auto">
          Each theme opens a portal to unique challenges. Pick your universe and start building.
        </p>
      </motion.div>

      {/* Carousel Container */}
      <div className="relative w-full max-w-6xl mx-auto">
        {/* Navigation Arrows */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handlePrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 minecraft-btn p-3 hidden md:block pointer-events-auto"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 minecraft-btn p-3 hidden md:block pointer-events-auto"
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>

        {/* Cards Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-4 md:px-12 py-4 snap-x snap-mandatory pointer-events-auto"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {themes.map((theme, index) => (
            <motion.div
              key={theme.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="theme-card group flex-shrink-0 w-[280px] md:w-[320px] snap-center cursor-pointer"
            >
              {/* Theme Image */}
              <div className="relative h-40 mb-4 overflow-hidden rounded-lg">
                <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-60`} />
                <img
                  src={theme.image}
                  alt={theme.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                {/* Icon overlay */}
                <div className="absolute bottom-3 right-3">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-lg`}>
                    <span className="text-foreground">{theme.icon}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-pixel text-sm text-lava mb-1">
                  {theme.title}
                </h3>
                <p className="text-muted-foreground text-xs mb-3 font-medium">
                  {theme.subtitle}
                </p>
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
        </div>
      </div>

      {/* COMING SOON Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8, type: 'spring' }}
        className="mt-12 text-center"
      >
        <h3
          className="font-pixel text-4xl md:text-6xl lg:text-7xl text-transparent bg-clip-text animate-pulse"
          style={{
            backgroundImage: 'linear-gradient(135deg, #FFAA00 0%, #FF6600 50%, #FFAA00 100%)',
            textShadow: '0 0 40px rgba(255, 170, 0, 0.5)',
            WebkitTextStroke: '2px rgba(255, 102, 0, 0.3)',
          }}
        >
          COMING SOON
        </h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-foreground/60 mt-4 font-pixel text-xs"
        >
          January 2026 • SATI Vidisha
        </motion.p>
      </motion.div>

      {/* Return Button */}
      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReturn}
        className="mt-8 minecraft-btn flex items-center gap-2"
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
