import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Globe, Play, Square, ChevronDown } from 'lucide-react';
import { VOICEOVER_LANGUAGES, speakNarration, stopNarration, isSpeechSupported, getAvailableVoices } from '../services/voiceover';

export default function VoiceoverPanel({ prompt, modelName, isPlaying }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en-US');
  const [isNarrating, setIsNarrating] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speechSupported] = useState(isSpeechSupported());
  const [availableVoices, setAvailableVoices] = useState([]);
  const [langSearch, setLangSearch] = useState('');

  // Load available voices
  useEffect(() => {
    const update = () => {
      setAvailableVoices(window.speechSynthesis?.getVoices() || []);
    };
    update();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = update;
    }
    return () => stopNarration();
  }, []);

  // Stop narration when video pauses
  useEffect(() => {
    if (!isPlaying && isNarrating) {
      stopNarration();
      setIsNarrating(false);
    }
  }, [isPlaying]);

  const handleNarrate = () => {
    if (isNarrating) {
      stopNarration();
      setIsNarrating(false);
    } else {
      const langInfo = VOICEOVER_LANGUAGES.find(l => l.code === selectedLang);
      speakNarration(
        prompt,
        selectedLang,
        modelName,
        () => setIsNarrating(true),
        () => setIsNarrating(false)
      );
      setIsNarrating(true);
    }
  };

  const hasVoiceForLang = (code) => {
    const lang = code.split('-')[0];
    return availableVoices.some(v => v.lang.startsWith(lang));
  };

  const filteredLangs = VOICEOVER_LANGUAGES.filter(l =>
    l.label.toLowerCase().includes(langSearch.toLowerCase()) ||
    l.name.toLowerCase().includes(langSearch.toLowerCase())
  );

  const currentLang = VOICEOVER_LANGUAGES.find(l => l.code === selectedLang);

  if (!speechSupported) {
    return (
      <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'rgba(255,80,80,0.1)', border: '1px solid rgba(255,80,80,0.3)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
        🔇 Voiceover not supported in this browser. Try Chrome or Edge.
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

      {/* Panel Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>

        {/* Language Selector */}
        <div style={{ position: 'relative', flex: 1, minWidth: '160px' }}>
          <button
            onClick={() => setIsOpen(o => !o)}
            style={{
              width: '100%',
              padding: '8px 12px',
              background: 'rgba(10, 13, 24, 0.8)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              color: '#fff',
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={14} color="var(--accent-cyan)" />
              {currentLang?.label || '🌐 Language'}
            </span>
            <ChevronDown size={14} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>

          {/* Dropdown */}
          {isOpen && (
            <div style={{
              position: 'absolute',
              top: '100%', left: 0, right: 0,
              zIndex: 100,
              background: '#0e1420',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              marginTop: '4px',
              maxHeight: '280px',
              overflow: 'auto',
              boxShadow: '0 8px 32px rgba(0,0,0,0.8)'
            }}>
              {/* Search */}
              <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)' }}>
                <input
                  type="text"
                  placeholder="Search language..."
                  value={langSearch}
                  onChange={e => setLangSearch(e.target.value)}
                  style={{
                    width: '100%', background: 'rgba(255,255,255,0.07)',
                    border: '1px solid var(--border-subtle)', borderRadius: '6px',
                    color: '#fff', padding: '6px 10px', fontSize: '0.82rem'
                  }}
                  autoFocus
                />
              </div>

              {filteredLangs.map(lang => {
                const hasVoice = hasVoiceForLang(lang.code);
                const isSelected = lang.code === selectedLang;
                return (
                  <div
                    key={lang.code}
                    onClick={() => { setSelectedLang(lang.code); setIsOpen(false); setLangSearch(''); }}
                    style={{
                      padding: '9px 12px',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      background: isSelected ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
                      borderLeft: isSelected ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'background 0.15s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                    onMouseLeave={e => e.currentTarget.style.background = isSelected ? 'rgba(6, 182, 212, 0.15)' : 'transparent'}
                  >
                    <span>{lang.label}</span>
                    {hasVoice
                      ? <span style={{ fontSize: '0.65rem', color: 'var(--accent-emerald)', background: 'rgba(16,185,129,0.15)', padding: '1px 6px', borderRadius: '10px' }}>✓ voice</span>
                      : <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)' }}>basic</span>
                    }
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Narrate Button */}
        <button
          onClick={handleNarrate}
          className={`btn ${isNarrating ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          style={{ gap: '6px', minWidth: '110px' }}
          title={isNarrating ? 'Stop narration' : `Narrate in ${currentLang?.name || 'English'}`}
        >
          {isNarrating ? <Square size={14} /> : <Mic size={14} />}
          <span>{isNarrating ? '⏹ Stop' : '🎙 Narrate'}</span>
        </button>
      </div>

      {/* Status Bar */}
      {isNarrating && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '8px 12px',
          background: 'rgba(124, 58, 237, 0.12)',
          border: '1px solid rgba(124, 58, 237, 0.3)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.8rem'
        }}>
          {/* Animated bars */}
          <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end', height: '16px' }}>
            {[0, 1, 2, 3].map(i => (
              <div key={i} style={{
                width: '3px',
                background: 'var(--accent-primary)',
                borderRadius: '2px',
                animation: `soundbar 0.8s ease-in-out ${i * 0.15}s infinite alternate`,
                height: `${6 + i * 4}px`
              }} />
            ))}
          </div>
          <span style={{ color: 'var(--accent-primary)' }}>
            Speaking in <strong>{currentLang?.name}</strong>...
          </span>
          {!hasVoiceForLang(selectedLang) && (
            <span style={{ color: 'var(--accent-amber)', fontSize: '0.72rem' }}>
              ⚠ Using fallback voice — install {currentLang?.name} voice in your OS for best quality
            </span>
          )}
        </div>
      )}

      {/* Tip */}
      {!isNarrating && (
        <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', margin: 0 }}>
          💡 <strong>Tip:</strong> For best voices, use Google Chrome. Install language packs in your OS Settings → Speech for native voices in Hindi, Arabic, Japanese and more.
        </p>
      )}

      <style>{`
        @keyframes soundbar {
          from { transform: scaleY(0.4); opacity: 0.6; }
          to   { transform: scaleY(1.2); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
