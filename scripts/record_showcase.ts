import { chromium } from 'playwright';
import path from 'path';

(async () => {
  console.log('Launching Playwright Cinematographer...');
  const browser = await chromium.launch({ headless: true });
  
  // Create a context with video recording enabled
  const context = await browser.newContext({
    recordVideo: {
      dir: 'scripts/output_videos/',
      size: { width: 1280, height: 720 },
    },
    viewport: { width: 1280, height: 720 }
  });

  const page = await context.newPage();
  
  console.log('Navigating to local portfolio...');
  await page.goto('http://localhost:4321');
  
  console.log('Wait for Cinematic Loader (5s)...');
  await page.waitForTimeout(5000);

  console.log('Clicking Initialize System...');
  await page.click('button:has-text("Initialize System")');

  console.log('Wait a moment for transition...');
  await page.waitForTimeout(2000);

  console.log('Recording 25 seconds of beautiful orbital UI animation...');
  await page.waitForTimeout(25000);

  console.log('Closing context to save video...');
  await context.close();
  await browser.close();
  console.log('Video recording complete.');
})();
