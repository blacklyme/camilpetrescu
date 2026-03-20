import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { BookOpen, Pen, FileText, Feather } from 'lucide-react';

const categories = [
  {
    id: 'romane',
    label: 'Romane',
    Icon: BookOpen,
    works: [
      {
        title: 'Ultima noapte de dragoste, întâia noapte de război',
        year: '1930',
        desc: 'Capodopera literaturii române moderne. Experiența frontului privată prin prizma conștiinței individuale. Primul roman-flux al memoriei involuntare din literatura română.',
        tag: 'Capodoperă',
      },
      {
        title: 'Patul lui Procust',
        year: '1933',
        desc: 'Unul din romanele importante ale Modernismului european. Multiplele puncte de vedere asupra aceluiași eveniment. G. Călinescu: „un roman de adâncime psihologică fără egal în literatura noastră".',
        tag: 'Modernism European',
      },
      {
        title: 'Un om între oameni',
        year: '1953–1957',
        desc: 'Roman social dedicat lui Nicolae Bălcescu. O „lucrare de vastă documentare și de pătrunzătoare reconstituire a momentului istoric" (Șerban Cioculescu). Rămas neterminat la moartea autorului.',
        tag: 'Neterminat',
      },
    ],
  },
  {
    id: 'dramaturgie',
    label: 'Dramaturgie',
    Icon: Pen,
    works: [
      {
        title: 'Jocul ielelor',
        year: '1918',
        desc: 'Drama conștiinței intelectualului în fața puterii și a compromisului. Gelu Ruscanu — unul din cele mai puternice personaje ale dramaturgiei române.',
        tag: 'Drama Conștiinței',
      },
      {
        title: 'Act venețian',
        year: '1918–1946',
        desc: 'Dragoste, gelozie și onoare în Veneția secolului XVII. O piesă care explorează absolutul pasiunii romantice în decor renascentist.',
        tag: 'Dramă Romantică',
      },
      {
        title: 'Suflete tari',
        year: '1921',
        desc: 'Drama pasiunii intelectuale și a spiritelor absolutizante. Personaje care trăiesc drama inflexibilității conștiinței.',
        tag: 'Dramă Psihologică',
      },
      {
        title: 'Danton',
        year: '1924–1925',
        desc: 'G. Călinescu: „Cea mai profundă operă a lui Camil Petrescu în dramaturgie." Revoluția Franceză văzută prin ochii unui om contradictoriu și uman.',
        tag: 'Dramă Istorică',
      },
      {
        title: 'Bălcescu',
        year: '1948',
        desc: 'Piesă distinsă cu Premiul de Stat al RPR în 1951 „pentru o piesă de teatru de o deosebită valoare". Portretul idealist al marelui revoluționar pașoptist.',
        tag: 'Premiul de Stat',
      },
    ],
  },
  {
    id: 'studii',
    label: 'Studii & Eseuri',
    Icon: FileText,
    works: [
      {
        title: 'Teze și antiteze',
        year: '1936',
        desc: 'Colecție de eseuri despre estetică, literatură și filozofie. Exprimă cel mai clar crezul literar al autorului: autenticitate, substanțialism, anticalofilism.',
        tag: 'Eseu',
      },
      {
        title: 'Modalitatea estetică a teatrului',
        year: '1937',
        desc: 'Teza de doctorat în filozofie. O analiză profundă a esteticii dramatice, susținută în fața unei comisii de elită a Universității din București.',
        tag: 'Teză de Doctorat',
      },
      {
        title: 'Doctrina substanței',
        year: '1940',
        desc: 'Eseu filozofic major, publicat integral postum (1988). Filozofia sa se revendică de la Husserl și Bergson. O contribuție originală la gândirea fenomenologică.',
        tag: 'Filozofie',
      },
      {
        title: 'Husserl — o introducere în filozofia fenomenologică',
        year: '1938',
        desc: 'Capitol în Istoria filosofiei moderne. Una din primele abordări sistematice ale fenomenologiei husserliene în literatura filozofică românească.',
        tag: 'Filozofie',
      },
    ],
  },
  {
    id: 'poezie',
    label: 'Poezie',
    Icon: Feather,
    works: [
      {
        title: 'Versuri. Ideea. Ciclul morții',
        year: '1923',
        desc: 'Debut editorial. Moto: „Jocul ideilor e jocul ielelor". Poezia conceptuală, a ideilor — o voce lirică singulară în peisajul interbelic.',
        tag: 'Debut Editorial',
      },
      {
        title: 'Un luminiș pentru Kicsikem',
        year: '1925',
        desc: 'Poezii de dragoste, de o delicatețe neașteptată la un scriitor cunoscut pentru luciditate și intransigență intelectuală.',
        tag: 'Liric',
      },
      {
        title: 'Transcendentalia',
        year: '1931',
        desc: 'Meditații lirice despre transcendență, timp și condiția umană. Reflectă profunzimile gândirii sale filozofice exprimate în vers.',
        tag: 'Filozofic',
      },
    ],
  },
];

function WorkCard({ work, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative p-5 transition-all duration-300 hover:translate-y-[-2px]"
      style={{
        background: 'rgba(28,25,23,0.5)',
        border: '1px solid #292524',
      }}
      data-testid={`work-card-${index}`}
    >
      <div
        className="absolute top-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-500"
        style={{ background: 'linear-gradient(to right, #be123c, #d97706)' }}
      />
      <div className="flex items-start justify-between gap-3 mb-3">
        <h4
          className="text-base font-semibold leading-snug text-stone-200"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {work.title}
        </h4>
        <span
          className="text-xs flex-shrink-0 mt-0.5"
          style={{ fontFamily: "'Courier Prime', monospace", color: '#d97706' }}
        >
          {work.year}
        </span>
      </div>
      <p className="text-xs leading-relaxed mb-3" style={{ color: '#78716c' }}>
        {work.desc}
      </p>
      <span
        className="inline-block text-xs px-2 py-0.5"
        style={{
          border: '1px solid rgba(190,18,60,0.3)',
          color: '#be123c',
          fontFamily: "'Courier Prime', monospace",
        }}
      >
        {work.tag}
      </span>
    </motion.div>
  );
}

export default function LiteraryWorks() {
  const [activeTab, setActiveTab] = useState('romane');
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true });

  const activeCategory = categories.find((c) => c.id === activeTab);

  return (
    <section
      id="works"
      className="py-24 md:py-32 relative"
      style={{ backgroundColor: '#0c0a09' }}
      data-testid="literary-works-section"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, #44403c, transparent)' }}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p
            className="text-rose-700 text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Creație Literară
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-stone-100 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Opera Literară
          </h2>
          <div className="h-px w-12" style={{ background: 'linear-gradient(to right, #be123c, #d97706)' }} />
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10" data-testid="works-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className="flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300"
              style={{
                fontFamily: "'Courier Prime', monospace",
                background: activeTab === cat.id ? '#be123c' : 'transparent',
                color: activeTab === cat.id ? '#fff' : '#57534e',
                border: activeTab === cat.id ? '1px solid #be123c' : '1px solid #292524',
              }}
              data-testid={`tab-${cat.id}`}
            >
              <cat.Icon size={13} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Works Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            data-testid="works-grid"
          >
            {activeCategory?.works.map((work, index) => (
              <WorkCard key={work.title} work={work} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
