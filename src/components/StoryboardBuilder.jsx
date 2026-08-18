import React, { useState } from 'react';
import { Layers, Plus, Trash2, Play, Sparkles, BookOpen, Film, Clapperboard, RefreshCw } from 'lucide-react';
import { MOVIE_TEMPLATES, generateCustomScript } from '../services/storyScriptGenerator';

export default function StoryboardBuilder({ onRenderSequence }) {
  const [selectedTemplate, setSelectedTemplate] = useState(MOVIE_TEMPLATES[0]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [scenes, setScenes] = useState(MOVIE_TEMPLATES[0].scenes);
  const [characterAnchor, setCharacterAnchor] = useState(MOVIE_TEMPLATES[0].characterAnchor);

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    setScenes(template.scenes);
    setCharacterAnchor(template.characterAnchor);
  };

  const handleGenerateCustomScript = () => {
    if (!customPrompt.trim()) return;
    const generated = generateCustomScript(customPrompt);
    setSelectedTemplate(generated);
    setScenes(generated.scenes);
    setCharacterAnchor(generated.characterAnchor);
  };

  const addScene = () => {
    const newId = scenes.length + 1;
    setScenes([
      ...scenes,
      {
        sceneNumber: newId,
        title: `Scene ${newId}: Action Sequence`,
        prompt: 'Describe what happens next in this scene...',
        dialogue: 'Narration: "The story unfolds further..."',
        camera: 'Cinematic Push-In',
        duration: 15
      }
    ]);
  };

  const removeScene = (idx) => {
    if (scenes.length > 1) {
      setScenes(scenes.filter((_, i) => i !== idx));
    }
  };

  const updateScene = (idx, field, value) => {
    setScenes(scenes.map((s, i) => i === idx ? { ...s, [field]: value } : s));
  };

  const totalDuration = scenes.reduce((acc, s) => acc + (parseInt(s.duration) || 10), 0);

  const handleStartMovieRender = () => {
    // Combine all scene prompts into a master movie prompt
    const fullMoviePrompt = scenes.map(s => `[${s.title}] ${s.prompt} (Dialogue: ${s.dialogue})`).join(' -> ');
    
    if (onRenderSequence) {
      onRenderSequence({
        prompt: fullMoviePrompt,
        scenes,
        duration: totalDuration,
        characterAnchor,
        title: selectedTemplate?.name || 'Custom Movie'
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Banner */}
      <div className="glass-panel" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.15), rgba(124, 58, 237, 0.15))', borderColor: 'var(--border-glow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <Clapperboard size={24} className="text-gradient" />
              <h2 style={{ fontSize: '1.4rem' }}>🎬 AI Movie & Cartoon Script Creator</h2>
              <span className="badge badge-cyan">{scenes.length} Scenes ({totalDuration}s Total)</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Generate complete 3D Pixar movies, Tom & Jerry cartoons, Studio Ghibli stories, or Shonen anime battles with dialogues & scenes!
            </p>
          </div>

          <button className="btn btn-neon btn-lg" onClick={handleStartMovieRender} style={{ gap: '10px' }}>
            <Play size={18} />
            <span>🎬 Play Full Animated Movie ({totalDuration}s)</span>
          </button>
        </div>
      </div>

      {/* Preset Movie Templates */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h4 style={{ fontSize: '1.05rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="var(--accent-amber)" /> Choose an Awesome Movie Script Template:
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
          {MOVIE_TEMPLATES.map((tmpl) => (
            <div
              key={tmpl.id}
              onClick={() => handleSelectTemplate(tmpl)}
              style={{
                padding: '14px', borderRadius: 'var(--radius-md)',
                background: selectedTemplate?.id === tmpl.id ? 'rgba(124, 58, 237, 0.25)' : 'rgba(255,255,255,0.04)',
                border: selectedTemplate?.id === tmpl.id ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                cursor: 'pointer', transition: 'all 0.2s ease'
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: '4px' }}>{tmpl.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', marginBottom: '6px' }}>{tmpl.genre} • {tmpl.scenes.length} Scenes</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tmpl.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Custom Script Generator */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h4 style={{ fontSize: '1rem', marginBottom: '10px' }}>✍️ Or Write Any Movie Story Prompt:</h4>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text"
            className="text-input"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="E.g. A superhero dog saving a futuristic city from alien robots..."
            style={{ flex: 1 }}
          />
          <button className="btn btn-primary" onClick={handleGenerateCustomScript} disabled={!customPrompt.trim()}>
            <Sparkles size={16} />
            <span>Auto-Generate Movie Script</span>
          </button>
        </div>
      </div>

      {/* Main Character Anchor */}
      <div className="input-group">
        <span className="input-label">🎭 Main Character Anchor (Appears in all scenes)</span>
        <input 
          type="text"
          className="text-input"
          value={characterAnchor}
          onChange={(e) => setCharacterAnchor(e.target.value)}
          placeholder="E.g. Protagonist: Tom the gray cat & Jerry the brown mouse"
        />
      </div>

      {/* Scenes List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {scenes.map((scene, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                  {idx + 1}
                </div>
                <input 
                  type="text" 
                  value={scene.title}
                  onChange={(e) => updateScene(idx, 'title', e.target.value)}
                  style={{ background: 'transparent', border: 'none', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="badge badge-primary">{scene.duration} sec</span>
                {scenes.length > 1 && (
                  <button 
                    onClick={() => removeScene(idx)}
                    style={{ background: 'none', border: 'none', color: 'var(--accent-pink)', cursor: 'pointer' }}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Visual Description */}
            <div className="input-group">
              <span className="input-label">🎨 Scene Visual Description & Animation</span>
              <textarea
                className="textarea-input"
                style={{ height: '65px', minHeight: '65px', fontSize: '0.88rem' }}
                value={scene.prompt}
                onChange={(e) => updateScene(idx, 'prompt', e.target.value)}
              />
            </div>

            {/* Script Dialogue & Narration */}
            <div className="grid-2" style={{ gap: '12px' }}>
              <div className="input-group">
                <span className="input-label">🗣️ Character Dialogue / Narration</span>
                <input 
                  type="text"
                  className="text-input"
                  value={scene.dialogue || ''}
                  onChange={(e) => updateScene(idx, 'dialogue', e.target.value)}
                />
              </div>

              <div className="input-group">
                <span className="input-label">📹 Camera Direction & Duration</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text"
                    className="text-input"
                    value={scene.camera || 'Cinematic Motion'}
                    onChange={(e) => updateScene(idx, 'camera', e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <input 
                    type="number"
                    className="text-input"
                    value={scene.duration}
                    onChange={(e) => updateScene(idx, 'duration', parseInt(e.target.value) || 10)}
                    style={{ width: '80px' }}
                    min={1} max={300}
                  />
                </div>
              </div>
            </div>

          </div>
        ))}

        {/* Add Scene Button */}
        <button className="btn btn-secondary" onClick={addScene} style={{ gap: '8px', alignSelf: 'center', marginTop: '8px' }}>
          <Plus size={16} />
          <span>Add Scene to Movie Script</span>
        </button>
      </div>

    </div>
  );
}
