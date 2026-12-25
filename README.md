# ASCII-Eyes

Minimal black GitHub Pages site that renders MP4 videos as animated ASCII characters in the browser.

## Included videos
Eight supplied MP4 videos are already in `videos/` and listed in `videos.js`.

## Add more videos
1. Copy MP4 files into `videos/`.
2. Add each exact filename to the `window.ASCII_VIDEOS` array in `videos.js`.
3. Upload the updated project to GitHub.

The page randomly chooses a video on each page load, avoids the last selected filename where browser storage is available, and loops the selected video. Audio is muted for mobile autoplay.

## Publish
1. Create a GitHub repository named `ASCII-Eyes`.
2. Upload the contents of this folder to the repository root.
3. Go to **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Open `https://redzeox.github.io/ASCII-Eyes/` (replace `redzeox` with your GitHub username if needed).

## Notes
- Conversion happens live in the visitor's browser; MP4s are not pre-converted.
- Use compressed MP4s for smoother performance. The renderer targets about 22 ASCII frames per second.
- GitHub repository size and bandwidth limits matter as the library grows. Eight videos are included here; for 100+ large clips, consider external video hosting/CDN rather than committing every large MP4 to the repository.
