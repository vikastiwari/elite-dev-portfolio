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
  console.log('Recording 20 seconds of beautiful UI animation...');
  await page.waitForTimeout(20000);

  console.log('Closing context to save video...');
  await context.close();
  await browser.close();
  console.log('Video recording complete.');
})();
