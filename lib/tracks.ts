import type { IAudioMetadata } from "music-metadata";

export type Track = {
  title: string;
  url: string;
  artist?: string;
  album?: string;
  year?: number;
  duration?: number;
  cover?: string;
  performer?: string;
};

// Optional credits for files in public/music.
const rotation = [
  { album: "Pirates of the Caribbean", title: "Captain Jack Sparrow", artist: "Hans Zimmer" },
  { album: "Gladiator", title: "Now We Are Free", artist: "Hans Zimmer, Lisa Gerrard", year: 2000 },
  { album: "Interstellar", title: "Cornfield Chase", artist: "Hans Zimmer", year: 2014 },
  { album: "Oppenheimer", title: "Can You Hear the Music", artist: "Ludwig Göransson", year: 2023 },
  { album: "Harry Potter", title: "Main Theme", artist: "John Williams" },
  { album: "La Casa de Papel", title: "My Life Is Going On", artist: "Cecilia Krull" },
];

export function describe(name: string, url: string, tags?: IAudioMetadata): Track {
  const parts = name.replace(/\.[^.]+$/, "").replaceAll("_", " ").replace(/\s*\(mp3\.pm\)$/i, "").split(" - ");
  const artist = parts.length > 1 ? parts.shift() : undefined;
  const title = tags?.common.title || parts.join(" - ");
  const normalize = (value: string) => " " + value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
  const entry = rotation.find(item => [title, name].some(text =>
    normalize(text).includes(normalize(item.title))
  ));
  return {
    title: entry?.title ?? title,
    artist: entry?.artist ?? tags?.common.artist ?? artist,
    performer: entry?.title === "Cornfield Chase" && artist === "Michael Forster" ? artist : undefined,
    album: entry?.album ?? tags?.common.album,
    year: entry?.year ?? tags?.common.year,
    duration: tags?.format.duration,
    url,
  };
}
