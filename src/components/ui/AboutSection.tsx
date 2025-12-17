import { motion } from 'framer-motion';
import { Clock, MapPin, Users, Zap } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: '36 Hours',
      description: 'Non-stop innovation sprint. Code, create, and collaborate through day and night.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Team Up',
      description: 'Form teams of 2-4 members. Solo warriors welcome too!',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: '5 Themes',
      description: 'Choose from Stranger Things, Harry Potter, Money Heist, Game of Thrones, or Open Innovation.',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'SATI Vidisha',
      description: 'Join us at Samrat Ashok Technological Institute, Vidisha, MP.',
    },
  ];

  return (
    <section id="about" className="min-h-screen bg-nether-dark py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rotate-12" />
        <div className="absolute bottom-40 right-20 w-24 h-24 bg-lava -rotate-6" />
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-portal rotate-45" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-pixel text-3xl md:text-4xl text-lava mb-4">
            ABOUT THE HACKATHON
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-portal to-lava mx-auto mb-6" />
          <p className="text-foreground/80 text-lg max-w-2xl mx-auto">
            Open Innovation is where creativity meets code. Build projects inspired by pop culture 
            universes or bring your wildest ideas to life.
          </p>
        </motion.div>

        {/* What is Open Innovation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-card p-8 mb-12 border-2 border-lava/30"
          style={{
            background: 'linear-gradient(135deg, rgba(48, 5, 5, 0.8) 0%, rgba(26, 10, 46, 0.8) 100%)',
          }}
        >
          <h3 className="font-pixel text-xl text-primary mb-4">What is Open Innovation?</h3>
          <p className="text-foreground/90 leading-relaxed mb-4">
            Open Innovation is a 36-hour hackathon organized by <span className="text-lava font-semibold">GDGOC SATI Vidisha</span> where 
            participants build innovative solutions inspired by popular culture themes. Whether you want to create 
            a magical sorting hat AI, a heist planning app, or something completely original - this is your arena.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            No restrictions on technology stack. Mobile apps, web platforms, AI/ML projects, IoT solutions, 
            blockchain applications - if you can dream it, you can build it here.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-6 text-center group cursor-default"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-portal to-lava rounded-lg flex items-center justify-center text-foreground group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h4 className="font-pixel text-sm text-lava mb-2">{feature.title}</h4>
              <p className="text-foreground/70 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-foreground/60 text-sm font-pixel">
            ▼ SCROLL DOWN FOR CONTACT ▼
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
