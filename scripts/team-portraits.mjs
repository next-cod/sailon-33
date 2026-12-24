// Run with Node 24 after changing a source portrait. No runtime image processing.
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { teamMembers } from "../content/team.ts";

const assets = new URL("../public/", import.meta.url);
await mkdir(new URL("team/", assets), { recursive: true });

for (const member of teamMembers) {
  const source = sharp(fileURLToPath(new URL(member.image.slice(1), assets))).autoOrient();
  for (const width of member.widths) {
    const portrait = source.clone().resize({ width, withoutEnlargement: true });
    const filename = fileURLToPath(new URL(`team/${member.id}-${width}`, assets));
    const variants = await Promise.all([
      portrait.clone().avif({ quality: 52, effort: 5, chromaSubsampling: "4:2:0" }).toFile(filename + ".avif"),
      portrait.clone().webp({ quality: 78, effort: 5 }).toFile(filename + ".webp"),
    ]);
    for (const image of variants) {
      if (image.width !== width) throw Error(`Invalid portrait width: ${filename}`);
      console.log(member.id, width, image.format, image.size);
    }
  }
}
