/**
 * AI VIDEO MAKER — VOICEOVER SYSTEM
 * Multi-language narration using Web Speech API
 * 20+ languages supported with rich scene descriptions
 */

// ─── SUPPORTED LANGUAGES ──────────────────────────────────────────────────────
export const VOICEOVER_LANGUAGES = [
  { code: 'en-US', label: '🇺🇸 English (US)', name: 'English' },
  { code: 'en-GB', label: '🇬🇧 English (UK)', name: 'English UK' },
  { code: 'hi-IN', label: '🇮🇳 हिन्दी (Hindi)', name: 'Hindi' },
  { code: 'es-ES', label: '🇪🇸 Español (Spanish)', name: 'Spanish' },
  { code: 'fr-FR', label: '🇫🇷 Français (French)', name: 'French' },
  { code: 'de-DE', label: '🇩🇪 Deutsch (German)', name: 'German' },
  { code: 'ja-JP', label: '🇯🇵 日本語 (Japanese)', name: 'Japanese' },
  { code: 'ko-KR', label: '🇰🇷 한국어 (Korean)', name: 'Korean' },
  { code: 'zh-CN', label: '🇨🇳 中文 (Chinese)', name: 'Chinese' },
  { code: 'ar-SA', label: '🇸🇦 العربية (Arabic)', name: 'Arabic' },
  { code: 'pt-BR', label: '🇧🇷 Português (Portuguese)', name: 'Portuguese' },
  { code: 'ru-RU', label: '🇷🇺 Русский (Russian)', name: 'Russian' },
  { code: 'it-IT', label: '🇮🇹 Italiano (Italian)', name: 'Italian' },
  { code: 'nl-NL', label: '🇳🇱 Nederlands (Dutch)', name: 'Dutch' },
  { code: 'tr-TR', label: '🇹🇷 Türkçe (Turkish)', name: 'Turkish' },
  { code: 'pl-PL', label: '🇵🇱 Polski (Polish)', name: 'Polish' },
  { code: 'sv-SE', label: '🇸🇪 Svenska (Swedish)', name: 'Swedish' },
  { code: 'id-ID', label: '🇮🇩 Bahasa (Indonesian)', name: 'Indonesian' },
  { code: 'th-TH', label: '🇹🇭 ภาษาไทย (Thai)', name: 'Thai' },
  { code: 'uk-UA', label: '🇺🇦 Українська (Ukrainian)', name: 'Ukrainian' },
];

// ─── INTRO PHRASES BY LANGUAGE ────────────────────────────────────────────────
const INTRO_PHRASES = {
  'en-US': 'Welcome to this AI-generated video.',
  'en-GB': 'Welcome to this AI-generated video.',
  'hi-IN': 'इस AI-निर्मित वीडियो में आपका स्वागत है।',
  'es-ES': 'Bienvenido a este vídeo generado por inteligencia artificial.',
  'fr-FR': 'Bienvenue dans cette vidéo générée par IA.',
  'de-DE': 'Willkommen in diesem KI-generierten Video.',
  'ja-JP': 'このAI生成ビデオへようこそ。',
  'ko-KR': 'AI 생성 동영상에 오신 것을 환영합니다.',
  'zh-CN': '欢迎观看这段AI生成的视频。',
  'ar-SA': 'مرحباً بكم في هذا الفيديو الذي أنشأه الذكاء الاصطناعي.',
  'pt-BR': 'Bem-vindo a este vídeo gerado por inteligência artificial.',
  'ru-RU': 'Добро пожаловать в это видео, созданное ИИ.',
  'it-IT': 'Benvenuto in questo video generato dall\'intelligenza artificiale.',
  'nl-NL': 'Welkom bij deze door AI gegenereerde video.',
  'tr-TR': 'Yapay zeka tarafından oluşturulan bu videoya hoş geldiniz.',
  'pl-PL': 'Witamy w tym filmie wygenerowanym przez AI.',
  'sv-SE': 'Välkommen till den här AI-genererade videon.',
  'id-ID': 'Selamat datang di video yang dihasilkan AI ini.',
  'th-TH': 'ยินดีต้อนรับสู่วิดีโอที่สร้างโดย AI นี้',
  'uk-UA': 'Ласкаво просимо до цього відео, створеного штучним інтелектом.',
};

