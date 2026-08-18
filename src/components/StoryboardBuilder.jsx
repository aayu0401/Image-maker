import React, { useState } from 'react';
import { Layers, Plus, Trash2, ArrowRight, Play, Film, Sparkles, MoveUp, MoveDown } from 'lucide-react';

export default function StoryboardBuilder({ onRenderSequence }) {
  const [scenes, setScenes] = useState([
    {
      id: 1,
      title: 'Scene 1: Establishing Shot',
      prompt: 'Wide aerial FPV drone shot flying over a rain-slicked futuristic cyberpunk city at night with neon lights reflecting on wet asphalt.',
      camera: 'FPV Fly-Through',
      duration: '4 sec',
      transition: 'Morph Cut'
    },
    {
      id: 2,
      title: 'Scene 2: Subject Focus',
      prompt: 'Medium push-in shot of a cybernetic character in a dark trenchcoat stepping out into the neon rain under holographic billboards.',
      camera: 'Slow Micro Push',
      duration: '5 sec',
      transition: 'Warp Zoom'
    },
    {
      id: 3,
      title: 'Scene 3: Climax Reveal',
      prompt: 'Fast 360 degree camera orbit reveal as a giant glowing leviathan vehicle rises into the stormy sky behind the character.',
      camera: 'Orbit 360°',
      duration: '5 sec',
      transition: 'Crossfade'
    }
  ]);

  const addScene = () => {
    const newId = scenes.length + 1;
    setScenes([
      ...scenes,
      {
        id: newId,
        title: `Scene ${newId}: Action Sequence`,
        prompt: 'Describe what happens in this scene...',
        camera: 'Static Push',
        duration: '4 sec',
        transition: 'Morph Cut'
      }
    ]);
  };

  const removeScene = (id) => {
    if (scenes.length > 1) {
      setScenes(scenes.filter(s => s.id !== id));
    }
  };

  const updateScene = (id, field, value) => {
    setScenes(scenes.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Banner */}
      <div className="glass-panel" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.15), rgba(124, 58, 237, 0.1))', borderColor: 'var(--border-glow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Layers size={20} className="text-gradient" />
              <h2 style={{ fontSize: '1.4rem' }}>Multi-Scene AI Storyboard Builder</h2>
              <span className="badge badge-cyan">{scenes.length} Scenes Configured</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Sequence multiple video clips into a continuous cinematic film short with seamless neural transition cuts.
            </p>
          </div>

          <button className="btn btn-neon" onClick={() => onRenderSequence(scenes)}>
            <Play size={16} />
            <span>Render Full {scenes.reduce((acc, s) => acc + parseInt(s.duration), 0)}s Short Film</span>
          </button>
        </div>
      </div>

      {/* Scenes List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {scenes.map((scene, index) => (
          <div key={scene.id} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                  {index + 1}
                </div>
                <input 
                  type="text" 
                  value={scene.title}
                  onChange={(e) => updateScene(scene.id, 'title', e.target.value)}
                  style={{ background: 'transparent', border: 'none', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="badge badge-primary">{scene.duration}</span>
                {scenes.length > 1 && (
                  <button 
                    onClick={() => removeScene(scene.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--accent-pink)', cursor: 'pointer' }}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Scene Prompt */}
            <div className="input-group">
              <textarea
                className="textarea-input"
                style={{ height: '70px', minHeight: '70px', fontSize: '0.9rem' }}
                value={scene.prompt}
                onChange={(e) => updateScene(scene.id, 'prompt', e.target.value)}
                placeholder="Scene description..."
              />
            </div>

            {/* Camera & Transition options */}
            <div className="grid-2" style={{ gap: '12px' }}>
              <div className="input-group">
                <span className="input-label">Camera Movement</span>
                <select 
                  className="select-input" 
                  value={scene.camera}
                  onChange={(e) => updateScene(scene.id, 'camera', e.target.value)}
                >
                  <option value="FPV Fly-Through">FPV Fly-Through</option>
                  <option value="Slow Micro Push">Slow Micro Push</option>
                  <option value="Orbit 360°">Orbit 360°</option>
                  <option value="Dolly Zoom">Dolly Zoom</option>
                </select>
              </div>

              <div className="input-group">
                <span className="input-label">Transition to Next Scene</span>
                <select 
                  className="select-input" 
                  value={scene.transition}
                  onChange={(e) => updateScene(scene.id, 'transition', e.target.value)}
                >
                  <option value="Morph Cut">Morph Cut (Neural Latent Blend)</option>
                  <option value="Warp Zoom">Warp Zoom (Motion Vector)</option>
                  <option value="Crossfade">Crossfade (Smooth Dissolve)</option>
                </select>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add Scene Button */}
      <button className="btn btn-secondary btn-full" onClick={addScene} style={{ borderStyle: 'dashed' }}>
        <Plus size={18} />
        <span>Add Scene #{scenes.length + 1} to Storyboard</span>
      </button>

    </div>
  );
}
