import fs from "fs";
import path from "path";

export interface Photo {
  src: string;
  exif?: Record<string, any>;
}

export function getPhotos(): Photo[] {
  const photosDir = path.join(process.cwd(), "./public/photos");
  const files = fs.readdirSync(photosDir);

  const images = files.filter((f) => /\.(webp|jpe?g|png)$/i.test(f));

  return images.map((file) => {
    let exif;
    const jsonPath = path.join(photosDir, `${path.parse(file).name}.json`);
    if (fs.existsSync(jsonPath)) {
      try {
        exif = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
      } catch {
        exif = undefined;
      }
    }
    return { src: `/photos/${file}`, exif };
  });
}
