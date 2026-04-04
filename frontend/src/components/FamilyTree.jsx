import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { User, BookOpen, GraduationCap } from 'lucide-react';

const generations = [
  {
    id: 'gen-1',
    generationLabel: 'Generația I',
    period: '? — cca. 1894',
    name: 'Camil Petrescu',
    subtitle: 'Tatăl — O Figură Absentă',
    description:
      'A murit înainte de nașterea scriitorului, lăsând în urmă doar un nume. Mama scriitorului, Ana Cheler, a decedat la scurt timp după naștere. Camil Petrescu a crescut orfan, în grija unei doici a subcomisarului de poliție Tudor Popescu din mahalaua Moșilor, București.',
    details: [],
    style: 'ghost',
    Icon: User,
    image: null,
  },
  {
    id: 'gen-2',
    generationLabel: 'Generația II',
    period: '9/21 Aprilie 1894 — 14 Mai 1957',
    name: 'Camil Petrescu',
    subtitle: 'Scriitorul · Dramaturgul · Filozoful',
    description:
      'Romancier, dramaturg, doctor în filozofie, nuvelist și poet. Inițiator al romanului modern românesc. Participant la Primul Război Mondial (1916–1918), unde și-a pierdut auzul la o ureche. S-a căsătorit cu actrița Eugenia Marian în 1947 și au avut doi fii.',
    details: [
      'Ultima noapte de dragoste, întâia noapte de război (1930)',
      'Patul lui Procust (1933)',
      'Jocul ielelor (1918)',
      'Danton (1924–1925)',
      'Membru Titular al Academiei Române (1948)',
    ],
    style: 'main',
    Icon: BookOpen,
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Camil_Petrescu.jpg',
  },
  {
    id: 'gen-3',
    generationLabel: 'Generația III',
    period: 'Prezent',
    name: 'Camil Valeriu Petrescu',
    subtitle: 'Istoricul · Cadrul Universitar',
    description:
      'Lector Universitar Doctor la Departamentul de Istorie, Facultatea de Litere, Istorie și Teologie, Universitatea de Vest din Timișoara. Continuatorul moștenirii intelectuale a familiei.',
    details: [
      'Lector Univ. Dr. — Universitatea de Vest din Timișoara',
      'Specialist în Istoria Banatului și Timișoarei',
      'Cercetare: urbanizare, industrializare, educație',
      'Autor de studii și volume de specialitate',
    ],
    style: 'modern',
    Icon: GraduationCap,
    image: null,
  },
];

