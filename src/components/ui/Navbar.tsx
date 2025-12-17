import { motion } from 'framer-motion';

interface NavbarProps {
  inNether: boolean;
}

const Navbar = ({ inNether }: NavbarProps) => {
  const scrollToSection = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          className="flex items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400 }}
          onClick={() => scrollToSection('home')}
        >
          <div className={`
            w-10 h-10 rounded-sm flex items-center justify-center
            ${inNether 
              ? 'bg-lava text-nether-dark' 
              : 'bg-primary text-primary-foreground'
            }
            font-pixel text-xs shadow-lg
          `}>
            GDG
          </div>
          <span className={`
            font-pixel text-xs tracking-wider
            ${inNether ? 'text-lava' : 'text-foreground'}
          `}>
            GDGOC SATI
          </span>
        </motion.div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index + 0.3, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection(item.id)}
              className="minecraft-btn text-[10px]"
            >
              {item.label}
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden minecraft-btn px-3 py-2"
        >
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4 6h16M4 12h16M4 18h16" 
            />
          </svg>
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
