// src/integrations/post-build.mjs
//
// Runs once after `astro build`, over the finished HTML in dist/. Two jobs:
//
// 1. IMAGE DIMENSIONS. Every <img> that points at a local file and has no
//    width/height gets the file's real pixel dimensions. The browser then
//    reserves the right space before the image loads, which is what keeps
//    Cumulative Layout Shift down. Pages hold their markup in template strings
//    with data-driven image paths, so this is done on the output instead of by
//    hand in 25 files, and new images are covered without anyone remembering.
//    The matching CSS rule is in global.css (search "img[width][height]"):
//    it keeps the height attribute from acting as a fixed pixel height.
//
// 2. SITEMAP. dist/sitemap.xml is written from the pages that were actually
//    built: a page is listed when it is not `noindex` and its canonical points
//    at itself. The old hand-kept public/sitemap.xml had drifted (it missed all
//    seven room pages). There is deliberately no <lastmod>: the host builds
//    from a shallow clone, so git dates are not available at build time, and a
//    wrong date is worse than none. <priority> and <changefreq> are omitted
//    because Google ignores both.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function htmlFiles(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) htmlFiles(f, out);
    else if (e.name.endsWith('.html')) out.push(f);
  }
  return out;
}

async function addImageDimensions(html, distDir, sizeOf, stats) {
  // Leave <script> blocks alone: an <img> there is a JS string, not markup.
  const parts = html.split(/(<script\b[\s\S]*?<\/script>)/gi);
  for (let i = 0; i < parts.length; i += 2) {
    const tags = [...parts[i].matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    for (const tag of new Set(tags)) {
      if (/\swidth\s*=/.test(tag) || /\sheight\s*=/.test(tag)) continue;
      const src = /\ssrc\s*=\s*"([^"]+)"/i.exec(tag)?.[1];
      if (!src || /^(https?:|data:|\/\/)/.test(src) || src.includes('${')) continue;
      const file = path.join(distDir, decodeURIComponent(src.split(/[?#]/)[0]));
      const dim = await sizeOf(file);
      if (!dim) {
        stats.skipped.add(src);
        continue;
      }
      const sized = tag.replace(/^<img\b/i, `<img width="${dim.width}" height="${dim.height}"`);
      parts[i] = parts[i].split(tag).join(sized);
      stats.sized += tags.filter((t) => t === tag).length;
    }
  }
  return parts.join('');
}

function sitemapEntry(html) {
  const robots = /<meta name="robots" content="([^"]*)"/i.exec(html)?.[1] ?? '';
  if (/noindex/i.test(robots)) return null;
  return /<link rel="canonical" href="([^"]+)"/i.exec(html)?.[1] ?? null;
}

export default function postBuild() {
  let site = '';
  return {
    name: 'post-build',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = String(config.site ?? '').replace(/\/$/, '');
      },
      'astro:build:done': async ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);

        let sharp = null;
        try {
          sharp = (await import('sharp')).default;
        } catch {
          logger.warn('sharp is not available; image dimensions were not added.');
        }
        const cache = new Map();
        const sizeOf = async (file) => {
          if (!sharp) return null;
          if (!cache.has(file)) {
            let dim = null;
            try {
              const m = await sharp(file).metadata();
              // Honour EXIF rotation: orientations 5-8 swap the sides.
              dim =
                m.orientation >= 5
                  ? { width: m.height, height: m.width }
                  : { width: m.width, height: m.height };
            } catch {
              dim = null;
            }
            cache.set(file, dim);
          }
          return cache.get(file);
        };

        const stats = { sized: 0, skipped: new Set() };
        const urls = [];
        for (const file of htmlFiles(distDir)) {
          const original = fs.readFileSync(file, 'utf8');
          const html = await addImageDimensions(original, distDir, sizeOf, stats);
          if (html !== original) fs.writeFileSync(file, html);

          const canonical = sitemapEntry(html);
          if (!canonical) continue;
          // Only self-canonical pages: the built file must be the one the canonical names.
          const rel =
            '/' +
            path
              .relative(distDir, file)
              .replace(/\\/g, '/')
              .replace(/\.html$/, '');
          const own = rel === '/index' ? '/' : rel;
          if (canonical.replace(site, '') === own || canonical === site + own) urls.push(canonical);
        }

        urls.sort((a, b) => a.length - b.length || a.localeCompare(b));
        const xml =
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          urls.map((u) => `  <url>\n    <loc>${u}</loc>\n  </url>\n`).join('') +
          '</urlset>\n';
        fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);

        logger.info(
          `sitemap.xml: ${urls.length} URLs. Image dimensions added to ${stats.sized} <img> tags.`
        );
        if (stats.skipped.size) logger.warn(`No dimensions for: ${[...stats.skipped].join(', ')}`);
      },
    },
  };
}
