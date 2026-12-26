import "server-only";
import { readdir } from "node:fs/promises";
import { join, parse } from "node:path";
import { parseFile } from "music-metadata";
import { describe } from "./tracks";

export async function musicLibrary() {
  const folder = join(process.cwd(), "public", "music");
  const files = (await readdir(folder, { withFileTypes: true }))
    .filter(file => file.isFile()).map(file => file.name);
  const audio = files.filter(name => /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i.test(name))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const url = (name: string) => "/music/" + encodeURIComponent(name);
  const tracks = [];
  for (const name of audio) {
    const art = files.find(file => /\.(png|jpe?g|webp)$/i.test(file) && parse(file).name === parse(name).name);
    const tags = await parseFile(join(folder, name), { skipCovers: !!art }).catch(() => undefined);
    const track = describe(name, url(name), tags);
    const picture = tags?.common.picture?.[0];
    if (art) track.cover = url(art);
    else if (picture && /^image\/(png|jpeg|webp)$/.test(picture.format) && picture.data.length < 600000) {
      track.cover = `data:${picture.format};base64,${Buffer.from(picture.data).toString("base64")}`;
    }
    tracks.push(track);
  }
  return tracks;
}
