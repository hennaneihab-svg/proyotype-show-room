// ============================================================
// APEX MOTORS — Mock Data
// Easily replace with your own data or API calls
// ============================================================

export interface CarModel {
  id: string;
  name: string;
  brand: string;
  category: 'SUV' | 'Berline' | 'Sport' | 'Coupé' | 'Cabriolet';
  fuel: 'Essence' | 'Hybride' | 'Électrique' | 'Diesel';
  price: number;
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
    id: 'bmw',
    name: 'BMW',
    logo: 'BMW',
    country: 'Allemagne',
    tagline: 'Sheer Driving Pleasure'
  },
  {
    id: 'mercedes',
    name: 'Mercedes',
    logo: 'MB',
    country: 'Allemagne',
    tagline: 'The Best or Nothing'
  },
  {
    id: 'audi',
    name: 'Audi',
    logo: 'AUDI',
    country: 'Allemagne',
    tagline: 'Vorsprung durch Technik'
  },
  {
    id: 'porsche',
    name: 'Porsche',
    logo: 'PORSCHE',
    country: 'Allemagne',
    tagline: 'There is no substitute'
  },
  {
    id: 'ferrari',
    name: 'Ferrari',
    logo: 'FERRARI',
    country: 'Italie',
    tagline: 'We are the competition'
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini',
    logo: 'LAMBO',
    country: 'Italie',
    tagline: 'Expect the unexpected'
  },
  {
    id: 'maserati',
    name: 'Maserati',
    logo: 'MASERATI',
    country: 'Italie',
    tagline: 'Excellence through passion'
  },
  {
    id: 'lexus',
    name: 'Lexus',
    logo: 'LEXUS',
    country: 'Japon',
    tagline: 'Experience amazing'
  }
];

