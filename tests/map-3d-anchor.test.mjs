import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('Carte 3D · chaque badge est centré sur les coordonnées de son site', async () => {
  const html = readFileSync(new URL('../public/map.html', import.meta.url), 'utf8');
  const script = html.slice(html.indexOf('var SITES_3D='), html.indexOf('function syncSigns()'));
  const markers = [], coords = new Map();
  const env = {
    window: {}, document: {addEventListener() {}}, map: {on() {}},
    signs: [], syncSigns() {}, queueSignLayout() {}, esc: s => s,
    fetch: async path => {
      const site = env.SITES_3D.find(s => s.geo === path);
      const point = {lat: 30 + coords.size / 10, lon: 34 + coords.size / 50};
      coords.set(site.name, point);
      return {ok: true, json: () => ({anchors: {[site.anchor]: point}})};
    },
    L: {
      divIcon: options => options,
      marker(point, options) { markers.push({point, options}); return {on() {return this;}}; }
    }
  };
  runInNewContext(script + '\naddJerusalem3dSign();', env);
  await new Promise(resolve => setImmediate(resolve));
  assert.ok(markers.length > 0);
  assert.equal(markers.length, env.SITES_3D.length);
  const css = html.match(/\.j3d-sign\{[^}]+\}/)[0];
  const w = Number(css.match(/width:(\d+)px/)[1]), h = Number(css.match(/height:(\d+)px/)[1]);
  for (const {point, options} of markers) {
    const {lat, lon} = coords.get(options.title.replace(/ בתלת-ממד$/, ''));
    assert.deepEqual([...point], [lat, lon]);
    assert.deepEqual([...options.icon.iconSize], [w, h]);
    assert.deepEqual([...options.icon.iconAnchor], [w / 2, h / 2]);
  }
});
