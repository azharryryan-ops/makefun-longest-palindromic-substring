import fs from 'node:fs';
import path from 'node:path';

function longestPalindromeLength(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  const t = '#' + s.split('').join('#') + '#';
  const m = t.length;
  const p = new Int32Array(m);
  let center = 0, right = 0, best = 0;
  for (let i = 0; i < m; i++) {
    const mirror = 2 * center - i;
    if (i < right) p[i] = Math.min(right - i, p[mirror]);
    while (i + p[i] + 1 < m && i - p[i] - 1 >= 0 && t[i + p[i] + 1] === t[i - p[i] - 1]) p[i]++;
    if (i + p[i] > right) { center = i; right = i + p[i]; }
    if (p[i] > best) best = p[i];
  }
  return best;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
for (const name of fs.readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const id = name.slice(0, -3);
  const raw = fs.readFileSync(path.join(inputDir, name), 'utf8');
  const lines = raw.split('\n');
  if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  const out = lines.map((line) => String(longestPalindromeLength(line)));
  fs.writeFileSync(path.join(outputDir, id + '.out'), out.join('\n') + '\n');
}
