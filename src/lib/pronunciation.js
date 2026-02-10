/**
 * Pronunciation Service Module
 * 
 * Provides text-to-speech functionality using the Web Speech API.
 * Falls back gracefully when the API is unavailable.
 */

/**
 * Language code mapping for Web Speech API
 * Maps internal language IDs to BCP 47 language tags
 * @type {Record<string, string>}
 */
const langMap = {
    'russian': 'ru',
    'japanese': 'ja',
    'korean': 'ko',
    'arabic': 'ar',
    'thai': 'th',
    'greek': 'el',
    'armenian': 'hy',
    'georgian': 'ka',
    'bopomofo': 'zh',
};

/**
 * Cache of available voices
 * @type {SpeechSynthesisVoice[]|null}
 */
let cachedVoices = null;

/**
 * Initialize speech synthesis and load available voices
 * @returns {Promise<SpeechSynthesisVoice[]>}
 */
export async function initializeSpeechSynthesis() {
    if (!isAvailable()) {
        throw new Error('Web Speech API not supported in this browser');
    }

    if (cachedVoices) {
        return cachedVoices;
    }

    return new Promise((resolve) => {
        const voices = window.speechSynthesis.getVoices();
        
        if (voices.length > 0) {
            cachedVoices = voices;
            resolve(voices);
        } else {
            // Wait for voices to load
            const handleVoicesChanged = () => {
                cachedVoices = window.speechSynthesis.getVoices();
                window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
                resolve(cachedVoices);
            };
            window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
        }
    });
}

/**
 * Check if Web Speech API is available
 * @returns {boolean}
 */
export function isAvailable() {
    return typeof window !== 'undefined' && 
           window.speechSynthesis !== undefined;
}

/**
 * Get available voices for a specific language
 * @param {string} langCode - BCP 47 language code (e.g., 'ru', 'ja')
 * @returns {SpeechSynthesisVoice[]}
 */
export function getVoicesForLanguage(langCode) {
    if (!cachedVoices) {
        console.warn('Voices not initialized. Call initializeSpeechSynthesis() first.');
        return [];
    }

    return cachedVoices.filter(voice => 
        voice.lang.startsWith(langCode)
    );
}

/**
 * Play pronunciation using Web Speech API
 * @param {string} text - Text to speak (romanization or word)
 * @param {Object} options - Options for speech synthesis
 * @param {string} [options.lang] - Language code (e.g., 'russian', 'japanese')
 * @param {string} [options.pronunciation] - Pronounceable text to speak instead of text (for typing-optimized romanizations)
 * @param {number} [options.rate] - Speech rate (0.1 to 10, default: 1.0)
 * @param {number} [options.pitch] - Speech pitch (0 to 2, default: 1.0)
 * @param {number} [options.volume] - Speech volume (0 to 1, default: 1.0)
 * @returns {Promise<void>}
 * @throws {Error} If pronunciation fails or Web Speech API is unavailable
 */
export function pronounce(text, options = {}) {
    return new Promise((resolve, reject) => {
        if (!isAvailable()) {
            reject(new Error('Web Speech API not supported'));
            return;
        }

        if (!text || typeof text !== 'string') {
            reject(new Error('Invalid text provided'));
            return;
        }

        // Priority: pronunciation > text (roman) > char fallback
        const textToSpeak = options.pronunciation || text;
        
        if (!textToSpeak || typeof textToSpeak !== 'string') {
            reject(new Error('Invalid pronunciation text provided'));
            return;
        }

        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        
        // Set language
        const langId = options.lang || 'en';
        const bcp47Lang = langMap[langId] || langId;
        utterance.lang = bcp47Lang;

        // Set speech parameters
        utterance.rate = options.rate ?? 1.0;
        utterance.pitch = options.pitch ?? 1.0;
        utterance.volume = options.volume ?? 1.0;

        // Try to find a native voice for the language
        const voices = getVoicesForLanguage(bcp47Lang);
        if (voices.length > 0) {
            // Prefer native voices (non-local service)
            const nativeVoice = voices.find(v => !v.localService) || voices[0];
            utterance.voice = nativeVoice;
        }

        // Event handlers
        utterance.onend = () => {
            resolve();
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event.error);
            reject(new Error(`Speech synthesis failed: ${event.error}`));
        };

        // Cancel any ongoing speech before starting new one
        window.speechSynthesis.cancel();
        
        // Start speaking
        window.speechSynthesis.speak(utterance);
    });
}

/**
 * Stop any ongoing speech synthesis
 */
export function stop() {
    if (isAvailable()) {
        window.speechSynthesis.cancel();
    }
}

/**
 * Check if speech is currently playing
 * @returns {boolean}
 */
export function isSpeaking() {
    return isAvailable() && window.speechSynthesis.speaking;
}

/**
 * Get the best available voice for a language
 * @param {string} langCode - BCP 47 language code
 * @returns {SpeechSynthesisVoice|null}
 */
export function getBestVoice(langCode) {
    const voices = getVoicesForLanguage(langCode);
    if (voices.length === 0) return null;
    
    // Prefer non-local (cloud) voices as they're usually higher quality
    return voices.find(v => !v.localService) || voices[0];
}