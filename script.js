  function getAudio(btn) {
  return btn.closest(".audio-card").querySelector("audio");
}

function playAudio(btn) {
  getAudio(btn).play();
}

function pauseAudio(btn) {
  getAudio(btn).pause();
}

function volumeUp(btn) {
  const audio = getAudio(btn);
  audio.volume = Math.min(1, audio.volume + 0.1);
}

function volumeDown(btn) {
  const audio = getAudio(btn);
  audio.volume = Math.max(0, audio.volume - 0.1);
}

function speedUp(btn) {
  const audio = getAudio(btn);
  audio.playbackRate = Math.min(3, audio.playbackRate + 0.25);
}

function speedDown(btn) {
  const audio = getAudio(btn);
  audio.playbackRate = Math.max(0.25, audio.playbackRate - 0.25);
}

function muteToggle(btn) {
  const audio = getAudio(btn);
  audio.muted = !audio.muted;
}
