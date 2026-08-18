import React, { useState } from 'react';
import { Key, X, Check, Lock, ShieldCheck, ExternalLink, Zap, Info, AlertTriangle } from 'lucide-react';
import { HF_VIDEO_MODELS } from '../services/huggingFaceVideoAPI';

export default function ApiSettingsModal({ isOpen, onClose, apiKey, setApiKey, hfModel, setHfModel }) {
  const [tempKey, setTempKey] = useState(apiKey || '');
  const [selectedModel, setSelectedModel] = useState(hfModel || 'cogvideox-5b');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showHowTo, setShowHowTo] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setApiKey(tempKey.trim());
    setHfModel(selectedModel);
    localStorage.setItem('lumira_hf_api_key', tempKey.trim());
    localStorage.setItem('lumira_hf_model', selectedModel);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 900);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '600px', padding: '28px', background: 'var(--bg-glass-heavy)', borderColor: 'var(--border-glow)', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '10px', background: 'rgba(124, 58, 237, 0.15)', borderRadius: 'var(--radius-md)', color: 'var(--accent-primary)' }}>
              <Key size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>🤗 Hugging Face Real AI Video API</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Connect free HF account to generate real AI videos from any prompt</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={22} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

          {/* Step-by-Step Guide Toggler */}
          <button
            className="btn btn-secondary btn-full"
            onClick={() => setShowHowTo(!showHowTo)}
            style={{ justifyContent: 'flex-start', gap: '10px' }}
          >
            <Info size={16} color="var(--accent-cyan)" />
            <span>{showHowTo ? 'Hide' : 'Show'} Step-by-Step: How to Get a Free HF API Key</span>
          </button>

          {showHowTo && (
            <div style={{ background: 'rgba(6, 182, 212, 0.07)', border: '1px solid rgba(6, 182, 212, 0.25)', borderRadius: 'var(--radius-md)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>Free HF API Key Setup (2 minutes):</p>
              {[
                'Go to https://huggingface.co and create a free account.',
                'Click your profile avatar → "Settings" → "Access Tokens".',
                'Click "New Token" → Name it "lumira-video" → Role: "Read" → Create.',
                'Copy the token starting with hf_...',
                'Paste it below and save!'
              ].map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{step}</p>
                </div>
              ))}
              <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noreferrer"
                className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start', gap: '6px' }}>
                <ExternalLink size={14} /> Open HF Token Settings
              </a>
            </div>
          )}

          {/* API Key Input */}
          <div className="input-group">
            <div className="input-label">
              <span>Hugging Face API Token (hf_...)</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Lock size={12} /> Stored only in your browser
              </span>
            </div>
            <input
              type="password"
              className="text-input"
              placeholder="hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
            />
            {tempKey && !tempKey.startsWith('hf_') && (
              <p style={{ fontSize: '0.75rem', color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertTriangle size={12} /> HF tokens start with "hf_"
              </p>
            )}
          </div>

          {/* Model Selector */}
          <div className="input-group">
            <span className="input-label">AI Video Model</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {HF_VIDEO_MODELS.map((model) => (
                <div
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: selectedModel === model.id ? 'rgba(124, 58, 237, 0.2)' : 'rgba(10, 13, 24, 0.6)',
                    border: selectedModel === model.id ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: selectedModel === model.id ? '#ffffff' : 'var(--text-muted)' }}>
                      {model.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>Max Duration: {model.maxDuration}s</div>
                  </div>
                  <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>{model.badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Info Banner */}
          <div style={{ background: 'rgba(124, 58, 237, 0.08)', border: '1px solid rgba(124, 58, 237, 0.25)', borderRadius: 'var(--radius-md)', padding: '12px', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '10px' }}>
            <ShieldCheck size={18} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
            <div>
              With a free HF token, Lumira will call real AI models (CogVideoX, Wan2.1, Zeroscope) to generate genuine AI video clips from your prompt. Without a token, Lumira uses its built-in high-quality canvas animation engine.
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
            <button className="btn btn-secondary btn-full" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary btn-full" onClick={handleSave}>
              {savedSuccess ? <Check size={16} /> : <Zap size={16} />}
              <span>{savedSuccess ? 'Connected! Generating Real AI Videos!' : 'Connect & Save'}</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
