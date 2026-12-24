import fs from 'node:fs';
import path from 'node:path';

function longestPalindrome(s: string): string {
  const n = s.length;
  if (n === 0) return '';
  const t = '#' + s.split('').join('#') + '#';
  const m = t.length;
  const p = new Int32Array(m);
  let center = 0, right = 0, best = 0, bestCenter = 0;
  for (let i = 0; i < m; i++) {
    const mirror = 2 * center - i;
    if (i < right) p[i] = Math.min(right - i, p[mirror]);
    while (i + p[i] + 1 < m && i - p[i] - 1 >= 0 && t[i + p[i] + 1] === t[i - p[i] - 1]) p[i]++;
    if (i + p[i] > right) { center = i; right = i + p[i]; }
    if (p[i] > best) { best = p[i]; bestCenter = i; }
  }
  const start = (bestCenter - best) / 2;
  return s.slice(start, start + best);
}

const inputDir = '/input';
const outputDir = '/output';
fs.mkdirSync(outputDir, { recursive: true });
for (const name of fs.readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const id = name.slice(0, -3);
  const raw = fs.readFileSync(path.join(inputDir, name), 'utf8');
  const s = raw.trim();
  fs.writeFileSync(path.join(outputDir, id + '.out'), longestPalindrome(s));
}
