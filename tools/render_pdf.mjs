import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { resolve } from 'path';

const htmlPath = resolve('index.html');
const outDir = resolve('dist');
mkdirSync(outDir, { recursive: true });
const outPdf = resolve(outDir, 'Breve Matutinum.pdf');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 960, height: 1400 } });
await page.goto(`file://${htmlPath}?paged=1`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(900);
await page.pdf({
  path: outPdf,
  width: '8.5in',
  height: '11in',
  printBackground: true,
  margin: { top: '0', bottom: '0', left: '0', right: '0' }
});
await browser.close();
console.log(`Rendered ${outPdf}`);
