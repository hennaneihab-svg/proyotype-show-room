// ============================================================
// APEX MOTORS — Mock Data (Algérie / Premium & Import)
// ============================================================

export interface CarModel {
  id: string;
  name: string;
  brand: string;
  category: 'SUV' | 'Berline' | 'Sport' | 'Coupé' | 'Cabriolet';
  fuel: 'Essence' | 'Hybride' | 'Électrique' | 'Diesel';
  price: number; // en Millions de Centimes (DZD) ou équivalent Euros
  priceDisplay: string;
  year: number;
  color: string;
  images: string[];
  thumbnail: string;
  specs: {
    power: number;        // ch
    torque: number;       // Nm
    zeroToHundred: number; // s
    topSpeed: number;     // km/h
    consumption: number;  // L/100km
    range?: number;       // km (électrique)
  };
  description: string;
  features: string[];
  available: boolean;
}

// GalleryItem type used by the CircularGallery component
export interface GalleryItem {
  common: string;      // car name
  binomial: string;    // brand
  price?: string;      // formatted price
  fuel?: string;       // fuel type
  category?: string;   // car category
  photo: {
    url: string;
    text: string;
    pos?: string;
    by: string;
  };
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  country: string;
  tagline: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  model: string;
  text: string;
  date: string;
}

// ─── BRANDS ──────────────────────────────────────────────────
export const brands: Brand[] = [
  {
    id: 'renault',
    name: 'Renault',
    logo: 'RENAULT',
    country: 'France',
    tagline: 'Passion for life'
  },
  {
    id: 'volkswagen',
    name: 'Volkswagen',
    logo: 'VW',
    country: 'Allemagne',
    tagline: 'Das Auto'
  },
  {
    id: 'seat',
    name: 'Seat',
    logo: 'SEAT',
    country: 'Espagne',
    tagline: 'Technology to enjoy'
  },
  {
    id: 'peugeot',
    name: 'Peugeot',
    logo: 'PEUGEOT',
    country: 'France',
    tagline: 'Motion & Emotion'
  },
  {
    id: 'bmw',
    name: 'BMW',
    logo: 'BMW',
    country: 'Allemagne',
    tagline: 'Le plaisir de conduire'
  },
  {
    id: 'citroen',
    name: 'Citroën',
    logo: 'CITROEN',
    country: 'France',
    tagline: 'Inspired by you'
  },
  {
    id: 'porsche',
    name: 'Porsche',
    logo: 'PORSCHE',
    country: 'Allemagne',
    tagline: 'There is no substitute'
  },
  {
    id: 'hyundai',
    name: 'Hyundai',
    logo: 'HYUNDAI',
    country: 'Corée du Sud',
    tagline: 'New Thinking. New Possibilities.'
  }
];

