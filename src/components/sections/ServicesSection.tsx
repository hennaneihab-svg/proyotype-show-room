import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Shield, RefreshCw, Truck, ArrowRight } from 'lucide-react';
import { services } from '../../data/mockData';

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  CreditCard,
  Shield,
  RefreshCw,
  Truck,
};

export const ServicesSection: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
  };

  return (
    <section id="services" className="py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-gold/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-xs tracking-[0.5em] text-gold uppercase mb-4">Ce Qui Nous Distingue</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] tracking-wider text-white mb-6">
            NOS SERVICES
          </h2>
          <p className="text-white/40 max-w-lg mx-auto text-sm leading-relaxed">
            Bien plus qu'un concessionnaire — une expérience complète pensée pour votre confort et votre satisfaction.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, i) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="group relative p-8 rounded-xl border border-white/6 bg-white/2 hover:border-gold/30 hover:bg-white/4 transition-all duration-500 cursor-pointer"
                whileHover={{ y: -8 }}
              >
                {/* Gradient top border on hover */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-xl" />

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                  {IconComponent && <IconComponent size={20} className="text-gold" />}
                </div>

                {/* Highlight pill */}
                <div className="inline-block px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs text-gold tracking-wider mb-4">
                  {service.highlight}
                </div>

                <h3 className="font-display text-xl tracking-wide text-white mb-3 group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-gold/0 group-hover:text-gold/60 transition-all duration-300">
                  <span className="text-xs tracking-widest uppercase">En savoir plus</span>
                  <ArrowRight size={12} className="translate-x-0 group-hover:translate-x-2 transition-transform duration-300" />
                </div>

                {/* Number decoration */}
                <div className="absolute top-6 right-6 font-display text-5xl text-white/3 group-hover:text-white/5 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          className="mt-20 p-10 rounded-2xl border border-white/6 bg-gradient-to-r from-gold/5 via-transparent to-gold/5 flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div>
            <h3 className="font-display text-3xl text-white tracking-wide mb-2">
              BESOIN D'UN CONSEIL PERSONNALISÉ ?
            </h3>
            <p className="text-white/40 text-sm">Notre équipe est disponible 6j/7 pour répondre à toutes vos questions.</p>
          </div>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-3 px-8 py-4 bg-gold text-black font-medium tracking-wider rounded-lg hover:bg-amber-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] whitespace-nowrap"
          >
            Nous Contacter
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
