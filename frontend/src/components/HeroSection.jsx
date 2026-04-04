import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const scrollToNext = () => {
    document.querySelector('#family-tree')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: '#0c0a09' }}
      data-testid="hero-section"
    >
      {/* Background — pre-rendered atmospheric video loop */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.85 }}
      >
        <source src="/videos/petrescu-hero-loop.mp4" type="video/mp4" />
      </video>
      {/* Gradient overlay - left dark to protect text, right transparent to reveal portrait */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #0c0a09 40%, rgba(12,10,9,0.55) 100%)' }} />
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(12,10,9,0.30)' }} />

      {/* Writer portrait - visible on ALL screens including mobile */}
      <div className="absolute right-0 top-0 bottom-0 overflow-hidden" style={{ width: '60%' }}>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Camil_Petrescu.jpg"
          alt="Camil Petrescu"
          className="h-full w-full object-cover object-top"
          style={{ filter: 'grayscale(100%) contrast(1.2)', opacity: 0.32 }}
        />
        {/* Fade from left edge of portrait so text remains readable */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #0c0a09 0%, rgba(12,10,9,0.15) 50%, rgba(12,10,9,0.4) 100%)' }} />
        {/* Top & bottom vignette */}
        <div className="absolute top-0 left-0 right-0 h-40" style={{ background: 'linear-gradient(to bottom, #0c0a09, transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, #0c0a09, transparent)' }} />
      </div>

      {/* Main content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-20"
      >
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-rose-700 text-xs tracking-[0.4em] uppercase mb-8"
          style={{ fontFamily: "'Courier Prime', monospace" }}
          data-testid="hero-eyebrow"
        >
          Patrimoniu Literar Românesc
        </motion.p>

        <div className="overflow-hidden mb-1">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-7xl sm:text-8xl md:text-9xl font-bold text-stone-50 leading-none tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
            data-testid="hero-title"
          >
            CAMIL
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-7xl sm:text-8xl md:text-9xl font-bold leading-none tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: 'transparent',
              WebkitTextStroke: '1.5px #e7e5e4',
            }}
            data-testid="hero-title-2"
          >
            PETRESCU
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex items-center gap-4 mb-5"
        >
          <div className="h-px w-10" style={{ background: '#be123c' }} />
          <span
            className="text-amber-500 text-lg tracking-[0.3em]"
            style={{ fontFamily: "'Courier Prime', monospace" }}
            data-testid="hero-dates"
          >
            1894 — 1957
          </span>
          <div className="h-px w-10" style={{ background: '#be123c' }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="text-stone-500 text-sm tracking-[0.25em] uppercase mb-10"
          data-testid="hero-roles"
        >
          Scriitor &nbsp;·&nbsp; Dramaturg &nbsp;·&nbsp; Filozof &nbsp;·&nbsp; Academician
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.25 }}
          className="border-l-2 pl-6 max-w-lg mb-10"
          style={{ borderColor: '#be123c' }}
          data-testid="hero-quote"
        >
          <p
            className="text-stone-300 text-lg italic leading-relaxed"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            „Singura realitate pe care o pot povesti este realitatea conștiinței mele, conținutul meu psihologic."
          </p>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.45 }}
          className="inline-flex items-center gap-3 border px-4 py-2"
          style={{ borderColor: 'rgba(217,119,6,0.3)' }}
          data-testid="hero-academy-badge"
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#d97706' }} />
          <span
            className="text-amber-500 text-xs tracking-[0.25em] uppercase"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Membru titular al Academiei Române · 1948
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-600 hover:text-stone-300 transition-colors"
        data-testid="scroll-indicator"
      >
        <span
          className="text-xs tracking-[0.35em] uppercase"
          style={{ fontFamily: "'Courier Prime', monospace" }}
        >
          Descoperă Moștenirea
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
