import asyncio
from playwright.async_api import async_playwright
import os
import glob
import shutil

async def run():
    async with async_playwright() as p:
        # Launch browser with arguments to enable WebGL in headless mode
        browser = await p.chromium.launch(
            headless=True,
            args=[
                '--use-gl=egl',
                '--enable-webgl',
                '--ignore-gpu-blocklist',
                '--enable-features=Vulkan'
            ]
        )
        
        # We'll record to a temporary directory
        record_dir = "temp_video"
        if os.path.exists(record_dir):
            shutil.rmtree(record_dir)
            
        context = await browser.new_context(
            viewport={'width': 1280, 'height': 720},
            record_video_dir=record_dir,
            record_video_size={'width': 1280, 'height': 720}
        )
        
        page = await context.new_page()
        print("Navigating to portfolio...")
        await page.goto("http://localhost:4321")
        
        # Wait for the initial 3D animations and page load
        print("Waiting for WebGL to initialize...")
        await page.wait_for_timeout(5000)
        
        # Scroll to the bottom to load the avatar
        print("Scrolling to the bottom...")
        await page.evaluate("window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })")
        await page.wait_for_timeout(3000)
        
        # Scroll slightly up to make 3D avatar fully visible
        print("Scrolling slightly up for the 3D avatar...")
        await page.evaluate("window.scrollBy({ top: -600, behavior: 'smooth' })")
        await page.wait_for_timeout(4000)
        
        # Open Settings (Theme menu)
        print("Opening Settings menu...")
        settings_buttons = await page.locator("button").all()
        # The settings button usually has an icon, we can try to click the one that opens the modal
        # Or we can just evaluate a click on the settings button if we know its class
        # Let's try evaluating a click on the button that contains SVG or is in the top right.
        # Actually, let's just trigger the ZKVault/Settings by searching for it
        await page.evaluate('''() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const settingsBtn = btns.find(b => b.innerHTML.includes('svg') || b.className.includes('fixed'));
            if(settingsBtn) settingsBtn.click();
        }''')
        await page.wait_for_timeout(2000)
        
        # Click the Minimalist theme (2nd theme in the config)
        print("Changing theme...")
        await page.evaluate('''() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const lightBtn = btns.find(b => b.textContent.includes('Enterprise Light') || b.textContent.includes('Minimalist'));
            if(lightBtn) lightBtn.click();
        }''')
        await page.wait_for_timeout(2000)
        
        # Close settings
        await page.evaluate('''() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const closeBtn = btns.find(b => b.innerHTML.includes('x') || b.textContent.includes('Close') || b.className.includes('absolute'));
            if(closeBtn) closeBtn.click();
        }''')
        await page.wait_for_timeout(2000)
        
        # Scroll to the last projects
        print("Scrolling to the last projects (4K images)...")
        await page.evaluate('''() => {
            const projects = Array.from(document.querySelectorAll('h3'));
            const target = projects.find(p => p.textContent.includes('ats-ares-swap-engine') || p.textContent.includes('ball-breaker'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                window.scrollTo({ top: document.body.scrollHeight / 1.5, behavior: 'smooth' });
            }
        }''')
        await page.wait_for_timeout(5000)
        
        print("Closing context to save video...")
        await context.close()
        await browser.close()
        
        # Find the recorded video and move it
        videos = glob.glob(os.path.join(record_dir, "*.webm"))
        if videos:
            shutil.move(videos[0], "public/assets/projects/raw_capture.webm")
            print("Saved video to public/assets/projects/raw_capture.webm")
        
asyncio.run(run())
