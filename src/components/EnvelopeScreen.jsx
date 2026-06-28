export default function EnvelopeScreen({ onOpen }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '0 1.5rem',
        background: 'linear-gradient(135deg, #ffe4e8, #ffc8d0)',
      }}
    >
      {/* Corner decorations */}
      <span className="animate-drift" style={{ position: 'absolute', top: 24, left: 24, fontSize: '1.875rem', opacity: 0.7 }}>🌸</span>
      <span className="animate-drift" style={{ position: 'absolute', top: 32, right: 40, fontSize: '1.5rem', opacity: 0.6, animationDelay: '1s' }}>🌼</span>
      <span className="animate-drift" style={{ position: 'absolute', bottom: 32, left: 40, fontSize: '1.875rem', opacity: 0.7, animationDelay: '2s' }}>🌿</span>
      <span className="animate-drift" style={{ position: 'absolute', bottom: 24, right: 24, fontSize: '1.875rem', opacity: 0.7, animationDelay: '0.5s' }}>🌿</span>

      {/* Envelope button — wrapper keeps aspect ratio so % positions stay accurate */}
      <button
        aria-label="Open invitation"
        onClick={onOpen}
        style={{
          cursor: 'pointer',
          transition: 'transform 0.5s ease',
          background: 'none',
          border: 'none',
          padding: 0,
          position: 'relative',
          width: 'clamp(280px, 40vw, 420px)',
          /* image is 298×336 → height = width × (336/298) */
          aspectRatio: '298 / 336',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <img
          src="/assets/maroonenvelop-DVcZBctQ.png"
          alt="Wedding invitation envelope"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.35))',
          }}
        />

        {/* B & P on the wax seal — seal is ~40% of image width, centered at 49.7% */}
        <span
          className="font-cinzel"
          style={{
            position: 'absolute',
            top: '49.7%',
            left: '49.7%',
            transform: 'translate(-50%, -50%)',
            color: '#5c3d10',
            fontSize: 'clamp(0.6rem, 2.4vw, 0.95rem)',
            fontWeight: 600,
            letterSpacing: '0.12em',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            lineHeight: 1,
            textShadow: '0 1px 2px rgba(255,255,255,0.3)',
          }}
        >
          B &amp; P
        </span>
      </button>

      {/* Text below */}
      <div className="animate-fade-up delay-300" style={{ marginTop: 40, textAlign: 'center' }}>
        <h2 className="font-script" style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', color: 'var(--rose-deep)' }}>
          You're Invited
        </h2>
        <p style={{ marginTop: 8, color: 'var(--rose-deep)', opacity: 0.8, fontStyle: 'italic', letterSpacing: '0.05em' }}>
          Tap the envelope to open your invitation
        </p>
      </div>
    </div>
  );
}
