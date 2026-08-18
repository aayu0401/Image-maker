import React, { useState } from 'react';
import Header from './components/Header';
import ModelSelector from './components/ModelSelector';
import PromptStudio from './components/PromptStudio';
import CameraControls from './components/CameraControls';
import RenderVisualizer from './components/RenderVisualizer';
import VideoPlayer from './components/VideoPlayer';
import StoryboardBuilder from './components/StoryboardBuilder';
import ShowcaseGallery from './components/ShowcaseGallery';
import CharacterCreator from './components/CharacterCreator';
import ApiSettingsModal from './components/ApiSettingsModal';

import { AI_MODELS, CAMERA_PRESETS } from './data/modelsData';
import { SHOWCASE_ITEMS } from './data/showcaseData';
import { Sparkles, Video, Play, RefreshCw, Cpu, Layers } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('studio');
  const [activeModel, setActiveModel] = useState(AI_MODELS[0]); // Sora v2 Pro
  
  // Prompt & Duration State (1s to 1000s)
  const [prompt, setPrompt] = useState('FPV speed drone flying through futuristic cyberpunk Tokyo in heavy rainfall, vibrant teal and magenta neon lighting, photorealistic 4k ultra-definition');
  const [negativePrompt, setNegativePrompt] = useState('blurry, low resolution, distorted geometry, static camera, noise, artifacts');
  const [duration, setDuration] = useState(60); // Default 60s, up to 1000s
  const [characterAnchor, setCharacterAnchor] = useState('Protagonist: Cybernetic detective in dark trenchcoat with glowing cyan eyes');
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [referenceImage, setReferenceImage] = useState(null);

  // Camera & Physics State
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [cameraPreset, setCameraPreset] = useState(CAMERA_PRESETS[2]); // FPV Fly-Through
  const [motionStrength, setMotionStrength] = useState(8);
  const [fps, setFps] = useState(60);
  const [seed, setSeed] = useState('88492019');
  const [sampler, setSampler] = useState('DPM++ 2M Karras');

  // Generation & Render State
  const INITIAL_VIDEO = {
    id: 'initial-demo-1',
    prompt: 'FPV speed drone flying through futuristic cyberpunk Tokyo in heavy rainfall, vibrant teal and magenta neon lighting, photorealistic 4k ultra-definition',
    negativePrompt: 'blurry, low resolution, distorted geometry, static camera, noise, artifacts',
    duration: 60,
    characterAnchor: 'Protagonist: Cybernetic detective in dark trenchcoat with glowing cyan eyes',
    modelId: AI_MODELS[0].id,
    modelName: AI_MODELS[0].name,
    aspectRatio: '16:9',
    cameraPreset: CAMERA_PRESETS[2]?.name || 'FPV Fly-Through',
    motionStrength: 8,
    fps: 60,
    seed: '88492019',
    styleName: 'Cyberpunk Neon'
  };

  const [isRendering, setIsRendering] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState(INITIAL_VIDEO);

  // Hugging Face API State
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('lumira_hf_api_key') || '');
  const [hfModel, setHfModel] = useState(() => localStorage.getItem('lumira_hf_model') || 'cogvideox-5b');
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  // Real AI Video URL (from HF API)
  const [realVideoUrl, setRealVideoUrl] = useState(null);

  const hasRealApi = Boolean(apiKey && apiKey.startsWith('hf_') && apiKey.length > 10);

  // Magic Prompt Enhancer AI Refiner
  const handleEnhancePrompt = () => {
    let enhanced = prompt.trim();
    if (!enhanced.includes('8k') && !enhanced.includes('cinematic')) {
      enhanced += ', shot on IMAX 70mm lens, volumetric lighting, photorealistic physics, master color grade, 8k resolution';
    }
    if (cameraPreset && !enhanced.includes(cameraPreset.name)) {
      enhanced += `, ${cameraPreset.name} 3D vector camera path`;
    }
    setPrompt(enhanced);
  };

  const randomizeSeed = () => {
    setSeed(Math.floor(10000000 + Math.random() * 90000000).toString());
  };

  const handleStartGeneration = () => {
    if (!prompt.trim()) return;
    setIsRendering(true);
    setRealVideoUrl(null);
  };

  const handleRenderComplete = (incomingRealUrl = null) => {
    setIsRendering(false);

    const fullPrompt = selectedStyle 
      ? `${prompt} --style ${selectedStyle.name} ${selectedStyle.promptAddon}`
      : prompt;

    setGeneratedVideo({
      id: Date.now().toString(),
      prompt: fullPrompt,
      negativePrompt,
      duration,
      characterAnchor,
      modelId: activeModel.id,
      modelName: activeModel.name,
      aspectRatio,
      cameraPreset: cameraPreset?.name || 'Standard Dynamic',
      motionStrength,
      fps,
      seed,
      realVideoUrl: incomingRealUrl || realVideoUrl || null,
      styleName: selectedStyle?.name || ''
    });

    setActiveTab('player');
  };

  const handleSelectShowcaseItem = (item) => {
    setPrompt(item.prompt);
    setNegativePrompt(item.negativePrompt || '');
    setSeed(item.seed || '88492019');
    setMotionStrength(item.motionStrength || 8);
    setFps(item.fps || 60);
    setAspectRatio(item.aspectRatio || '16:9');
    setDuration(1000); // Demo 1000s showcase take
    
    const matchingModel = AI_MODELS.find(m => m.id === item.modelId) || AI_MODELS[0];
    setActiveModel(matchingModel);

    setGeneratedVideo({
      id: item.id,
      prompt: item.prompt,
      negativePrompt: item.negativePrompt,
      duration: 1000,
      characterAnchor,
      modelId: matchingModel.id,
      modelName: matchingModel.name,
      aspectRatio: item.aspectRatio,
      cameraPreset: item.camera || '3D Vector Path',
      motionStrength: item.motionStrength,
      fps: item.fps,
      seed: item.seed
    });

    setActiveTab('player');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* Background Glow */}
      <div className="ambient-glow"></div>

      {/* Top Navbar Header */}
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeModel={activeModel}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        hasApiKey={Boolean(apiKey)}
      />

      {/* Main Content Area */}
      <main style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '24px 20px', flex: 1, position: 'relative', zIndex: 2 }}>
        
        {/* Render Visualizer Mode */}
        {isRendering ? (
          <RenderVisualizer 
            activeModel={activeModel}
            prompt={prompt}
            duration={duration}
            hfApiKey={apiKey}
            hfModel={hfModel}
            onComplete={handleRenderComplete}
            onCancel={() => { setIsRendering(false); setRealVideoUrl(null); }}
            onRealVideoReady={(url) => {
              setRealVideoUrl(url);
              handleRenderComplete(url);
            }}
          />
        ) : (
          <>
            {/* 3D CHARACTER CREATOR TAB */}
            {activeTab === 'character' && (
              <CharacterCreator 
                onCreateCharacterVideo={(charData) => {
                  setPrompt(charData.prompt);
                  if (charData.characterAnchor) setCharacterAnchor(charData.characterAnchor);
                  handleStartGeneration();
                }}
              />
            )}

            {/* PLAYER TAB */}
            {activeTab === 'player' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <VideoPlayer 
                  videoData={generatedVideo || INITIAL_VIDEO}
                  onRemix={() => { setActiveTab('studio'); }}
                  onNewGeneration={() => { setActiveTab('studio'); }}
                />
              </div>
            )}

            {/* STUDIO TAB */}
            {activeTab === 'studio' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* Top Quick Bar to view player */}
                <div className="glass-panel" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    🎬 <strong>Studio Mode:</strong> Adjust settings below and create your video.
                  </div>
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => setActiveTab('player')}
                    style={{ gap: '6px' }}
                  >
                    <span>▶️ Open Video Player</span>
                  </button>
                </div>

                {/* Prompt Studio & Camera Controls Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px' }}>
                  
                  <PromptStudio 
                    prompt={prompt}
                    setPrompt={setPrompt}
                    negativePrompt={negativePrompt}
                    setNegativePrompt={setNegativePrompt}
                    selectedStyle={selectedStyle}
                    setSelectedStyle={setSelectedStyle}
                    referenceImage={referenceImage}
                    setReferenceImage={setReferenceImage}
                    duration={duration}
                    setDuration={setDuration}
                    characterAnchor={characterAnchor}
                    setCharacterAnchor={setCharacterAnchor}
                    onEnhancePrompt={handleEnhancePrompt}
                  />

                  <CameraControls 
                    aspectRatio={aspectRatio}
                    setAspectRatio={setAspectRatio}
                    cameraPreset={cameraPreset}
                    setCameraPreset={setCameraPreset}
                    motionStrength={motionStrength}
                    setMotionStrength={setMotionStrength}
                    fps={fps}
                    setFps={setFps}
                    seed={seed}
                    setSeed={setSeed}
                    randomizeSeed={randomizeSeed}
                    sampler={sampler}
                    setSampler={setSampler}
                  />

                </div>

                {/* Generate Action Bar */}
                <div className="glass-panel" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', background: 'var(--bg-glass-heavy)', borderColor: 'var(--border-glow)' }}>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: activeModel.color, boxShadow: `0 0 10px ${activeModel.color}` }}></div>
                    <div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                        {hasRealApi
                          ? <span>✅ <span style={{ color: 'var(--accent-emerald)' }}>Real AI video</span> will be generated from your prompt!</span>
                          : <span>🎨 Animation will be created from your description — <span style={{ color: 'var(--accent-amber)', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => setIsApiModalOpen(true)}>Connect free AI for real video ↗</span></span>
                        }
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Length: {duration < 60 ? `${duration} sec` : `${Math.floor(duration/60)} min`} &bull; Shape: {aspectRatio} &bull; Engine: {activeModel.name}
                      </div>
                    </div>
                  </div>

                  <button 
                    className="btn btn-neon btn-lg"
                    onClick={handleStartGeneration}
                    disabled={!prompt.trim()}
                    style={{ gap: '10px', minWidth: '280px' }}
                  >
                    <Sparkles size={20} />
                    <span>{hasRealApi ? '🤗 Create My Real AI Video!' : `🎬 Create My Video Now!`}</span>
                  </button>

                </div>
              </div>
            )}

            {/* MODEL HUB TAB */}
            {activeTab === 'models' && (
              <ModelSelector 
                activeModel={activeModel}
                onSelectModel={(model) => setActiveModel(model)}
                onProceedToStudio={() => setActiveTab('studio')}
              />
            )}

            {/* STORYBOARD TAB */}
            {activeTab === 'storyboard' && (
              <StoryboardBuilder 
                onRenderSequence={(movieData) => {
                  if (movieData.prompt) {
                    setPrompt(movieData.prompt);
                  } else if (Array.isArray(movieData) && movieData[0]) {
                    setPrompt(movieData[0].prompt);
                  }
                  if (movieData.duration) {
                    setDuration(movieData.duration);
                  }
                  if (movieData.characterAnchor) {
                    setCharacterAnchor(movieData.characterAnchor);
                  }
                  handleStartGeneration();
                }}
              />
            )}

            {/* GALLERY TAB */}
            {activeTab === 'gallery' && (
              <ShowcaseGallery 
                onSelectShowcaseItem={handleSelectShowcaseItem}
              />
            )}
          </>
        )}

      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '20px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-dim)', position: 'relative', zIndex: 2 }}>
        <p>🎬 AI Video Maker — Just type what you want to see, and watch it come to life! Works with cartoons, anime, movies, nature, and any idea you can describe.</p>
      </footer>

      {/* API Key Modal */}
      <ApiSettingsModal 
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
        hfModel={hfModel}
        setHfModel={setHfModel}
      />

    </div>
  );
}
