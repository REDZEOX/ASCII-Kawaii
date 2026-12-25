(() => {
  "use strict";
  const video = document.getElementById("source");
  const canvas = document.getElementById("screen");
  const ctx = canvas.getContext("2d", { alpha: false });
  const sample = document.createElement("canvas");
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  const chars = " .,:;irsXA253hMHGS#9B&@";
  let cols = 100, rows = 42, frameHandle = 0, lastDraw = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(innerWidth * dpr);
    canvas.height = Math.floor(innerHeight * dpr);
    const fontPx = Math.max(7, Math.min(13, Math.floor(innerWidth / 55)));
    const cellW = fontPx * 0.61, cellH = fontPx * 1.12;
    cols = Math.max(30, Math.min(180, Math.floor(innerWidth / cellW)));
    rows = Math.max(18, Math.min(100, Math.floor(innerHeight / cellH)));
    sample.width = cols;
    sample.height = rows;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function chooseVideo(list) {
    if (!list.length) return null;
    let previous = "";
    try { previous = localStorage.getItem("ascii-eyes-last") || ""; } catch (_) {}
    let choices = list.filter(name => name !== previous);
    if (!choices.length) choices = list;
    const selected = choices[Math.floor(Math.random() * choices.length)];
    try { localStorage.setItem("ascii-eyes-last", selected); } catch (_) {}
    return selected;
  }

  function drawFrame(now) {
    frameHandle = requestAnimationFrame(drawFrame);
    if (video.paused || video.ended || video.readyState < 2 || now - lastDraw < 45) return;
    lastDraw = now;
    sampleCtx.drawImage(video, 0, 0, cols, rows);
    const pixels = sampleCtx.getImageData(0, 0, cols, rows).data;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const fontPx = Math.max(7, Math.min(13, Math.floor(innerWidth / 55))) * dpr;
    const cw = canvas.width / cols, ch = canvas.height / rows;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontPx}px monospace`;
    ctx.textBaseline = "top";
    ctx.textAlign = "center";
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        const brightness = (pixels[i] * 0.299 + pixels[i + 1] * 0.587 + pixels[i + 2] * 0.114) / 255;
        const chChar = chars[Math.min(chars.length - 1, Math.floor(brightness * (chars.length - 1)))];
        if (chChar === " ") continue;
        const shade = Math.max(70, Math.floor(brightness * 255));
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fillText(chChar, x * cw + cw / 2, y * ch);
      }
    }
  }

  function start() {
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
