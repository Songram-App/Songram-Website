import React, { ReactNode, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IoArrowForward, IoClose, IoLogoInstagram, IoLogoTiktok, IoMenu } from 'react-icons/io5';
import XLogo from './XLogo';
import NewsletterForm from './NewsletterForm';

export const APP_URL = 'https://songram.app';

const NAV_LINKS = [
  { path: '/studio', label: 'Studio' },
  { path: '/pricing', label: 'Pricing' },
  { path: '/about', label: 'About' },
  { path: '/faq', label: 'FAQ' },
];

const FOOTER_COLUMNS: { title: string; links: { label: string; to: string; external?: boolean }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Studio guide', to: '/studio' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Apps', to: '/#download' },
      { label: 'Open Songram', to: APP_URL, external: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Team', to: '/team' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Support', to: '/support' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Contact', to: 'mailto:team@songram.app', external: true },
    ],
  },
];

const SOCIALS = [
  { label: 'Songram on Instagram', href: 'https://instagram.com/songramapp', icon: <IoLogoInstagram size={18} /> },
  { label: 'Songram on TikTok', href: 'https://tiktok.com/@songramapp', icon: <IoLogoTiktok size={18} /> },
  { label: 'Songram on X', href: 'https://x.com/songramapp', icon: <XLogo size={16} /> },
];

export const Wordmark: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => (
  <span className="flex items-center gap-2.5">
    <img src="/icon.png" alt="" className={size === 'md' ? 'h-8 w-8 rounded-[10px]' : 'h-7 w-7 rounded-lg'} />
    <span className={`font-display font-semibold tracking-tight text-white ${size === 'md' ? 'text-xl' : 'text-lg'}`}>Songram</span>
  </span>
);

interface LayoutProps {
  children: ReactNode;
}

/** Every page's frame: the floating nav, the page, and the footer. */
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <div className="relative min-h-screen text-white">
      <div aria-hidden className="site-backdrop" />
      <div aria-hidden className="site-grain" />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Main"
          className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-3 pl-4 transition-all duration-300 sm:pl-5 ${
            scrolled || menuOpen ? 'border-white/10 bg-[#0d0c14]/80 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <Link to="/" aria-label="Songram home">
            <Wordmark />
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive ? 'bg-white/[0.07] text-white' : 'text-white/60 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <a href={`${APP_URL}/login`} className="px-3 py-2 text-[13px] font-medium text-white/70 transition-colors hover:text-white">
              Log in
            </a>
            <a href={APP_URL} className="btn-primary !py-2 !text-[13px]">
              Open Songram
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-full p-2.5 text-white/80 transition-colors hover:bg-white/10 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <IoClose size={22} /> : <IoMenu size={22} />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#0d0c14]/95 backdrop-blur-xl md:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex flex-col p-3">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 text-base font-medium ${isActive ? 'bg-white/[0.07] text-white' : 'text-white/70'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                  <a href={`${APP_URL}/login`} className="btn-secondary">
                    Log in
                  </a>
                  <a href={APP_URL} className="btn-primary">
                    Open Songram
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative">{children}</main>

      <footer className="relative mt-24 border-t border-white/[0.07]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="max-w-sm">
              <Wordmark />
              <p className="mt-5 text-sm leading-relaxed text-white/55">
                A music studio, community and AI co-producer in one place. Make songs, finish them with people and tools that understand
                your sound, and share them with listeners.
              </p>
              <div className="mt-6">
                <p className="eyebrow mb-3">Release notes, in your inbox</p>
                <NewsletterForm compact />
              </div>
            </div>

            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="eyebrow mb-4">{column.title}</h2>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external || link.to.includes('#') ? (
                        <a href={link.to} className="text-sm text-white/60 transition-colors hover:text-white">
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.to} className="text-sm text-white/60 transition-colors hover:text-white">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center">
            <p className="text-xs text-white/40">© {new Date().getFullYear()} Songram. Made for the people who make music.</p>
            <div className="flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/25 hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

/** The heading block every inner page opens with. */
export const PageHero: React.FC<{
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
  /** Match the width of the page's content, so the left edges line up. */
  width?: 'max-w-4xl' | 'max-w-5xl' | 'max-w-6xl';
}> = ({ eyebrow, title, intro, children, align = 'left', width = 'max-w-6xl' }) => (
  <section className="relative px-4 pb-12 pt-36 sm:px-6 sm:pt-44 lg:px-8">
    <div className={`mx-auto ${width} ${align === 'center' ? 'text-center' : ''}`}>
      <motion.p className="eyebrow mb-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        {eyebrow}
      </motion.p>
      <motion.h1
        className={`display-title max-w-5xl ${align === 'center' ? 'mx-auto' : ''}`}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
      >
        {title}
      </motion.h1>
      {intro && (
        <motion.p
          className={`mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg ${align === 'center' ? 'mx-auto' : ''}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {intro}
        </motion.p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </div>
  </section>
);

/** A closing call to action, shared by the inner pages. */
export const ClosingCta: React.FC<{ title?: string; text?: string }> = ({
  title = 'Your next song starts here.',
  text = 'Open Songram in your browser, or download it for your desktop and phone.',
}) => (
  <section className="px-5 sm:px-8">
    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(120%_140%_at_0%_0%,rgba(136,99,237,0.28),transparent_55%),radial-gradient(90%_120%_at_100%_100%,rgba(250,113,205,0.16),transparent_60%)] px-6 py-14 sm:px-14 sm:py-20">
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-xl text-white/65">{text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={APP_URL} className="btn-primary !px-6 !py-3">
          Open Songram <IoArrowForward className="ml-2" />
        </a>
        <Link to="/studio" className="btn-secondary !px-6 !py-3">
          Read the Studio guide
        </Link>
      </div>
    </div>
  </section>
);

export default Layout;
