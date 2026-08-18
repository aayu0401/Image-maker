import React from 'react';
import { AI_MODELS } from '../data/modelsData';
import { Cpu, CheckCircle, Zap, ShieldCheck, Video, Clock, Sparkles } from 'lucide-react';

export default function ModelSelector({ activeModel, onSelectModel, onProceedToStudio }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-panel" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(6, 182, 212, 0.1))', borderColor: 'var(--border-glow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Cpu size={20} className="text-gradient" />
              <h2 style={{ fontSize: '1.4rem' }}>AI Generation Engine Matrix</h2>
              <span className="badge badge-emerald">7 Flagship Models Available</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '750px' }}>
              Choose from world-class text-to-video neural architectures. Each engine is optimized for specific cinematic dynamics, physics accuracy, frame rates, and temporal coherence.
            </p>
          </div>

          <button className="btn btn-neon" onClick={onProceedToStudio}>
            <Sparkles size={16} />
            <span>Launch Prompt Studio with {activeModel.name}</span>
          </button>
        </div>
      </div>

      {/* Model Cards Grid */}
      <div className="grid-3">
        {AI_MODELS.map((model) => {
          const isSelected = activeModel.id === model.id;
          return (
            <div 
              key={model.id}
              className="glass-panel glass-panel-hover"
              onClick={() => onSelectModel(model)}
              style={{ 
                padding: '20px', 
                cursor: 'pointer',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                gap: '16px',
                borderColor: isSelected ? model.color : 'var(--border-subtle)',
                boxShadow: isSelected ? `0 0 20px ${model.color}40` : 'none',
                background: isSelected ? 'rgba(15, 19, 34, 0.95)' : 'var(--bg-glass)'
              }}
            >
              {/* Selected Marker */}
              {isSelected && (
                <div style={{ position: 'absolute', top: '14px', right: '14px', color: model.color }}>
                  <CheckCircle size={22} fill={model.color} color="#ffffff" />
                </div>
              )}

              <div>
                {/* Header info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span className="badge" style={{ background: `${model.color}20`, color: model.color, border: `1px solid ${model.color}40` }}>
                    {model.provider}
                  </span>
                  {model.featured && <span className="badge badge-amber">TOP CHOICE</span>}
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {model.name}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '14px' }}>
                  {model.description}
                </p>

                {/* Performance Meter Breakdown */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                  
                  {/* Physics Rating */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '3px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Photorealistic Physics</span>
                      <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{model.physicsRating} / 10</span>
                    </div>
                    <div style={{ height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
                      <div style={{ width: `${model.physicsRating * 10}%`, height: '100%', background: model.color, borderRadius: '10px' }}></div>
                    </div>
                  </div>

                  {/* Temporal Consistency */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '3px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Temporal Frame Stability</span>
                      <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{model.temporalConsistency} / 10</span>
                    </div>
                    <div style={{ height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
                      <div style={{ width: `${model.temporalConsistency * 10}%`, height: '100%', background: 'var(--accent-cyan)', borderRadius: '10px' }}></div>
                    </div>
                  </div>

                </div>

                {/* Specs List */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Video size={13} color="var(--accent-cyan)" />
                    <span>Max: {model.maxResolution}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={13} color="var(--accent-amber)" />
                    <span>Duration: {model.maxDuration}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Zap size={13} color="var(--accent-pink)" />
                    <span>Speed: {model.renderingSpeed}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={13} color="var(--accent-emerald)" />
                    <span>Score: {model.rating}★</span>
                  </div>
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '12px' }}>
                  {model.tags.map((tag, idx) => (
                    <span key={idx} style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', padding: '2px 8px', borderRadius: '4px' }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button 
                className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'} btn-full btn-sm`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectModel(model);
                }}
              >
                {isSelected ? 'Currently Selected Engine' : 'Use This Engine'}
              </button>

            </div>
          );
        })}
      </div>

    </div>
  );
}
