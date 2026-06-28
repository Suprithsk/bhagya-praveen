import GoldDivider from './GoldDivider';
import SectionDecorations from './SectionDecorations';

export default function PresenceSection() {
  return (
    <section style={{ position: 'relative', padding: '6rem 1.5rem', background: 'var(--cream)', textAlign: 'center' }}>
      <SectionDecorations />
      <div style={{ position: 'relative', maxWidth: 672, margin: '0 auto' }}>
        <h2 className="font-script" style={{ fontSize: 'clamp(2.5rem, 6vw, 3.75rem)', color: 'var(--rose-deep)' }}>
          Awaiting Your Noble Presence
        </h2>
        <GoldDivider />
        <p className="font-serif-display" style={{ fontStyle: 'italic', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'rgba(45,45,45,0.8)', lineHeight: 1.6 }}>
          Because meeting two souls requires twice the fun — and you!
        </p>
      </div>
    </section>
  );
}
