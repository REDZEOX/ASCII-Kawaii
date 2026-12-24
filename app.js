(() => {
  "use strict";

  const video = document.getElementById("source");
  const canvas = document.getElementById("screen");
  const ctx = canvas.getContext("2d", { alpha: false });
  const chars = " .,:;irsXA253hMHGS#9B&@";
  const sample = document.createElement("canvas");
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });

  let cols = 100;
  let rows = 42;
  let cellW = 8;
  let cellH = 14;
  let frameHandle = 0;
  let lastDraw = 0;

  function chooseVideo(list) {
    if (!list.length) {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return null;
    }
    let previous = "";
    try { previous = localStorage.getItem("ascii-eyes-last") || ""; } catch (_) {}
    let choices = list.filter(name => name !== previous);
    if (!choices.length) choices = list;
    const selected = choices[Math.floor(Math.random() * choices.length)];
    try { localStorage.setItem("ascii-eyes-last", selected); } catch (_) {}
    return selected;
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(innerWidth * dpr);
    canvas.height = Math.floor(innerHeight * dpr);

    // Character grid is adapted to the screen; cap it to keep phones smooth.
    const fontPx = Math.max(7, Math.min(13, Math.floor(innerWidth / 55)));
    cellW = fontPx * 0.61;
    cellH = fontPx * 1.12;
    cols = Math.max(30, Math.min(180, Math.floor(canvas.width / (cellW * dpr))));
    rows = Math.max(18, Math.min(100, Math.floor(canvas.height / (cellH * dpr))));
    sample.width = cols;
    sample.height = rows;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function drawFrame(now) {
    frameHandle = requestAnimationFrame(drawFrame);
    if (video.paused || video.ended || video.readyState < 2) return;
    if (now - lastDraw < 45) return; // about 22 ASCII frames/sec
    lastDraw = now;

    sampleCtx.drawImage(video, 0, 0, cols, rows);
    const pixels = sampleCtx.getImageData(0, 0, cols, rows).data;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const fontPx = Math.max(7, Math.min(13, Math.floor(innerWidth / 55))) * dpr;
    const cw = canvas.width / cols;
    const ch = canvas.height / rows;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontPx}px monospace`;
    ctx.textBaseline = "top";
    ctx.textAlign = "center";

    let i = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++, i++) {
        const r = pixels[i * 4];
        const g = pixels[i * 4 + 1];
        const b = pixels[i * 4 + 2];
        const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        const charIndex = Math.min(chars.length - 1, Math.floor(brightness * (chars.length - 1)));
        const chChar = chars[charIndex];
        if (chChar === " ") continue;
        const shade = Math.max(70, Math.floor(brightness * 255));
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fillText(chChar, x * cw + cw / 2, y * ch);
      }
    }
  }

  async function start() {
    resize();
    const selected = chooseVideo(Array.isArray(window.ASCII_VIDEOS) ? window.ASCII_VIDEOS : []);
    if (!selected) return;

    video.src = `videos/${encodeURIComponent(selected).replace(/%2F/g, "/")}`;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;

    video.addEventListener("loadeddata", () => {
      video.play().then(() => {
        cancelAnimationFrame(frameHandle);
        frameHandle = requestAnimationFrame(drawFrame);
      }).catch(() => {
        // Muted autoplay is normally allowed. If a browser blocks it,
        // tapping the page starts playback without adding visible controls.
        const resume = () => video.play().then(() => {
          frameHandle = requestAnimationFrame(drawFrame);
        }).catch(() => {});
        document.addEventListener("pointerdown", resume, { once: true });
      });
    }, { once: true });
  }

  window.addEventListener("resize", resize);
  start();
})();
