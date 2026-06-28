import GoldDivider from './GoldDivider';
import SectionDecorations from './SectionDecorations';

export default function FamiliesSection() {
  return (
    <section style={{ position: 'relative', padding: '5rem 1.5rem', background: 'var(--sage-soft)' }}>
      <SectionDecorations />
      <div style={{ position: 'relative', maxWidth: 1024, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ marginTop: 40, maxWidth: 480, margin: '2.5rem auto 0' }}>

          {/* Single welcome card */}
          <div style={{
            background: 'rgba(250,246,240,0.85)',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--gold-soft)',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          }}>
            <p className="font-script" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--rose-deep)', lineHeight: 1.3 }}>
              You are most welcome
            </p>
            <p className="font-serif-display" style={{ marginTop: 12, fontSize: '1rem', color: 'var(--foreground)', opacity: 0.7, fontStyle: 'italic', lineHeight: 1.6 }}>
              We joyfully open our hearts and home to you.<br />
              Your presence is our greatest blessing.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
