import React, { useState } from 'react';
import { SHOWCASE_ITEMS } from '../data/showcaseData';
import { Film, Play, Heart, Search, RefreshCw, Sparkles, Filter } from 'lucide-react';

export default function ShowcaseGallery({ onSelectShowcaseItem }) {
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const tags = ['All', 'Cyberpunk', 'Ocean', 'Space', 'Fantasy', 'Anime', 'Vintage'];

  const filteredItems = SHOWCASE_ITEMS.filter((item) => {
    const matchesTag = selectedTag === 'All' || item.tags.includes(selectedTag);
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Gallery Header */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Film size={20} className="text-gradient" />
              <h2 style={{ fontSize: '1.4rem' }}>AI Community Video Showcase</h2>
              <span className="badge badge-primary">Curated Masterpieces</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Explore high-definition videos generated with Lumira. AI models. Click any creation to play or clone its exact prompt parameters.
            </p>
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', width: '280px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
            <input 
              type="text" 
              className="text-input"
              placeholder="Search prompts or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '36px', height: '40px', fontSize: '0.85rem' }}
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px', overflowX: 'auto', paddingBottom: '4px' }}>
          {tags.map((tag) => (
            <button
              key={tag}
              className={`btn ${selectedTag === tag ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="grid-3">
        {filteredItems.map((item) => (
          <div 
            key={item.id}
            className="glass-panel glass-panel-hover"
            onClick={() => onSelectShowcaseItem(item)}
            style={{ 
              padding: '0', 
              overflow: 'hidden', 
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justify: 'space-between'
            }}
          >
            {/* Thumbnail Video Container */}
            <div style={{ position: 'relative', width: '100%', height: '220px', background: '#000000', overflow: 'hidden' }}>
              <video
                src={item.videoUrl}
                poster={item.posterUrl}
                muted
                loop
                onMouseOver={(e) => e.target.play()}
                onMouseOut={(e) => { e.target.pause(); e.target.currentTime = 0; }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />

              <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>{item.modelName}</span>
              </div>

              <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: 'rgba(0,0,0,0.7)', borderRadius: 'var(--radius-full)', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                <Heart size={12} color="var(--accent-pink)" fill="var(--accent-pink)" />
                <span>{item.likes}</span>
              </div>

              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                background: 'rgba(0,0,0,0.25)',
                opacity: 0,
                transition: 'opacity 0.2s ease',
              }} className="play-overlay">
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Play size={20} color="#fff" fill="#fff" style={{ marginLeft: '3px' }} />
                </div>
              </div>
            </div>

            {/* Description */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3 style={{ fontSize: '1.05rem', color: '#ffffff' }}>{item.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                "{item.prompt}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Style: {item.style}</span>
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectShowcaseItem(item);
                  }}
                  style={{ gap: '4px', fontSize: '0.75rem' }}
                >
                  <RefreshCw size={12} />
                  <span>Remix</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
