import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';

const quotes = [
  {
    text: 'Singura realitate pe care o pot povesti este realitatea conștiinței mele, conținutul meu psihologic.',
    context: 'Eseu teoretic — despre autenticitate',
  },
  {
    text: 'Câtă luciditate, câtă conștiință pură, atâta dramă.',
    context: 'Teze și antiteze (1936)',
  },
  {
    text: 'Nu putem cunoaște absolut nimic, decât răsfrângându-ne în noi înșine.',
    context: 'Doctrina substanței',
  },
  {
    text: 'Jocul ideilor e jocul ielelor.',
    context: 'Moto din Versuri. Ideea. Ciclul morții (1923)',
  },
  {
    text: 'Eu am văzut idei... Eu sunt dintre acei cu ochi halucinați și mistuiți lăuntric, cu sufletul mărit, căci am văzut idei.',
    context: 'Versuri (1923)',
  },
  {
    text: 'Un roman de adâncire a sentimentelor metafizice se lucrează cu atenția și răbdarea unui covor de preț.',
    context: 'Teze și antiteze',
  },
];

function QuoteCard({ quote, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative p-6 md:p-8 transition-all duration-500 hover:border-rose-900/40"
      style={{
        background: 'rgba(28,25,23,0.4)',
        border: '1px solid #292524',
      }}
      data-testid={`quote-card-${index}`}
    >
      <div
        className="absolute top-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-700"
        style={{ background: 'linear-gradient(to right, #be123c, #d97706)' }}
      />
      <Quote size={20} color="#292524" className="mb-4" />
      <blockquote
        className="text-stone-300 text-base md:text-lg italic leading-relaxed mb-4"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        „{quote.text}"
      </blockquote>
      <p
        className="text-xs text-stone-600 tracking-widest uppercase"
        style={{ fontFamily: "'Courier Prime', monospace" }}
      >
        — {quote.context}
      </p>
    </motion.div>
  );
}

export default function LegacySection() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true });
  const footerRef = useRef(null);
  const footerInView = useInView(footerRef, { once: true });

  return (
    <>
      <section
        id="legacy"
        className="py-24 md:py-32 relative"
        style={{ backgroundColor: '#0c0a09' }}
        data-testid="legacy-section"
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #44403c, transparent)' }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(190,18,60,0.03) 0%, transparent 70%)',
          }}
        />

        <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
          {/* Header */}
          <motion.div
            ref={titleRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p
              className="text-rose-700 text-xs tracking-[0.4em] uppercase mb-4"
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              Gânduri Durabile
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-stone-100 mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Moștenirea în Cuvinte
            </h2>
            <p className="text-stone-500 text-base max-w-xl mx-auto">
              Camil Petrescu a lăsat nu doar opere literare, ci și o filozofie a vieții —
              o invitație permanentă la luciditate, autenticitate și căutare de absolut.
            </p>
          </motion.div>

          {/* Animated quote card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-8 mb-16 p-6 md:p-8"
            style={{ border: '1px solid rgba(190,18,60,0.15)', background: 'rgba(28,25,23,0.3)' }}
          >
            <div
              className="flex-shrink-0 overflow-hidden"
              style={{
                width: '240px',
                border: '1px solid #292524',
                borderRadius: '2px',
                backgroundColor: '#0a0806',
              }}
            >
              <video autoPlay loop muted playsInline className="w-full block">
                <source src="/videos/petrescu-quote-share.mp4" type="video/mp4" />
              </video>
            </div>
            <div>
              <p
                className="text-xs tracking-[0.3em] uppercase mb-3"
                style={{ fontFamily: "'Courier Prime', monospace", color: '#be123c' }}
              >
                Citatul Zilei
              </p>
              <p
                className="text-stone-300 text-lg italic leading-relaxed mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                „Câtă luciditate, câtă conștiință pură, atâta dramă."
              </p>
              <p
                className="text-xs text-stone-600 tracking-widest uppercase"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                — Teze și antiteze (1936)
              </p>
            </div>
          </motion.div>

          {/* Quotes grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quotes.map((quote, index) => (
              <QuoteCard key={index} quote={quote} index={index} />
            ))}
          </div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-20"
          >
            <div
              className="inline-block px-8 py-6"
              style={{ border: '1px solid #292524' }}
            >
              <p
                className="text-stone-400 text-base italic mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                „El pune capăt romanului tradițional și rămâne în literatura română,
                în special, ca inițiator al romanului modern."
              </p>
              <p
                className="text-xs tracking-widest uppercase text-stone-600"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                — Nicolae Manolescu, critic literar
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="border-t py-10"
        style={{ backgroundColor: '#0c0a09', borderColor: '#1c1917' }}
        data-testid="footer"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={footerInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 md:px-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 flex items-center justify-center text-xs font-bold"
                style={{ border: '1px solid #be123c', color: '#be123c', fontFamily: "'Courier Prime', monospace" }}
              >
                CP
              </div>
              <div>
                <p
                  className="text-stone-300 text-sm"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Camil Petrescu
                </p>
                <p
                  className="text-stone-600 text-xs"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  1894 — 1957
                </p>
              </div>
            </div>

            <div className="text-center">
              <p
                className="text-stone-600 text-xs mb-1"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Proiect de Patrimoniu Cultural Românesc · 2026
              </p>
              <p className="text-stone-700 text-xs">
                Dedicat memoriei scriitorului și continuatorilor săi.
              </p>
            </div>

            <div className="text-right">
              <p
                className="text-stone-600 text-xs"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Camil Valeriu Petrescu
              </p>
              <p className="text-stone-700 text-xs mt-0.5">
                Universitatea de Vest din Timișoara
              </p>
            </div>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
