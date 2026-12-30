for (const player of document.querySelectorAll("[data-player]")) {
  const get = (name) => player.querySelector(`[data-${name}]`);
  const video = player.querySelector("video");
  const play = get("play");
  const seek = get("seek");
  const rate = get("rate");
  const mute = get("mute");
  const fullscreen = get("fullscreen");
  const captions = get("captions");
  const controls = get("controls");
  const error = get("error");

  const label = (button, text) => {
    button.setAttribute("aria-label", text);
    button.title = text;
  };
  const time = (seconds) => {
    const total = Math.floor(seconds || 0);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  };
  const syncTime = () => {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    seek.disabled = !duration;
    seek.max = duration || 1;
    seek.value = video.currentTime;
    seek.style.setProperty("--progress", `${duration ? video.currentTime / duration * 100 : 0}%`);
    seek.setAttribute("aria-valuetext", `${time(video.currentTime)} of ${time(duration)}`);
    get("elapsed").textContent = time(video.currentTime);
    get("duration").textContent = time(duration);
  };
  const syncPlayback = () => {
    const active = !video.paused && !video.ended;
    get("play-icon").toggleAttribute("hidden", active);
    get("pause-icon").toggleAttribute("hidden", !active);
    label(play, active ? "Pause video" : "Play video");
  };
  const syncMute = () => {
    const silent = video.muted || video.volume === 0;
    label(mute, silent ? "Unmute video" : "Mute video");
    get("cross").toggleAttribute("hidden", !silent);
    get("wave").toggleAttribute("hidden", silent);
  };
  const fail = () => {
    controls.hidden = true;
    error.hidden = false;
    player.classList.remove("is-enhanced");
    video.controls = true;
  };
  const togglePlayback = () => {
    if (video.controls) return;
    if (video.paused || video.ended) {
      video.play().catch(() => {
        if (video.error) fail();
        syncPlayback();
      });
    } else {
      video.pause();
    }
  };

  play.addEventListener("click", togglePlayback);
  video.addEventListener("click", togglePlayback);
  for (const event of ["play", "pause", "ended"]) video.addEventListener(event, syncPlayback);
  for (const event of ["loadedmetadata", "durationchange", "timeupdate", "seeked"]) {
    video.addEventListener(event, syncTime);
  }
  video.addEventListener("volumechange", syncMute);
  video.addEventListener("error", fail);
  seek.addEventListener("input", () => {
    video.currentTime = Number(seek.value);
    syncTime();
  });
  seek.addEventListener("keydown", (event) => {
    const offsets = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 };
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + offsets[event.key]));
    syncTime();
  });
  const rates = [1, 1.25, 1.5, 2, 0.5, 0.75];
  rate.addEventListener("click", () => {
    video.playbackRate = rates[(rates.indexOf(video.playbackRate) + 1) % rates.length];
    rate.textContent = `${video.playbackRate}×`;
    label(rate, `Playback speed: ${rate.textContent}`);
  });
  mute.addEventListener("click", () => {
    if (video.volume === 0) {
      video.volume = 1;
      video.muted = false;
    } else {
      video.muted = !video.muted;
    }
    syncMute();
  });
  if (captions) {
    const track = video.querySelector("track").track;
    captions.addEventListener("click", () => {
      track.mode = track.mode === "showing" ? "disabled" : "showing";
      captions.setAttribute("aria-pressed", String(track.mode === "showing"));
    });
  }
  fullscreen.hidden = !(document.fullscreenEnabled && player.requestFullscreen) && !video.webkitEnterFullscreen;
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === player) await document.exitFullscreen();
      else if (document.fullscreenEnabled && player.requestFullscreen) await player.requestFullscreen();
      else video.webkitEnterFullscreen?.();
    } catch (error) {
      if (video.webkitEnterFullscreen && video.readyState) video.webkitEnterFullscreen();
      else console.warn("Fullscreen is unavailable.", error);
    }
  });
  document.addEventListener("fullscreenchange", () => {
    label(fullscreen, document.fullscreenElement === player ? "Exit fullscreen" : "Enter fullscreen");
  });
  if (video.error) {
    fail();
    continue;
  }
  syncTime();
  syncPlayback();
  syncMute();
  player.classList.add("is-enhanced");
  controls.hidden = false;
  video.controls = false;
}
