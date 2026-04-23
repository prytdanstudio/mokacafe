import { motion } from 'framer-motion'
import { ArrowRight, ChefHat, Sparkles } from 'lucide-react'
import { ReservationCard, Reveal } from '../components'

export default function MenuPage({ t }) {
  return (
    <main className="pt-28 sm:pt-32">
      <section className="relative overflow-hidden px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-grain opacity-70" />
        <div className="absolute left-0 top-12 h-72 w-72 rounded-full bg-[#f1d4b2]/40 blur-3xl" />
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-[#c58d6d]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] border border-white/70 bg-white/55 p-8 shadow-soft lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
          <Reveal>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-terracotta">{t.menuPage.eyebrow}</p>
            <h1 className="font-serif text-5xl leading-none text-espresso sm:text-6xl">{t.menuPage.heroTitle}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-espresso/75">{t.menuPage.heroSubtitle}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:mokastudiocafe@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-4 text-sm font-semibold text-cream shadow-soft"
              >
                {t.menuPage.book}
                <ArrowRight size={18} />
              </motion.a>
            </div>
          </Reveal>

          <Reveal className="relative overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1513267048331-5611cad62e41?auto=format&fit=crop&w=1200&q=80"
              alt="Moka Studio Cafe menu hero with coffee and breakfast"
              className="h-full min-h-[360px] w-full object-cover shadow-card"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
              <p className="text-sm uppercase tracking-[0.3em] text-cream/80">{t.menuPage.recommendation.eyebrow}</p>
              <p className="mt-2 max-w-md text-lg leading-7">{t.menuPage.recommendation.title}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5">
            {t.menuPage.sections.map((section, sectionIndex) => (
              <Reveal key={section.title}>
                <div className="rounded-[2rem] border border-white/80 bg-white/70 p-7 shadow-card">
                  <div className="flex flex-col gap-4 border-b border-almond/60 pb-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-terracotta">
                        {String(sectionIndex + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-2 font-serif text-4xl text-espresso">{section.title}</h3>
                    </div>
                    <p className="max-w-xl text-sm leading-7 text-espresso/70">{section.description}</p>
                  </div>

                  <div className="mt-6 grid gap-4">
                    {section.items.map(([name, description, price]) => (
                      <motion.div
                        key={name}
                        whileHover={{ y: -3 }}
                        className="grid gap-3 rounded-[1.5rem] bg-[#fcf7f1] p-5 ring-1 ring-[#eadac5] md:grid-cols-[1fr_auto]"
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <p className="font-serif text-2xl text-espresso">{name}</p>
                            <Sparkles size={14} className="text-terracotta" />
                          </div>
                          <p className="mt-2 text-sm leading-7 text-espresso/70">{description}</p>
                        </div>
                        <div className="flex items-start md:justify-end">
                          <span className="rounded-full bg-linen px-4 py-2 text-sm font-semibold text-mocha">{price}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="rounded-[2rem] bg-[#fbf6ef] p-8 shadow-card ring-1 ring-[#eadac5]">
              <div className="inline-flex rounded-2xl bg-espresso p-3 text-cream">
                <ChefHat size={22} />
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
                {t.menuPage.recommendation.eyebrow}
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-espresso">{t.menuPage.recommendation.title}</h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-espresso/72">{t.menuPage.recommendation.description}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <ReservationCard t={t} title={t.menuPage.ctaTitle} button={t.menuPage.ctaButton} />
        </div>
      </section>
    </main>
  )
}
