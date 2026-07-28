import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/mockData';
import 'swiper/css';
import 'swiper/css/pagination';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.08, type: 'spring', stiffness: 400, damping: 15 }}
      >
        <Star
          size={14}
          className={i < rating ? 'text-gold fill-gold' : 'text-white/20'}
        />
      </motion.div>
    ))}
  </div>
);

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="temoignages" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Background quote decoration */}
      <div className="absolute top-20 left-10 text-[20rem] font-display text-white/1 leading-none select-none pointer-events-none">
        "
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-xs tracking-[0.5em] text-gold uppercase mb-4">Ils Nous Font Confiance</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] tracking-wider text-white mb-6">
            TÉMOIGNAGES
          </h2>
        </motion.div>

        {/* Swiper carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={32}
            slidesPerView={1}
            centeredSlides={true}
            loop={true}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="group relative p-8 rounded-2xl border border-white/6 bg-white/2 hover:border-gold/20 hover:bg-white/4 transition-all duration-500 h-full min-h-[300px] flex flex-col">
                  {/* Quote icon */}
                  <Quote size={32} className="text-gold/20 mb-4" />

                  {/* Stars */}
                  <StarRating rating={testimonial.rating} />

                  {/* Text */}
                  <p className="text-white/60 text-sm leading-relaxed mt-4 flex-1 italic">
                    "{testimonial.text}"
                  </p>

                  {/* Model badge */}
                  <div className="mt-4 inline-flex items-center gap-2">
                    <div className="w-1 h-4 bg-gold rounded-full" />
                    <span className="text-xs text-gold tracking-wider">{testimonial.model}</span>
                  </div>

                  {/* Author */}
                  <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-gold/30"
                      loading="lazy"
                    />
                    <div>
                      <div className="text-sm font-medium text-white">{testimonial.name}</div>
                      <div className="text-xs text-white/30">{testimonial.location} · {testimonial.date}</div>
                    </div>
                  </div>

                  {/* Hover gradient border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { value: '4.9/5', label: 'Note moyenne' },
            { value: '2 500+', label: 'Avis clients' },
            { value: '98%', label: 'Satisfaction' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="font-display text-3xl text-gold tracking-wider">{item.value}</div>
              <div className="text-xs text-white/30 tracking-widest mt-1 uppercase">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
