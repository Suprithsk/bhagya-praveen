import GoldDivider from './GoldDivider';
import SectionDecorations from './SectionDecorations';
import EventCard from './EventCard';

const EVENTS = [
  {
    key: 'gavdevi',
    title: 'Gavdevi Mirvanuk',
    subtitle: 'Seeking blessings from the village deity',
    date: 'FRI · 3rd July 2026',
    time: '09:30 AM',
    venue: 'Chas, Tal. Sinnar, Dist. Nashik',
    imageRight: false,
  },
  {
    key: 'haldi',
    title: 'Haldi',
    subtitle: 'A joyful evening of haldi, blessings and laughter',
    date: 'FRI · 3rd July 2026',
    time: '06:30 PM',
    venue: 'Venue — see map below',
    imageRight: true,
  },
  {
    key: 'saptapadi',
    title: 'Saptapadi',
    subtitle: 'The sacred seven vows under the floral mandap',
    date: 'SAT · 4th July 2026',
    time: '07:30 AM',
    venue: 'Venue — see map below',
    imageRight: false,
  },
  {
    key: 'varmala',
    title: 'Varmala',
    subtitle: 'The exchange of garlands and a joyous celebration',
    date: 'SAT · 4th July 2026',
    time: '12:30 PM',
    venue: 'Venue — see map below',
    imageRight: true,
  },
];

export default function EventsSection() {
  return (
    <section
      style={{
        position: 'relative',
        padding: '5rem 1.5rem',
        background: 'var(--sage-soft)',
      }}
    >
      <SectionDecorations />
      <div style={{ position: 'relative', maxWidth: 1152, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <h2 className="font-script" style={{ fontSize: 'clamp(2.5rem, 6vw, 3.75rem)', color: 'var(--rose-deep)', marginTop: 8 }}>
            Events Schedule
          </h2>
          <GoldDivider />
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
          gap: '2rem',
        }}>
          {EVENTS.map(event => (
            <EventCard key={event.key} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
