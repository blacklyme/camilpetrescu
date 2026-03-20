import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, BookOpen, MapPin, Award, Users } from 'lucide-react';

const researchAreas = [
  'Istoria urbană a Timișoarei (sec. XIX–XX)',
  'Industrializarea Banatului (1918–1933)',
  'Educație și viață culturală în Banat',
  'Calitatea vieții în Timișoara interbelică',
  'Deportările și perioada comunistă în Banat',
  'Contribuții la istoriografia regională',
];

const publications = [
  { type: 'Volum', title: 'Timișoara industrială 1918–1933', year: '2010s', desc: 'Studiu monografic privind procesele de industrializare din Timișoara.' },
  { type: 'Studiu', title: 'Învățătorii din școlile populare ale Banatului', year: 'periodice', desc: 'Rolul dascălilor în viața comunităților bănățene la sfârșit de secol XIX.' },
  { type: 'Articol', title: 'Calitatea vieții în Timișoara urbană', year: 'periodice', desc: 'Analiză a condițiilor de viață și a proceselor de modernizare urbană.' },
  { type: 'Colaborare', title: 'Volume colective de istoriografie', year: 'multiple', desc: 'Contribuții la volume editate în colaborare cu alți istorici din România.' },
];

export default function HistorianSection() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true });
  const contentRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, margin: '-80px' });

  return (
    <section
      id="historian"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: '#0c0a09' }}
      data-testid="historian-section"
    >
      {/* Background accent */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none hidden lg:block"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 80% 50%, rgba(217,119,6,0.04) 0%, transparent 70%)',
        }}
      />

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, #44403c, transparent)' }}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <p
            className="text-amber-600 text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Generația a III-a · Continuitatea
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-stone-100 mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Camil Valeriu Petrescu
          </h2>
          <div
            className="h-px w-12 mb-4"
            style={{ background: 'linear-gradient(to right, #d97706, #be123c)' }}
          />
          <p
            className="text-amber-500 text-sm tracking-widest uppercase"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Lector Univ. Dr. · Istoric
          </p>
        </motion.div>

        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left: Main info */}
          <div className="lg:col-span-3 space-y-8">
            {/* Identity card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative p-6 md:p-8"
              style={{
                background: 'rgba(28,25,23,0.6)',
                border: '1px solid rgba(217,119,6,0.25)',
              }}
            >
              <div
                className="absolute top-0 left-0 w-full h-0.5"
                style={{ background: 'linear-gradient(to right, #d97706, transparent)' }}
              />
              <div className="flex items-start gap-5 mb-6">
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{
                    width: '56px',
                    height: '56px',
                    border: '1px solid rgba(217,119,6,0.3)',
                    background: 'rgba(217,119,6,0.05)',
                  }}
                >
                  <GraduationCap size={24} color="#d97706" />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-stone-100 mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Poziție Academică
                  </h3>
                  <p
                    className="text-xs uppercase tracking-widest"
                    style={{ color: '#d97706', fontFamily: "'Courier Prime', monospace" }}
                  >
                    Lector Universitar Doctor
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm" style={{ color: '#a8a29e' }}>
                <div className="flex items-center gap-3">
                  <MapPin size={14} color="#be123c" className="flex-shrink-0" />
                  <span>Universitatea de Vest din Timișoara</span>
                </div>
                <div className="flex items-center gap-3">
                  <BookOpen size={14} color="#be123c" className="flex-shrink-0" />
                  <span>Facultatea de Litere, Istorie și Teologie</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users size={14} color="#be123c" className="flex-shrink-0" />
                  <span>Departamentul de Istorie</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award size={14} color="#be123c" className="flex-shrink-0" />
                  <span>Bd. Vasile Pârvan nr. 4, Timișoara</span>
                </div>
              </div>
            </motion.div>

            {/* Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="text-stone-400 text-base leading-relaxed mb-4">
                Continuatorul moștenirii intelectuale a familiei Petrescu,{' '}
                <strong className="text-stone-200">Camil Valeriu Petrescu</strong> și-a ales
                ca domeniu de cercetare istoria regiunii Banat și a orașului Timișoara,
                unul din cele mai fascinante centre culturale și economice ale României.
              </p>
              <p className="text-stone-500 text-sm leading-relaxed mb-4">
                Specializat în istoria socio-economică și urbană, cu o atenție specială pentru
                procesele de modernizare, industrializare și viață educațională din Banat
                la sfârșitul secolului XIX și începutul secolului XX — perioadă în care
                însuși Camil Petrescu (scriitorul) a trăit și a activat ca profesor în Timișoara.
              </p>
              <p className="text-stone-500 text-sm leading-relaxed">
                Prin activitatea sa de cercetare, Camil Valeriu Petrescu contribuie la
                păstrarea și valorificarea memoriei istorice a uneia din regiunile
                cele mai complexe ale României: Banatul multicultural.
              </p>
            </motion.div>

            {/* Connection note */}
            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={contentInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="border-l-2 pl-5 py-2"
              style={{ borderColor: '#d97706' }}
            >
              <p
                className="text-stone-400 text-sm italic"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                „Fiul scriitorului a ales să ducă mai departe tradițiile intelectuale
                ale familiei, nu prin literatură, ci prin istoria care a modelat
                locurile în care tatăl său a trăit și a creat."
              </p>
            </motion.blockquote>
          </div>

          {/* Right: Research areas + Publications */}
          <div className="lg:col-span-2 space-y-8">
            {/* Research areas */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h4
                className="text-xs tracking-[0.3em] uppercase mb-4 text-stone-500"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Domenii de Cercetare
              </h4>
              <ul className="space-y-2">
                {researchAreas.map((area, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={contentInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                    className="flex items-start gap-2 text-xs"
                    style={{ color: '#78716c' }}
                  >
                    <span
                      className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full"
                      style={{ backgroundColor: '#d97706' }}
                    />
                    {area}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Publications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              <h4
                className="text-xs tracking-[0.3em] uppercase mb-4 text-stone-500"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Publicații Selectate
              </h4>
              <div className="space-y-3">
                {publications.map((pub, i) => (
                  <div
                    key={i}
                    className="p-3"
                    style={{
                      background: 'rgba(28,25,23,0.4)',
                      border: '1px solid #292524',
                    }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className="text-xs px-1.5 py-0.5"
                        style={{
                          background: 'rgba(217,119,6,0.1)',
                          color: '#d97706',
                          fontFamily: "'Courier Prime', monospace",
                          border: '1px solid rgba(217,119,6,0.2)',
                        }}
                      >
                        {pub.type}
                      </span>
                    </div>
                    <p
                      className="text-xs font-semibold text-stone-300 mb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {pub.title}
                    </p>
                    <p className="text-xs" style={{ color: '#57534e' }}>
                      {pub.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
