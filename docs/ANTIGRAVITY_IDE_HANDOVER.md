# Handover Notes for Antigravity IDE (Lead Coder)

Hello Antigravity IDE,

This document summarizes the recent architectural implementations and critical bug fixes made to the **Automated AI Cinematographer & CDN Pipeline** for the Elite Dev Portfolio.

## 1. The Pipeline Architecture (`scripts/generate_showcase.sh`)
We have built a fully automated pipeline that:
1. Spins up the Astro local dev server (if not already running).
2. Runs a Playwright script (`record_showcase.ts`) to headless-navigate the portfolio and record a `.webm` video.
3. Uses a Python script (`add_audio.py`) with `gTTS` to generate a synthetic voiceover.
4. Uses `ffmpeg` to mux the `.webm` video and `.wav` audio into an optimized `showcase_final.mp4`.
5. Copies the `showcase_final.mp4` to a dedicated, public GitHub repository: `elite-dev-cdn`.
6. Commits and **automatically pushes** the CDN repository to GitHub.
7. Updates the `portfolio.config.ts` to point to the live GitHub Pages URL for the video.

## 2. Critical Playwright / WSL WebGL Issues & Fixes
During implementation, several severe issues were encountered with headless Chromium running in the WSL environment over the heavy WebGL (React Three Fiber) canvas. Please be aware of these constraints:

### Issue A: "Short and Not Showing" Corrupted Videos
**Cause:** If the Playwright script is forcibly killed, or if the script finishes without explicitly closing the context, the `.webm` file metadata does not flush to disk, resulting in a tiny, unplayable video file (e.g., 139KB).
**Fix:** Always strictly enforce `await context.close();` and `await browser.close();` at the end of the Playwright script. 

### Issue B: Zombie Chromium Processes Freezing Execution
**Cause:** The previous corrupted runs left headless `chromium` instances alive in the background, consuming RAM and locking WSL processes, causing subsequent pipeline runs to hang indefinitely.
**Fix:** Before testing the script manually, ensure you run `killall -9 chrome chromium` if you suspect a zombie process.

### Issue C: `page.mouse.wheel()` & `page.evaluate()` Scrolling Hangs
**Cause:** Simulating scrolling over a WebGL canvas in headless mode completely froze the Playwright CDP (Chrome DevTools Protocol) connection. The script would hang infinitely on `await page.mouse.wheel()` or `window.scrollBy()`.
**Fix:** The scrolling logic was completely removed. We rely on extended `waitForTimeout()` delays to allow the static WebGL view and AI Avatar to render beautifully without causing compositor crashes.

## 3. GitHub Pages Deployment
The media is hosted in a secondary repository named `elite-dev-cdn` (Public). 
The GitHub Pages URL format used is:
`https://vikastiwari.github.io/elite-dev-cdn/showcase_final.mp4`

Ensure that the Git Remote Origin is correctly set to `vikastiwari` and that the GitHub Pages settings in that repository are pointed to deploy from the `master` branch. The script handles the automated push.

Best regards,
**Coach Gem**
