export const AI_MODELS = [
  {
    id: 'sora-v2-pro',
    name: 'Max Quality (Best!)',
    provider: 'OpenAI Sora v2',
    badge: '🏆 Best for any video',
    featured: true,
    rating: 9.9,
    maxResolution: '4K Ultra HD',
    maxDuration: 'Up to 1000 seconds',
    fpsOptions: [24, 30, 60],
    renderingSpeed: 'High quality',
    physicsRating: 9.9,
    temporalConsistency: 9.9,
    promptAdherence: 9.9,
    cameraControl: 'Full camera movement',
    tags: ['Best Quality', 'Realistic', 'Any Style', 'Cartoons', 'Movies'],
    description: 'The most powerful AI video engine. Works great with any prompt — cartoons, movies, anime, nature, fantasy. Highest quality output every time.',
    recommendedFor: 'Perfect for anyone who wants the best possible video from their description',
    color: '#8b5cf6'
  },
  {
    id: 'runway-gen3-alpha',
    name: 'Cinematic Movie Style',
    provider: 'RunwayML Gen-3',
    badge: '🎬 Best for movie-like videos',
    featured: true,
    rating: 9.8,
    maxResolution: '4K Cinema',
    maxDuration: 'Up to 1000 seconds',
    fpsOptions: [24, 30, 60],
    renderingSpeed: 'Fast',
    physicsRating: 9.6,
    temporalConsistency: 9.8,
    promptAdherence: 9.7,
    cameraControl: 'Professional camera moves',
    tags: ['Movie Style', 'Cinematic', 'Dramatic', 'Stunning'],
    description: 'Makes your video look like a Hollywood movie. Great for dramatic scenes, action, and beautiful cinematic shots.',
    recommendedFor: 'Ideal for dramatic stories, action scenes, and movie-like content',
    color: '#06b6d4'
  },
  {
    id: 'luma-dream-machine',
    name: 'Fast & Fun',
    provider: 'Luma Dream Machine 2.0',
    badge: '⚡ Quickest results',
    featured: false,
    rating: 9.6,
    maxResolution: '4K',
    maxDuration: 'Up to 1000 seconds',
    fpsOptions: [24, 30, 60],
    renderingSpeed: 'Very fast',
    physicsRating: 9.4,
    temporalConsistency: 9.6,
    promptAdherence: 9.6,
    cameraControl: 'Smooth movement',
    tags: ['Fast', 'Fun', 'Creative', 'Great for experiments'],
    description: 'Generates videos quickly while still looking amazing. Perfect when you want to try lots of ideas fast.',
    recommendedFor: 'Try different ideas quickly before making your final video',
    color: '#ec4899'
  },
  {
    id: 'hunyuan-video',
    name: 'Anime & Cartoon Master',
    provider: 'HunyuanVideo',
    badge: '✨ Best for cartoons & anime',
    featured: true,
    rating: 9.7,
    maxResolution: '4K + 120fps slow-mo',
    maxDuration: 'Up to 1000 seconds',
    fpsOptions: [24, 30, 60, 120],
    renderingSpeed: 'Medium',
    physicsRating: 9.5,
    temporalConsistency: 9.7,
    promptAdherence: 9.8,
    cameraControl: 'Full 3D movement',
    tags: ['Anime', 'Cartoon', 'Animation', 'Story'],
    description: 'Specializes in cartoon and anime-style videos. Ask for Tom & Jerry style, Dragon Ball Z, Ghibli movies, or any animated look and it will nail it.',
    recommendedFor: 'Cartoon movies, anime stories, animated shorts, Tom & Jerry style',
    color: '#3b82f6'
  },
  {
    id: 'kling-ai-1-5',
    name: 'Nature & Realistic Scenes',
    provider: 'Kling AI 1.5',
    badge: '🌊 Best for nature & realism',
    featured: false,
    rating: 9.5,
    maxResolution: '1080p 60fps',
    maxDuration: 'Up to 1000 seconds',
    fpsOptions: [24, 30, 60],
    renderingSpeed: 'Standard',
    physicsRating: 9.3,
    temporalConsistency: 9.5,
    promptAdherence: 9.4,
    cameraControl: 'Pan/Tilt/Zoom',
    tags: ['Nature', 'Water', 'Fire', 'Realistic movement'],
    description: 'Excellent at realistic movement — water, fire, hair, animals. Best choice when you want things to look and move as they would in real life.',
    recommendedFor: 'Nature documentaries, realistic character movement, water and fire scenes',
    color: '#10b981'
  }
];

