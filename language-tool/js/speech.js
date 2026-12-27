/* Spanish pronunciation through the browser's built-in speech output.
   Which voices exist depends on the device. */
const synth = window.speechSynthesis;
const langOf = (voice) => voice.lang.replace('_', '-').toLowerCase();

/* Latin American voices first. A voice from Spain is still better than none. */
const PREFERRED = ['es-mx', 'es-us', 'es-419', 'es-co', 'es-ar', 'es-cl', 'es-pe', 'es-ve', 'es-cu'];

function findVoice() {
  const voices = synth.getVoices().filter((v) => langOf(v).startsWith('es'));
  const rank = (voice) => {
    const index = PREFERRED.indexOf(langOf(voice));
    if (index >= 0) return index;
    return langOf(voice) === 'es-es' || langOf(voice) === 'es' ? PREFERRED.length + 1 : PREFERRED.length;
  };
  return voices.sort((a, b) => rank(a) - rank(b))[0];
}

/* Some browsers only load the voice list after the first request for it. */
synth?.getVoices();

/* False if the device cannot read Spanish aloud. An empty voice list means "not known yet". */
export function canListen() {
  if (!synth) return false;
  const voices = synth.getVoices();
  return voices.length === 0 || voices.some((v) => langOf(v).startsWith('es'));
}

/* Speaks several texts one after the other. Returns an error message or null. */
export function speakAll(texts) {
  const problem = speak(texts[0]);
  if (problem) return problem;
  const voice = findVoice();
  for (const text of texts.slice(1)) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice ? voice.lang.replace('_', '-') : 'es-MX';
    if (voice) utterance.voice = voice;
    utterance.rate = 0.85;
    synth.speak(utterance); // queued behind the ones before
  }
  return null;
}
export const stopSpeaking = () => synth?.cancel();

/* Speaks the text. Returns an error message, or null if it was started. */
export function speak(text) {
  if (!synth) return 'This browser has no speech output.';
  const voice = findVoice();
  if (!voice && synth.getVoices().length > 0) {
    return 'No Spanish voice is installed on this device. You can add one in its text-to-speech settings.';
  }
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice ? voice.lang.replace('_', '-') : 'es-MX';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.85;
  synth.speak(utterance);
  return null;
}
