import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navItems, homeData } from '../data/portfolioData';

interface NavbarProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ isDarkMode, onToggleTheme }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="site-container flex h-18 items-center justify-between gap-4">
        <a href="#home" onClick={() => setIsMenuOpen(false)} className="group flex items-center gap-3" aria-label="Go to home">
          <span className="grid size-9 place-items-center rounded-full bg-slate-950 font-bold text-white transition-transform group-hover:rotate-6 dark:bg-emerald-400 dark:text-slate-950">
            {homeData.firstName[0]}{homeData.lastName[0]}
          </span>
          <span className="hidden text-sm font-extrabold tracking-tight text-slate-900 sm:block dark:text-white">
            {homeData.firstName} {homeData.lastName}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[0.72rem] font-extrabold uppercase tracking-[0.12em] transition-colors ${
                  isActive ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute inset-x-0 -bottom-1 mx-auto h-px bg-emerald-500 transition-transform ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            aria-pressed={isDarkMode}
          >
            {isDarkMode ? <Sun className="size-4 text-amber-300" /> : <Moon className="size-4" />}
          </button>
          <a href="#contact" className="primary-button hidden min-h-10 px-4 py-2 text-xs sm:inline-flex">
            Let&apos;s talk
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`fixed inset-x-0 top-18 h-[calc(100dvh-4.5rem)] bg-white/98 p-6 backdrop-blur-xl transition-all lg:hidden dark:bg-slate-950/98 ${
          isMenuOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <nav className="mx-auto flex h-full max-w-lg flex-col justify-center gap-1" aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="group flex items-center justify-between border-b border-slate-200 py-4 text-3xl font-bold tracking-tight text-slate-900 dark:border-slate-800 dark:text-white"
            >
              <span>{item.label}</span>
              <span className="text-sm font-semibold text-emerald-600 group-hover:translate-x-1 dark:text-emerald-300">0{index + 1}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
