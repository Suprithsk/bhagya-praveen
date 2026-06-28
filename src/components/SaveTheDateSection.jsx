import { useEffect, useRef, useState, useCallback } from 'react';
import GoldDivider from './GoldDivider';
import SectionDecorations from './SectionDecorations';

/* ── Confetti ── */
const CONFETTI_COLORS = ['#800020','#c9a84c','#fff0f3','#d4b483','#5c0018','#f0c96a','#ffd6de'];

function Confetti({ active }) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;

    // Spawn 160 particles from top-center
    particles.current = Array.from({ length: 160 }, () => ({
      x:    canvas.width / 2 + (Math.random() - 0.5) * 200,
      y:    canvas.height * 0.35,
      vx:   (Math.random() - 0.5) * 12,
      vy:   Math.random() * -14 - 4,
      w:    6 + Math.random() * 8,
      h:    4 + Math.random() * 5,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      angle: Math.random() * 360,
      spin:  (Math.random() - 0.5) * 8,
      gravity: 0.45,
      opacity: 1,
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.current.forEach(p => {
        p.vy      += p.gravity;
        p.x       += p.vx;
        p.y       += p.vy;
        p.angle   += p.spin;
        p.opacity  = Math.max(0, p.opacity - 0.012);
        if (p.opacity > 0) alive = true;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive) animRef.current = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        pointerEvents: 'none', width: '100%', height: '100%',
      }}
    />
  );
}

/* ── Scratch card canvas ── */
function ScratchCard({ onScratched }) {
  const canvasRef   = useRef(null);
  const isDrawing   = useRef(false);
  const strokeCount = useRef(0);
  const done        = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0,   '#d4a843');
    grad.addColorStop(0.3, '#f0c96a');
    grad.addColorStop(0.6, '#c9a84c');
    grad.addColorStop(1,   '#a07830');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.font         = 'bold 14px serif';
    ctx.fillStyle    = 'rgba(80,40,5,0.5)';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('〰  Scratch to Reveal  〰', W / 2, H / 2);
  }, []);

  const scratch = useCallback((x, y) => {
    if (done.current) return;
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 55, 0, Math.PI * 2);
    ctx.fill();

    strokeCount.current++;
    if (strokeCount.current >= 3) {
      done.current = true;
      canvas.style.transition = 'opacity 0.5s ease';
      canvas.style.opacity    = '0';
      setTimeout(() => onScratched(), 500);
    }
  }, [onScratched]);

  const pos = (e, canvas) => {
    const r  = canvas.getBoundingClientRect();
    const sx = canvas.width  / r.width;
    const sy = canvas.height / r.height;
    const s  = e.touches ? e.touches[0] : e;
    return { x: (s.clientX - r.left) * sx, y: (s.clientY - r.top) * sy };
  };

  const onStart = e => { isDrawing.current = true; const p = pos(e, canvasRef.current); scratch(p.x, p.y); };
  const onMove  = e => { e.preventDefault(); if (!isDrawing.current) return; const p = pos(e, canvasRef.current); scratch(p.x, p.y); };
  const onEnd   = ()  => { isDrawing.current = false; };

  return (
    <canvas
      ref={canvasRef}
      width={448} height={128}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'grab', touchAction: 'none', borderRadius: '0.9rem' }}
      onMouseDown={onStart} onMouseMove={onMove} onMouseUp={onEnd} onMouseLeave={onEnd}
      onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
    />
  );
}

/* ── Countdown box ── */
function CountdownBox({ value, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 'clamp(60px, 12vw, 90px)' }}>
      <div style={{
        width: '100%', aspectRatio: '1', borderRadius: '1rem',
        background: 'var(--cream)', border: '1px solid var(--gold-soft)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span className="font-cinzel" style={{ fontSize: 'clamp(1.25rem, 4vw, 2.25rem)', color: 'var(--rose-deep)', fontVariantNumeric: 'tabular-nums' }}>
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span style={{ marginTop: 8, fontSize: 'clamp(0.65rem, 1.5vw, 0.875rem)', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--rose-deep)', opacity: 0.7 }}>
        {label}
      </span>
    </div>
  );
}

/* ── Main section ── */
export default function SaveTheDateSection() {
  const TARGET = new Date('2026-07-04T07:30:00');
  const [timeLeft, setTimeLeft]           = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [scratched, setScratched]         = useState(false);
  const [confetti, setConfetti]           = useState(false);
  const [countdownVisible, setCountdownVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function calc() {
      const diff = TARGET - Date.now();
      if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setTimeLeft({
        days:    Math.floor(diff / 86400000),
        hours:   Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000)  / 60000),
        seconds: Math.floor((diff % 60000)    / 1000),
      });
    }
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setCountdownVisible(true); }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  function handleScratched() {
    setScratched(true);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 4000);
  }

  return (
    <section ref={ref} style={{ position: 'relative', padding: '5rem 1.5rem', background: 'var(--cream)' }}>
      <Confetti active={confetti} />
      <SectionDecorations />
      <div style={{ position: 'relative', maxWidth: 768, margin: '0 auto', textAlign: 'center' }}>
        <GoldDivider />

        {/* Scratch card */}
        <div style={{
          position: 'relative', margin: '0 auto', maxWidth: 448, height: 128,
          borderRadius: '1rem', overflow: 'hidden',
          border: '2px solid var(--gold-soft)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          userSelect: 'none',
        }}>
          {/* Revealed content */}
          <div style={{
            position: 'absolute', inset: 0, background: 'var(--cream)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <span className="font-cinzel" style={{ fontSize: '0.65rem', color: 'var(--rose-deep)', letterSpacing: '0.35em', opacity: 0.6 }}>
              SAVE THE DATE
            </span>
            <span className="font-cinzel" style={{ fontSize: 'clamp(1rem, 3vw, 1.4rem)', color: 'var(--rose-deep)', letterSpacing: '0.08em', fontWeight: 600 }}>
              4th July 2026
            </span>
          </div>

          {!scratched && <ScratchCard onScratched={handleScratched} />}
        </div>

        {!scratched && (
          <p style={{ marginTop: 10, fontSize: '0.78rem', color: 'var(--rose-deep)', opacity: 0.45, fontStyle: 'italic' }}>
            Scratch the card to reveal the date
          </p>
        )}

        {/* Countdown */}
        <div style={{
          marginTop: 32,
          opacity: scratched && countdownVisible ? 1 : 0,
          transform: scratched && countdownVisible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
          pointerEvents: scratched ? 'auto' : 'none',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(8px, 2vw, 24px)' }}>
            <CountdownBox value={timeLeft.days}    label="Days" />
            <CountdownBox value={timeLeft.hours}   label="Hours" />
            <CountdownBox value={timeLeft.minutes} label="Minutes" />
            <CountdownBox value={timeLeft.seconds} label="Seconds" />
          </div>
        </div>
      </div>
    </section>
  );
}
