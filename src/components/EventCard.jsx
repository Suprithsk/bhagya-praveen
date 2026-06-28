const BG_IMAGES = {
  gavdevi:   '/assets/sanget-Bz6_t-zi.png',
  haldi:     '/assets/hald-CFIaqcTW.png',
  saptapadi: '/assets/pholhaldi--pBr2Qlf.png',
  varmala:   '/assets/wed-BZo2ZNd6.png',
};

const TEXT = '#e8e8e8';
const TEXT_DIM = 'rgba(220,220,220,0.7)';

export default function EventCard({ event }) {
  const bgImg = BG_IMAGES[event.key];

  return (
    <article
      style={{
        position: 'relative',
        borderRadius: '1rem',
        overflow: 'hidden',
        border: '1px solid var(--gold-soft)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        transition: 'all 0.5s ease',
        background: '#1a0a0e',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.18)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)';
      }}
    >
      {bgImg && (
        <img
          src={bgImg} alt="" aria-hidden="true" loading="lazy"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}

      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)' }} />

      <div style={{ position: 'relative', padding: '2rem', textAlign: 'center' }}>

        <h3 className="font-script" style={{
          fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
          color: TEXT,
          fontWeight: 400,
        }}>
          {event.title}
        </h3>

        <p style={{
          marginTop: 8, fontStyle: 'italic',
          fontSize: '1.1rem',
          lineHeight: '1.5rem',
          color: TEXT,
          fontWeight: 400,
        }}>
          {event.subtitle}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', margin: '1.25rem 0' }}>
          <span style={{ height: 1, width: 40, background: 'rgba(220,220,220,0.35)', display: 'block' }} />
          <span style={{ color: TEXT_DIM }}>❀</span>
          <span style={{ height: 1, width: 40, background: 'rgba(220,220,220,0.35)', display: 'block' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { label: 'Date',  value: event.date },
            { label: 'Time',  value: event.time },
            { label: 'Venue', value: event.venue },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="font-cinzel" style={{
                fontSize: '0.75rem',
                color: TEXT_DIM,
                textTransform: 'uppercase',
                letterSpacing: '0.18em',
                fontWeight: 400,
              }}>
                {label}
              </div>
              <div className="font-serif-display" style={{
                fontSize: label === 'Venue' ? '1.1rem' : '1.3rem',
                color: TEXT,
                marginTop: 4,
                fontWeight: 500,
              }}>
                {value}
              </div>
            </div>
          ))}
        </div>

      </div>
    </article>
  );
}
