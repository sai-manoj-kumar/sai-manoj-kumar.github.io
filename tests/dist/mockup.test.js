import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';

const html = readFileSync(new URL('../../dist/mockup/index.html', import.meta.url), 'utf8');
const { document } = parseHTML(html);

test('the exploratory mockup is noindex and does not claim the home canonical', () => {
  assert.equal(document.querySelector('meta[name="robots"]')?.getAttribute('content'), 'noindex, nofollow');
  assert.equal(document.querySelector('link[rel="canonical"]'), null);
});

test('the mockup has its own content and links to real on-page sections', () => {
  assert.match(document.querySelector('h1')?.textContent ?? '', /systems/);
  assert.ok(document.querySelector('#work'));
  assert.ok(document.querySelector('#about'));
  assert.ok(document.querySelector('#mockup-contact-title'));
});
