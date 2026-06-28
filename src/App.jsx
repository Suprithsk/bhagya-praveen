import { useState, useRef } from 'react';
import FloatingPetals from './components/FloatingPetals';
import Butterfly from './components/Butterfly';
import EnvelopeScreen from './components/EnvelopeScreen';
import HeroSection from './components/HeroSection';
import SaveTheDateSection from './components/SaveTheDateSection';
import EventsSection from './components/EventsSection';
import PresenceSection from './components/PresenceSection';
import FamiliesSection from './components/FamiliesSection';
import VenueSection from './components/VenueSection';
import Footer from './components/Footer';
import { Analytics } from '@vercel/analytics/react';
export default function App() {
  const [opened, setOpened] = useState(false);
  const [fading, setFading] = useState(false);
  const [muted, setMuted]   = useState(false);
  const audioRef = useRef(null);

  function handleOpen() {
    setFading(true);

    // Play immediately on the user gesture — browsers allow this
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.6;
      audio.muted  = false;
      audio.play().catch(() => {});
    }

    setTimeout(() => setOpened(true), 700);
  }

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  }

  return (
    <>
    <Analytics />
    <div style={{ position: 'relative' }}>
    
      <FloatingPetals count={18} />
      <Butterfly />

      {/* Not muted in markup — muting is handled in JS on play */}
      <audio ref={audioRef} src="/audio/background.mp3" preload="auto" loop />

      {/* Mute toggle */}
      {opened && (
        <button
          type="button"
          aria-label={muted ? 'Unmute background music' : 'Mute background music'}
          onClick={toggleMute}
          style={{
            position: 'fixed', bottom: 20, right: 20, zIndex: 50,
            width: 44, height: 44, borderRadius: '50%',
            background: 'rgba(45,45,45,0.8)',
            color: '#faf6f0',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: 'none', cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          {muted ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>
              <line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
            </svg>
          )}
        </button>
      )}

      {!opened ? (
        <div style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.7s ease' }}>
          <EnvelopeScreen onOpen={handleOpen} />
        </div>
      ) : (
        <main className="animate-fade-in">
          <HeroSection />
          <SaveTheDateSection />
          <EventsSection />
          <PresenceSection />
          <FamiliesSection />
          <VenueSection />
          <Footer />
        </main>
      )}
    </div>
    </>
  );
}
