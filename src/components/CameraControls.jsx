import React from 'react';
import { CAMERA_PRESETS, ASPECT_RATIOS } from '../data/modelsData';
import { Camera, Shuffle, Film } from 'lucide-react';

export default function CameraControls({ 
  aspectRatio, setAspectRatio, cameraPreset, setCameraPreset, 
  motionStrength, setMotionStrength, fps, setFps, seed, setSeed, randomizeSeed, sampler, setSampler
}) {
  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ padding: '8px', background: 'rgba(6, 182, 212, 0.15)', borderRadius: 'var(--radius-md)', color: 'var(--accent-cyan)' }}>
          <Camera size={20} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.2rem' }}>📸 Video Settings</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Choose how your video looks and moves</p>
        </div>
      </div>

      {/* Aspect Ratio */}
      <div className="input-group">
        <span className="input-label">📐 Video Shape (where will you watch it?)</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {ASPECT_RATIOS.map((ratio) => {
            const isSelected = aspectRatio === ratio.id;
            return (
              <div
                key={ratio.id}
                onClick={() => setAspectRatio(ratio.id)}
                style={{
                  padding: '10px 12px', borderRadius: 'var(--radius-md)',
                  background: isSelected ? 'rgba(6, 182, 212, 0.2)' : 'rgba(10, 13, 24, 0.6)',
                  border: isSelected ? '2px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
                  cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontSize: '1.3rem', marginBottom: '2px' }}>{ratio.icon}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: isSelected ? '#ffffff' : 'var(--text-muted)' }}>
                  {ratio.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Camera Movement */}
      <div className="input-group">
        <span className="input-label">🎥 How should the camera move?</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {CAMERA_PRESETS.map((preset) => {
            const isSelected = cameraPreset?.id === preset.id;
            return (
              <div
                key={preset.id}
                onClick={() => setCameraPreset(isSelected ? null : preset)}
                style={{
                  padding: '10px 12px', borderRadius: 'var(--radius-md)',
                  background: isSelected ? 'rgba(124, 58, 237, 0.2)' : 'rgba(10, 13, 24, 0.6)',
                  border: isSelected ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  cursor: 'pointer', transition: 'all 0.2s ease',
                  display: 'flex', alignItems: 'center', gap: '10px'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: isSelected ? '#ffffff' : 'var(--text-muted)' }}>
                    {preset.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '1px' }}>
                    {preset.description}
                  </div>
                </div>
              </div>
            );
          })}
          <div
            onClick={() => setCameraPreset(null)}
            style={{
              padding: '10px 12px', borderRadius: 'var(--radius-md)',
              background: !cameraPreset ? 'rgba(124, 58, 237, 0.2)' : 'rgba(10, 13, 24, 0.6)',
              border: !cameraPreset ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
              cursor: 'pointer', transition: 'all 0.2s ease'
            }}
          >
            <div style={{ fontSize: '0.88rem', fontWeight: 600, color: !cameraPreset ? '#ffffff' : 'var(--text-muted)' }}>
              🤖 Let AI decide
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '1px' }}>
              AI will pick the best camera movement for your scene
            </div>
          </div>
        </div>
      </div>

      {/* Motion Speed */}
      <div className="input-group">
        <div className="input-label">
          <span>💨 How much movement / action?</span>
          <span style={{ color: 'var(--accent-pink)', fontWeight: 700 }}>
            {motionStrength <= 3 ? '🐌 Calm' : motionStrength <= 6 ? '🚶 Normal' : motionStrength <= 8 ? '🏃 Energetic' : '🌀 Wild!'}
          </span>
        </div>
        <input 
          type="range" min="1" max="10" value={motionStrength} 
          onChange={(e) => setMotionStrength(parseInt(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--accent-pink)', cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-dim)' }}>
          <span>Calm & Still</span>
          <span>Normal</span>
          <span>Very Active</span>
        </div>
      </div>

      {/* Smoothness */}
      <div className="input-group">
        <div className="input-label">
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Film size={14} color="var(--accent-emerald)" /> 🎞 Video smoothness
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { val: 24, label: '🎬 24fps', hint: 'Cinematic film look' },
            { val: 30, label: '📺 30fps', hint: 'Standard TV' },
            { val: 60, label: '⚡ 60fps', hint: 'Very smooth' },
            { val: 120, label: '🔥 120fps', hint: 'Ultra smooth slow-mo' }
          ].map(({ val, label, hint }) => (
            <button
              key={val}
              className={`btn ${fps === val ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              style={{ flex: 1, flexDirection: 'column', gap: '2px', padding: '6px 4px' }}
              onClick={() => setFps(val)}
              title={hint}
            >
              <span style={{ fontSize: '0.75rem' }}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Seed — simplified */}
      <div className="input-group">
        <div className="input-label">
          <span>🎲 Random Variation Number</span>
          <button 
            onClick={randomizeSeed}
            style={{ background: 'none', border: 'none', color: 'var(--accent-cyan)', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            title="Pick a random variation"
          >
            <Shuffle size={12} /> New Random
          </button>
        </div>
        <input 
          type="text" className="text-input" value={seed} onChange={(e) => setSeed(e.target.value)}
          placeholder="Same number = same result each time"
          style={{ fontSize: '0.85rem' }}
        />
        <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
          💡 Keep the same number to get identical results. Change it to get a different version!
        </p>
      </div>

    </div>
  );
}
