import React, { useState } from 'react';
import { User, Sparkles, Smile, Palette, Shield, Zap, Play, Shirt, Eye } from 'lucide-react';

export const CHARACTER_TYPES = [
  {
    id: 'pixar_human',
    name: '🧸 Pixar / Disney 3D Human',
    style: 'Pixar 3D CG Animation',
    addon: 'Pixar 3D character design, big expressive glossy eyes, subsurface skin scattering, warm Disney lighting, highly detailed 3D render',
    defaultName: 'Leo the Adventurer',
    defaultPose: 'Waving happily with a big friendly smile',
    color: '#FF7043'
  },
  {
    id: 'pixar_animal',
    name: '🐱 3D Cartoon Animal / Mascot',
    style: 'Pixar / DreamWorks Animated Mascot',
    addon: 'Cute 3D animated creature mascot, soft detailed fur texture, big shiny cartoon eyes, Pixar movie character quality',
    defaultName: 'Barnaby the Bear',
    defaultPose: 'Eating honey and smiling at the camera',
    color: '#FFA726'
  },
  {
    id: 'superhero_3d',
    name: '🦸 3D Cartoon Superhero',
    style: '3D Superhero Movie',
    addon: '3D animated superhero character, glowing metallic hero suit, flowing cape, cinematic volumetric lighting, 8k render',
    defaultName: 'Captain Cyber',
    defaultPose: 'Striking a powerful hero pose on a skyscraper rooftop',
    color: '#42A5F5'
  },
  {
    id: 'anime_chibi_3d',
    name: '🎌 3D Anime / Chibi Character',
    style: '3D Stylized Anime',
    addon: 'Cute 3D anime character, stylized spiky hair, big gleaming anime eyes, vibrant cel-shaded 3D render',
    defaultName: 'Akira the Ninja',
    defaultPose: 'Holding an energy sphere with a confident grin',
    color: '#AB47BC'
  },
  {
    id: 'scifi_android_3d',
    name: '🤖 3D Sci-Fi Robot / Android',
    style: '3D Sci-Fi Character',
    addon: 'Friendly 3D robot character, sleek white armor with cyan LED lines, glowing eye visor, Pixar Wall-E aesthetic',
    defaultName: 'Bolt-88',
    defaultPose: 'Hovering mid-air while giving a thumbs up',
    color: '#26C6DA'
  }
];

export const EXPRESSIONS = [
  '😊 Happy & Cheerful Smile',
  '😎 Confident Hero Smile',
  '😲 Surprised & Excited Eyes',
  '😂 Laughing Joyfully',
  '😜 Winking Playfully',
  '🔥 Fierce Battle Determination'
];

export const OUTFITS = [
  '🧥 Classic Detective Trenchcoat',
  '👕 Casual Hoodie & Jeans',
  '🦸 Glowing Superhero Armor',
  '🥋 Ninja Fighting Suit',
  '🚀 Futuristic Space Explorer Suit',
  '👑 Magical Royalty Robe'
];

export const POSES = [
  '👋 Waving Happily & Smiling',
  '🏃 Running at Full Speed',
  '🦸 Striking a Power Hero Pose',
  '🧘 Sitting Peacefully in a Meadow',
  '🚀 Flying Through the Clouds',
  '💃 Dancing to Music'
];

