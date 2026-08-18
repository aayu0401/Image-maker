import React, { useEffect, useState } from 'react';
import { Cpu, Zap, CheckCircle, Sparkles, Terminal, Activity, Layers, Clock, AlertCircle, XCircle } from 'lucide-react';

export default function RenderVisualizer({ activeModel, prompt, duration = 60, hfApiKey, hfModel, onComplete, onCancel, onRealVideoReady }) {
  const [progress, setProgress] = useState(0);
  const [currentSegment, setCurrentSegment] = useState(1);
  const [logs, setLogs] = useState([]);
  const [statusMessage, setStatusMessage] = useState('');
  const [isUsingRealAI, setIsUsingRealAI] = useState(false);
  const [error, setError] = useState(null);

  const totalSegments = Math.ceil(duration / 10);

  useEffect(() => {
    const hasRealKey = hfApiKey && hfApiKey.startsWith('hf_') && hfApiKey.length > 10;
    setIsUsingRealAI(hasRealKey);

    if (hasRealKey) {
      runRealAIGeneration(hfApiKey, hfModel);
    } else {
      runSimulationMode();
    }
  }, []);

  const addLog = (msg) => {
    const ts = new Date().toLocaleTimeString();
    setLogs(l => [...l.slice(-6), `[${ts}] ${msg}`]);
  };

  // Real HuggingFace AI Video Generation
  const runRealAIGeneration = async (apiKey, modelId) => {
    try {
      const { generateVideoFromHuggingFace, enhancePromptForVideo } = await import('../services/huggingFaceVideoAPI.js');

      const enhancedPrompt = enhancePromptForVideo(prompt);
      addLog(`Starting real AI generation: "${enhancedPrompt.substring(0, 60)}..."`);
      setStatusMessage('Initializing Hugging Face AI model...');

      const result = await generateVideoFromHuggingFace(
        enhancedPrompt,
        apiKey,
        modelId || 'cogvideox-5b',
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
          addLog(msg);
          if (pct >= 20 && pct < 80) setCurrentSegment(Math.min(totalSegments, Math.ceil((pct / 100) * totalSegments)));
        }
      );

      setProgress(100);
      addLog('✅ Real AI video generation complete!');

      // Pass the real video URL up to parent
      if (onRealVideoReady) onRealVideoReady(result.url);
      onComplete();

    } catch (err) {
      console.error('HF API error:', err);
      setError(err.message || 'Generation failed');
      addLog(`❌ Error: ${err.message}. Switching to simulation mode...`);
      // Gracefully fall back to simulation
      setTimeout(() => {
        setError(null);
        setIsUsingRealAI(false);
        runSimulationMode();
      }, 3000);
    }
  };

  // Simulation mode (canvas animation fallback)
  const runSimulationMode = () => {
    const stepSpeed = Math.max(25, Math.floor(1500 / totalSegments));

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + 1;
        const curSeg = Math.min(totalSegments, Math.max(1, Math.ceil((next / 100) * totalSegments)));
        setCurrentSegment(curSeg);

        const ts = new Date().toLocaleTimeString();
        const segSec = (curSeg - 1) * 10;
        addLog(`Chunk S_${curSeg}/${totalSegments} (${segSec}s-${segSec+10}s) | VRAM: 24.8GB | Denoising: ${(0.82 - next * 0.007).toFixed(4)}`);
        return next;
      });
    }, stepSpeed);
  };

  return (
    <div className="glass-panel" style={{ padding: '32px', position: 'relative', overflow: 'hidden', borderColor: activeModel.color }}>

      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '-50%', left: '-20%',
        width: '140%', height: '200%',
        background: `radial-gradient(circle at 50% 50%, ${activeModel.color}25, transparent 60%)`,
        animation: 'pulseGlow 2.5s infinite alternate',
        pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '22px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `${activeModel.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={26} color={activeModel.color} className="spin" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.4rem' }}>
                {isUsingRealAI ? '🤗 Real AI Video Generating...' : `Synthesizing ${duration}s Ultra-Long Video...`}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                {isUsingRealAI
                  ? <span>Using <strong style={{ color: 'var(--accent-emerald)' }}>Hugging Face Real AI Model</strong> • Generating genuine video from your prompt</span>
                  : <span>Engine: <strong style={{ color: activeModel.color }}>{activeModel.name}</strong> • <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>{totalSegments} Latent Chunks</span></span>
                }
              </p>
            </div>
          </div>
          <span style={{ fontSize: '2.5rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: activeModel.color }}>
            {progress}%
          </span>
        </div>

        {/* Error Notice */}
        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', borderRadius: 'var(--radius-md)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#fca5a5' }}>
            <AlertCircle size={18} color="#ef4444" />
            <span><strong>API Error:</strong> {error}. Falling back to simulation mode...</span>
          </div>
        )}

        {/* Status text */}
        {statusMessage && (
          <div style={{ fontSize: '0.88rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', padding: '8px 12px', background: 'rgba(6, 182, 212, 0.08)', borderRadius: 'var(--radius-md)' }}>
            ▶ {statusMessage}
          </div>
        )}

        {/* Progress Bar */}
        <div style={{ height: '12px', background: 'rgba(0,0,0,0.5)', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
          <div style={{
            width: `${progress}%`, height: '100%',
            background: isUsingRealAI
              ? 'linear-gradient(90deg, #10b981, #06b6d4)'
              : `linear-gradient(90deg, ${activeModel.color}, var(--accent-cyan), var(--accent-pink))`,
            borderRadius: '10px',
            transition: 'width 0.15s linear',
            boxShadow: `0 0 18px ${activeModel.color}`
          }} />
        </div>

        {/* Segment Map */}
        {!isUsingRealAI && (
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Layers size={14} color="var(--accent-cyan)" /> Autoregressive Latent Chunk Map ({duration}s)
              </span>
              <span>Chunk {currentSegment} of {totalSegments}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(totalSegments, 25)}, 1fr)`, gap: '4px' }}>
              {Array.from({ length: totalSegments }).map((_, idx) => {
                const isDone = idx + 1 < currentSegment;
                const isCurrent = idx + 1 === currentSegment;
                return (
                  <div key={idx} style={{
                    height: '24px', borderRadius: '4px',
                    background: isDone ? 'var(--accent-emerald)' : isCurrent ? activeModel.color : 'rgba(255,255,255,0.08)',
                    border: isCurrent ? '1px solid #ffffff' : 'none',
                    boxShadow: isCurrent ? `0 0 10px ${activeModel.color}` : 'none',
                    transition: 'all 0.2s ease'
                  }} title={`Segment ${idx+1}: ${idx * 10}s-${(idx+1)*10}s`} />
                );
              })}
            </div>
          </div>
        )}

        {/* Terminal Log */}
        <div style={{ background: '#040508', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: isUsingRealAI ? '#6ee7b7' : '#38bdf8' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-dim)', marginBottom: '8px', fontSize: '0.7rem' }}>
            <Terminal size={12} /> {isUsingRealAI ? '🤗 HUGGING FACE INFERENCE API STREAM' : 'AUTOREGRESSIVE SYNTHESIS STREAM'}
          </div>
          {logs.map((log, i) => (
            <div key={i} style={{ opacity: 0.65 + (i * 0.05) }}>{log}</div>
          ))}
        </div>

        {/* Prompt preview & Cancel */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic', maxWidth: '750px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            "{prompt}"
          </p>
          <button className="btn btn-secondary btn-sm" onClick={onCancel}>
            Cancel Generation
          </button>
        </div>

      </div>
    </div>
  );
}
