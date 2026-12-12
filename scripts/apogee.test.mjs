import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { GET as apogee } from '../app/(concepts)/shh/outernet/route.ts';
import { GET as story } from '../app/(concepts)/shh/in-the-beginning-1/route.ts';
import { spaceShareImage } from '../lib/space-sharing.ts';

for (const [slug, title, get] of [
  ['outernet', 'Apogee', apogee],
  ['in-the-beginning-1', 'In the beginning', story]
]) {
  test(`${title} opens directly without a login and stays out of the sitemap`, async () => {
    const response = await get();
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/html/);
    assert.match(response.headers.get('x-robots-tag'), /noindex/);
    const page = await response.text();
    assert.match(page, /name="robots" content="noindex/);
    assert.match(page, /<canvas id="sky"/);
    assert.equal(page.match(/<button data-view=/g)?.length, 4);
    assert.doesNotMatch(page, /\b(?:src|href)=|\/Users\/|localhost|file:\/\//i);
    const sitemap = readFileSync(new URL('../app/sitemap.ts', import.meta.url), 'utf8');
    assert.ok(!sitemap.includes('/shh/' + slug));
  });

  test(`${title} shares the site artwork and keeps its own identity`, async () => {
    const head = (await (await get()).text()).split('</head>')[0];
    const tags = Object.fromEntries(Array.from(head.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]+)"/g), m => [m[1], m[2]]));
    const url = new URL(tags['og:url']);
    assert.equal(url.pathname, '/shh/' + slug);
    assert.equal(url.protocol, 'https:');
    assert.equal(tags['og:title'], title + ' · Local AI Cat');
    assert.ok(tags['og:description']);
    assert.equal(tags['og:image'], url.origin + spaceShareImage);
    assert.equal(tags['og:image:width'], '1200');
    assert.equal(tags['og:image:height'], '630');
    assert.equal(tags['og:image:type'], 'image/png');
    assert.equal(tags['twitter:card'], 'summary_large_image');
    assert.equal(tags['twitter:image'], tags['og:image']);
    assert.equal(tags['twitter:title'], tags['og:title']);
  });
}
