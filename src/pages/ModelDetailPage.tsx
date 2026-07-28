import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { carModels } from '../data/mockData';
import {
  ArrowLeft, Zap, Gauge, Timer, Wind, Check, ChevronRight, Phone, Calendar
} from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

const COLORS = [
  { name: 'Noir Profond', value: '#111111', hue: null },
  { name: 'Blanc Glacier', value: '#F0F0F0', hue: null },
  { name: 'Gris Nardo', value: '#9B9DA0', hue: null },
  { name: 'Rouge Carmin', value: '#CC0000', hue: null },
  { name: 'Bleu Saphir', value: '#003399', hue: null },
  { name: 'Vert Emeraude', value: '#1A5C3A', hue: null },
];

export const ModelDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'rdv'>('specs');

  const car = carModels.find((c) => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-5xl text-white/20 mb-4">MODÈLE INTROUVABLE</p>
          <button onClick={() => navigate('/')} className="text-gold underline underline-offset-4">
            ← Retour au catalogue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <motion.button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors duration-300 group text-sm"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-300" />
          Retour au catalogue
        </motion.button>
      </div>

      {/* Hero grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Main swiper */}
          <div className="rounded-2xl overflow-hidden border border-white/8">
            <Swiper
              modules={[Navigation, Pagination, Thumbs]}
              thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
              navigation
              pagination={{ clickable: true }}
              loop={true}
              className="aspect-[4/3] w-full"
            >
              {car.images.map((img, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={img}
                    alt={`${car.name} - vue ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                  {/* Color tint overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-all duration-700"
                    style={{
                      background: `radial-gradient(circle at 50% 100%, ${COLORS[selectedColor].value}22 0%, transparent 70%)`,
                    }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Thumbnail swiper */}
          <div className="mt-3">
            <Swiper
              modules={[Thumbs]}
              onSwiper={setThumbsSwiper}
              spaceBetween={8}
              slidesPerView={car.images.length}
              watchSlidesProgress
              className="thumbs-swiper"
            >
              {car.images.map((img, i) => (
                <SwiperSlide key={i} className="cursor-pointer rounded-lg overflow-hidden border border-white/10 hover:border-gold/40 transition-colors duration-300 aspect-[4/3]">
                  <img
                    src={img}
                    alt={`Miniature ${i + 1}`}
                    className="w-full h-full object-cover opacity-60 swiper-thumb-active:opacity-100"
                    loading="lazy"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Color selector */}
          <div className="mt-6 p-5 rounded-xl border border-white/8 bg-white/2">
            <p className="text-xs tracking-widest text-white/30 uppercase mb-4">
              Couleur: <span className="text-gold">{COLORS[selectedColor].name}</span>
            </p>
            <div className="flex gap-3">
              {COLORS.map((color, i) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(i)}
                  title={color.name}
                  className="relative w-8 h-8 rounded-full transition-all duration-300"
                  style={{ background: color.value, border: selectedColor === i ? '2px solid #C9A84C' : '2px solid transparent' }}
                >
                  {selectedColor === i && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-gold scale-125"
                      initial={{ scale: 1, opacity: 0 }}
                      animate={{ scale: 1.4, opacity: 0.6 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Details panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          {/* Brand & availability */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs tracking-[0.4em] text-gold uppercase">{car.brand}</span>
            <span className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider border ${
              car.available
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-red-500/10 text-red-400 border-red-500/20'
            }`}>
              {car.available ? '● Disponible' : '● Sur commande'}
            </span>
          </div>

          {/* Name */}
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none tracking-wider text-white mb-2">
            {car.name}
          </h1>
          <p className="text-white/40 text-sm mb-6">{car.year} · {car.category} · {car.fuel}</p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-display text-4xl text-gold tracking-wider">{car.priceDisplay}</span>
            <span className="text-sm text-white/30">TTC</span>
          </div>

          {/* Description */}
          <p className="text-white/50 text-sm leading-relaxed mb-8 border-l-2 border-gold/30 pl-4">
            {car.description}
          </p>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-white/4 rounded-lg p-1 border border-white/6">
            {[
              { key: 'specs', label: 'Performances' },
              { key: 'features', label: 'Équipements' },
              { key: 'rdv', label: 'Essai Routier' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as typeof activeTab)}
                className={`flex-1 py-2.5 rounded-md text-xs tracking-wider transition-all duration-300 ${
                  activeTab === key ? 'bg-gold text-black font-medium' : 'text-white/40 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Specs tab */}
            {activeTab === 'specs' && (
              <motion.div
                key="specs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Zap, label: 'Puissance', value: car.specs.power, suffix: ' ch' },
                    { icon: Timer, label: '0 à 100 km/h', value: car.specs.zeroToHundred, suffix: 's', decimals: 1 },
                    { icon: Gauge, label: 'Vitesse max', value: car.specs.topSpeed, suffix: ' km/h' },
                    { icon: Wind, label: car.fuel === 'Électrique' ? 'Autonomie' : 'Couple', 
                      value: car.fuel === 'Électrique' ? (car.specs.range ?? 0) : car.specs.torque, 
                      suffix: car.fuel === 'Électrique' ? ' km' : ' Nm' },
                  ].map(({ icon: Icon, label, value, suffix, decimals = 0 }) => (
                    <div key={label} className="p-5 rounded-xl border border-white/6 bg-white/2 hover:border-gold/20 transition-colors duration-300">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon size={14} className="text-gold" />
                        <span className="text-xs text-white/30 tracking-wider uppercase">{label}</span>
                      </div>
                      <div className="font-display text-3xl text-white tracking-wider">
                        <AnimatedCounter
                          target={value}
                          suffix={suffix}
                          decimals={decimals}
                          duration={1800}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Features tab */}
            {activeTab === 'features' && (
              <motion.div
                key="features"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                {car.features.map((feature, i) => (
                  <motion.div
                    key={feature}
                    className="flex items-center gap-3 p-4 rounded-xl border border-white/6 bg-white/2 hover:border-gold/20 transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-gold" />
                    </div>
                    <span className="text-sm text-white/70">{feature}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* RDV tab */}
            {activeTab === 'rdv' && (
              <motion.div
                key="rdv"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <p className="text-sm text-white/50 leading-relaxed mb-6">
                  Réservez un essai routier de 30 minutes avec l'un de nos conseillers experts. 
                  Aucun engagement, juste le plaisir de conduire.
                </p>
                <button
                  onClick={() => navigate('/#contact')}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-gold text-black font-medium tracking-wider rounded-xl hover:bg-amber-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]"
                >
                  <Calendar size={16} />
                  Réserver un Essai Routier
                </button>
                <a
                  href="tel:+33123456789"
                  className="w-full flex items-center justify-center gap-3 py-4 border border-white/10 text-white/60 text-sm tracking-wider rounded-xl hover:border-gold/30 hover:text-gold transition-all duration-300"
                >
                  <Phone size={16} />
                  Appeler +33 1 23 45 67 89
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick CTA buttons */}
          {activeTab !== 'rdv' && (
            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setActiveTab('rdv')}
                className="flex-1 py-3.5 bg-gold text-black font-medium text-sm tracking-wider rounded-xl hover:bg-amber-400 transition-all duration-300"
              >
                Essai Routier
              </button>
              <button
                onClick={() => navigate('/#contact')}
                className="flex-1 py-3.5 border border-white/10 text-white/60 text-sm tracking-wider rounded-xl hover:border-gold/30 hover:text-gold transition-all duration-300"
              >
                Demander un Prix
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Related models section */}
      <div className="max-w-7xl mx-auto px-6 mt-24 pb-24">
        <div className="border-t border-white/5 pt-16">
          <h2 className="font-display text-3xl tracking-wider text-white mb-8">VOUS AIMEREZ AUSSI</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {carModels
              .filter((c) => c.id !== car.id && c.brand === car.brand)
              .slice(0, 3)
              .map((related) => (
                <motion.button
                  key={related.id}
                  onClick={() => navigate(`/model/${related.id}`)}
                  className="group text-left rounded-xl border border-white/6 bg-white/2 overflow-hidden hover:border-gold/20 transition-all duration-300"
                  whileHover={{ y: -4 }}
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={related.thumbnail}
                      alt={related.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-white/30 mb-1">{related.brand}</p>
                      <p className="text-sm font-medium text-white group-hover:text-gold transition-colors">{related.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gold">{related.priceDisplay}</p>
                      <ChevronRight size={14} className="text-white/20 group-hover:text-gold transition-colors ml-auto mt-1" />
                    </div>
                  </div>
                </motion.button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