function GenerationCard({ gen, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const cardBorder =
    gen.style === 'ghost'
      ? '1px solid rgba(68,64,60,0.4)'
      : gen.style === 'main'
      ? '1px solid rgba(217,119,6,0.35)'
      : '1px solid rgba(68,64,60,0.6)';

  const cardBg =
    gen.style === 'ghost'
      ? 'rgba(28,25,23,0.3)'
      : gen.style === 'main'
      ? 'rgba(28,25,23,0.85)'
      : 'rgba(28,25,23,0.6)';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
      style={{ opacity: gen.style === 'ghost' ? undefined : undefined }}
      data-testid={`generation-card-${index + 1}`}
    >
      {/* Generation label row */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className="text-xs uppercase tracking-[0.35em] text-stone-600"
          style={{ fontFamily: "'Courier Prime', monospace" }}
        >
          {gen.generationLabel}
        </span>
        <div className="h-px flex-1 bg-stone-800" />
        <span
          className="text-xs text-amber-700/60"
          style={{ fontFamily: "'Courier Prime', monospace" }}
        >
          {gen.period}
        </span>
      </div>

      {/* Card */}
      <div
        className="relative overflow-hidden transition-all duration-500 hover:shadow-xl"
        style={{
          background: cardBg,
          border: cardBorder,
          opacity: gen.style === 'ghost' ? 0.65 : 1,
          boxShadow: gen.style === 'main' ? '0 8px 40px rgba(217,119,6,0.08)' : undefined,
        }}
      >
        {/* Top accent bar for main */}
        {gen.style === 'main' && (
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: 'linear-gradient(to right, #be123c, #d97706, #be123c)' }}
          />
        )}

        <div className="p-6 md:p-8 flex gap-6">
          {/* Portrait or icon */}
          <div className="flex-shrink-0">
            {gen.image ? (
              <div
                className="overflow-hidden"
                style={{
                  width: '96px',
                  height: '120px',
                  border: '1px solid #44403c',
                  filter: 'grayscale(100%)',
                }}
              >
                <img
                  src={gen.image}
                  alt={gen.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <div
                className="flex items-center justify-center"
                style={{
                  width: '96px',
                  height: '120px',
                  border: gen.style === 'ghost' ? '1px solid #292524' : '1px solid #44403c',
                }}
              >
                <gen.Icon
                  size={30}
                  color={gen.style === 'ghost' ? '#44403c' : '#57534e'}
                />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3
              className="text-2xl md:text-3xl font-bold mb-1 leading-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: gen.style === 'ghost' ? '#57534e' : '#e7e5e4',
              }}
            >
              {gen.name}
            </h3>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{
                fontFamily: "'Courier Prime', monospace",
                color: gen.style === 'main' ? '#d97706' : '#9f1239',
              }}
            >
              {gen.subtitle}
            </p>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: gen.style === 'ghost' ? '#44403c' : '#a8a29e' }}
            >
              {gen.description}
            </p>
            {gen.details.length > 0 && (
              <ul className="space-y-1.5">
                {gen.details.map((d, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs"
                    style={{ color: '#78716c', fontFamily: "'Courier Prime', monospace" }}
                  >
                    <span
                      className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: '#be123c' }}
                    />
                    {d}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Connector({ index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <div
      ref={ref}
      className="flex flex-col items-center py-0 my-0"
      data-testid={`connector-${index}`}
    >
      <motion.div
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          width: '1px',
          height: '50px',
          background: 'linear-gradient(to bottom, #be123c, #d97706)',
          transformOrigin: 'top',
        }}
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.5 }}
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#d97706',
          margin: '4px 0',
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.7 }}
        style={{
          width: '1px',
          height: '50px',
          background: 'linear-gradient(to bottom, #d97706, #be123c)',
          transformOrigin: 'top',
        }}
      />
    </div>
  );
}

export default function FamilyTree() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true });
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <section
      id="family-tree"
      ref={sectionRef}
      className="py-24 md:py-32 relative"
      style={{ backgroundColor: '#0c0a09' }}
      data-testid="family-tree-section"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(190,18,60,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-3xl mx-auto px-4 md:px-8 relative z-10">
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
            Patrimoniu Familial
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-stone-100 mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Arborele Genealogic
          </h2>
          <p className="text-stone-500 text-base max-w-md mx-auto">
            Trei generații. Un nume care a supraviețuit timpului.
            O moștenire culturală inestimabilă.
          </p>
        </motion.div>

        {/* Intro video — plays once on scroll into view, then reveals cards */}
        <AnimatePresence>
          {sectionInView && !introComplete && (
            <motion.div
              key="tree-intro-video"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12 overflow-hidden"
              style={{ borderRadius: '2px', border: '1px solid rgba(201,169,110,0.15)' }}
            >
              <video
                autoPlay
                muted
                playsInline
                onEnded={() => setIntroComplete(true)}
                className="w-full"
                style={{ display: 'block' }}
              >
                <source src="/videos/petrescu-tree-intro.mp4" type="video/mp4" />
              </video>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tree flow — fades in after intro completes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: introComplete || !sectionInView ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          {generations.map((gen, index) => (
            <div key={gen.id}>
              <GenerationCard gen={gen} index={index} />
              {index < generations.length - 1 && <Connector index={index} />}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
