/**
 * AI MOVIE STORY & SCRIPT GENERATOR
 * Generates rich 3D, Cartoon, Anime, and Cinematic Movie Scripts & Stories
 */

export const MOVIE_TEMPLATES = [
  {
    id: 'tom_jerry_chase',
    name: '🐱 Tom & Jerry Slapstick Comedy',
    genre: 'Classic 2D Cartoon',
    stylePreset: 'Tom & Jerry Slapstick Cartoon',
    description: 'A hilarious high-speed chase through a cozy kitchen with banana peels, flying pies, and classic cartoon sound effects.',
    characterAnchor: 'Tom: Gray cat with wide scared eyes & Jerry: Clever brown mouse with a cheeky smile',
    scenes: [
      {
        sceneNumber: 1,
        title: 'The Great Kitchen Heist',
        prompt: 'A clever brown mouse Jerry sneakily grabbing a slice of golden Swiss cheese from a kitchen table, vintage cartoon style, Tom and Jerry animation, bright colors',
        dialogue: 'Narration: "It was a peaceful morning... until Jerry spotted the cheese!"',
        camera: 'Close-Up Tracking Shot',
        duration: 10
      },
      {
        sceneNumber: 2,
        title: 'The Banana Peel Trap',
        prompt: 'A gray cat Tom sprinting at full speed slipping on a yellow banana peel, eyes popping out in cartoon shock, funny slapstick animation, Tom and Jerry style',
        dialogue: 'Tom: "MEOWWW!" (Slips and crashes into a pile of pans!)',
        camera: 'Wide Dynamic Action Pan',
        duration: 15
      },
      {
        sceneNumber: 3,
        title: 'Victory Dance',
        prompt: 'Jerry the mouse celebrating victory on top of the refrigerator eating cheese while Tom sits dizzy with spinning stars around his head, classic 2D cartoon',
        dialogue: 'Narration: "Another day, another victory for Jerry!"',
        camera: 'Medium Hero Shot',
        duration: 10
      }
    ]
  },
  {
    id: 'pixar_toy_adventure',
    name: '🏰 Pixar 3D Toy Kingdom',
    genre: 'Pixar 3D CG Animation',
    stylePreset: 'Pixar 3D Animation',
    description: 'A heartwarming 3D animated adventure of a brave little round toy exploring a magical sunlit garden.',
    characterAnchor: 'Sparky: A cheerful round yellow toy robot with big shiny blue Pixar-style eyes',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Awakening in the Sunlit Room',
        prompt: 'A cute round yellow toy robot Sparky waking up on a wooden desk bathed in golden morning sunlight, Pixar 3D animation style, 8k render, Toy Story aesthetic',
        dialogue: 'Sparky: "Good morning world! Today is adventure day!"',
        camera: 'Slow Push-In Close-Up',
        duration: 15
      },
      {
        sceneNumber: 2,
        title: 'The Great Garden Exploration',
        prompt: 'Sparky the yellow toy robot wandering through giant green grass blades and glowing colorful flowers, photorealistic Pixar 3D animation, subsurface scattering',
        dialogue: 'Narration: "To a tiny toy, the backyard garden is an infinite wilderness of wonder."',
        camera: 'Low-Angle Ground Fly-Through',
        duration: 20
      },
      {
        sceneNumber: 3,
        title: 'Meeting the Friendly Butterfly',
        prompt: 'Sparky high-fiving a giant glowing iridescent butterfly in the meadow, happy expression, volumetric sunbeams, Pixar Disney 3D movie quality',
        dialogue: 'Sparky: "High five, buddy!"',
        camera: 'Orbiting 360 Hero Shot',
        duration: 15
      }
    ]
  },
  {
    id: 'ghibli_spirit_forest',
    name: '🍃 Ghibli Forest Spirit',
    genre: 'Studio Ghibli Anime',
    stylePreset: 'Studio Ghibli Anime',
    description: 'A serene Ghibli-inspired story of a young explorer discovering ancient forest spirits under a giant ancient camphor tree.',
    characterAnchor: 'Kiki: Young girl in dark blue dress & Totoro-spirit: Gentle moss-green forest guardian',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Path of the Sunlit Meadow',
        prompt: 'A young anime girl walking down a dirt path surrounded by lush green hills under painterly blue skies with cumulus clouds, Studio Ghibli anime movie style',
        dialogue: 'Girl: "The wind carries whispers of the forest..."',
        camera: 'Wide Panoramic Dolly',
        duration: 15
      },
      {
        sceneNumber: 2,
        title: 'Meeting the Forest Guardian',
        prompt: 'A giant gentle mossy forest spirit sitting beneath an ancient giant tree surrounded by floating glowing soot sprites, painterly Ghibli animation, sunbeams',
        dialogue: 'Spirit: "*Gentle deep rumble*"',
        camera: 'Medium Low-Angle Reveal',
        duration: 25
      },
      {
        sceneNumber: 3,
        title: 'Flight of the Dandelions',
        prompt: 'The girl and spirit soaring high over emerald green valleys on a gust of golden dandelion seeds, majestic Studio Ghibli cinematic animation',
        dialogue: 'Girl: "We can fly!"',
        camera: 'High Altitude Aerial Crane',
        duration: 20
      }
    ]
  },
  {
    id: 'shonen_ki_battle',
    name: '⚡ Shonen Super Saiyan Battle',
    genre: 'Action Shonen Anime',
    stylePreset: 'Shonen Action Anime',
    description: 'An epic high-octane anime battle featuring super saiyan energy blasts, speed lines, and shattering ground.',
    characterAnchor: 'Ren: Spiky golden-haired warrior with glowing cyan eyes & Black Gi',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Powering Up',
        prompt: 'Spiky golden-haired anime warrior Ren powering up a fiery golden energy aura, ground shattering under his feet, speed lines, Dragon Ball Z anime battle',
        dialogue: 'Ren: "THIS ISN\'T EVEN MY FINAL FORM! HAAAAAAAA!"',
        camera: 'Low-Angle Shake Tilt',
        duration: 15
      },
      {
        sceneNumber: 2,
        title: 'The Energy Blast Clash',
        prompt: 'Ren firing a giant blue energy beam Kamehameha colliding with a dark purple void blast in mid-air, dramatic manga speed lines, intense anime action',
        dialogue: 'Ren: "KAMEHAMEHA!"',
        camera: 'Fast Tracking Zoom',
        duration: 20
      },
      {
        sceneNumber: 3,
        title: 'The Ultimate Victory',
        prompt: 'Ren standing victorious on top of a cliff surrounded by floating glowing ki particles, golden hair flowing in wind, epic sunset anime backdrop',
        dialogue: 'Ren: "The universe is safe once more."',
        camera: 'Hero Slow Pan',
        duration: 15
      }
    ]
  },
  {
    id: 'cyberpunk_detective_noir',
    name: '🕵️ Cyberpunk Neon Detective',
    genre: 'Cyberpunk Sci-Fi Noir',
    stylePreset: 'Cyberpunk Neon',
    description: 'A neon-drenched cyberpunk mystery following a cybernetic detective through rain-slicked Tokyo streets.',
    characterAnchor: 'Detective Roy: Cybernetic investigator in dark trenchcoat with glowing blue optic eye',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Rain on Neon Alley',
        prompt: 'Cybernetic detective in dark trenchcoat walking down rain-slicked neon street in futuristic Tokyo at night, glowing pink reflections, Blade Runner photorealistic',
        dialogue: 'Detective Roy: "Rain in Neo-Tokyo never washes away the secrets..."',
        camera: 'FPV Speed Drone Follow',
        duration: 20
      },
      {
        sceneNumber: 2,
        title: 'The Hologram Clue',
        prompt: 'Detective scanning a floating cyan holographic crime scene map on a skyscraper rooftop, volumetric smog, neon billboards in background, photorealistic 8k',
        dialogue: 'Detective Roy: "Found it. The Nexus key."',
        camera: 'Over-The-Shoulder Close-Up',
        duration: 20
      }
    ]
  }
];

