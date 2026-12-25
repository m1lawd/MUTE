// ========================================
// MUTE - AUDIO PLAYER
// ========================================

// SELECT ELEMENTS
// ========================================

const audio = document.querySelector("#audio-element");

const playerContainer = document.querySelector("#audio-player-container");

const playerArtwork = document.querySelector("#player-artwork");
const playerTitle = document.querySelector("#player-title");
const playerArtist = document.querySelector("#player-artist");

const playButton = document.querySelector("#player-play");
const previousButton = document.querySelector("#player-previous");
const nextButton = document.querySelector("#player-next");

const progressBar = document.querySelector("#player-progress");
const currentTimeDisplay = document.querySelector("#player-current-time");
const durationDisplay = document.querySelector("#player-duration");

const volumeControl = document.querySelector("#player-volume");

// ========================================
// PLAYER STATE
// ========================================

let currentEpisodes = [];
let currentEpisodeIndex = -1;
let hasStartedPlaying = false;

// ========================================
// FORMAT TIME
// ========================================

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// ========================================
// LOAD EPISODE
// ========================================

async function loadEpisode(episode, episodes, index) {
  if (!episode || !episode.episodeUrl) {
    console.error("Invalid episode data");
    return;
  }

  currentEpisodes = episodes;
  currentEpisodeIndex = index;

  // UPDATE EPISODE INFORMATION

  playerTitle.textContent = episode.trackName;
  playerArtist.textContent = episode.collectionName;

  playerArtwork.src = episode.artworkUrl600 || "Assets/logo.png";

  playerArtwork.alt = `${episode.collectionName} artwork`;

  // LOAD AUDIO

  audio.src = episode.episodeUrl;
  audio.load();

  try {
    await audio.play();

    hasStartedPlaying = true;

    playerContainer.classList.remove("audio-player--hidden");
  } catch (error) {
    console.error("Playback failed:", error);
  }
}

// ========================================
// PLAY / PAUSE CONTROL
// ========================================

const playIcon = playButton.querySelector("i");

// UPDATE PLAY BUTTON

function updatePlayButton() {
  if (audio.paused) {
    playIcon.classList.replace("fa-pause", "fa-play");

    playButton.setAttribute("aria-label", "Play");
  } else {
    playIcon.classList.replace("fa-play", "fa-pause");

    playButton.setAttribute("aria-label", "Pause");
  }
}

// TOGGLE PLAYBACK

async function togglePlayback() {
  if (!audio.src) {
    return;
  }

  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      console.error("Playback failed:", error);
    }
  } else {
    audio.pause();
  }
}

// EVENT LISTENERS

playButton.addEventListener("click", togglePlayback);

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);
