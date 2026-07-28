import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  model: string;
  date: string;
  message: string;
}

const FloatInput: React.FC<{
  label: string;
  type?: string;
  id: string;
  register: ReturnType<typeof useForm<FormData>>['register'];
  name: keyof FormData;
  error?: string;
  textarea?: boolean;
}> = ({ label, type = 'text', id, register, name, error, textarea }) => (
  <div className="float-label-group">
    {textarea ? (
      <textarea
        id={id}
        rows={4}
        placeholder=" "
        className="resize-none !pt-8"
        {...register(name, { required: `${label} est requis` })}
      />
    ) : (
      <input
        id={id}
        type={type}
        placeholder=" "
        {...register(name, { required: `${label} est requis` })}
      />
    )}
    <label htmlFor={id}>{label}</label>
    {error && <p className="text-xs text-red-400 mt-1 ml-1">{error}</p>}
  </div>
);

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    await new Promise(r => setTimeout(r, 1500));
    console.log('Form data:', data);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-40 left-0 w-[400px] h-[400px] rounded-full bg-gold/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-xs tracking-[0.5em] text-gold uppercase mb-4">Nous Rejoindre</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] tracking-wider text-white mb-6">
            PRISE DE RENDEZ-VOUS
          </h2>
          <p className="text-white/40 max-w-lg mx-auto text-sm leading-relaxed">
            Réservez votre essai routier ou venez rencontrer notre équipe dans notre showroom.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info column */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            {/* Contact items */}
            {[
              { icon: Phone, label: 'Téléphone', value: '+33 1 23 45 67 89', href: 'tel:+33123456789' },
              { icon: Mail, label: 'Email', value: 'contact@apexmotors.fr', href: 'mailto:contact@apexmotors.fr' },
              { icon: MapPin, label: 'Adresse', value: '15 Avenue Montaigne, 75008 Paris', href: '#' },
              { icon: Clock, label: 'Horaires', value: 'Lun–Sam: 9h–19h · Dim: Fermé', href: '#' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                  <item.icon size={18} className="text-gold" />
                </div>
                <div>
                  <div className="text-xs text-white/30 tracking-widest uppercase mb-1">{item.label}</div>
                  <div className="text-sm text-white/70 group-hover:text-white transition-colors duration-300">{item.value}</div>
                </div>
              </a>
            ))}

            {/* Map placeholder */}
            <div className="mt-8 rounded-xl overflow-hidden border border-white/8 h-48 relative">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.29%2C48.86%2C2.32%2C48.87&layer=mapnik"
                className="w-full h-full opacity-60"
                loading="lazy"
                title="Localisation APEX MOTORS"
              />
              <div className="absolute inset-0 border border-gold/20 rounded-xl pointer-events-none" />
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                className="flex flex-col items-center justify-center h-full gap-6 py-20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <CheckCircle size={64} className="text-gold" />
                <h3 className="font-display text-3xl text-white tracking-wider">DEMANDE ENVOYÉE</h3>
                <p className="text-white/50 text-center max-w-xs">
                  Notre équipe vous contactera dans les 24h pour confirmer votre rendez-vous.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 border border-gold/30 text-gold text-sm rounded-lg hover:bg-gold/10 transition-colors duration-300"
                >
                  Nouvelle demande
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FloatInput label="Prénom" id="firstName" register={register} name="firstName" error={errors.firstName?.message} />
                  <FloatInput label="Nom" id="lastName" register={register} name="lastName" error={errors.lastName?.message} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FloatInput label="Email" type="email" id="email" register={register} name="email" error={errors.email?.message} />
                  <FloatInput label="Téléphone" type="tel" id="phone" register={register} name="phone" error={errors.phone?.message} />
                </div>

                {/* Model select */}
                <div className="float-label-group">
                  <select
                    id="model"
                    {...register('model')}
                    defaultValue=""
                    className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-4 text-white outline-none focus:border-gold transition-colors duration-300 appearance-none cursor-pointer"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    <option value="" disabled>Modèle souhaité</option>
                    <option value="bmw-m4">BMW M4 Competition</option>
                    <option value="mercedes-amg">Mercedes AMG GT 63 S</option>
                    <option value="audi-rs6">Audi RS6 Avant</option>
                    <option value="porsche-911">Porsche 911 GT3 RS</option>
                    <option value="ferrari-sf90">Ferrari SF90 Stradale</option>
                    <option value="lamborghini-huracan">Lamborghini Huracán EVO</option>
                    <option value="autre">Autre / À discuter</option>
                  </select>
                </div>

                <FloatInput label="Date souhaitée" type="date" id="date" register={register} name="date" />
                <FloatInput label="Message (optionnel)" id="message" register={register} name="message" textarea />

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-gold text-black font-medium tracking-widest rounded-lg hover:bg-amber-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      Demander un Essai Routier
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-white/20 text-center leading-relaxed">
                  En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe.
                  Aucune obligation d'achat.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
