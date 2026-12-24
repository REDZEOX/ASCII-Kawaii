# ASCII-Eyes

A minimal GitHub Pages site that turns MP4 video frames into animated ASCII characters. The page is black with no visible controls or text.

## Add your videos

1. Put your MP4 files in the `videos/` folder.
2. Open `videos.js`.
3. Add each exact filename to `window.ASCII_VIDEOS`, for example:

```js
window.ASCII_VIDEOS = [
  "eyes.mp4",
  "clip-002.mp4",
  "clip-003.mp4"
];
```

4. Save and upload the files to your GitHub repository.

The site randomly chooses a video when the page loads and avoids choosing the same filename twice in a row (where browser storage is available). The chosen video loops.

## Publish with GitHub Pages

1. Create a repository named `ASCII-Eyes`.
2. Upload `index.html`, `style.css`, `app.js`, `videos.js`, `README.md`, and the `videos/` folder.
3. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. After GitHub Pages publishes, open:

`https://redzeox.github.io/ASCII-Eyes/`

Replace `redzeox` if your GitHub username is different.

## Notes

- This is a browser-side conversion: the MP4 is decoded locally by the visitor's browser and drawn as ASCII characters.
- Videos are muted so autoplay can work on mobile browsers.
- Add only filenames that exist in `videos/`. Filenames are case-sensitive on GitHub Pages.
- GitHub has repository and individual-file size limits. 100+ videos may exceed practical GitHub storage/bandwidth limits; consider Git LFS or external video hosting if the collection is large. Git LFS is not a drop-in solution for GitHub Pages delivery, so test your hosting arrangement before uploading the whole library.
- For best performance, use reasonably compressed MP4 files. The ASCII render is capped at about 22 frames per second.
