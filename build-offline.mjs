import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = path.join(root, 'index.html');
if (process.argv.length > 3 || (process.argv[2] && path.resolve(process.argv[2]) !== output)) {
  throw new Error('Usage: node build-offline.mjs (updates the project index.html)');
}
const read = name => fs.readFile(path.join(root, name), 'utf8');
const component = name => read('synced-dec11/' + name);
const manifest = JSON.parse(await component('asset-manifest.json'));
const assetUrls = {};
for (const {path: name, prefix} of manifest) {
  const bytes = await fs.readFile(path.join(root, name));
  if (!bytes.length) throw new Error('Empty asset: ' + name);
  assetUrls[name] = prefix + bytes.toString('base64');
}
async function expandTemplate(name) {
  const template = await read(name);
  const tokens = [...template.matchAll(/\{\{([\w.-]+)\}\}/g)];
  const replacements = new Map();
  for (const [, file] of tokens) {
    let source = await component(file);
    if (file === 'cozie-00.js') source = source.replace('{{assetUrls}}', () => JSON.stringify(assetUrls));
    replacements.set(file, file.endsWith('.txt') ? source : file.endsWith('.css') ? '<style>' + source + '</style>' : '<script>\n' + source + '</script>');
  }
  return template.replace(/\{\{([\w.-]+)\}\}/g, (_, file) => replacements.get(file));
}
const cozie = await expandTemplate('cozie-view.template');
const device = await expandTemplate('device-view.template');
const report = await component('report-bridge.js');
const encode = markup => JSON.stringify(markup).replace(/</g, '\\u003c');
const views = {cozie,device,report};
const html = (await component('entry.template')).replace(/\{\{(cozie|device|report)\}\}/g, (_, name) => encode(views[name]));
await fs.writeFile(output, html);
console.log('index.html · ' + Buffer.byteLength(html) + ' bytes');
