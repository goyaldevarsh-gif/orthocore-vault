// Scans public/assets/<folder>/<asset-id>.(webp|png|jpg|jpeg) and records matches in src/content/assets.files.json.
import { readdirSync, writeFileSync, existsSync } from 'node:fs';
import { ASSETS } from '../src/content/assets';

const out: Record<string, string> = {};
for (const a of ASSETS) {
  for (const ext of ['webp', 'png', 'jpg', 'jpeg']) {
    const rel = `assets/${a.folder}/${a.id}.${ext}`;
    if (existsSync(`public/${rel}`)) { out[a.id] = rel; break; }
  }
}
writeFileSync('src/content/assets.files.json', JSON.stringify(out, null, 2) + '\n');
console.log(`linked ${Object.keys(out).length} image(s):`, Object.keys(out).join(', ') || '(none)');
