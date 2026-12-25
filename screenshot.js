import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SCREENSHOTS_DIR = join(__dirname, 'screenshots');

try {
  mkdirSync(SCREENSHOTS_DIR, { recursive: true });
} catch (e) {}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1920, height: 1080 });

await page.goto('http://localhost:5173/');
await page.waitForTimeout(2000);

await page.screenshot({ path: join(SCREENSHOTS_DIR, 'porto-initial.png') });
console.log('Screenshot capturado: porto-initial.png');

await browser.close();
