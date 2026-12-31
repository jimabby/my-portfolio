import { afterEach, beforeEach, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';

const generator = resolve('scripts/generate-responsive-images.mjs');
let root, assets, output;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'responsive-images-'));
  assets = join(root, 'src/assets');
  output = join(root, 'public/responsive');
  mkdirSync(assets, { recursive: true });
  mkdirSync(output, { recursive: true });
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

function generate(...args) {
  return spawnSync(process.execPath, [...args, generator], { cwd: root, encoding: 'utf8' });
}

it('keeps source order, variant hashes and warm-cache reuse across parallel builds', async () => {
  const photo = (width) =>
    sharp({ create: { width, height: 32, channels: 3, background: 'tomato' } }).png().toBuffer();
  const wide = await photo(1200);
  writeFileSync(join(assets, 'a.png'), wide);
  writeFileSync(join(assets, 'b.png'), await photo(100));
  const manifest = join(assets, 'image-manifest.json');
  const variants = [480, 960].map((width) => [
    width, createHash('sha256').update(wide).update(String(width)).digest('base64url').slice(0, 8),
  ]);
  const expected = {
    'a.png': { w: 1200, h: 32, v: variants },
    'b.png': { w: 100, h: 32, v: [] },
  };
  const cold = generate();
  expect(cold.status, cold.stderr).toBe(0);
  expect(readFileSync(manifest, 'utf8')).toBe(JSON.stringify(expected) + '\n');
  const names = variants.flatMap(([width, hash]) => ['avif', 'webp'].map(
    (ext) => `a-${width}-${hash}.${ext}`
  ));
  expect(readdirSync(output).sort()).toEqual(names);

  const target = join(output, names[0]);
  const original = readFileSync(target);
  expect((await sharp(original).metadata()).width).toBe(480);
  writeFileSync(target, '');
  writeFileSync(join(output, 'stale.webp'), 'obsolete');
  const warm = generate();
  expect(warm.status, warm.stderr).toBe(0);
  expect(warm.stdout).toContain('1 generated, 3 reused, 1 stale removed');
  expect(readFileSync(target)).toEqual(original);
  expect(readdirSync(output).sort()).toEqual(names);
});

it('lets another build finish cleanup while a variant awaits publication', async () => {
  await sharp({ create: { width: 600, height: 32, channels: 3, background: 'navy' } })
    .png().toFile(join(assets, 'photo.png'));
  // Pause at the first rename and run a complete second build. This forces
  // the two processes to overlap without relying on timeouts or machine speed.
  const hook = join(root, 'overlap.cjs');
  writeFileSync(hook, `
    const fs = require('node:fs/promises');
    const rename = fs.rename;
    let first = true;
    fs.rename = async (from, to) => {
      if (first) {
        first = false;
        require('node:child_process').execFileSync(process.execPath, [process.argv[1]]);
        console.log('second build finished');
      }
      return rename(from, to);
    };
    require('node:module').syncBuiltinESMExports();
  `);
  const result = generate('--require', hook);
  expect(result.stdout).toContain('second build finished');
  expect(result.status, result.stderr).toBe(0);
  expect(readdirSync(output)).toHaveLength(2);
  expect(readdirSync(root).sort()).toEqual(['overlap.cjs', 'public', 'src']);
});

it('rejects duplicate basenames in different directories before touching existing outputs', () => {
  for (const dir of ['one', 'two']) {
    mkdirSync(join(assets, dir));
    writeFileSync(join(assets, dir, 'hotel.webp'), '');
  }
  writeFileSync(join(output, 'old.webp'), 'existing');
  const result = generate();
  expect(result.status).not.toBe(0);
  expect(result.stderr).toContain('Duplicate image filename "hotel.webp"');
  expect(result.stderr).toContain(join('one', 'hotel.webp'));
  expect(result.stderr).toContain(join('two', 'hotel.webp'));
  expect(readdirSync(output)).toEqual(['old.webp']);
});
