export default function HeroSection() {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', width: '100%', overflow: 'hidden' }}>
      {/* Main bg image */}
      <img
        src="/assets/mainbg-C1qdEah8.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'top center',
        }}
      />
      {/* Gradient overlay — light at top, fades to cream at bottom */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(255,240,243,0.25) 0%, rgba(255,240,243,0.1) 40%, var(--cream) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10,
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        paddingTop: 'clamp(48px, 8vw, 80px)',
        paddingBottom: 48,
        paddingLeft: 24, paddingRight: 24,
        textAlign: 'center',
      }}>
        {/* Ganesha */}
        <div className="animate-fade-up" style={{ color: 'var(--rose-deep)' }}>
          <img
            src="/assets/ganesh-idol-TubyYjSJ.png"
            alt="Lord Ganesha"
            style={{
              width: 96, height: 96,
              objectFit: 'contain',
              margin: '0 auto', display: 'block',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
            }}
          />
          <p className="font-serif-display" style={{ fontStyle: 'italic', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', marginTop: 8, color: 'var(--rose-deep)' }}>
            ‖ Shree Ganeshaya Namah ‖
          </p>
        </div>

        <p className="font-serif-display animate-fade-up delay-200" style={{
          marginTop: 32, maxWidth: 480, fontSize: 'clamp(1rem, 2vw, 1.125rem)',
          color: 'var(--rose-deep)', lineHeight: 1.6,
        }}>
          We cordially invite you to witness the beginning of our forever and celebrate the wedding ceremony of
        </p>

        {/* Bride name */}
        <h1 className="animate-fade-up delay-300" style={{ marginTop: 48, lineHeight: 1 }}>
          <span className="font-script" style={{ fontSize: 'clamp(4rem, 12vw, 7rem)', color: 'var(--rose)', display: 'block' }}>
            Bhagyashree
          </span>
        </h1>
        <p className="font-serif-display" style={{ marginTop: 16, fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)', color: 'rgba(45,26,30,0.8)', lineHeight: 1.8 }}>
          D/o Mr. Sampat Kashinath Bhabad<br />
          &amp; Mrs. Ratna Sampat Bhabad
        </p>

        <p className="font-script" style={{ marginTop: 40, marginBottom: 8, fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', color: 'var(--rose-deep)' }}>
          with
        </p>

        {/* Groom name */}
        <h1 style={{ marginTop: 8, lineHeight: 1 }}>
          <span className="font-script" style={{ fontSize: 'clamp(4rem, 12vw, 7rem)', color: 'var(--rose)', display: 'block' }}>
            Pravin
          </span>
        </h1>
        <p className="font-serif-display" style={{ marginTop: 16, fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)', color: 'rgba(45,26,30,0.8)', lineHeight: 1.8, paddingBottom: 80 }}>
          S/o Late Nivrutti Shankar Avhad<br />
          &amp; Mrs. Tarabai Nivrutti Avhad
        </p>
      </div>
    </section>
  );
}
