import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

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
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 },
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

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
      <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0B1120]/90">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-200 sm:px-6 lg:px-8 ${
            scrolled ? 'py-3' : 'py-4'
          }`}
        >
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-3 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] font-mono text-xs font-semibold text-white shadow-sm transition-colors group-hover:bg-[#1D4ED8]">
              AM
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              Arjun Mallya V
            </span>
          </button>

          {/* Desktop Navigation Links & Theme Toggle */}
          <div className="hidden items-center gap-2 md:flex">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        isActive
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#BFDBFE] dark:bg-[#172554]/70 dark:text-[#93C5FD] dark:ring-[#1E3A8A]'
                          : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#162033] dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <span className="mx-1 h-5 w-px bg-[#E2E8F0] dark:bg-[#1E293B]" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#1E293B] dark:bg-[#162033] dark:text-[#CBD5E1] dark:hover:border-[#3B82F6] dark:hover:bg-[#1E293B] dark:hover:text-[#60A5FA]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#1E293B] dark:bg-[#162033] dark:text-[#CBD5E1] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#1E293B] dark:bg-[#162033] dark:text-[#F8FAFC] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Responsive Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="border-t border-[#E2E8F0] bg-white px-4 pb-6 pt-3 dark:border-[#1E293B] dark:bg-[#0B1120] md:hidden">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-base font-medium transition-colors ${
                        isActive
                          ? 'border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#93C5FD]'
                          : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#162033] dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
