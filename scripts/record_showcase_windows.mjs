import { chromium } from 'playwright';
import path from 'path';

(async () => {
  console.log('Launching Playwright Cinematographer on Windows Host...');
  const browser = await chromium.launch({ 
    headless: false,
    args: [
      '--auto-select-tab-capture-source-by-title=Vikas | AI-Augmented Systems Engineer',
      '--use-fake-ui-for-media-stream',
      '--ignore-gpu-blocklist',
      '--enable-webgl',
      '--window-size=1280,720'
    ]
  });
  
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 }
  });

  const page = await context.newPage();
  
  page.on('console', msg => console.log(`[BROWSER]: ${msg.text()}`));

  console.log('Navigating to local portfolio...');
  await page.goto('http://localhost:4321/?cinematic=true');
  
  // Wait for the WebGL Canvas and initial animations to settle
  await page.waitForTimeout(3000);

  console.log('Injecting MediaRecorder and starting capture...');
  await page.evaluate(async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { width: 1280, height: 720, frameRate: 60 },
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      
      window.recordedChunks = [];
      window.mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp8,opus' });
      
      window.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) window.recordedChunks.push(e.data);
      };
      
      window.mediaRecorder.start(100);
      console.log('MediaRecorder started successfully.');
    } catch (e) {
      console.error('Failed to start MediaRecorder:', e.message);
    }
  });

  console.log('Simulating UI Interactions...');
  
  // Turn on SFX
  await page.click('button[title^="SFX:"]');
  await page.waitForTimeout(1000);
  
  // Turn on Light Music
  await page.click('button[title^="Music:"]');
  await page.waitForTimeout(1000);
  
  // Switch to Matrix Theme
  await page.click('button[title^="Theme:"]'); // Minimalist
  await page.click('button[title^="Theme:"]'); // Matrix
  
  console.log('Enjoying the Swarm Pan (5s)...');
  await page.waitForTimeout(5000);
  
  console.log('Scrolling to GitHub Globe to show 1M Commits...');
  await page.evaluate(() => {
    document.getElementById('github-globe').scrollIntoView({ behavior: 'smooth' });
  });
  await page.waitForTimeout(8000);
  
  console.log('Activating Hacker Mode (GL Off)...');
  await page.click('div[data-testid="ai-avatar"]');
  await page.waitForTimeout(5000);
  
  // To close Hacker Mode, we must click the terminal close button since the avatar is hidden
  await page.click('button[title="Close Terminal"]');
  
  console.log('Enjoying the Deep Space Theme (5s)...');
  await page.click('button[title^="Theme:"]'); // Deep Space
  await page.waitForTimeout(5000);
  
  console.log('Scrolling to HTML Projects Section to demonstrate Hover Video Player...');
  await page.evaluate(() => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  });
  await page.waitForTimeout(2000);
  
  // Hover over the first project video player
  const playerLocator = page.locator('div[class*="group/player"]').first();
  await playerLocator.hover();
  await page.waitForTimeout(8000);
  
  console.log('Stopping Recording and Downloading...');
  
  // Wait for the download event
  const downloadPromise = page.waitForEvent('download');
  
  await page.evaluate(() => {
    window.mediaRecorder.stop();
    setTimeout(() => {
      const blob = new Blob(window.recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = 'raw_capture.webm';
      document.body.appendChild(a);
      a.click();
      URL.revokeObjectURL(url);
    }, 1000);
  });
  
  const download = await downloadPromise;
  const downloadPath = path.resolve(process.cwd(), 'raw_capture.webm');
  await download.saveAs(downloadPath);
  console.log(`Video saved successfully to ${downloadPath}`);

  await browser.close();
  console.log('Windows Playwright Pipeline complete.');
})();
