import type { Core } from '@strapi/strapi';
import fs from 'fs';
import path from 'path';

const SEED_DIR = path.join(process.cwd(), 'data', 'seed-images');

const MIME_BY_EXT: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

export type UploadedMap = Record<string, number>;

export async function uploadSeedImages(strapi: Core.Strapi): Promise<UploadedMap> {
  const files = fs.readdirSync(SEED_DIR);
  const result: UploadedMap = {};

  // Check what's already uploaded — keyed by name without extension
  const existing = await strapi.db.query('plugin::upload.file').findMany({
    where: { name: { $in: files.map(f => path.basename(f, path.extname(f))) } },
  });
  const existingByName = new Map(
    existing.map(f => [path.basename(f.name, path.extname(f.name)), f.id]),
  );

  for (const filename of files) {
    const ext = path.extname(filename).toLowerCase();
    const stem = path.basename(filename, ext);
    const mime = MIME_BY_EXT[ext];
    if (!mime) continue;

    if (existingByName.has(stem)) {
      result[stem] = existingByName.get(stem)!;
      continue;
    }

    const filepath = path.join(SEED_DIR, filename);
    const stat = fs.statSync(filepath);

    try {
      const uploaded = await strapi.plugin('upload').service('upload').upload({
        data: {
          fileInfo: {
            name: stem,
            alternativeText: stem.replace(/-/g, ' '),
            caption: '',
          },
        },
        files: {
          filepath,
          originalFilename: filename,
          mimetype: mime,
          size: stat.size,
        },
      });

      const fileRecord = Array.isArray(uploaded) ? uploaded[0] : uploaded;
      result[stem] = fileRecord.id;
      strapi.log.info(`[bootstrap] Uploaded seed image: ${filename} → id ${fileRecord.id}`);
    } catch (err) {
      strapi.log.error(`[bootstrap] Failed to upload ${filename}: ${(err as Error).message}`);
    }
  }

  return result;
}
