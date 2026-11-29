import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { enrichPractical } from '../tools/exam-practical.mjs';
const json = async path => JSON.parse(await readFile(new URL('../' + path, import.meta.url), 'utf8'));
test('all 118 exam sites carry sourced road estimates, without altering historical facts', async () => {
  const registry = await json('content/exam/practical.json');
  const regions = await json('public/exam/regions.json');
  let count = 0;
  for (const region of regions.regions.filter(r => r.file)) {
    const data = await json('public/exam/' + region.file);
    const facts = structuredClone(data.sites.map(s => s.facts));
    const enriched = await enrichPractical(structuredClone(data));
    assert.deepEqual(enriched.sites.map(s => s.facts), facts);
    assert.deepEqual(enriched, data, 'enrichment must be idempotent: ' + region.id);
    for (const site of data.sites) {
      const route = site.logistics2.cityDrive;
      assert.ok(route.city && route.minutes > 0 && route.km >= 0, site.id);
      assert.equal(route.traffic, false);
      assert.ok(data.sources[route.src], site.id + ': source');
      assert.ok(registry.drivingPolicy.cities.some(c => c.he === route.city));
      const link = new URL(route.routeUrl);
      assert.equal(link.hostname, 'www.google.com');
      assert.equal(link.searchParams.get('travelmode'), 'driving');
      assert.equal(link.searchParams.get('destination'), site.lat + ',' + site.lon);
      assert.match(route.he, /ללא פקקים/);
      count++;
    }
  }
  assert.equal(count, 118);
});
test('driving reference is present in site sheet, route planning, map and print output', async () => {
  const app = await readFile(new URL('../public/exam/exam-app.js', import.meta.url), 'utf8');
  assert.match(app, /drive\.routeUrl/);
  assert.match(app, /L2\.cityDrive/);
  assert.match(app, /logisticsHtml\(p, true\)/);
  const map = await readFile(new URL('../public/map.html', import.meta.url), 'utf8');
  assert.match(map, /practical\.cityDrive/);
});
