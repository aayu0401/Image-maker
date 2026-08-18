import React, { useState } from 'react';
import { STYLE_PRESETS } from '../data/modelsData';
import { Sparkles, Wand2, Image as ImageIcon, X, Clock, UserCheck, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const QUICK_PROMPTS = [
  { label: '🐱 Tom & Jerry Chase', text: 'A funny cartoon chase scene between a gray cat and a brown mouse in a colorful house, the cat slips on a banana peel and the mouse laughs — Tom and Jerry style cartoon animation' },
  { label: '🐉 Dragon Adventure', text: 'A young girl riding a friendly red dragon soaring over a magical kingdom with castles and clouds, anime movie style like How To Train Your Dragon' },
  { label: '🚀 Space Journey', text: 'A spaceship flying through a colorful galaxy with planets, stars, and nebulas, beautiful and cinematic' },
  { label: '🌊 Ocean Adventure', text: 'An animated fish swimming through a colorful coral reef with friendly sea creatures, Pixar Disney 3D animation style' },
  { label: '🥷 Ninja Battle', text: 'A ninja hero fighting an army of robots in a neon-lit city at night, action anime style like Naruto with speed lines and energy blasts' },
  { label: '🌸 Ghibli Village', text: 'A peaceful village in a magical forest with cute woodland animals and flying creatures, Studio Ghibli anime style with painterly backgrounds and warm sunlight' },
];

const formatDurationStr = (sec) => {
  if (sec < 60) return `${sec} sec`;
  const mins = Math.floor(sec / 60);
  const remSec = sec % 60;
  return remSec > 0 ? `${mins} min ${remSec} sec` : `${mins} minute${mins > 1 ? 's' : ''}`;
};

export default function PromptStudio({ 
  prompt, setPrompt, negativePrompt, setNegativePrompt,
  selectedStyle, setSelectedStyle, referenceImage, setReferenceImage,
  duration, setDuration, characterAnchor, setCharacterAnchor, onEnhancePrompt 
}) {
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleEnhanceClick = () => {
    setIsEnhancing(true);
    setTimeout(() => {
      onEnhancePrompt();
      setIsEnhancing(false);
    }, 700);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setReferenceImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ padding: '8px', background: 'rgba(124, 58, 237, 0.15)', borderRadius: 'var(--radius-md)', color: 'var(--accent-primary)' }}>
            <Wand2 size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem' }}>✍️ Describe Your Video</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Write what you want to see — like telling a story to a friend!</p>
          </div>
        </div>

        <button 
          className="btn btn-primary btn-sm"
          onClick={handleEnhanceClick}
          disabled={!prompt.trim() || isEnhancing}
          style={{ gap: '6px' }}
          title="AI will make your description better automatically!"
        >
          <Sparkles size={15} className={isEnhancing ? 'spin' : ''} />
          <span>{isEnhancing ? 'Making it better...' : '✨ Improve My Description'}</span>
        </button>
      </div>

      {/* Quick Starter Prompts */}
      <div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <HelpCircle size={13} /> Don't know what to write? Try one of these:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {QUICK_PROMPTS.map((qp, i) => (
            <button
              key={i}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.78rem' }}
              onClick={() => setPrompt(qp.text)}
            >
              {qp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Prompt Box */}
      <div className="input-group">
        <div className="input-label">
          <span>🎬 Your Video Description</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>{prompt.length} characters</span>
        </div>
        
        <div style={{ position: 'relative' }}>
          <textarea
            className="textarea-input"
            placeholder="Describe your video here! For example: 'A funny cartoon cat chasing a mouse through a kitchen, Tom and Jerry style, colorful and funny...' — The more detail you give, the better the video!"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={5}
          />
          {prompt && (
            <button 
              onClick={() => setPrompt('')}
              style={{ position: 'absolute', top: '12px', right: '12px', background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
              title="Clear text"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* DURATION SLIDER */}
      <div className="glass-panel" style={{ padding: '16px', background: 'rgba(10, 13, 24, 0.8)', borderColor: 'var(--border-glow)' }}>
        <div className="input-label" style={{ marginBottom: '10px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.92rem', color: '#ffffff' }}>
            <Clock size={16} color="var(--accent-amber)" /> ⏱ How long should the video be?
          </span>
          <span className="badge badge-amber" style={{ fontSize: '0.82rem', padding: '4px 12px' }}>
            {formatDurationStr(duration)}
          </span>
        </div>

        <input 
          type="range"
          min="1"
          max="1000"
          value={duration}
          onChange={(e) => setDuration(parseInt(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--accent-amber)', cursor: 'pointer', marginBottom: '10px' }}
        />

        {/* Quick Duration Pills */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { val: 5, label: '5 sec (Quick)' },
            { val: 15, label: '15 sec' },
            { val: 30, label: '30 sec' },
            { val: 60, label: '1 min' },
            { val: 180, label: '3 min' },
            { val: 600, label: '10 min' },
            { val: 1000, label: '🔥 Full Movie (1000s)' },
          ].map(({ val, label }) => (
            <button
              key={val}
              className={`btn ${duration === val ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              style={{ fontSize: '0.72rem', padding: '3px 8px' }}
              onClick={() => setDuration(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Style Picker */}
      <div className="input-group">
        <div className="input-label">
          <span>🎨 Pick a Video Style <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span></span>
          {selectedStyle && (
            <button 
              onClick={() => setSelectedStyle(null)}
              style={{ background: 'none', border: 'none', color: 'var(--accent-pink)', fontSize: '0.78rem', cursor: 'pointer' }}
            >
              Remove Style
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '10px' }}>
          {STYLE_PRESETS.map((style) => {
            const isSelected = selectedStyle?.id === style.id;
            return (
              <div
                key={style.id}
                onClick={() => setSelectedStyle(isSelected ? null : style)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: isSelected ? 'rgba(124, 58, 237, 0.2)' : 'rgba(10, 13, 24, 0.6)',
                  border: isSelected ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <span style={{ fontSize: '1.3rem' }}>{style.icon}</span>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: isSelected ? '#ffffff' : 'var(--text-muted)' }}>
                  {style.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Advanced Options Toggle */}
      <button
        className="btn btn-secondary btn-full"
        onClick={() => setShowAdvanced(!showAdvanced)}
        style={{ justifyContent: 'space-between' }}
      >
        <span>⚙️ Advanced Options (optional)</span>
        {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {showAdvanced && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Character Anchor */}
          <div className="glass-panel" style={{ padding: '14px', background: 'rgba(10, 13, 24, 0.6)' }}>
            <div className="input-label" style={{ marginBottom: '8px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffffff' }}>
                <UserCheck size={16} color="var(--accent-emerald)" /> 
                👤 Keep a character the same throughout?
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Describe your main character so it stays consistent</span>
            </div>
            <input 
              type="text"
              className="text-input"
              style={{ fontSize: '0.85rem' }}
              placeholder="e.g. Main character is a gray cartoon cat with big blue eyes and a red bow tie..."
              value={characterAnchor}
              onChange={(e) => setCharacterAnchor(e.target.value)}
            />
          </div>

          {/* Reference Image + Don't Include */}
          <div className="grid-2" style={{ gap: '16px' }}>
            
            {/* Reference Image */}
            <div className="input-group">
              <span className="input-label">
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ImageIcon size={14} color="var(--accent-emerald)" /> 
                  📸 Start from an image (optional)
                </span>
              </span>
              {referenceImage ? (
                <div style={{ position: 'relative', height: '90px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-medium)' }}>
                  <img src={referenceImage} alt="Reference" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button 
                    onClick={() => setReferenceImage(null)}
                    style={{ position: 'absolute', top: '6px', right: '6px', background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', color: '#fff', padding: '4px', cursor: 'pointer' }}
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label style={{
                  height: '90px', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-medium)',
                  background: 'rgba(10, 13, 24, 0.4)', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: '6px', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.8rem'
                }}>
                  <ImageIcon size={20} color="var(--text-dim)" />
                  <span>Upload a starting image</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                </label>
              )}
            </div>

            {/* Negative Prompt — simplified */}
            <div className="input-group">
              <span className="input-label">
                <span>🚫 Things you DON'T want in the video</span>
              </span>
              <textarea
                className="textarea-input"
                style={{ height: '90px', minHeight: '90px', fontSize: '0.85rem' }}
                placeholder="e.g. blurry, bad quality, wrong colors..."
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
              />
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
