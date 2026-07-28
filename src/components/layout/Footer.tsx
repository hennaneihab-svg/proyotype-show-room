import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Camera, X, PlayCircle, Briefcase, ArrowRight, Mail } from 'lucide-react';
import { useState } from 'react';

const socials = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: X, href: '#', label: 'Twitter / X' },
  { icon: PlayCircle, href: '#', label: 'YouTube' },
  { icon: Briefcase, href: '#', label: 'LinkedIn' },
];

const footerLinks = {
  Catalogue: ['BMW', 'Mercedes', 'Audi', 'Porsche', 'Ferrari', 'Lamborghini'],
  Services: ['Financement', 'Garantie Étendue', 'Reprise Véhicule', 'Livraison', 'Entretien'],
  Showroom: ['À Propos', 'Notre Équipe', 'Actualités', 'Carrières', 'Contact'],
};

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Brand column */}
          <div className="lg:col-span-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="w-8 h-8 rounded-full border-2 border-gold flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                <div className="w-3 h-3 rounded-full bg-gold" />
              </div>
              <span className="font-display text-xl tracking-[0.25em] text-white">APEX MOTORS</span>
            </Link>

            <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-xs">
              Votre destination premium pour l'acquisition de véhicules d'exception. 
              Revendeur agréé multi-marques depuis 2009.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-white/8 bg-white/2 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 hover:bg-gold/10 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-10">
              <h4 className="text-xs tracking-[0.3em] text-white/40 uppercase mb-4">Newsletter Exclusive</h4>
              {subscribed ? (
                <motion.div
                  className="flex items-center gap-2 text-gold text-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="w-4 h-4 rounded-full bg-gold flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  </div>
                  Merci ! Vous êtes inscrit(e).
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <div className="flex-1 relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.fr"
                      className="w-full pl-8 pr-3 py-2.5 bg-white/4 border border-white/8 rounded-lg text-sm text-white placeholder:text-white/25 outline-none focus:border-gold/50 transition-colors duration-300"
                      required
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="w-10 h-10 bg-gold text-black rounded-lg flex items-center justify-center hover:bg-amber-400 transition-colors duration-300 flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ArrowRight size={16} />
                  </motion.button>
                </form>
              )}
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12">
            {Object.entries(footerLinks).map(([category, links], ci) => (
              <div key={category}>
                <h4 className="text-xs tracking-[0.4em] text-gold uppercase mb-6 font-medium">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link, li) => (
                    <motion.li
                      key={link}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.1 + li * 0.05 }}
                    >
                      <a
                        href="#"
                        className="text-sm text-white/35 hover:text-white/70 transition-colors duration-300 flex items-center gap-2 group"
                      >
                        <span className="w-0 h-px bg-gold transition-all duration-300 group-hover:w-3" />
                        {link}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20 tracking-widest">
            © 2024 APEX MOTORS. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {['Mentions Légales', 'Politique de Confidentialité', 'CGV'].map((item) => (
              <a key={item} href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
