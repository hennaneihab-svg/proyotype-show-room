import { useState, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { carModels, CarModel } from '../../data/mockData';
import { CircularGallery } from '../ui/circular-gallery';
import { Zap, Fuel, Tag, SlidersHorizontal, LayoutGrid, Layers3 } from 'lucide-react';

interface CatalogSectionProps {
  filterBrand?: string | null;
}

type ViewMode = 'grid' | 'circular';
type FuelFilter = 'Tous' | 'Essence' | 'Hybride' | 'Électrique' | 'Diesel';
type CategoryFilter = 'Tous' | 'Sport' | 'Berline' | 'SUV' | 'Coupé' | 'Cabriolet';

// Tilt card component
const CarCard: React.FC<{ car: CarModel; onClick: () => void }> = ({ car, onClick }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <motion.div
      ref={cardRef}
      className="group cursor-pointer tilt-card"
      style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative overflow-hidden rounded-xl border border-white/8 bg-card h-full">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={car.thumbnail}
            alt={car.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Availability badge */}
          <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium tracking-wider ${
            car.available ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}>
            {car.available ? 'Disponible' : 'Sur commande'}
          </div>

          {/* Brand badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs text-white/70 border border-white/10">
            {car.brand}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-display text-xl tracking-wide text-white group-hover:text-gold transition-colors duration-300">
                {car.name}
              </h3>
              <p className="text-xs text-white/40 mt-0.5 tracking-wider">{car.year} · {car.category}</p>
            </div>
            <div className="text-right">
              <div className="font-bold text-gold text-lg">{car.priceDisplay}</div>
            </div>
          </div>

          {/* Quick specs */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5">
            <div className="text-center">
              <div className="text-sm font-bold text-white">{car.specs.power}</div>
              <div className="text-xs text-white/30 mt-0.5">ch</div>
            </div>
            <div className="text-center border-x border-white/5">
              <div className="text-sm font-bold text-white">{car.specs.zeroToHundred}s</div>
              <div className="text-xs text-white/30 mt-0.5">0-100</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-white">{car.specs.topSpeed}</div>
              <div className="text-xs text-white/30 mt-0.5">km/h max</div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex gap-2 mt-4 flex-wrap">
            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border ${
              car.fuel === 'Électrique' ? 'border-blue-500/30 text-blue-400' :
              car.fuel === 'Hybride' ? 'border-emerald-500/30 text-emerald-400' :
              'border-white/10 text-white/40'
            }`}>
              <Zap size={10} />
              {car.fuel}
            </span>
          </div>
        </div>

        {/* Hover overlay CTA */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20">
          <div className="px-6 py-3 bg-gold text-black text-sm font-medium rounded-lg tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            Voir Détails →
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({ filterBrand }) => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [fuelFilter, setFuelFilter] = useState<FuelFilter>('Tous');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Tous');
  const [maxPrice, setMaxPrice] = useState(500000);

  const fuels: FuelFilter[] = ['Tous', 'Essence', 'Hybride', 'Électrique', 'Diesel'];
  const categories: CategoryFilter[] = ['Tous', 'Sport', 'Berline', 'SUV', 'Coupé', 'Cabriolet'];

  const filteredCars = carModels.filter((car) => {
    if (filterBrand && car.brand !== filterBrand) return false;
    if (fuelFilter !== 'Tous' && car.fuel !== fuelFilter) return false;
    if (categoryFilter !== 'Tous' && car.category !== categoryFilter) return false;
    if (car.price > maxPrice) return false;
    return true;
  });

  // Map cars to CircularGallery format
  const galleryItems = filteredCars.map((car) => ({
    common: car.name,
    binomial: car.brand,
    price: car.priceDisplay,
    fuel: car.fuel,
    category: car.category,
    photo: {
      url: car.thumbnail,
      text: car.name,
      by: car.brand,
      pos: 'center',
    },
  }));

  return (
    <section id="catalogue" className="py-32 bg-background relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div>
            <p className="text-xs tracking-[0.5em] text-gold uppercase mb-4">
              {filterBrand ? `Filtré: ${filterBrand}` : 'Notre Collection'}
            </p>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] tracking-wider text-white">
              CATALOGUE
            </h2>
            <p className="text-white/40 mt-3 text-sm">
              {filteredCars.length} véhicule{filteredCars.length > 1 ? 's' : ''} disponible{filteredCars.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1 border border-white/8 self-start md:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-all duration-300 ${
                viewMode === 'grid' ? 'bg-gold text-black' : 'text-white/40 hover:text-white'
              }`}
            >
              <LayoutGrid size={15} />
              Grille
            </button>
            <button
              onClick={() => setViewMode('circular')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-all duration-300 ${
                viewMode === 'circular' ? 'bg-gold text-black' : 'text-white/40 hover:text-white'
              }`}
            >
              <Layers3 size={15} />
              360°
            </button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="mb-12 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-white/30 text-xs tracking-widest uppercase mr-2">
              <Fuel size={12} />
              Carburant:
            </div>
            {fuels.map((fuel) => (
              <motion.button
                key={fuel}
                onClick={() => setFuelFilter(fuel)}
                className={`px-4 py-2 rounded-full text-xs tracking-wider border transition-all duration-300 ${
                  fuelFilter === fuel
                    ? 'border-gold bg-gold/10 text-gold'
                    : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/60'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {fuel}
              </motion.button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-white/30 text-xs tracking-widest uppercase mr-2">
              <Tag size={12} />
              Catégorie:
            </div>
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs tracking-wider border transition-all duration-300 ${
                  categoryFilter === cat
                    ? 'border-gold bg-gold/10 text-gold'
                    : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/60'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white/30 text-xs tracking-widest uppercase">
              <SlidersHorizontal size={12} />
              Budget max:
            </div>
            <input
              type="range"
              min={50000}
              max={500000}
              step={10000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-40 accent-amber-500 cursor-pointer"
            />
            <span className="text-xs text-gold font-mono">
              {maxPrice >= 500000 ? 'Sans limite' : `${(maxPrice / 1000).toFixed(0)}k €`}
            </span>
          </div>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredCars.length === 0 ? (
                <div className="text-center py-24 text-white/20">
                  <p className="font-display text-4xl mb-4">AUCUN RÉSULTAT</p>
                  <p className="text-sm">Essayez d'autres filtres</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCars.map((car) => (
                    <CarCard
                      key={car.id}
                      car={car}
                      onClick={() => navigate(`/model/${car.id}`)}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="circular"
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Instruction label */}
              <div className="text-center mb-6">
                <p className="text-xs text-white/30 tracking-widest uppercase">
                  Rotation automatique · Scroll pour piloter
                </p>
              </div>

              <div style={{ height: '500vh' }}>
                <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                  <div className="w-full" style={{ height: '600px' }}>
                    {galleryItems.length > 0 ? (
                      <CircularGallery
                        items={galleryItems}
                        radius={Math.min(window.innerWidth * 0.4, 550)}
                        autoRotateSpeed={0.015}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-white/20">
                        <p className="font-display text-3xl">AUCUN VÉHICULE</p>
                      </div>
                    )}
                  </div>
                  <p className="mt-8 text-xs text-white/20 tracking-widest">
                    Cliquez sur une carte pour voir les détails
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
