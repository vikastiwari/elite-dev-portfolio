import subprocess
import os

images = ["humanoid_parkour.png", "ball_breaker.png", "ats_ares.png"]
os.chdir("/home/vikas/Projects/elite-dev-portfolio/public/assets/projects/")

for img in images:
    orig = "orig_" + img
    if os.path.exists(img) and not os.path.exists(orig):
        os.rename(img, orig)
    
    cmd = [
        "ffmpeg", "-y", "-i", orig,
        "-lavfi",
        "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=luma_radius=min(h\,w)/20:luma_power=1:chroma_radius=min(cw\,ch)/20:chroma_power=1[bg];[0:v]scale=1920:1080:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2",
        img
    ]
    print(f"Processing {img}...")
    subprocess.run(cmd, check=True)
print("All images padded successfully!")
