export default function Footer() {
  return (
    <footer style={{
      background: 'var(--foreground)',
      color: 'var(--cream)',
      padding: '4rem 1.5rem',
      textAlign: 'center',
    }}>
      <p className="font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.4em', color: 'var(--gold-soft)', textTransform: 'uppercase' }}>
        WITH LOVE
      </p>
      <h3 className="font-script" style={{ fontSize: 'clamp(2.5rem, 6vw, 3.75rem)', color: 'var(--cream)', marginTop: 12 }}>
        Bhagyashree &amp; Pravin
      </h3>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, margin: '1.25rem 0' }}>
        <span style={{ height: 1, width: 48, background: 'rgba(212,180,131,0.4)', display: 'block' }} />
        <span style={{ fontSize: '1.5rem' }}>💐</span>
        <span style={{ height: 1, width: 48, background: 'rgba(212,180,131,0.4)', display: 'block' }} />
      </div>
      <p className="font-serif-display" style={{ fontSize: '1.125rem', fontStyle: 'italic' }}>
        4th July 2026
      </p>
      <p className="font-cinzel" style={{ marginTop: 12, fontSize: '0.75rem', letterSpacing: '0.2em', color: 'rgba(250,246,240,0.6)' }}>
        #BHAGYAANDPRAVIN
      </p>
    </footer>
  );
}