export default function CharacterCreator({ onCreateCharacterVideo }) {
  const [selectedType, setSelectedType] = useState(CHARACTER_TYPES[0]);
  const [charName, setCharName] = useState(CHARACTER_TYPES[0].defaultName);
  const [expression, setExpression] = useState(EXPRESSIONS[0]);
  const [outfit, setOutfit] = useState(OUTFITS[0]);
  const [pose, setPose] = useState(POSES[0]);
  const [primaryColor, setPrimaryColor] = useState('#FF7043');
  const [environment, setEnvironment] = useState('Sunlit magical meadow with glowing flowers and blue skies');

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setCharName(type.defaultName);
    setPrimaryColor(type.color);
  };

  const handleGenerateVideo = () => {
    const fullCharacterPrompt = `3D Cartoon Character ${charName}, ${selectedType.addon}, expression: ${expression}, wearing ${outfit}, pose: ${pose}, set in ${environment}, master 3D render, Pixar Disney movie quality, 8k resolution`;
    
    if (onCreateCharacterVideo) {
      onCreateCharacterVideo({
        prompt: fullCharacterPrompt,
        characterAnchor: `Character: ${charName} (${selectedType.name}) wearing ${outfit}`,
        styleName: selectedType.style,
        name: charName
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-panel" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(255, 112, 67, 0.15), rgba(66, 165, 245, 0.15))', borderColor: 'var(--border-glow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <User size={24} color="var(--accent-amber)" />
              <h2 style={{ fontSize: '1.4rem' }}>🧸 3D Cartoon Character Creator Studio</h2>
              <span className="badge badge-primary">Pixar & Disney 3D Quality</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Design custom 3D cartoon characters, heroes, animals, and robots with unique expressions, outfits, and actions!
            </p>
          </div>

          <button className="btn btn-neon btn-lg" onClick={handleGenerateVideo} style={{ gap: '10px' }}>
            <Sparkles size={18} />
            <span>🎬 Create 3D Character Video!</span>
          </button>
        </div>
      </div>

      {/* Step 1: Pick 3D Character Type */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h4 style={{ fontSize: '1.05rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <User size={18} color="var(--accent-cyan)" /> Step 1: Select 3D Character Style
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
          {CHARACTER_TYPES.map((type) => (
            <div
              key={type.id}
              onClick={() => handleTypeSelect(type)}
              style={{
                padding: '16px', borderRadius: 'var(--radius-md)',
                background: selectedType.id === type.id ? `${type.color}25` : 'rgba(255,255,255,0.04)',
                border: selectedType.id === type.id ? `2px solid ${type.color}` : '1px solid var(--border-subtle)',
                cursor: 'pointer', transition: 'all 0.2s ease'
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px', color: '#fff' }}>{type.name}</div>
              <div style={{ fontSize: '0.78rem', color: type.color, fontWeight: 600 }}>{type.style}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Step 2: Customize Features */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <h4 style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Palette size={18} color="var(--accent-pink)" /> Step 2: Customize Character Details
        </h4>

        <div className="grid-2" style={{ gap: '16px' }}>
          
          {/* Character Name */}
          <div className="input-group">
            <span className="input-label">👤 Character Name</span>
            <input 
              type="text" 
              className="text-input" 
              value={charName} 
              onChange={(e) => setCharName(e.target.value)}
              placeholder="E.g. Sparky the Hero"
            />
          </div>

          {/* Expression */}
          <div className="input-group">
            <span className="input-label">😊 Facial Expression</span>
            <select className="select-input" value={expression} onChange={(e) => setExpression(e.target.value)}>
              {EXPRESSIONS.map((exp, i) => <option key={i} value={exp}>{exp}</option>)}
            </select>
          </div>

          {/* Outfit */}
          <div className="input-group">
            <span className="input-label">👕 Outfit & Clothing</span>
            <select className="select-input" value={outfit} onChange={(e) => setOutfit(e.target.value)}>
              {OUTFITS.map((out, i) => <option key={i} value={out}>{out}</option>)}
            </select>
          </div>

          {/* Pose & Action */}
          <div className="input-group">
            <span className="input-label">💃 Action & Pose</span>
            <select className="select-input" value={pose} onChange={(e) => setPose(e.target.value)}>
              {POSES.map((p, i) => <option key={i} value={p}>{p}</option>)}
            </select>
          </div>

        </div>

        {/* Environment / Background Setting */}
        <div className="input-group">
          <span className="input-label">🏞️ Scene Environment / World</span>
          <input 
            type="text"
            className="text-input"
            value={environment}
            onChange={(e) => setEnvironment(e.target.value)}
            placeholder="E.g. Sunlit Pixar garden, Futuristic cyberpunk city, Magical crystal cave..."
          />
        </div>

      </div>

      {/* Generated Character Preview Action */}
      <div className="glass-panel" style={{ padding: '20px', background: 'var(--bg-glass-heavy)', borderColor: selectedType.color, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>
            Ready to animate <span style={{ color: selectedType.color }}>{charName}</span> in 3D!
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Expression: {expression} &bull; Outfit: {outfit}
          </div>
        </div>

        <button className="btn btn-neon btn-lg" onClick={handleGenerateVideo} style={{ gap: '10px', minWidth: '260px' }}>
          <Play size={18} />
          <span>Animate {charName} in 3D!</span>
        </button>
      </div>

    </div>
  );
}