// ─── CAR MODELS ──────────────────────────────────────────────
export const carModels: CarModel[] = [
  {
    id: 'renault-clio-5',
    name: 'Clio 5 E-Tech',
    brand: 'Renault',
    category: 'Berline',
    fuel: 'Hybride',
    price: 430, // 430 Millions DZD (environ 4.300.000 DA)
    priceDisplay: '430 Millions DA',
    year: 2024,
    color: '#ff6600',
    images: [
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 145,
      torque: 205,
      zeroToHundred: 9.3,
      topSpeed: 180,
      consumption: 4.2,
    },
    description: 'La Renault Clio 5 E-Tech hybride est la citadine idéale pour les trajets urbains et routiers en Algérie. Moderne, économique et équipée des dernières technologies EasyLink.',
    features: ['Cockpit numérique 9.3"', 'Caméra 360°', 'Projecteurs LED Pure Vision', 'Jantes alliage 17"', 'Aide au parking'],
    available: true
  },
  {
    id: 'volkswagen-golf-8-r',
    name: 'Golf 8 R-Line',
    brand: 'Volkswagen',
    category: 'Berline',
    fuel: 'Essence',
    price: 760, // 760 Millions
    priceDisplay: '760 Millions DA',
    year: 2024,
    color: '#002244',
    images: [
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 150,
      torque: 250,
      zeroToHundred: 8.5,
      topSpeed: 224,
      consumption: 5.7,
    },
    description: 'La Volkswagen Golf 8 dans sa finition R-Line est une référence absolue en Algérie. Look agressif, intérieur haut de gamme et motorisation 1.5 TSI efficace.',
    features: ['Toit ouvrant panoramique', 'Digital Cockpit Pro', 'Projecteurs Matrix LED', 'Châssis sport', 'Sélection du profil de conduite'],
    available: true
  },
  {
    id: 'seat-ibiza-fr',
    name: 'Ibiza FR',
    brand: 'Seat',
    category: 'Berline',
    fuel: 'Essence',
    price: 395, // 395 Millions
    priceDisplay: '395 Millions DA',
    year: 2023,
    color: '#cc0000',
    images: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 110,
      torque: 200,
      zeroToHundred: 10.2,
      topSpeed: 195,
      consumption: 5.1,
    },
    description: 'L\'emblématique Seat Ibiza FR reste l\'un des véhicules les plus convoités par la jeunesse algérienne. Finition sportive FR, technologie Full LED et un comportement routier dynamique.',
    features: ['Finition FR intérieure/extérieure', 'Écran tactile 9.2"', 'Sound System Beats', 'Jantes FR 18"', 'Modes de conduite'],
    available: true
  },
  {
    id: 'peugeot-208-gt',
    name: '208 GT Line',
    brand: 'Peugeot',
    category: 'Berline',
    fuel: 'Essence',
    price: 410,
    priceDisplay: '410 Millions DA',
    year: 2024,
    color: '#ffcc00',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 130,
      torque: 230,
      zeroToHundred: 8.7,
      topSpeed: 208,
      consumption: 4.5,
    },
    description: 'Le design révolutionnaire du i-Cockpit 3D de la Peugeot 208 GT Line attire tous les regards. Idéal pour ceux qui recherchent un style fort et une conduite dynamique.',
    features: ['Peugeot i-Cockpit 3D', 'Toit Black Diamond', 'Phares griffes LED', 'Sellerie Alcantara', 'Recharge smartphone induction'],
    available: true
  },
  {
    id: 'bmw-118i-m',
    name: 'Série 1 118i M Sport',
    brand: 'BMW',
    category: 'Sport',
    fuel: 'Essence',
    price: 890,
    priceDisplay: '890 Millions DA',
    year: 2024,
    color: '#0a0a0a',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 136,
      torque: 220,
      zeroToHundred: 8.9,
      topSpeed: 213,
      consumption: 5.9,
    },
    description: 'La BMW Série 1 M Sport allie l\'agilité d\'une citadine premium à la sportivité légendaire de BMW. Une finition exclusive très appréciée pour l\'importation en Algérie.',
    features: ['Pack aérodynamique M', 'Sièges Advanced pour pilote', 'BMW Live Cockpit Professional', 'Suspension DirectDrive', 'Projecteurs LED directionnels'],
    available: true
  },
  {
    id: 'citroen-c3-shine',
    name: 'C3 Shine Pack',
    brand: 'Citroën',
    category: 'Berline',
    fuel: 'Essence',
    price: 345,
    priceDisplay: '345 Millions DA',
    year: 2023,
    color: '#ffffff',
    images: [
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 110,
      torque: 205,
      zeroToHundred: 9.4,
      topSpeed: 198,
      consumption: 4.8,
    },
    description: 'La Citroën C3 se distingue par son confort exceptionnel grâce aux sièges Advanced Comfort. Pratique et robuste, elle convient parfaitement au réseau routier algérien.',
    features: ['Sièges Advanced Comfort', 'Airbump® protecteurs', 'Navigation connectée 3D', 'Alerte franchissement de ligne', 'Caméra de recul'],
    available: true
  },
  {
    id: 'hyundai-tucson-nline',
    name: 'Tucson N-Line',
    brand: 'Hyundai',
    category: 'SUV',
    fuel: 'Diesel',
    price: 920,
    priceDisplay: '920 Millions DA',
    year: 2024,
    color: '#4a4a4a',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 150,
      torque: 320,
      zeroToHundred: 9.6,
      topSpeed: 201,
      consumption: 6.2,
    },
    description: 'Le Hyundai Tucson N-Line redéfinit la présence sur route des SUV en Algérie avec sa calandre futuriste rétroéclairée et son design aux lignes acérées.',
    features: ['Design exclusif N-Line', 'Écrans double 10.25"', 'Climatisation tri-zone', 'Hayon électrique intelligent', 'Assistance au maintien de voie'],
    available: false
  },
  {
    id: 'porsche-macan-gts',
    name: 'Macan GTS',
    brand: 'Porsche',
    category: 'SUV',
    fuel: 'Essence',
    price: 2400,
    priceDisplay: '2 400 Millions DA',
    year: 2024,
    color: '#ff4400',
    images: [
      'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611566026373-c6c8da0ea861?w=1200&auto=format&fit=crop&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 440,
      torque: 550,
      zeroToHundred: 4.3,
      topSpeed: 272,
      consumption: 11.3,
    },
    description: 'Pour les amateurs de très haute performance, le Porsche Macan GTS offre les sensations d\'une sportive dans la carrosserie d\'un SUV polyvalent.',
    features: ['Échappement sport', 'Suspension pneumatique activePASM', 'Pack Sport Chrono', 'Freins PSCB', 'Sièges GTS adaptatifs'],
    available: true
  }
];

