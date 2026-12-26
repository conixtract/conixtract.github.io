/* Spanish pronunciation through the browser's built-in speech output.
   Which voices exist depends on the device. */
const synth = window.speechSynthesis;
const langOf = (voice) => voice.lang.replace('_', '-').toLowerCase();

function findVoice() {
  const voices = synth.getVoices().filter((v) => langOf(v).startsWith('es'));
  return voices.find((v) => langOf(v) === 'es-es') ?? voices[0];
}

/* Some browsers only load the voice list after the first request for it. */
synth?.getVoices();

/* False if the device cannot read Spanish aloud. An empty voice list means "not known yet". */
export function canListen() {
  if (!synth) return false;
  const voices = synth.getVoices();
  return voices.length === 0 || voices.some((v) => langOf(v).startsWith('es'));
}

/* Speaks the text. Returns an error message, or null if it was started. */
export function speak(text) {
  if (!synth) return 'This browser has no speech output.';
  const voice = findVoice();
  if (!voice && synth.getVoices().length > 0) {
    return 'No Spanish voice is installed on this device. You can add one in its text-to-speech settings.';
  }
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.85;
  synth.speak(utterance);
  return null;
}
