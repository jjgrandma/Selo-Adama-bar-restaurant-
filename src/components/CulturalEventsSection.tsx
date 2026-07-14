import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../i18n/LanguageContext';

export default function CulturalEventsSection() {
  const { t } = useLanguage();
  const events = [
    { title: t('events.coffee'), time: t('events.coffeeTime') },
    { title: t('events.music'), time: t('events.musicTime') },
    { title: t('events.dance'), time: t('events.danceTime') },
    { title: t('events.holiday'), time: t('events.holidayTime') },
  ];

  return (
    <section id="events" className="relative min-h-[760px] overflow-hidden px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <img
        src="/images/cultural-dance.jpg"
        alt="Ethiopian cultural dance and live music at Selo Adama"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-gray-950/35" />
      <div className="ethiopian-pattern absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto flex min-h-[600px] max-w-7xl flex-col justify-between">
        <ScrollReveal className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-red-500 md:text-base">
            {t('events.kicker')}
          </p>
          <h2 className="max-w-2xl text-5xl font-bold leading-[0.95] text-white md:text-7xl lg:text-8xl">
            {t('events.title')}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 md:text-lg">
            {t('events.description')}
          </p>
          <Link
            to="/reservation"
            className="mt-8 inline-flex items-center gap-3 border-b-2 border-red-500 pb-2 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:text-red-400"
          >
            {t('hero.book')}
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 border-y border-white/20 bg-black/20 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event, index) => (
            <ScrollReveal key={event.title} delay={index * 100} className="h-full">
              <div className="h-full border-b border-white/15 p-5 sm:border-r lg:border-b-0 md:p-6">
                <span className="mb-8 block font-display text-3xl text-red-500">0{index + 1}</span>
                <h3 className="mb-2 text-xl font-semibold text-white md:text-2xl">{event.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{event.time}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}