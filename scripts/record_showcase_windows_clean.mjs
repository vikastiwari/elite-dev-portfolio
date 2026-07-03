import { chromium } from 'playwright';
import path from 'path';

(async () => {
  console.log('Launching Playwright Cinematographer on Windows Host...');
  const browser = await chromium.launch({ 
    headless: false,
    args: [
      '--ignore-gpu-blocklist',
      '--enable-webgl',
      '--window-size=1280,720'
    ]
  });
  
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: {
      dir: './',
      size: { width: 1280, height: 720 },
    }
  });

  const page = await context.newPage();
  page.on('console', msg => console.log(`[BROWSER]: ${msg.text()}`));

  console.log('Navigating to local portfolio...');
  await page.goto('http://localhost:4321/?cinematic=true', { waitUntil: 'domcontentloaded', timeout: 60000 });
  
  await page.waitForTimeout(3000);
  
  // Notice we avoid clicking themes because changing themes breaks shader context
  console.log('Enjoying the Swarm Pan (5s)...');
  await page.waitForTimeout(5000);
  
  console.log('Scrolling to GitHub Globe to show 1M Commits...');
  await page.evaluate(() => {
    document.getElementById('github-globe')?.scrollIntoView({ behavior: 'smooth' });
  });
  await page.waitForTimeout(8000);
  
  console.log('Activating Hacker Mode (GL Off)...');
  await page.evaluate(() => document.querySelector('div[data-testid="ai-avatar"]')?.click());
  await page.waitForTimeout(5000);
  
  console.log('Closing Hacker Mode...');
  await page.evaluate(() => document.querySelector('button[title="Close Terminal"]')?.click());
  
  console.log('Enjoying the Deep Space Theme (5s)...');
  await page.evaluate(() => document.querySelector('button[title^="Theme:"]')?.click());
  await page.waitForTimeout(5000);
  
  console.log('Scrolling to HTML Projects Section to demonstrate Hover Video Player...');
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  });
  await page.waitForTimeout(10000);

  console.log('Closing context to save video...');
  await context.close();
  await browser.close();
  console.log('Windows Playwright Pipeline complete.');
})();
