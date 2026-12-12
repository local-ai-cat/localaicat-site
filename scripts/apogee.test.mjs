import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { GET } from '../app/(concepts)/shh/outernet/route.ts';

test('Apogee opens directly without a login and stays out of the sitemap', async () => {
  const response = await GET();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/html/);
  assert.match(response.headers.get('x-robots-tag'), /noindex/);
  const page = await response.text();
  assert.match(page, /name="robots" content="noindex/);
  assert.match(page, /<canvas id="sky"/);
  assert.equal(page.match(/<button data-view=/g)?.length, 4);
  assert.doesNotMatch(page, /\b(?:src|href)=|\/Users\/|localhost|file:\/\//i);
  const sitemap = readFileSync(new URL('../app/sitemap.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(sitemap, /\/shh\/outernet/);
});
