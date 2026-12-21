import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      if (location.pathname.startsWith('/projects')) {
        setActiveSection('projects');
      }
      return;
    }

    const sectionEls = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sectionEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 },
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'surface-glass shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85)]'
              : 'border border-white/[0.06] bg-obsidian-950/45 backdrop-blur-md'
          }`}
        >
          {/* Monogram & Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium-400"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] font-display text-xs font-bold tracking-tight text-titanium-300 transition-colors group-hover:border-titanium-400/50">
              AM
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-bone-50 sm:inline">
              Arjun Mallya V
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium-400 ${
                      isActive
                        ? 'text-bone-50'
                        : 'text-bone-400 hover:text-bone-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <MagneticButton
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-1.5 rounded-full bg-bone-50 px-4 py-1.5 text-xs font-semibold text-obsidian-950 transition-colors hover:bg-titanium-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium-400"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-bone-100 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian-950/95 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation">
              <ul className="space-y-2">
                {NAV_ITEMS.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="flex w-full items-center justify-between border-b border-white/10 py-4 text-left font-display text-2xl font-bold text-bone-50"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-bone-400">
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-bone-50 py-3.5 text-sm font-semibold text-obsidian-950"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
