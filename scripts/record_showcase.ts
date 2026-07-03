import { chromium } from 'playwright';
import path from 'path';

(async () => {
  console.log('Launching Playwright Cinematographer...');
  const browser = await chromium.launch({ 
    headless: true,
    args: [
      '--use-gl=swiftshader',
      '--ignore-gpu-blocklist',
      '--enable-webgl',
      '--hide-scrollbars'
    ]
  });
  
  // Create a context with video recording enabled
  const context = await browser.newContext({
    recordVideo: {
      dir: 'scripts/output_videos/',
      size: { width: 1280, height: 720 },
    },
    viewport: { width: 1280, height: 720 }
  });

  const page = await context.newPage();
  
  page.on('console', msg => console.log(`[BROWSER]: ${msg.text()}`));
  page.on('pageerror', error => console.log(`[BROWSER ERROR]: ${error.message}`));

  console.log('Navigating to local portfolio with cinematic auto-tour...');
  await page.goto('http://localhost:4321/?cinematic=true');
  
  console.log('Recording 25 seconds of beautiful orbital UI animation...');
  await page.waitForTimeout(25000);

  console.log('Closing context to save video...');
  await context.close();
  await browser.close();
  console.log('Video recording complete.');
})();
