import { motion } from 'framer-motion'
import { ArrowRight, Coffee, MapPin, Phone, Timer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ReservationCard, Reveal, SectionIntro } from '../components'

export default function HomePage({ t }) {
  return (
    <main id="top">
      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="absolute inset-0 bg-grain opacity-70" />
        <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-[#f1d4b2]/50 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#c58d6d]/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-terracotta">{t.hero.eyebrow}</p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] text-espresso sm:text-6xl lg:text-7xl">{t.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-espresso/75">{t.hero.description}</p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-4 text-sm font-semibold text-cream shadow-soft"
                >
                  {t.hero.primary}
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#reservation"
                className="inline-flex items-center justify-center rounded-full border border-espresso/15 bg-white/65 px-6 py-4 text-sm font-semibold text-espresso"
              >
                {t.hero.secondary}
              </motion.a>
            </div>

            <div className="mt-8 inline-flex rounded-full border border-terracotta/20 bg-white/65 px-5 py-3 text-sm text-mocha shadow-card">
              {t.hero.trust}
            </div>
          </Reveal>

          <Reveal className="relative">
            <div className="grid gap-4 sm:grid-cols-[0.82fr_0.18fr]">
              <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1567880905822-56f8e06fe630?auto=format&fit=crop&w=1200&q=80"
                  alt="Moka Studio Cafe interior with coffee and pastry table"
                  className="h-[560px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                  <p className="text-sm uppercase tracking-[0.3em] text-cream/80">{t.hero.cardTitle}</p>
                  <p className="mt-2 max-w-md text-lg leading-7">{t.hero.cardText}</p>
                </div>
              </div>
              <div className="hidden gap-4 sm:grid">
                <img
                  src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80"
                  alt="Latte art close up"
                  className="h-[272px] w-full rounded-[1.75rem] object-cover shadow-card"
                />
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
                  alt="Breakfast and coffee on elegant table"
                  className="h-[272px] w-full rounded-[1.75rem] object-cover shadow-card"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative overflow-hidden rounded-[2rem] shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80"
              alt="Pastry and coffee on styled brunch table"
              className="h-full min-h-[420px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 to-transparent" />
          </Reveal>

          <Reveal className="flex flex-col justify-center">
            <SectionIntro eyebrow={t.story.eyebrow} title={t.story.title} />
            <p className="mt-6 max-w-2xl text-lg leading-8 text-espresso/75">{t.story.description}</p>

            <div className="mt-8 grid gap-4">
              {t.story.stats.map(([title, description]) => (
                <div key={title} className="rounded-[1.75rem] border border-white/70 bg-white/65 p-5 shadow-card">
                  <p className="text-lg font-semibold text-espresso">{title}</p>
                  <p className="mt-2 text-sm leading-7 text-espresso/70">{description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="space" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionIntro eyebrow={t.values.eyebrow} title={t.values.title} />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {t.values.items.map(([title, description, Icon]) => (
              <Reveal key={title}>
                <div className="h-full rounded-[2rem] bg-[#fbf6ef] p-6 shadow-card ring-1 ring-[#eadac5]">
                  <div className="inline-flex rounded-2xl bg-espresso p-3 text-cream">
                    <Icon size={20} />
                  </div>
                  <p className="mt-5 font-serif text-3xl text-espresso">{title}</p>
                  <p className="mt-4 text-sm leading-7 text-espresso/70">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionIntro eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {t.testimonials.items.map(([name, quote]) => (
              <Reveal key={name}>
                <div className="h-full rounded-[2rem] border border-white/70 bg-white/70 p-7 shadow-card">
                  <p className="font-serif text-4xl leading-none text-terracotta">"</p>
                  <p className="mt-4 text-base leading-8 text-espresso/75">{quote}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linen font-semibold text-mocha">{name.charAt(0)}</div>
                    <p className="font-semibold text-espresso">{name}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="reservation" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <ReservationCard t={t} />
        </div>
      </section>

      <section id="contact" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="rounded-[2rem] bg-white/70 p-8 shadow-card">
            <SectionIntro eyebrow={t.contact.eyebrow} title={t.contact.title} />
            <div className="mt-8 grid gap-5 text-sm text-espresso/75">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 text-terracotta" size={18} />
                <div>
                  <p className="font-semibold text-espresso">{t.contact.phoneLabel}</p>
                  <p>+48 58 742 18 27</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Coffee className="mt-1 text-terracotta" size={18} />
                <div>
                  <p className="font-semibold text-espresso">{t.contact.emailLabel}</p>
                  <p>mokastudiocafe@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Timer className="mt-1 text-terracotta" size={18} />
                <div>
                  <p className="font-semibold text-espresso">{t.contact.hoursLabel}</p>
                  <p>{t.contact.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 text-terracotta" size={18} />
                <div>
                  <p className="font-semibold text-espresso">{t.contact.addressLabel}</p>
                  <p>ul. Chlebnicka 14, 80-830 Gdansk, Poland</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="overflow-hidden rounded-[2rem] shadow-soft">
            <iframe
              title="Moka Studio Cafe map"
              src="https://www.google.com/maps?q=Chlebnicka+14,+80-830+Gdansk,+Poland&z=15&output=embed"
              className="h-[540px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </main>
  )
}
