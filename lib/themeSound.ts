import type { Theme } from "./ink-bleed/types";

let audio: AudioContext | undefined;

// Browsers require a gesture before scroll-driven effects can play.
export function enableWebAudio() {
  if (!window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") void audio.resume().catch(() => {});
  } catch { /* Audio is optional. */ }
}

let lastThrow = -1;
export function playWebThrow() {
  if (audio?.state !== "running" || document.hidden) return;
  const now = audio.currentTime;
  if (now - lastThrow < .14) return;
  lastThrow = now;

  // A brief pressure burst followed by a descending, filtered silk hiss.
  const clip = audio.createBuffer(1, Math.ceil(audio.sampleRate * .24), audio.sampleRate);
  const samples = clip.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  noise.buffer = clip;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 2.8;
  filter.frequency.setValueAtTime(850, now);
  filter.frequency.exponentialRampToValueAtTime(5700, now + .032);
  filter.frequency.exponentialRampToValueAtTime(640, now + .22);
  const volume = audio.createGain();
  volume.gain.setValueAtTime(0, now);
  volume.gain.linearRampToValueAtTime(.42, now + .005);
  volume.gain.exponentialRampToValueAtTime(.15, now + .055);
  volume.gain.exponentialRampToValueAtTime(.0001, now + .23);
  noise.connect(filter).connect(volume).connect(audio.destination);
  noise.start(now);
}

export function chirp() {
  if (!window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state !== "running") void audio.resume().catch(() => {});
    const now = audio.currentTime;
    const voice = audio.createOscillator();
    const gain = audio.createGain();
    voice.type = "triangle";
    voice.frequency.setValueAtTime(440, now);
    voice.frequency.exponentialRampToValueAtTime(940, now + .085);
    voice.frequency.exponentialRampToValueAtTime(560, now + .24);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(.07, now + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .28);
    voice.connect(gain).connect(audio.destination);
    voice.start(now);
    voice.stop(now + .29);
  } catch {
    // The player can still open without Web Audio.
  }
}

export function playPopupSound() {
  playPop(380, 760);
}

export function playThemeSound(theme: Theme) {
  if (theme === "light") playPop(470, 870);
  else playPop(540, 260);
}

function playPop(from: number, to: number) {
  if (!window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state !== "running") void audio.resume().catch(() => {});
    const start = audio.currentTime;
    const click = audio.createOscillator();
    const volume = audio.createGain();
    click.frequency.setValueAtTime(from, start);
    click.frequency.exponentialRampToValueAtTime(to, start + .055);
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(.15, start + .008);
    volume.gain.exponentialRampToValueAtTime(.0001, start + .16);
    click.connect(volume).connect(audio.destination);
    click.start(start);
    click.stop(start + .17);
  } catch {
    // Theme changes still work if the browser blocks audio.
  }
}
