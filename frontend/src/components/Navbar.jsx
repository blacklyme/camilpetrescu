import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Acasă', href: '#hero' },
  { label: 'Arbore Genealogic', href: '#family-tree' },
  { label: 'Biografie', href: '#biography' },
  { label: 'Opere', href: '#works' },
  { label: 'Camil Valeriu', href: '#historian' },
  { label: 'Moștenire', href: '#legacy' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-stone-950/90 backdrop-blur-md border-b border-white/8'
          : 'bg-transparent'
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo('#hero')}
          className="flex items-center gap-3 group"
          data-testid="navbar-logo"
        >
          <div className="w-9 h-9 border border-rose-700 flex items-center justify-center font-bold text-rose-700 font-mono text-xs tracking-widest group-hover:bg-rose-700 group-hover:text-white transition-all duration-300">
            CP
          </div>
          <span className="text-stone-300 text-sm tracking-[0.2em] uppercase font-light hidden sm:block"
            style={{ fontFamily: "'Courier Prime', monospace" }}>
            Camil Petrescu
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => scrollTo(item.href)}
                className="text-stone-500 hover:text-stone-100 text-xs tracking-widest uppercase transition-colors duration-200 animated-underline"
                data-testid={`nav-${item.href.replace('#', '')}`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-stone-400 hover:text-white transition-colors p-1"
          data-testid="mobile-menu-toggle"
          aria-label="Meniu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-stone-950/98 backdrop-blur-md border-t border-white/8 overflow-hidden"
            data-testid="mobile-menu"
          >
            <ul className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="block w-full text-left text-stone-400 hover:text-stone-100 text-sm py-3 border-b border-white/5 tracking-wide transition-colors"
                    data-testid={`mobile-nav-${item.href.replace('#', '')}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
