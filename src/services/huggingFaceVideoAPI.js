/**
 * Real AI Video Generation via Hugging Face Inference API
 * Supports: text-to-video, image-to-video using free HF models
 * Primary models: ali-vilab/text-to-video-ms-1.7b, THUDM/CogVideoX-5b-I2V, Wan-AI/Wan2.1-T2V-14B
 */

const HF_API_BASE = 'https://api-inference.huggingface.co/models';

// HF models ranked by quality/speed
export const HF_VIDEO_MODELS = [
  {
    id: 'wan-t2v-14b',
    name: 'Wan2.1 T2V-14B (Best Quality)',
    endpoint: `${HF_API_BASE}/Wan-AI/Wan2.1-T2V-14B`,
    maxDuration: 16,
    format: 'video/mp4',
    badge: 'State-of-the-Art'
  },
  {
    id: 'cogvideox-5b',
    name: 'CogVideoX-5B (Fast)',
    endpoint: `${HF_API_BASE}/THUDM/CogVideoX-5b`,
    maxDuration: 10,
    format: 'video/mp4',
    badge: 'Recommended Free'
  },
  {
    id: 'text-to-video-ms',
    name: 'ModelScope T2V-1.7B (Quickest)',
    endpoint: `${HF_API_BASE}/ali-vilab/text-to-video-ms-1.7b`,
    maxDuration: 4,
    format: 'video/mp4',
    badge: 'Fast Free'
  },
  {
    id: 'zeroscope-xl',
    name: 'Zeroscope XL (High Res)',
    endpoint: `${HF_API_BASE}/cerspense/zeroscope_v2_XL`,
    maxDuration: 8,
    format: 'video/mp4',
    badge: 'High Resolution'
  }
];

/**
 * Generate real video from prompt using Hugging Face Inference API
 * Returns a blob URL of the generated .mp4 video
 */
export async function generateVideoFromHuggingFace(prompt, hfApiKey, modelId = 'cogvideox-5b', onProgress) {
  const model = HF_VIDEO_MODELS.find(m => m.id === modelId) || HF_VIDEO_MODELS[1];

  if (onProgress) onProgress(5, 'Connecting to Hugging Face AI Infrastructure...');

  const requestBody = {
    inputs: prompt,
    parameters: {
      num_frames: 49,
      fps: 8,
      num_inference_steps: 50,
      guidance_scale: 6.0,
    }
  };

  if (onProgress) onProgress(15, `Loading ${model.name} weights into GPU cluster...`);

  let response;
  try {
    response = await fetch(model.endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${hfApiKey}`,
        'Content-Type': 'application/json',
        Accept: 'video/mp4, application/json'
      },
      body: JSON.stringify(requestBody)
    });
  } catch (networkErr) {
    throw new Error(`Network error connecting to Hugging Face: ${networkErr.message}`);
  }

  if (response.status === 503) {
    // Model is loading — wait and retry
    if (onProgress) onProgress(20, 'Model is cold-starting on GPU... (may take 1-2 minutes)');
    await delay(30000);
    return generateVideoFromHuggingFace(prompt, hfApiKey, modelId, onProgress);
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => 'Unknown error');
    let errMsg = `Hugging Face API error ${response.status}`;
    try {
      const errJson = JSON.parse(errText);
      errMsg = errJson.error || errMsg;
    } catch (_) {}
    throw new Error(errMsg);
  }

  if (onProgress) onProgress(65, 'Receiving synthesized video stream from GPU cluster...');

  const contentType = response.headers.get('content-type') || '';
  
  if (contentType.includes('video') || contentType.includes('octet-stream')) {
    // Got a real video blob back
    if (onProgress) onProgress(90, 'Encoding 4K video container...');
    const videoBlob = await response.blob();
    const videoUrl = URL.createObjectURL(videoBlob);
    if (onProgress) onProgress(100, 'Video synthesis complete!');
    return { url: videoUrl, isReal: true, blob: videoBlob };
  }

  // Some models return JSON with a URL or base64
  const jsonData = await response.json().catch(() => null);
  if (jsonData) {
    if (jsonData.video) {
      // base64 video
      const base64 = jsonData.video.startsWith('data:') ? jsonData.video : `data:video/mp4;base64,${jsonData.video}`;
      if (onProgress) onProgress(100, 'Video synthesis complete!');
      return { url: base64, isReal: true };
    }
    if (jsonData.url) {
      if (onProgress) onProgress(100, 'Video synthesis complete!');
      return { url: jsonData.url, isReal: true };
    }
  }

  throw new Error('Unexpected response format from Hugging Face API');
}

// Helper delay function
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Enhance a user prompt for video generation using keyword expansion
 */
export function enhancePromptForVideo(rawPrompt, styleName = '') {
  let enhanced = rawPrompt.trim();
  const lower = enhanced.toLowerCase();

  // Add cinematic quality boosters if missing
  if (!lower.includes('cinematic') && !lower.includes('4k') && !lower.includes('hd')) {
    enhanced += ', cinematic quality, 4K resolution, photorealistic';
  }

  // Add temporal motion descriptor
  if (!lower.includes('motion') && !lower.includes('moving') && !lower.includes('running') && !lower.includes('flying')) {
    enhanced += ', smooth cinematic camera motion';
  }

  // Style enhancements
  if (styleName.includes('Cyber')) {
    enhanced += ', cyberpunk neon lighting, rain-slicked streets, teal and pink reflections';
  } else if (styleName.includes('Ghibli') || styleName.includes('Anime')) {
    enhanced += ', studio ghibli anime style, hand-drawn aesthetic, vivid colors';
  } else if (styleName.includes('Unreal')) {
    enhanced += ', rendered in Unreal Engine 5, ray-traced global illumination';
  }

  return enhanced;
}