// ─── CAR MODELS ──────────────────────────────────────────────
export const carModels: CarModel[] = [
  {
    id: 'bmw-m4-competition',
    name: 'M4 Competition',
    brand: 'BMW',
    category: 'Sport',
    fuel: 'Essence',
    price: 95000,
    priceDisplay: '95 000 €',
    year: 2024,
    color: '#1a1a2e',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 510,
      torque: 650,
      zeroToHundred: 3.9,
      topSpeed: 290,
      consumption: 10.7,
    },
    description: 'La BMW M4 Competition incarne la perfection sportive avec son moteur S58 bi-turbo de 510 ch. Une expérience de conduite incomparable pour les amateurs de sensations fortes.',
    features: ['Toit carbon', 'Sièges M Pro', 'Pack Carbon', 'Jantes 20"', 'Transmission M xDrive'],
    available: true
  },
  {
    id: 'mercedes-amg-gt63',
    name: 'AMG GT 63 S',
    brand: 'Mercedes',
    category: 'Sport',
    fuel: 'Hybride',
    price: 175000,
    priceDisplay: '175 000 €',
    year: 2024,
    color: '#2d2d2d',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617914309185-9e54b3a1e872?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 816,
      torque: 1430,
      zeroToHundred: 2.8,
      topSpeed: 316,
      consumption: 8.9,
    },
    description: 'Le Mercedes-AMG GT 63 S E PERFORMANCE redéfinit les limites du possible. Son hybridation haute performance délivre 816 chevaux pour une accélération stupéfiante.',
    features: ['AMG Aerodynamics', 'Céramique AMG', 'Pack Night Plus', 'Son AMG Performance', 'MBUX Hyperscreen'],
    available: true
  },
  {
    id: 'audi-rs6-avant',
    name: 'RS6 Avant',
    brand: 'Audi',
    category: 'Berline',
    fuel: 'Hybride',
    price: 120000,
    priceDisplay: '120 000 €',
    year: 2024,
    color: '#3a3a3a',
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 630,
      torque: 850,
      zeroToHundred: 3.4,
      topSpeed: 305,
      consumption: 11.6,
    },
    description: 'L\'Audi RS6 Avant est la berline familiale la plus extrême du marché. Puissance de 630 ch, look agressif et praticité d\'un break — une combinaison unique.',
    features: ['Pack Carbon', 'Carrosserie Nardo Gray', 'Freins céramique', 'Quattro Sport', 'Head-up display'],
    available: true
  },
  {
    id: 'porsche-911-gt3',
    name: '911 GT3 RS',
    brand: 'Porsche',
    category: 'Sport',
    fuel: 'Essence',
    price: 220000,
    priceDisplay: '220 000 €',
    year: 2024,
    color: '#ff6600',
    images: [
      'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611566026373-c6c8da0ea861?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 525,
      torque: 465,
      zeroToHundred: 3.2,
      topSpeed: 296,
      consumption: 13.3,
    },
    description: 'La Porsche 911 GT3 RS est une arme de circuit homologuée pour la route. Son moteur 4.0L atmosphérique hurle jusqu\'à 9 000 tr/min pour une expérience sensorielle unique.',
    features: ['Weissach Package', 'Aile Active', 'PDK 7 rapports', 'Carbon-Keramik', 'Chronographe Porsche'],
    available: false
  },
  {
    id: 'ferrari-sf90',
    name: 'SF90 Stradale',
    brand: 'Ferrari',
    category: 'Sport',
    fuel: 'Hybride',
    price: 420000,
    priceDisplay: '420 000 €',
    year: 2024,
    color: '#cc0000',
    images: [
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 1000,
      torque: 800,
      zeroToHundred: 2.5,
      topSpeed: 340,
      consumption: 8.1,
    },
    description: 'La Ferrari SF90 Stradale est le summum de la technologie Ferrari. 1 000 chevaux hybrides, propulsion intégrale électrique — une supercar qui redéfinit le possible.',
    features: ['Pack Assetto Fiorano', 'Vitres Lexan', 'Aileron arrière actif', 'eManettino', 'Full carbon'],
    available: true
  },
  {
    id: 'lamborghini-huracan',
    name: 'Huracán EVO',
    brand: 'Lamborghini',
    category: 'Sport',
    fuel: 'Essence',
    price: 240000,
    priceDisplay: '240 000 €',
    year: 2024,
    color: '#ffcc00',
    images: [
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 640,
      torque: 600,
      zeroToHundred: 2.9,
      topSpeed: 325,
      consumption: 14.9,
    },
    description: 'La Lamborghini Huracán EVO incarne l\'âme du taureau. Son V10 atmosphérique de 640 ch est une symphonie mécanique qui fait battre le cœur.',
    features: ['LP 640-4', 'LDS dynamique arrière', 'LDVI', 'Freins ANC', 'Caméras périmétriques'],
    available: true
  },
  {
    id: 'mercedes-eqs',
    name: 'EQS 580',
    brand: 'Mercedes',
    category: 'Berline',
    fuel: 'Électrique',
    price: 130000,
    priceDisplay: '130 000 €',
    year: 2024,
    color: '#1a1a3e',
    images: [
      'https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 523,
      torque: 855,
      zeroToHundred: 4.3,
      topSpeed: 210,
      consumption: 0,
      range: 780,
    },
    description: 'La Mercedes EQS 580 représente le futur du luxe automobile. Son MBUX Hyperscreen de 141 cm et son autonomie de 780 km définissent une nouvelle ère.',
    features: ['MBUX Hyperscreen', 'Massage 4D', 'Burmester 4D', 'Pilotage automatique', 'Charge 200kW'],
    available: true
  },
  {
    id: 'bmw-x7-m',
    name: 'X7 M60i',
    brand: 'BMW',
    category: 'SUV',
    fuel: 'Essence',
    price: 145000,
    priceDisplay: '145 000 €',
    year: 2024,
    color: '#2c3e50',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 530,
      torque: 750,
      zeroToHundred: 4.7,
      topSpeed: 250,
      consumption: 13.8,
    },
    description: 'Le BMW X7 M60i est le SUV de luxe par excellence. 7 places, 530 chevaux et un intérieur digne des plus grandes berlines — la démesure au service du confort.',
    features: ['Sky Lounge panoramique', 'Massage Shiatsu', 'Bowers & Wilkins', '4 zones climatisation', 'Affichage tête haute AR'],
    available: true
  },
  {
    id: 'porsche-taycan-turbo',
    name: 'Taycan Turbo S',
    brand: 'Porsche',
    category: 'Berline',
    fuel: 'Électrique',
    price: 190000,
    priceDisplay: '190 000 €',
    year: 2024,
    color: '#f0f0f0',
    images: [
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611566026373-c6c8da0ea861?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 761,
      torque: 1050,
      zeroToHundred: 2.8,
      topSpeed: 260,
      consumption: 0,
      range: 630,
    },
    description: 'La Porsche Taycan Turbo S prouve qu\'électrique et sportif ne sont pas antinomiques. 761 ch, 0-100 en 2,8s — la berline électrique la plus performante du monde.',
    features: ['Charge 270kW', 'Suspension PDCC Sport', 'Ceramic Brakes', 'Sport Chrono', 'Burmester 3D'],
    available: true
  },
  {
    id: 'audi-rs-etron-gt',
    name: 'RS e-tron GT',
    brand: 'Audi',
    category: 'Coupé',
    fuel: 'Électrique',
    price: 165000,
    priceDisplay: '165 000 €',
    year: 2024,
    color: '#4a0080',
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&auto=format&fit=crop&q=80',
    specs: {
      power: 598,
      torque: 830,
      zeroToHundred: 3.3,
      topSpeed: 250,
      consumption: 0,
      range: 598,
    },
    description: 'L\'Audi RS e-tron GT est un chef-d\'œuvre de design et de technologie. Ses lignes de coupé fastback dissimulent une berline électrique ultra-performante.',
    features: ['Quattro électrique', 'Matrix LED', 'B&O Sound', 'Charge 270kW', 'Pneumatiques Pirelli P Zero'],
    available: true
  }
];

