import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Globe, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { languages } from './content'

export const sectionMotion = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function SectionIntro({ eyebrow, title, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-terracotta">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-tight text-espresso md:text-5xl">{title}</h2>
    </div>
  )
}

export function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={sectionMotion}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.div>
  )
}

export function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname, location.hash])

  return null
}

function LanguageSwitcher({ language, setLanguage }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white/70 p-1">
      <Globe size={16} className="ml-3 text-mocha" />
      {languages.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
            item === language ? 'bg-espresso text-cream' : 'text-mocha hover:text-espresso'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

export function Navbar({ t, language, setLanguage }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isMenuPage = location.pathname === '/menu'

  const navItems = isMenuPage
    ? [
        { label: t.nav.home, href: '/' },
        { label: t.nav.menu, href: '/menu' },
        { label: t.nav.contact, href: '/#contact' },
      ]
    : [
        { label: t.nav.about, href: '/#about' },
        { label: t.nav.menu, href: '/menu' },
        { label: t.nav.space, href: '/#space' },
        { label: t.nav.gallery, href: '/#gallery' },
        { label: t.nav.reviews, href: '/#reviews' },
        { label: t.nav.contact, href: '/#contact' },
      ]

  const routeLinkClass = ({ isActive }) =>
    `transition hover:text-terracotta ${isActive ? 'text-terracotta' : 'text-espresso/80'}`

  return (
    <div className="fixed inset-x-0 top-0 z-50 mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
      <div className="rounded-full border border-white/60 bg-[#f7f0e6]/85 px-5 py-4 shadow-soft backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-sm font-bold tracking-[0.25em] text-cream">
              AC
            </div>
            <div>
              <p className="font-serif text-2xl leading-none">Moka Studio Cafe</p>
              <p className="text-xs uppercase tracking-[0.3em] text-mocha">Gdansk</p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <nav className="flex items-center gap-6 text-sm font-medium">
              {navItems.map((item) =>
                item.href === '/menu' || item.href === '/' ? (
                  <NavLink key={item.label} to={item.href} className={routeLinkClass}>
                    {item.label}
                  </NavLink>
                ) : (
                  <a key={item.label} href={item.href} className="text-espresso/80 transition hover:text-terracotta">
                    {item.label}
                  </a>
                ),
              )}
            </nav>

            <LanguageSwitcher language={language} setLanguage={setLanguage} />

            <a
              href={isMenuPage ? 'mailto:mokastudiocafe@gmail.com' : '#reservation'}
              className="rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-cream transition hover:bg-mocha"
            >
              {t.nav.reserve}
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/75 text-espresso lg:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label="Open menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-4 space-y-4 border-t border-mocha/10 pt-4">
                <nav className="grid gap-3 text-sm font-medium">
                  {navItems.map((item) =>
                    item.href === '/menu' || item.href === '/' ? (
                      <NavLink
                        key={item.label}
                        to={item.href}
                        className="rounded-2xl bg-white/70 px-4 py-3"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </NavLink>
                    ) : (
                      <a
                        key={item.label}
                        href={item.href}
                        className="rounded-2xl bg-white/70 px-4 py-3"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </a>
                    ),
                  )}
                </nav>
                <div className="flex items-center justify-between gap-3">
                  <LanguageSwitcher language={language} setLanguage={setLanguage} />
                  <a
                    href={isMenuPage ? 'mailto:mokastudiocafe@gmail.com' : '#reservation'}
                    className="rounded-full bg-espresso px-4 py-3 text-sm font-semibold text-cream"
                    onClick={() => setMobileOpen(false)}
                  >
                    {t.nav.reserve}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export function ReservationCard({ t, title, button }) {
  return (
    <Reveal>
      <div className="overflow-hidden rounded-[2.5rem] bg-espresso px-8 py-12 text-cream shadow-soft md:px-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#eec8aa]">{t.reservation.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">{title ?? t.reservation.title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-cream/75">{t.reservation.description}</p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="mailto:mokastudiocafe@gmail.com"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-4 text-sm font-semibold text-espresso"
            >
              {button ?? t.reservation.button}
              <ArrowRight size={18} />
            </motion.a>
            <p className="text-sm text-cream/65">mokastudiocafe@gmail.com | +48 58 742 18 27</p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function Footer({ t }) {
  const footerLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.menu, href: '/menu' },
    { label: t.nav.contact, href: '/#contact' },
  ]

  return (
    <footer className="px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-white/70 bg-white/65 p-8 shadow-card md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl text-espresso">Moka Studio Cafe</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-espresso/70">{t.footer.brand}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">{t.footer.explore}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-espresso/75">
            {footerLinks.map((item) =>
              item.href === '/menu' || item.href === '/' ? (
                <Link key={item.label} to={item.href} className="transition hover:text-terracotta">
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.href} className="transition hover:text-terracotta">
                  {item.label}
                </a>
              ),
            )}
          </div>
        </div>
        <div className="md:text-right">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">{t.footer.contact}</p>
          <p className="mt-4 text-sm leading-7 text-espresso/75">mokastudiocafe@gmail.com</p>
          <p className="text-sm leading-7 text-espresso/75">+48 58 742 18 27</p>
          <p className="mt-4 text-xs uppercase tracking-[0.25em] text-espresso/45">© 2026 Moka Studio Cafe. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
