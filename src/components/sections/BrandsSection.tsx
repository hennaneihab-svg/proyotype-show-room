import { useRef } from 'react';
import { motion } from 'framer-motion';
import { brands } from '../../data/mockData';

const BrandLogoSVG: React.FC<{ name: string }> = ({ name }) => {
  return (
    <div className="flex items-center justify-center">
      <span className="font-display text-2xl tracking-[0.2em] text-white/40 group-hover:text-gold transition-colors duration-500">
        {name}
      </span>
    </div>
  );
};

interface BrandsSectionProps {
  selectedBrand: string | null;
  onSelectBrand: (brand: string | null) => void;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({ selectedBrand, onSelectBrand }) => {
  const sectionRef = useRef<HTMLElement>(null);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  };

  return (
    <section ref={sectionRef} id="marques" className="py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute -top-60 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.5em] text-gold uppercase mb-4">Nos Partenaires</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] tracking-wider text-white mb-6">
            MARQUES D'EXCEPTION
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            Revendeurs officiels agréés des plus grandes maisons automobiles du monde.
            Cliquez sur une marque pour filtrer notre catalogue.
          </p>

          {selectedBrand && (
            <motion.button
              onClick={() => onSelectBrand(null)}
              className="mt-4 text-xs tracking-widest text-gold/60 hover:text-gold transition-colors duration-300 underline underline-offset-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Afficher toutes les marques ×
            </motion.button>
          )}
        </motion.div>

        {/* Brands grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {brands.map((brand) => (
            <motion.button
              key={brand.id}
              variants={itemVariants}
              onClick={() => onSelectBrand(selectedBrand === brand.name ? null : brand.name)}
              className={`group relative p-8 rounded-xl border transition-all duration-500 cursor-pointer text-center ${
                selectedBrand === brand.name
                  ? 'border-gold bg-gold/10 shadow-[0_0_30px_rgba(201,168,76,0.2)]'
                  : 'border-white/5 bg-white/2 hover:border-gold/40 hover:bg-white/5'
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <BrandLogoSVG name={brand.logo} />

              <div className="mt-3 text-center">
                <div className="text-xs text-white/20 group-hover:text-white/40 transition-colors duration-300 tracking-widest uppercase">
                  {brand.country}
                </div>
              </div>

              {selectedBrand === brand.name && (
                <motion.div
                  className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Tagline strip */}
        <div className="mt-20 flex items-center gap-6 overflow-hidden">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/5" />
          <p className="text-xs tracking-[0.4em] text-white/15 uppercase whitespace-nowrap">
            Revendeur Agréé · Garantie Constructeur · Service Premium
          </p>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/5" />
        </div>
      </div>
    </section>
  );
};