export const STYLE_PRESETS = [
  {
    id: 'cartoon-tomandjerry',
    name: '🐱 Tom & Jerry Cartoon',
    icon: '🐱',
    promptAddon: 'classic 2D hand-drawn cartoon animation style like Tom and Jerry, Warner Bros Looney Tunes, flat bold outlines, bright saturated colors, exaggerated slapstick expressions, smooth 2D animation, cartoon physics, funny action poses',
    previewGradient: 'linear-gradient(135deg, #f59e0b, #ef4444)'
  },
  {
    id: 'anime-ghibli',
    name: '✨ Anime (Ghibli Style)',
    icon: '✨',
    promptAddon: 'Studio Ghibli anime movie style, hand-drawn animation, painterly backgrounds, vibrant magical atmosphere, beautiful anime character design, smooth fluid animation, emotional storytelling, Miyazaki aesthetic',
    previewGradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)'
  },
  {
    id: 'anime-action',
    name: '⚡ Action Anime (Dragon Ball)',
    icon: '⚡',
    promptAddon: 'action anime style like Dragon Ball Z, Naruto, or One Piece, dynamic fighting poses, speed lines, energy blasts, dramatic lighting, vibrant anime coloring, cinematic anime animation',
    previewGradient: 'linear-gradient(135deg, #f97316, #eab308)'
  },
  {
    id: 'pixar-3d',
    name: '🎠 Pixar/Disney 3D Movie',
    icon: '🎠',
    promptAddon: 'Pixar and Disney 3D animated movie style, warm expressive characters, rich textures, cinematic lighting, heartwarming family animation, high quality 3D render like Toy Story or Moana',
    previewGradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)'
  },
  {
    id: 'cinematic-cyberpunk',
    name: '⚡ Neon Cyberpunk City',
    icon: '🌃',
    promptAddon: 'neon-lit cyberpunk city at night, rain-slicked streets, vivid pink and teal reflections, cinematic lighting, 4K ultra detail',
    previewGradient: 'linear-gradient(135deg, #06b6d4, #7c3aed)'
  },
  {
    id: 'photoreal-documentary',
    name: '📷 Real Life / Documentary',
    icon: '🌍',
    promptAddon: 'photorealistic, like a real documentary, natural lighting, 4K resolution, sharp focus, real world',
    previewGradient: 'linear-gradient(135deg, #f59e0b, #10b981)'
  },
  {
    id: 'surreal-fantasy',
    name: '🔮 Magic & Fantasy',
    icon: '🔮',
    promptAddon: 'magical fantasy world, glowing particles, epic fantasy aesthetic, majestic lighting, dragons, magic spells, enchanted world',
    previewGradient: 'linear-gradient(135deg, #4c1d95, #ec4899)'
  },
  {
    id: 'vintage-35mm',
    name: '🎞️ Retro / Old Film Look',
    icon: '🎞️',
    promptAddon: 'vintage retro look, warm nostalgic colors, film grain, like an old 1970s movie, cinematic storytelling',
    previewGradient: 'linear-gradient(135deg, #d97706, #991b1b)'
  }
];

export const CAMERA_PRESETS = [
  { id: 'orbit-360', name: '🔄 Spin Around Subject', description: 'Camera slowly rotates around what you described' },
  { id: 'dolly-zoom', name: '🎥 Dramatic Zoom', description: 'Epic zoom effect like a movie reveal' },
  { id: 'fpv-flythrough', name: '✈️ Flying Through', description: 'Camera flies through the scene like a bird' },
  { id: 'pan-tilt-up', name: '⬆️ Pan & Rise Up', description: 'Camera moves sideways then tilts upward to show scale' },
  { id: 'static-dynamic-zoom', name: '🎯 Slow Zoom In', description: 'Slow, cinematic zoom onto the main subject' }
];

export const ASPECT_RATIOS = [
  { id: '16:9', label: '📺 Widescreen (YouTube/TV)', icon: '🖥️', width: 3840, height: 2160, usage: 'YouTube, Movies, TV' },
  { id: '9:16', label: '📱 Vertical (TikTok/Reels)', icon: '📱', width: 2160, height: 3840, usage: 'TikTok, Reels, Shorts' },
  { id: '1:1', label: '⬛ Square (Instagram)', icon: '⬛', width: 2160, height: 2160, usage: 'Instagram Feed, Ads' },
  { id: '21:9', label: '🎬 Ultra-Wide Cinema', icon: '🎞️', width: 5120, height: 2160, usage: 'Anamorphic Widescreen' }
];