// ─── TESTIMONIALS ─────────────────────────────────────────────
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Alexandre Dubois',
    location: 'Paris, France',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'BMW M4 Competition',
    text: 'Service exceptionnel chez APEX MOTORS. Dès l\'entrée, l\'accueil est d\'un niveau que je n\'avais jamais vu. Mon M4 a été livrée parfaitement préparée, avec une formation complète de 2 heures. Je recommande les yeux fermés.',
    date: 'Janvier 2024'
  },
  {
    id: 't2',
    name: 'Sophie Laurent',
    location: 'Lyon, France',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Mercedes EQS 580',
    text: 'J\'hésitais entre plusieurs concessionnaires et j\'ai finalement choisi APEX. La différence est flagrante : conseils personnalisés, transparence sur les prix, et un suivi après-vente impeccable. Ma EQS est parfaite.',
    date: 'Février 2024'
  },
  {
    id: 't3',
    name: 'Marc Fontaine',
    location: 'Monaco',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Ferrari SF90 Stradale',
    text: 'Acquérir une Ferrari est déjà un moment unique. Le faire avec APEX MOTORS le rend inoubliable. L\'équipe connaît parfaitement les modèles, les options, et traite chaque client comme si son véhicule était leur priorité absolue.',
    date: 'Mars 2024'
  },
  {
    id: 't4',
    name: 'Isabelle Moreau',
    location: 'Bordeaux, France',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Porsche Taycan Turbo S',
    text: 'La transition vers l\'électrique avec la Taycan Turbo S : j\'avais des doutes, mais APEX m\'a guidée avec patience. Essai routier organisé, financement adapté, livraison à domicile. Un sans-faute total.',
    date: 'Avril 2024'
  },
  {
    id: 't5',
    name: 'Thomas Renard',
    location: 'Cannes, France',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Lamborghini Huracán EVO',
    text: 'APEX MOTORS, c\'est une autre dimension. Le showroom est magnifique, les conseillers sont des passionnés, et le service conciergerie après l\'achat est un vrai plus. Ma Huracán est arrivée dans un état parfait.',
    date: 'Mai 2024'
  },
  {
    id: 't6',
    name: 'Nathalie Chen',
    location: 'Paris, France',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    model: 'Audi RS6 Avant',
    text: 'Pour un premier achat premium, APEX a été irréprochable. Pas de pression, des conseils honnêtes, et une reprise de mon ancien véhicule à un prix plus que juste. L\'RS6 Avant est maintenant mon bureau mobile.',
    date: 'Juin 2024'
  }
];

// ─── SERVICES ─────────────────────────────────────────────────
export const services = [
  {
    id: 'financing',
    icon: 'CreditCard',
    title: 'Financement Sur-Mesure',
    description: 'Solutions de crédit personnalisées, leasing et LOA adaptés à vos besoins. Réponse en 24h garantie.',
    highlight: 'Taux à partir de 1,9%'
  },
  {
    id: 'warranty',
    icon: 'Shield',
    title: 'Garantie Premium',
    description: 'Extension de garantie constructeur jusqu\'à 5 ans. Couverture totale pour votre tranquillité d\'esprit.',
    highlight: 'Jusqu\'à 5 ans'
  },
  {
    id: 'trade-in',
    icon: 'RefreshCw',
    title: 'Reprise Estimée',
    description: 'Estimation immédiate de votre véhicule par nos experts. Meilleur prix garanti ou remboursé.',
    highlight: 'Estimation en 30 min'
  },
  {
    id: 'delivery',
    icon: 'Truck',
    title: 'Livraison à Domicile',
    description: 'Votre nouveau véhicule livré chez vous, partout en France et en Europe. Service white glove inclus.',
    highlight: 'Toute la France'
  }
];
