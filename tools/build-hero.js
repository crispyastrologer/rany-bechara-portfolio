#!/usr/bin/env node
/*
  Cuts the homepage loop from the reel, using the shots listed in
  data/site.js (hero.shots). Runs automatically on GitHub when site.js
  changes (.github/workflows/hero.yml). You can also run it yourself
  if ffmpeg is installed:   node tools/build-hero.js
  It does nothing if the shots haven't changed since the last cut.
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/site.js'), 'utf8'), sandbox);
const hero = sandbox.window.SITE.hero;
if (!hero || !Array.isArray(hero.shots) || !hero.shots.length) { console.log('No hero shots set; nothing to do.'); process.exit(0); }

const shots = hero.shots.map((s) => ({ start: +(+s.start).toFixed(2), end: +(+s.end).toFixed(2) }))
  .filter((s) => s.end - s.start >= 0.3);
const stamp = path.join(root, 'assets/media/hero/shots.json');
const want = JSON.stringify(shots);
if (fs.existsSync(stamp) && JSON.stringify(JSON.parse(fs.readFileSync(stamp, 'utf8'))) === want && !process.argv.includes('--force')) {
  console.log('Hero shots unchanged; loop is up to date.'); process.exit(0);
}

const src = path.join(root, hero.source);
const out = path.join(root, hero.video);
const poster = path.join(root, hero.poster);
fs.mkdirSync(path.dirname(out), { recursive: true });

const parts = shots.map((s, i) => `[0:v]trim=${s.start}:${s.end},setpts=PTS-STARTPTS[s${i}]`);
const filter = parts.join(';') + ';' + shots.map((_, i) => `[s${i}]`).join('') +
  `concat=n=${shots.length}:v=1:a=0,scale=1600:-2,format=yuv420p[v]`;

console.log(`Cutting ${shots.length} shots (${shots.reduce((a, s) => a + s.end - s.start, 0).toFixed(1)}s)…`);
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', src, '-filter_complex', filter, '-map', '[v]',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '25', '-movflags', '+faststart', '-an', out], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', out, '-frames:v', '1', '-q:v', '3', poster], { stdio: 'inherit' });
fs.writeFileSync(stamp, want);
console.log('Done:', path.relative(root, out), (fs.statSync(out).size / 1048576).toFixed(1) + 'MB');
