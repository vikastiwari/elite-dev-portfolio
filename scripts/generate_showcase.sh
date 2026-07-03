#!/bin/bash
set -e

echo "Starting Automated Showcase Pipeline..."

# 1. Ensure dependencies
npm install playwright gtts || true
pip install gtts --break-system-packages || true
mkdir -p scripts/output_videos
rm -f scripts/output_videos/*

# 2. Start the dev server in the background
echo "Starting portfolio server..."
npm run dev &
SERVER_PID=$!

# Wait for server to be ready
echo "Waiting for server to be ready on port 4321..."
while ! curl -s http://localhost:4321 > /dev/null; do
    sleep 1
done
echo "Server is ready!"

# 3. Record video using Playwright
echo "Recording UI..."
npx tsx scripts/record_showcase.ts

# 4. Stop the dev server
kill $SERVER_PID || true

# 5. Add audio and mux
echo "Adding Audio..."
python3 scripts/add_audio.py

# 6. Deploy locally to public assets
echo "Deploying to local public assets..."
cp scripts/output_videos/showcase_final.mp4 public/assets/showcase/

LOCAL_URL="/assets/showcase/showcase_final.mp4?v=2"

echo "Local Video URL: $LOCAL_URL"

# 7. Inject URL into portfolio config
echo "Updating portfolio.config.ts..."
sed -i "s|https://vikastiwari.github.io/elite-dev-cdn/showcase_final.mp4|$LOCAL_URL|g" src/config/portfolio.config.ts
sed -i "s|https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4|$LOCAL_URL|g" src/config/portfolio.config.ts

echo "Pipeline complete! The UI is now successfully linked to the external video."
echo "CRITICAL: Remember to push the elite-dev-cdn repository to GitHub to make the video live!"
