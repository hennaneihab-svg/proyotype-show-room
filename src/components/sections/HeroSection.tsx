import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from '../ui/MagneticButton';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax on scroll
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Title reveal animation
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll('.word');
        gsap.fromTo(
          words,
          { y: 120, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power4.out',
            delay: 0.3,
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const scrollToCatalogue = () => {
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background video with parallax */}
      <div ref={bgRef} className="absolute inset-0 scale-110">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://i.pinimg.com/control1/736x/f4/5d/a2/f45da2a7667fab8b30c9ff3a25697fcd.jpg"
          className="w-full h-full object-cover"
        >
          <source src="https://v1.pinimg.com/videos/mc/720p/0f/00/4f/0f004f871582028403d70fcfdf437af0.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Gradient overlays with increased opacity for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/60 to-black/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/50" />

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px',
        }}
      />

      {/* Gold line decoration */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-gold opacity-60" />
        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
        <div className="w-px h-24 bg-gradient-to-b from-gold to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6 pt-20">
        {/* Label */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="w-8 h-px bg-gold" />
          <span className="text-xs tracking-[0.6em] text-gold uppercase font-semibold">APEX MOTORS</span>
          <div className="w-8 h-px bg-gold" />
        </motion.div>

        {/* Main title using elegant Cormorant Garamond Serif */}
        <h1 ref={titleRef} className="font-display text-[clamp(3.5rem,8vw,8rem)] italic leading-[1.05] tracking-wide text-white overflow-hidden mb-6">
          <div className="overflow-hidden mb-2">
            <span className="word inline-block font-normal">L'art de la</span>
          </div>
          <div className="overflow-hidden mb-2">
            <span className="word inline-block text-gold font-semibold">performance</span>
          </div>
          <div className="overflow-hidden">
            <span className="word inline-block text-white/90 font-light">automobile.</span>
          </div>
        </h1>

        {/* Subtitle */}
        <motion.p
          className="mt-8 text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed font-light tracking-wide"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Découvrez notre collection exclusive de véhicules d'exception. Renault, Volkswagen, Seat, Peugeot, BMW et Porsche — l'élite de la route à votre portée en Algérie.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <MagneticButton
            onClick={scrollToCatalogue}
            className="px-10 py-5 bg-gold text-black font-semibold text-sm tracking-widest rounded-lg uppercase hover:bg-amber-400 transition-all duration-300 hover:shadow-[0_0_50px_rgba(201,168,76,0.6)] min-w-[240px]"
          >
            Découvrir le Catalogue
          </MagneticButton>

          <MagneticButton
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-5 border-2 border-white/40 text-white font-medium text-sm tracking-widest rounded-lg uppercase hover:border-gold hover:text-gold transition-all duration-300 min-w-[240px] bg-black/30 backdrop-blur-sm"
          >
            Réserver un essai
          </MagneticButton>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-16 flex items-center justify-center gap-12 border-t border-white/10 pt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
        >
          {[
            { value: '200+', label: 'Véhicules en stock' },
            { value: '8', label: 'Marques premium' },
            { value: '15', label: 'Ans d\'expertise' },
            { value: '2500+', label: 'Clients satisfaits' },
          ].map((stat) => (
            <div key={stat.label} className="text-center hidden sm:block">
              <div className="font-display text-2xl text-gold tracking-wider">{stat.value}</div>
              <div className="text-xs text-white/30 tracking-widest mt-1 uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-gold transition-colors duration-300"
        onClick={scrollToCatalogue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.5, duration: 0.5 },
          y: { delay: 2, duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <span className="text-xs tracking-widest uppercase">Découvrir</span>
        <ChevronDown size={18} />
      </motion.button>
    </section>
  );
};
