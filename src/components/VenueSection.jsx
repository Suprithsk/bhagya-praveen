import GoldDivider from './GoldDivider';
import SectionDecorations from './SectionDecorations';

export default function VenueSection() {
  const mapsUrl = 'https://www.google.com/maps/place/Majestic+Palace,lawns+%26+AC+Banquet+Hall,+Jatra+Link+Road,+Nandur+Naka,+Nashik,+Maharashtra+422003/data=!4m2!3m1!1s0x3bddc17c281bfbd3:0xd7c195a5b11c57b7!18m1!1e1';
  const embedUrl = 'https://www.google.com/maps?q=Majestic+Palace+Nandur+Naka+Nashik+Maharashtra+422003&output=embed';
  const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=Majestic+Palace+Nandur+Naka+Nashik+Maharashtra+422003&destination_place_id=0x3bddc17c281bfbd3:0xd7c195a5b11c57b7';

  return (
    <section style={{ position: 'relative', padding: '5rem 1.5rem', background: 'var(--cream)' }}>
      <SectionDecorations />
      <div style={{ position: 'relative', maxWidth: 896, margin: '0 auto', textAlign: 'center' }}>
        <p className="font-cinzel" style={{ fontSize: '0.75rem', color: 'var(--sage-deep)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          VENUE
        </p>
        <h2 className="font-script" style={{ fontSize: 'clamp(2.5rem, 6vw, 3.75rem)', color: 'var(--rose-deep)', marginTop: 8 }}>
          Where We Celebrate
        </h2>
        <GoldDivider />
        <p className="font-serif-display" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'rgba(45,45,45,0.8)', maxWidth: 480, margin: '0 auto' }}>
          Majestic Palace
        </p>

        <div style={{
          marginTop: 40,
          borderRadius: '1rem', overflow: 'hidden',
          border: '1px solid var(--gold-soft)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        }}>
          <iframe
            title="Venue map"
            src={embedUrl}
            style={{ width: '100%', height: 360, border: 'none', display: 'block' }}
            loading="lazy"
          />
        </div>

        <a href={mapsUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: 32 }}>
          <button
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              background: 'linear-gradient(135deg, #c9a84c, #e8c878, #b8943c)',
              color: '#fff', border: 'none', borderRadius: 9999,
              padding: '0.75rem 2rem',
              fontSize: '0.875rem', fontFamily: 'Cinzel, serif',
              cursor: 'pointer', letterSpacing: '0.05em',
              boxShadow: '0 4px 16px rgba(201,168,76,0.4)',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
            Get Directions
          </button>
        </a>
      </div>
    </section>
  );
}
