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
  await page.goto('http://localhost:4321', { waitUntil: 'networkidle' });
  
  console.log('Forcefully removing Cinematic Loader for headless recording...');
  await page.waitForTimeout(2000); // Wait for DOM to render it
  try {
    await page.evaluate(() => {
      const loader = document.querySelector('[data-testid="cinematic-loader"]');
      if (loader) {
        loader.remove();
      }
    });
  } catch (e) {
    console.log('Evaluation error (ignoring):', e);
  }

  console.log('Recording 25 seconds of beautiful orbital UI animation...');
  await page.waitForTimeout(25000);

  console.log('Closing context to save video...');
  await context.close();
  await browser.close();
  console.log('Video recording complete.');
})();
