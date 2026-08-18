import React from 'react';
import { Video, Sparkles, Key, Film, BookOpen, Image, Star, User } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, activeModel, onOpenApiModal, hasApiKey }) {
  return (
    <header className="glass-panel" style={{ borderRadius: '0 0 var(--radius-lg) var(--radius-lg)', position: 'sticky', top: 0, zIndex: 50, padding: '14px 24px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Logo & Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('studio')}>
          <div style={{ 
            width: '42px', height: '42px', borderRadius: '12px', 
            background: 'var(--gradient-neon)', display: 'flex', 
            alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <Video size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.03em' }}>
                AI<span className="text-gradient"> Video Maker</span>
              </span>
              <span className="badge badge-primary">✨ Free</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Just describe your video and we'll create it!</p>
          </div>
        </div>

        {/* Tab Navigation — Simple labels */}
        <nav className="nav-tabs">
          <button 
            className={`nav-tab-btn ${activeTab === 'character' ? 'active' : ''}`}
            onClick={() => setActiveTab('character')}
            title="Create 3D Pixar & Cartoon Characters"
          >
            <User size={16} />
            <span>🧸 3D Characters</span>
          </button>

          <button 
            className={`nav-tab-btn ${activeTab === 'player' ? 'active' : ''}`}
            onClick={() => setActiveTab('player')}
            title="Watch and customize generated video"
          >
            <Film size={16} />
            <span>▶️ Video Player</span>
          </button>

          <button 
            className={`nav-tab-btn ${activeTab === 'studio' ? 'active' : ''}`}
            onClick={() => setActiveTab('studio')}
            title="Make a new video"
          >
            <Sparkles size={16} />
            <span>🎬 Make a Video</span>
          </button>

          <button 
            className={`nav-tab-btn ${activeTab === 'models' ? 'active' : ''}`}
            onClick={() => setActiveTab('models')}
            title="Choose which AI to use"
          >
            <Star size={16} />
            <span>🤖 Choose Style Engine</span>
          </button>

          <button 
            className={`nav-tab-btn ${activeTab === 'storyboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('storyboard')}
            title="Create multi-scene 3D movies and cartoons"
          >
            <BookOpen size={16} />
            <span>📖 Movie Script Creator</span>
          </button>

          <button 
            className={`nav-tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
            onClick={() => setActiveTab('gallery')}
            title="See example videos"
          >
            <Image size={16} />
            <span>🖼️ Examples</span>
          </button>
        </nav>

        {/* Right: Active Engine + API Key */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Active Engine pill */}
          <div 
            className="glass-panel" 
            onClick={() => setActiveTab('models')}
            style={{ 
              padding: '6px 12px', borderRadius: 'var(--radius-full)', 
              display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
              fontSize: '0.82rem', borderColor: activeModel.color
            }}
            title="Click to change your AI engine"
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: activeModel.color, boxShadow: `0 0 8px ${activeModel.color}` }}></span>
            <span style={{ fontWeight: 600 }}>{activeModel.name}</span>
          </div>

          {/* API Key Button */}
          <button 
            className={`btn ${hasApiKey ? 'btn-outline' : 'btn-secondary'} btn-sm`} 
            onClick={onOpenApiModal}
            title={hasApiKey ? 'Real AI connected ✅' : 'Connect free AI for real video generation'}
          >
            <Key size={14} />
            <span>{hasApiKey ? '✅ Real AI On' : '🔑 Connect Free AI'}</span>
            {hasApiKey && <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-emerald)' }}></span>}
          </button>
        </div>

      </div>
    </header>
  );
}
