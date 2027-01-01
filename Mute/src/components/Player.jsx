import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faPlay,
  faPause,
  faBackwardStep,
  faForwardStep,
  faRotateLeft,
  faRotateRight,
  faVolumeHigh,
} from "@fortawesome/free-solid-svg-icons";

import { cover } from "../lib/img.js";

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(Math.floor(seconds % 60)).padStart(2, "0");

  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

const speeds = [1, 1.25, 1.5, 2];

export default function Player({ queue, onChange }) {
  const { episodes, index } = queue;
  const episode = episodes[index];

  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);

  if (!episode) return null;

  // PLAY / PAUSE
  const toggle = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((error) => {
        console.error("Playback failed:", error);
      });
    } else {
      audio.pause();
    }
  };

  // SKIP
  const skip = (seconds) => {
    const audio = audioRef.current;

    if (!audio) return;

    const nextTime = Math.max(
      0,
      Math.min(audio.currentTime + seconds, audio.duration || Infinity),
    );

    audio.currentTime = nextTime;
  };

  // PLAYBACK SPEED
  const changeSpeed = () => {
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];

    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }

    setSpeed(next);
  };

  // VOLUME
  const changeVolume = (value) => {
    const nextVolume = Number(value);

    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }

    setVolume(nextVolume);
  };

  // SEEK
  const seek = (value) => {
    const nextTime = Number(value);

    if (!audioRef.current) return;

    audioRef.current.currentTime = nextTime;
    setTime(nextTime);
  };

  return createPortal(
    <footer className="player">
      {/* AUDIO ENGINE */}
      <audio
        ref={audioRef}
        src={episode.episodeUrl}
        autoPlay
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEmptied={() => {
          setPlaying(false);
          setTime(0);
          setDuration(0);
        }}
        onLoadedMetadata={(event) => {
          event.target.playbackRate = speed;
          event.target.volume = volume;
          setDuration(event.target.duration);
        }}
        onTimeUpdate={(event) => {
          setTime(event.target.currentTime);
        }}
        onEnded={() => {
          if (index < episodes.length - 1) {
            onChange(index + 1);
          }
        }}
      />

      {/* EPISODE INFO */}
      <div className="player__info">
        <img
          className="player__artwork"
          src={cover(episode.artworkUrl160, 120)}
          alt=""
        />

        <div className="player__metadata">
          <div className="player__title-viewport">
            <b title={episode.trackName}>{episode.trackName}</b>
          </div>
        </div>
      </div>

      {/* PLAYBACK CONTROLS */}
      <div className="player__controls">
        <button
          className="player__speed"
          onClick={changeSpeed}
          aria-label={`Playback speed ${speed} times`}
        >
          {speed}×
        </button>

        <button onClick={() => skip(-15)} aria-label="Back 15 seconds">
          <FontAwesomeIcon icon={faRotateLeft} />
          <small>15</small>
        </button>

        <button
          className="player__play"
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
        >
          <FontAwesomeIcon icon={playing ? faPause : faPlay} />
        </button>

        <button onClick={() => skip(30)} aria-label="Forward 30 seconds">
          <FontAwesomeIcon icon={faRotateRight} />
          <small>30</small>
        </button>
      </div>

      {/* RIGHT CONTROLS */}
      <div className="player__extra">
        <button aria-label="Episode information">
          <span>ⓘ</span>
        </button>

        <button aria-label="Episode list">
          <span>☷</span>
        </button>

        <div className="player__volume">
          <FontAwesomeIcon icon={faVolumeHigh} />

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            aria-label="Volume"
            onChange={(event) => {
              changeVolume(event.target.value);
            }}
          />
        </div>
      </div>

      {/* PROGRESS */}
      <div className="player__progress">
        <span>{formatTime(time)}</span>

        <input
          type="range"
          min="0"
          max={duration || 0}
          value={Math.min(time, duration || 0)}
          aria-label="Seek"
          onChange={(event) => {
            seek(event.target.value);
          }}
        />

        <span>{formatTime(duration)}</span>
      </div>
    </footer>,
    document.body,
  );
}
