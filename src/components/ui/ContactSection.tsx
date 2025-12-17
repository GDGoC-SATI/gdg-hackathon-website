import { motion } from 'framer-motion';
import { Globe, Linkedin, Youtube, Instagram, MessageCircle, Mail } from 'lucide-react';

const ContactSection = () => {
  const socialLinks = [
    {
      icon: <Globe className="w-8 h-8" />,
      label: 'Official Website',
      href: 'https://gdg.community.dev/gdg-on-campus-samrat-ashok-technological-institute-vidisha-india/',
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: <Linkedin className="w-8 h-8" />,
      label: 'LinkedIn',
      href: 'https://linkedin.com/company/gdgoc-sati/',
      color: 'from-blue-500 to-blue-700',
    },
    {
      icon: <Youtube className="w-8 h-8" />,
      label: 'YouTube',
      href: 'https://youtube.com/@GDGoCSATI',
      color: 'from-red-600 to-red-800',
    },
    {
      icon: <Instagram className="w-8 h-8" />,
      label: 'Instagram',
      href: 'https://instagram.com/gdgoc.sati?igsh=d284eTh0amo0MzUx',
      color: 'from-pink-500 via-purple-500 to-orange-500',
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      label: 'WhatsApp Community',
      href: 'https://chat.whatsapp.com/HBuUI0KZ32TCuFhPuoVoS3?mode=ems_share_t',
      color: 'from-green-500 to-green-700',
    },
  ];

  return (
    <section id="contact" className="py-10 px-4 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Bedrock-style pattern overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 20px,
            rgba(50, 50, 50, 0.3) 20px,
            rgba(50, 50, 50, 0.3) 40px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 20px,
            rgba(50, 50, 50, 0.3) 20px,
            rgba(50, 50, 50, 0.3) 40px
          )`,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-pixel text-3xl md:text-4xl text-foreground mb-4">
            CONNECT WITH US
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-lava mx-auto mb-6" />
          <p className="text-foreground/70 text-lg">
            Stay updated and join our community
          </p>
        </motion.div>

        {/* Social Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden"
            >
              <div className="glass-card p-6 flex flex-col items-center gap-4 border border-foreground/10 hover:border-primary/50 transition-colors">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${link.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                  {link.icon}
                </div>
                <span className="font-pixel text-xs text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </span>
              </div>
            </motion.a>
          ))}
        </div>


        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center pt-8 border-t border-foreground/10"
        >
          <p className="font-pixel text-xs text-foreground/50 mb-2">
            GDGOC SATI VIDISHA
          </p>
          <p className="text-foreground/40 text-sm">
            Samrat Ashok Technological Institute, Vidisha, Madhya Pradesh, India
          </p>
          <p className="text-foreground/30 text-xs mt-4">
            © 2025 GDGOC SATI. Made with 💜 in the Overworld
          </p>
        </motion.footer>
      </div>
    </section>
  );
};

export default ContactSection;