export function generateCustomScript(promptText) {
  const lower = promptText.toLowerCase();
  
  // Detect matching template
  if (lower.includes('tom') || lower.includes('jerry') || lower.includes('cat') || lower.includes('mouse') || lower.includes('slapstick')) {
    return MOVIE_TEMPLATES[0];
  }
  if (lower.includes('pixar') || lower.includes('toy') || lower.includes('3d') || lower.includes('disney')) {
    return MOVIE_TEMPLATES[1];
  }
  if (lower.includes('ghibli') || lower.includes('totoro') || lower.includes('anime girl') || lower.includes('spirit')) {
    return MOVIE_TEMPLATES[2];
  }
  if (lower.includes('fight') || lower.includes('dragon ball') || lower.includes('battle') || lower.includes('ninja')) {
    return MOVIE_TEMPLATES[3];
  }
  if (lower.includes('cyberpunk') || lower.includes('neon') || lower.includes('detective') || lower.includes('sci-fi')) {
    return MOVIE_TEMPLATES[4];
  }

  // Fallback procedural custom script
  return {
    id: `custom_${Date.now()}`,
    name: `🎬 Custom Movie: ${promptText.substring(0, 30)}...`,
    genre: 'Cinematic Movie',
    stylePreset: 'Cinematic Movie',
    description: `A custom movie script generated from: "${promptText}"`,
    characterAnchor: 'Main Character: Hero in cinematic outfit with photorealistic features',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Scene 1: The Beginning',
        prompt: `${promptText}, cinematic opening scene, volumetric lighting, photorealistic 8k resolution`,
        dialogue: `Narration: "Every legend has a beginning..."`,
        camera: 'Cinematic Establishing Shot',
        duration: 15
      },
      {
        sceneNumber: 2,
        title: 'Scene 2: The Climax',
        prompt: `${promptText}, intense action climax, dynamic camera motion, master color grade, highly detailed`,
        dialogue: `Hero: "This is our moment!"`,
        camera: 'Fast Tracking Action Shot',
        duration: 20
      },
      {
        sceneNumber: 3,
        title: 'Scene 3: The Finale',
        prompt: `${promptText}, epic resolution, golden hour lighting, cinematic masterpiece`,
        dialogue: `Narration: "And so, a new chapter begins."`,
        camera: 'Slow Crane Out Hero Shot',
        duration: 15
      }
    ]
  };
}
