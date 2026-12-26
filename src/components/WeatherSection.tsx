import { useTranslations } from 'next-intl';

const officialForecast = 'https://smn.conagua.gob.mx/es/pronostico-del-tiempo-por-municipios';

export default function WeatherSection() {
  const t = useTranslations('weather');

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-semibold mb-2 tracking-wide" style={{ color: 'var(--accent)' }}>
          {t('eyebrow')}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>{t('subtitle')}</p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="rounded-xl p-8 text-center" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
          <a
            href={officialForecast}
            className="text-sm font-semibold px-5 py-2 rounded-full transition-opacity hover:opacity-80"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            {t('officialForecast')}
          </a>
        </div>
      </div>
    </section>
  );
}
