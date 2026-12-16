// Checks key semantic color pairs against WCAG 2.2 AA. Run: npm run check-contrast
// Needs Node 22.18+ (runs TypeScript directly).
import { checkContrast, semantic } from '../src/tokens/index.ts';

let failures = 0;

for (const [mode, tokens] of Object.entries(semantic)) {
  const results = checkContrast(tokens.color);
  console.log(`\n${mode}`);
  console.table(
    results.map(({ foreground, background, ratio, min, pass }) => ({
      foreground,
      background,
      ratio: `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`,
      min: `${min}:1`,
      result: pass ? 'ok' : 'FAIL',
    })),
  );
  failures += results.filter((result) => !result.pass).length;
}

console.log(failures ? `\n${failures} pair(s) below WCAG AA` : '\nAll pairs pass WCAG AA');
process.exitCode = failures ? 1 : 0;
