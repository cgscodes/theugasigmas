import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const galleryDirectory = fileURLToPath(new URL("../public/media/gallery/", import.meta.url));
const manifestPath = fileURLToPath(new URL("../src/data/gallery-manifest.json", import.meta.url));
const excludedFiles = new Set([
  "2e13fd_44f7ce46698e4166b191290fdc226fab~mv2.jpg",
  "2e13fd_4c2c812f83194c0c938844d96aea509f~mv2.jpg",
  "2e13fd_06dd84fca8ea440e942c65b4c5813a47~mv2.jpeg",
]);

const files = readdirSync(galleryDirectory)
  .filter((file) => /\.(jpe?g|png|webp)$/i.test(file) && !excludedFiles.has(file))
  .sort((left, right) => statSync(join(galleryDirectory, right)).size - statSync(join(galleryDirectory, left)).size || left.localeCompare(right, "en", { numeric: true }));

const photos = files.map((file, index) => ({
  src: `/media/gallery/${encodeURIComponent(file)}`,
  thumbnail: `/media/gallery/thumbs/${encodeURIComponent(file.replace(/\.[^.]+$/, ".jpg"))}`,
  alt: `Photograph from the Zeta Nu chapter gallery, image ${index + 1}.`,
}));

writeFileSync(manifestPath, `${JSON.stringify(photos, null, 2)}\n`);
