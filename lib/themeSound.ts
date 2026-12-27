import type { Theme } from "./ink-bleed/types";

let audio: AudioContext | undefined;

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
