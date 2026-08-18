import React, { useRef, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { renderPromptFrame } from '../utils/canvasVideoEngine';
import { stopNarration } from '../services/voiceover';
import VoiceoverPanel from './VoiceoverPanel';
import { Play, Pause, Volume2, VolumeX, Maximize2, Download, Share2, Copy, RefreshCw, Sparkles, Check, ShieldCheck, FileText, Film, Palette, Globe } from 'lucide-react';

export default function VideoPlayer({ videoData, onRemix, onNewGeneration }) {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const animRef = useRef(null);

  const frameRef = useRef(0);
  const [displayFrame, setDisplayFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [colorGrade, setColorGrade] = useState('default');
  const [showVoiceover, setShowVoiceover] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [playerMode, setPlayerMode] = useState(videoData.realVideoUrl ? 'real' : 'canvas');

  const durationSec = videoData.duration || 60;
  const totalFrames = Math.max(1, durationSec * 60);
  const hasRealVideo = Boolean(videoData.realVideoUrl);

  useEffect(() => {
    frameRef.current = 0;
    setDisplayFrame(0);
  }, [videoData]);

  useEffect(() => {
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      stopNarration();
    };
  }, []);

  // Canvas animation engine (prompt-driven, frameRef for ultra-smooth 60fps)
  useEffect(() => {
    if (playerMode !== 'canvas' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let lastTime = performance.now();

    function render(now) {
      if (isPlaying) {
        const delta = now - lastTime;
        if (delta >= 16) {
          lastTime = now;
          frameRef.current = (frameRef.current + 1) % totalFrames;
        }
      }

      renderPromptFrame(
        ctx,
        canvas.width,
        canvas.height,
        frameRef.current,
        totalFrames,
        videoData.prompt || '',
        videoData.styleName || '',
        colorGrade
      );

      if (isPlaying) {
        animRef.current = requestAnimationFrame(render);
      }
    }

    animRef.current = requestAnimationFrame(render);

    const interval = setInterval(() => {
      setDisplayFrame(frameRef.current);
    }, 150);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      clearInterval(interval);
    };
  }, [isPlaying, totalFrames, videoData, colorGrade, playerMode]);

  // When switching to real video mode, pause canvas
  useEffect(() => {
    if (playerMode === 'real' && videoRef.current) {
      if (isPlaying) videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    }
  }, [isPlaying, playerMode]);

  const togglePlay = () => setIsPlaying(p => !p);
  const toggleMute = () => setIsMuted(m => !m);

  const handleScrub = (e) => {
    const pct = parseFloat(e.target.value);
    if (playerMode === 'canvas') {
      const targetFrame = Math.floor((pct / 100) * totalFrames);
      frameRef.current = targetFrame;
      setDisplayFrame(targetFrame);
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        renderPromptFrame(ctx, canvasRef.current.width, canvasRef.current.height, targetFrame, totalFrames, videoData.prompt || '', videoData.styleName || '', colorGrade);
      }
    } else if (videoRef.current) {
      videoRef.current.currentTime = (pct / 100) * (videoRef.current.duration || durationSec);
    }
  };

  const handleExportSRT = () => {
    const srt = `1\n00:00:00,000 --> 00:00:05,000\n${(videoData.prompt || '').substring(0, 80)}\n\n2\n00:00:05,000 --> 00:00:15,000\n${videoData.characterAnchor || 'Scene continues...'}\n`;
    const blob = new Blob([srt], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `subtitles_${videoData.id || 'video'}.srt`;
    link.click();
  };

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const currentSec = playerMode === 'canvas' ? Math.floor((displayFrame / totalFrames) * durationSec) : 0;

  const handleCopyPrompt = () => { navigator.clipboard.writeText(videoData.prompt); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleCopyLink = () => { navigator.clipboard.writeText(window.location.href); setCopiedLink(true); setTimeout(() => setCopiedLink(false), 2000); };

  const handleDownload = () => {
    setIsExporting(true);
    setTimeout(() => {
      if (playerMode === 'real' && videoData.realVideoUrl) {
        const link = document.createElement('a');
        link.href = videoData.realVideoUrl;
        link.download = `Lumira_AI_Video_${videoData.id || 'export'}.mp4`;
        link.click();
      } else if (canvasRef.current) {
        const link = document.createElement('a');
        link.href = canvasRef.current.toDataURL('image/png');
        link.download = `Lumira_AI_Frame_${videoData.id || 'export'}.png`;
        link.click();
      }
      setIsExporting(false);
    }, 500);
  };

  const colorGrades = [
    { id: 'default', label: '🌟 Auto' },
    { id: 'teal-orange', label: '🎬 Hollywood' },
    { id: 'cyberpunk-magenta', label: '⚡ Neon' },
    { id: 'matrix-green', label: '💚 Matrix' },
    { id: 'kodachrome-warm', label: '🌅 Warm' },
    { id: 'noir-bw', label: '🎞 B&W' },
    { id: 'horror-red', label: '🩸 Horror' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', borderColor: 'var(--border-glow)', boxShadow: 'var(--shadow-glow)' }}>

        {/* Toolbar */}
        <div style={{ padding: '10px 18px', background: 'rgba(10, 13, 24, 0.95)', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>

          {/* Player Mode Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {hasRealVideo && (
              <button
                className={`btn ${playerMode === 'real' ? 'btn-neon' : 'btn-secondary'} btn-sm`}
                onClick={() => setPlayerMode('real')}
              >
                <Sparkles size={14} /> ✨ Real AI Video
              </button>
            )}
            <button
              className={`btn ${playerMode === 'canvas' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              onClick={() => setPlayerMode('canvas')}
            >
              <Film size={14} /> 🎨 Animated View
            </button>
          </div>

          {/* Color Grade (canvas mode only) */}
          {playerMode === 'canvas' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                <Palette size={12} color="var(--accent-cyan)" style={{ verticalAlign: 'middle' }} /> Color:
              </span>
              {colorGrades.map(g => (
                <button key={g.id}
                  className={`btn ${colorGrade === g.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                  style={{ fontSize: '0.7rem', padding: '3px 8px' }}
                  onClick={() => setColorGrade(g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          )}

          {/* Voiceover Toggle */}
          <button
            className={`btn ${showVoiceover ? 'btn-neon' : 'btn-secondary'} btn-sm`}
            onClick={() => setShowVoiceover(v => !v)}
          >
            <Globe size={14} />
            <span>🎙 {showVoiceover ? 'Hide Voiceover' : 'Add Voiceover'}</span>
          </button>
        </div>

        {/* Voiceover Panel (collapsible) */}
        {showVoiceover && (
          <div style={{ padding: '14px 18px', background: 'rgba(6, 6, 18, 0.9)', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ marginBottom: '8px', fontSize: '0.88rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>
              🌐 Multi-Language Voiceover Narration
            </div>
            <VoiceoverPanel
              prompt={videoData.prompt}
              modelName={videoData.modelName}
              isPlaying={isPlaying}
            />
          </div>
        )}

        {/* Viewport */}
        <div style={{ position: 'relative', width: '100%', background: '#000', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '440px', maxHeight: '680px' }}>

          {playerMode === 'real' && hasRealVideo ? (
            <video
              ref={videoRef}
              src={videoData.realVideoUrl}
              autoPlay
              loop
              playsInline
              muted={isMuted}
              style={{ width: '100%', maxHeight: '680px', objectFit: 'contain' }}
            />
          ) : (
            <canvas
              ref={canvasRef}
              width={1280}
              height={720}
              style={{ width: '100%', maxHeight: '680px', objectFit: 'contain' }}
            />
          )}

          {/* Badges */}
          <div style={{ position: 'absolute', top: '14px', left: '14px', display: 'flex', gap: '6px', flexWrap: 'wrap', zIndex: 10 }}>
            {hasRealVideo && playerMode === 'real' && <span className="badge badge-emerald">🤗 REAL AI GENERATED VIDEO</span>}
            <span className="badge badge-primary">{videoData.modelName || 'Sora v2 Pro'}</span>
            <span className="badge badge-amber">{durationSec}s Take</span>
            <span className="badge badge-cyan">{videoData.aspectRatio || '16:9'} • 4K</span>
          </div>

          {/* Controls */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent)',
            padding: '22px 20px 14px', display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 10
          }}>
            <input type="range" min="0" max="100"
              value={playerMode === 'canvas' ? (displayFrame / totalFrames) * 100 : 0}
              onChange={handleScrub}
              style={{ width: '100%', accentColor: 'var(--accent-amber)', height: '6px', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <button onClick={togglePlay} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                  {isPlaying ? <Pause size={22} /> : <Play size={22} />}
                </button>
                <button onClick={toggleMute} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                  {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
                </button>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: '#fff', fontWeight: 600 }}>
                  {formatTime(currentSec)} / {formatTime(durationSec)}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                {playerMode === 'canvas' && <span className="badge badge-cyan">Frame {displayFrame}/{totalFrames}</span>}
                <button
                  onClick={() => {
                    const el = playerMode === 'real' ? videoRef.current : canvasRef.current;
                    if (el?.requestFullscreen) el.requestFullscreen();
                  }}
                  style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
                >
                  <Maximize2 size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div style={{ padding: '18px 20px', background: 'rgba(15, 19, 34, 0.95)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={handleDownload} disabled={isExporting}>
              <Download size={16} />
              <span>{isExporting ? 'Saving...' : '⬇ Download Video Frame'}</span>
            </button>
            <button className="btn btn-secondary" onClick={handleExportSRT}>
              <FileText size={16} /> <span>📝 Subtitles</span>
            </button>
            <button className="btn btn-secondary" onClick={handleCopyLink}>
              <Share2 size={16} /> <span>{copiedLink ? '✅ Link Copied!' : '🔗 Share'}</span>
            </button>
            <button className="btn btn-secondary" onClick={onRemix}>
              <RefreshCw size={16} /> <span>🔄 Remix</span>
            </button>
          </div>
          <button className="btn btn-neon" onClick={onNewGeneration}>
            <Sparkles size={16} /> <span>✨ Create Another Video</span>
          </button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid-2" style={{ gap: '20px' }}>
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h4 style={{ fontSize: '1rem' }}>📋 Your Video Description</h4>
            <button className="btn btn-secondary btn-sm" onClick={handleCopyPrompt}>
              {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
              <span>{copied ? '✅ Copied' : 'Copy'}</span>
            </button>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
            &ldquo;{videoData.prompt}&rdquo;
          </p>
          {videoData.characterAnchor && (
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>👤 Character:</span>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>{videoData.characterAnchor}</p>
            </div>
          )}
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={16} color="var(--accent-cyan)" /> 🎬 Video Details
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.82rem' }}>
            {[
              ['Style Engine', videoData.modelName || 'Max Quality', 'var(--accent-primary)'],
              ['Video Type', hasRealVideo ? '🤗 Real AI Video' : '🎨 Animated', hasRealVideo ? 'var(--accent-emerald)' : 'var(--accent-cyan)'],
              ['Length', `${durationSec < 60 ? durationSec + 's' : Math.floor(durationSec/60) + ' min'}`, 'var(--accent-amber)'],
              ['Quality', '4K Ultra HD', '#ffffff'],
            ].map(([label, val, color]) => (
              <div key={label} style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: 'var(--radius-md)' }}>
                <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '0.7rem' }}>{label}</span>
                <strong style={{ color }}>{val}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