// ─── TESTIMONIALS ─────────────────────────────────────────────
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Mohamed Benali',
    location: 'Alger, Algérie',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Golf 8 R-Line',
    text: 'Achat de ma Golf 8 R-Line via APEX MOTORS en importation directe. Le service a été extrêmement rapide et professionnel, dédouanement et formalités réglées sans problème !',
    date: 'Mars 2024'
  },
  {
    id: 't2',
    name: 'Yasmine Khelifi',
    location: 'Oran, Algérie',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Clio 5 E-Tech',
    text: 'Très satisfaite de ma Clio 5 hybride. Une consommation dérisoire sur la route Oran-Alger. Accueil chaleureux au showroom.',
    date: 'Avril 2024'
  },
  {
    id: 't3',
    name: 'Karim Brahimi',
    location: 'Constantine, Algérie',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Ibiza FR',
    text: 'Le meilleur endroit pour acheter son Ibiza FR. La voiture est magnifique, les conseillers connaissent parfaitement leur travail.',
    date: 'Mai 2024'
  }
];

// ─── SERVICES ─────────────────────────────────────────────────
export const services = [
  {
    id: 'financing',
    icon: 'CreditCard',
    title: 'Facilités de Paiement',
    description: 'Formules adaptées et conseils pour le financement de votre véhicule neuf ou d\'importation.',
    highlight: 'Étude rapide'
  },
  {
    id: 'warranty',
    icon: 'Shield',
    title: 'Garantie Importateur',
    description: 'Tous nos véhicules d\'importation bénéficient d\'une garantie complète et d\'un suivi dans nos ateliers agréés.',
    highlight: 'Jusqu\'à 3 ans'
  },
  {
    id: 'trade-in',
    icon: 'RefreshCw',
    title: 'Estimation de Reprise',
    description: 'Nous reprenons votre ancien véhicule après expertise complète au meilleur prix du marché.',
    highlight: 'Estimation en 1 heure'
  },
  {
    id: 'delivery',
    icon: 'Truck',
    title: 'Livraison 58 Wilayas',
    description: 'Livraison sécurisée sur camion porte-voiture directement à votre domicile sur tout le territoire national.',
    highlight: 'Toute l\'Algérie'
  }
];
