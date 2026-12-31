// Sound and screen, both optional.
let audio, wake;
export const beep = (f = 660, len = 0.14) => {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.frequency.value = f;
    g.gain.setValueAtTime(0.18, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + len);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + len);
  } catch {
    /* sound is optional */
  }
};
export const keepAwake = async () => {
  try {
    wake = await navigator.wakeLock?.request('screen');
  } catch {
    /* optional */
  }
};
export const letSleep = () => {
  wake?.release?.();
  wake = null;
};
