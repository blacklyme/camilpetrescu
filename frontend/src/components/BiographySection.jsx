import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const events = [
  {
    year: '1894',
    title: 'Nașterea',
    desc: 'Se naște la București pe 9/21 Aprilie 1894. Tatăl murise înainte de naștere; mama, Ana Cheler, decedează la scurt timp după. Crește orfan în grija unei doici din mahalaua Moșilor.',
    highlight: false,
  },
  {
    year: '1913',
    title: 'Facultatea de Filosofie',
    desc: 'Urmează Facultatea de Filosofie și Litere a Universității din București. Obține licența cu distincția „magna cum laude", în fața comisiei conduse de prof. P.P. Negulescu.',
    highlight: false,
  },
  {
    year: '1914',
    title: 'Debut Literar',
    desc: 'Debutează în revista Facla cu articolul „Femeile și fetele de azi", semnat cu pseudonimul „Raul D". Intră în peisajul literar românesc cu o voce proaspătă și lucidă.',
    highlight: false,
  },
  {
    year: '1916—1918',
    title: 'Primul Război Mondial',
    desc: 'Mobilizat ca ofițer, participă la luptele de pe front. Este rănit, cade prizonier la unguri, iar într-un bombardament german își pierde auzul la o ureche — o dramă personală profundă pe care o va consemna în Jurnal.',
    highlight: true,
  },
  {
    year: '1920',
    title: 'Cenaclul Sburătorul',
    desc: 'Participă la ședințele cenaclului Sburătorul condus de Eugen Lovinescu. Publică primele poezii. Gazetarul N.D. Cocea devine modelul său spiritual — prototip al viitorului Gelu Ruscanu.',
    highlight: false,
  },
  {
    year: '1930',
    title: 'Ultima Noapte de Dragoste...',
    desc: 'Publică romanul care îl consacră definitiv: „Ultima noapte de dragoste, întâia noapte de război". Experiența frontului trăită din interior, prin prizma conștiinței individuale.',
    highlight: true,
  },
  {
    year: '1933',
    title: 'Patul lui Procust',
    desc: 'Cel mai valoros roman al său și unul din romanele importante ale Modernismului european. O arhitectură narativă complexă cu multiple puncte de vedere. Criticul G. Călinescu îl apreciază ca pe o capodoperă.',
    highlight: true,
  },
  {
    year: '1939',
    title: 'Teatrul Național',
    desc: 'Numit Director al Teatrului Național din București. Va rezista doar 10 luni în această funcție, în contextul tensionat al epocii.',
    highlight: false,
  },
  {
    year: '1947',
    title: 'Căsătoria',
    desc: 'Se căsătorește cu actrița Eugenia Marian — o femeie cu 36 de ani mai tânără decât el. Li se nasc doi fii: Camil Aurelian (21 iunie 1947) și Octavian Eugeniu (1950).',
    highlight: false,
  },
  {
    year: '1948',
    title: 'Academia Română',
    desc: 'Ales Membru Titular al Academiei Române — cea mai înaltă distincție culturală din România. Consacrarea supremă a unei vieți dedicate creației literare și gândirii filozofice.',
    highlight: true,
  },
  {
    year: '1957',
    title: 'Disparița',
    desc: 'Se stinge din viață pe 14 Mai 1957, la București, la 63 de ani. Romanul social „Un om între oameni", dedicat lui Nicolae Bălcescu, rămâne neterminat. Este înmormântat la Cimitirul Bellu.',
    highlight: false,
  },
];

function TimelineEvent({ event, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
      className="relative flex gap-6 pb-10"
      data-testid={`timeline-event-${index}`}
    >
      {/* Left: year + dot */}
      <div className="flex flex-col items-center flex-shrink-0" style={{ width: '80px' }}>
        <span
          className="text-xs text-right leading-tight mb-2"
          style={{
            fontFamily: "'Courier Prime', monospace",
            color: event.highlight ? '#d97706' : '#57534e',
            width: '80px',
            textAlign: 'right',
          }}
        >
          {event.year}
        </span>
        <div
          className="relative flex-shrink-0"
          style={{ marginTop: '2px' }}
        >
          <div
            style={{
              width: event.highlight ? '12px' : '8px',
              height: event.highlight ? '12px' : '8px',
              borderRadius: '50%',
              backgroundColor: event.highlight ? '#be123c' : '#44403c',
              border: event.highlight ? '2px solid #d97706' : '1px solid #57534e',
              flexShrink: 0,
            }}
          />
        </div>
      </div>

      {/* Right: content */}
      <div className="flex-1 pb-2">
        <h4
          className="text-base font-semibold mb-2"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: event.highlight ? '#e7e5e4' : '#a8a29e',
          }}
        >
          {event.title}
        </h4>
        <p className="text-sm leading-relaxed" style={{ color: '#78716c' }}>
          {event.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function BiographySection() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true });

  return (
    <section
      id="biography"
      className="py-24 md:py-32 relative"
      style={{ backgroundColor: '#0c0a09' }}
      data-testid="biography-section"
    >
      {/* Divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, #44403c, transparent)' }}
      />

      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Header */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div
              ref={titleRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p
                className="text-rose-700 text-xs tracking-[0.4em] uppercase mb-4"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Firul Vieții
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold text-stone-100 mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Biografie
              </h2>
              <div className="h-px w-12 mb-6" style={{ background: 'linear-gradient(to right, #be123c, #d97706)' }} />
              <p className="text-stone-500 text-base leading-relaxed mb-8">
                O viață marcată de pierderi timpurii, de război și de o sete neobosită
                de absolut. Camil Petrescu a transformat experiențele trăite
                în opere care au revoluționat literatura română.
              </p>

              {/* Portrait */}
              <div className="relative overflow-hidden" style={{ maxWidth: '220px' }}>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Camil_Petrescu.jpg"
                  alt="Camil Petrescu"
                  className="w-full"
                  style={{
                    filter: 'grayscale(100%) contrast(1.05)',
                    border: '1px solid #292524',
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-3" style={{ background: 'linear-gradient(to top, #1c1917, transparent)' }}>
                  <p
                    className="text-xs text-stone-500"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    Camil Petrescu, cca. 1930s
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{
                width: '1px',
                background: 'linear-gradient(to bottom, transparent, #292524 5%, #292524 95%, transparent)',
                marginLeft: '79px',
              }}
            />
            {events.map((event, index) => (
              <TimelineEvent key={event.year} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