// ─── OUTRO PHRASES BY LANGUAGE ────────────────────────────────────────────────
const OUTRO_PHRASES = {
  'en-US': 'Thank you for watching.',
  'en-GB': 'Thank you for watching.',
  'hi-IN': 'देखने के लिए धन्यवाद।',
  'es-ES': 'Gracias por ver este vídeo.',
  'fr-FR': 'Merci d\'avoir regardé cette vidéo.',
  'de-DE': 'Vielen Dank für das Ansehen.',
  'ja-JP': 'ご視聴ありがとうございました。',
  'ko-KR': '시청해 주셔서 감사합니다.',
  'zh-CN': '感谢您的观看。',
  'ar-SA': 'شكراً لمشاهدتك.',
  'pt-BR': 'Obrigado por assistir.',
  'ru-RU': 'Спасибо за просмотр.',
  'it-IT': 'Grazie per aver guardato.',
  'nl-NL': 'Bedankt voor het kijken.',
  'tr-TR': 'İzlediğiniz için teşekkürler.',
  'pl-PL': 'Dziękuję za oglądanie.',
  'sv-SE': 'Tack för att du tittade.',
  'id-ID': 'Terima kasih sudah menonton.',
  'th-TH': 'ขอบคุณที่รับชม',
  'uk-UA': 'Дякуємо за перегляд.',
};

// ─── MAIN NARRATOR FUNCTION ────────────────────────────────────────────────────

/**
 * Speak narration in the selected language
 * @param {string} prompt - The video prompt
 * @param {string} langCode - BCP-47 language code
 * @param {string} modelName - AI model name
 * @param {function} onStart - Called when speech starts
 * @param {function} onEnd - Called when speech ends
 */
export function speakNarration(prompt, langCode = 'en-US', modelName = 'AI Studio', onStart, onEnd) {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported');
    return;
  }

  window.speechSynthesis.cancel();

  const intro = INTRO_PHRASES[langCode] || INTRO_PHRASES['en-US'];
  const outro = OUTRO_PHRASES[langCode] || OUTRO_PHRASES['en-US'];

  // Build narration text
  // For non-English languages, we provide a translated prefix + the original prompt in English
  let narratedText;
  if (langCode.startsWith('en')) {
    narratedText = `${intro} ${prompt}. ${outro}`;
  } else {
    // For other languages: intro in target language, then English prompt, then outro in target language
    narratedText = `${intro} ${prompt}. ${outro}`;
  }

  // Split into sentences for better chunking
  const sentences = narratedText.split(/(?<=[.!?])\s+/).filter(Boolean);

  let i = 0;
  const speakNext = () => {
    if (i >= sentences.length) {
      if (onEnd) onEnd();
      return;
    }
    const utt = buildUtterance(sentences[i], langCode);
    utt.onstart = i === 0 ? onStart : undefined;
    utt.onend = () => {
      i++;
      speakNext();
    };
    utt.onerror = () => {
      i++;
      speakNext();
    };
    window.speechSynthesis.speak(utt);
    i++;
  };

  // Wait for voices to load
  const doSpeak = () => {
    const utterance = buildUtterance(narratedText, langCode);
    utterance.onstart = onStart;
    utterance.onend = onEnd;
    window.speechSynthesis.speak(utterance);
  };

  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) {
    window.speechSynthesis.onvoiceschanged = doSpeak;
  } else {
    doSpeak();
  }
}

/**
 * Build a SpeechSynthesisUtterance for a given lang code
 */
function buildUtterance(text, langCode) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langCode;
  utterance.rate = langCode.startsWith('zh') || langCode.startsWith('ja') ? 0.85 : 0.9;
  utterance.pitch = 1.0;
  utterance.volume = 0.9;

  const voices = window.speechSynthesis.getVoices();

  // Try to pick the best matching voice for the language
  const exactMatch = voices.find(v => v.lang === langCode);
  const partialMatch = voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
  const preferredEnglish = voices.find(v =>
    v.name.includes('Daniel') || v.name.includes('Samantha') ||
    v.name.includes('Google') || v.name.includes('Natural')
  );

  utterance.voice = exactMatch || partialMatch || preferredEnglish || null;

  return utterance;
}

/**
 * Stop any ongoing narration
 */
export function stopNarration() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Get list of available voices for a language code
 */
export function getAvailableVoices(langCode) {
  if (!('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  const lang = langCode.split('-')[0];
  return voices.filter(v => v.lang.startsWith(lang));
}

/**
 * Check if Web Speech API is supported
 */
export function isSpeechSupported() {
  return 'speechSynthesis' in window;
}

// Legacy export for backward compatibility
export function speakNarratorScript(text) {
  speakNarration(text, 'en-US', 'AI Studio');
}
