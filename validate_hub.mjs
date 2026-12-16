import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const errors = [];
const warnings = [];

function checkExists(rel) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required file: ${rel}`);
    return null;
  }
  return full;
}

const htmlPath = checkExists('index.html');
const cssPath = checkExists('styles.css');
const cfgPath = checkExists('config.js');
const dataPath = checkExists('data.js');
const appPath = checkExists('app.js');

let episodes = [];

if (errors.length === 0) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  for (const tag of ['config.js', 'data.js', 'app.js', 'styles.css']) {
    if (!html.includes(tag)) errors.push(`index.html does not reference ${tag}`);
  }

  const sandbox = {};
  vm.createContext(sandbox);
  try {
    vm.runInContext(`${fs.readFileSync(cfgPath, 'utf8')}\nthis.HUB_CONFIG = HUB_CONFIG;`, sandbox);
  } catch (e) {
    errors.push(`config.js error: ${e.message}`);
  }

  try {
    vm.runInContext(`${fs.readFileSync(dataPath, 'utf8')}\nthis.SEASONS = SEASONS; this.EPISODES = EPISODES;`, sandbox);
  } catch (e) {
    errors.push(`data.js error: ${e.message}`);
  }

  episodes = sandbox.EPISODES || [];
  const seasons = sandbox.SEASONS || [];
  const validSeries = new Set(seasons.map((s) => s.id));
  const seenIds = new Set();
  const seenKeywords = new Set();

  for (const ep of episodes) {
    if (!ep.id) errors.push('Episode missing id');
    if (seenIds.has(ep.id)) errors.push(`Duplicate episode id: ${ep.id}`);
    seenIds.add(ep.id);

    if (!ep.dmKeyword) warnings.push(`${ep.id}: missing dmKeyword`);
    else if (seenKeywords.has(ep.dmKeyword)) errors.push(`Duplicate dmKeyword: ${ep.dmKeyword}`);
    else seenKeywords.add(ep.dmKeyword);

    if (ep.series && !validSeries.has(ep.series)) errors.push(`${ep.id}: invalid series "${ep.series}"`);

    if (ep.cheatSheetImg) {
      const rel = ep.cheatSheetImg.replace(/^\.\//, '');
      if (!fs.existsSync(path.join(ROOT, rel))) {
        errors.push(`${ep.id}: missing cheatSheetImg at ${ep.cheatSheetImg}`);
      }
    }
  }

  console.log(`Checked ${episodes.length} episode(s) and ${seasons.length} track(s) in systems-hub.`);
}

if (warnings.length) warnings.forEach((w) => console.log('WARN:', w));
if (errors.length) {
  errors.forEach((e) => console.error('FAIL:', e));
  process.exit(1);
}

console.log('PASSED: @nodesandqueues.ai systems-hub is clean and deployment-ready.');
