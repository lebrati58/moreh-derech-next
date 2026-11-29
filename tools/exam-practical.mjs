// External visitor information remains separate from the historical course sources.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
const root = new URL('../', import.meta.url);
export async function enrichPractical(data) {
  const practical = JSON.parse(await readFile(new URL('content/exam/practical.json', root), 'utf8'));
  const sourceKeys = new Set();
  data.sites = data.sites.map(site => {
    const patch = practical.sites[site.id];
    if (!patch) return site;
    const result = { ...site, ...patch, logistics2: { ...site.logistics2, ...patch.logistics2 } };
    for (const value of [result.hours, result.access, ...Object.values(result.logistics2)]) {
      if (value && value.src) for (const key of [].concat(value.src)) sourceKeys.add(key);
    }
    if (!result.hours && result.logistics2.hours) result.hours = result.logistics2.hours;
    if (!result.access && result.logistics2.access) result.access = result.logistics2.access;
    result.practicalCheckedAt = practical.checkedAt;
    return result;
  });
  for (const key of sourceKeys) if (practical.sources[key]) data.sources[key] = practical.sources[key];
  data.practicalPolicy = practical.drivingPolicy?.he;
  return data;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const regions = JSON.parse(await readFile(new URL('public/exam/regions.json', root), 'utf8'));
  for (const region of regions.regions.filter(r => r.file)) {
    const url = new URL('public/exam/' + region.file, root);
    const data = await enrichPractical(JSON.parse(await readFile(url, 'utf8')));
    await writeFile(url, JSON.stringify(data, null, 1) + '\n');
  }
  console.log('Practical visitor information applied to all exam regions.');
}
