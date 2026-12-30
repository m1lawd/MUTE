import { useRef, useState } from "react";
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

  const toggle = () => {
    const audio = audioRef.current;
    if (audio.paused) audio.play();
    else audio.pause();
  };
  const skip = (seconds) => (audioRef.current.currentTime += seconds);

  function changeSpeed() {
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    audioRef.current.playbackRate = next;
    setSpeed(next);
  }

  return (
    <footer className="player">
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
        onLoadedMetadata={(e) => {
          e.target.playbackRate = speed;
          e.target.volume = volume;
          setDuration(e.target.duration);
        }}
        onTimeUpdate={(e) => setTime(e.target.currentTime)}
        onEnded={() => index < episodes.length - 1 && onChange(index + 1)}
      />

      <div className="player__info">
        <img src={cover(episode.artworkUrl160, 120)} alt="" />
        <b title={episode.trackName}>{episode.trackName}</b>
      </div>

      <div className="player__center">
        <div className="player__buttons">
          <button
            disabled={index === 0}
            onClick={() => onChange(index - 1)}
            aria-label="Previous episode"
          >
            <FontAwesomeIcon icon={faBackwardStep} />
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
          <button
            disabled={index === episodes.length - 1}
            onClick={() => onChange(index + 1)}
            aria-label="Next episode"
          >
            <FontAwesomeIcon icon={faForwardStep} />
          </button>
        </div>
        <div className="player__progress">
          <span>{formatTime(time)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={time}
            aria-label="Seek"
            onChange={(e) => {
              audioRef.current.currentTime = Number(e.target.value);
              setTime(Number(e.target.value));
            }}
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player__extra">
        <button onClick={changeSpeed} aria-label="Playback speed">
          {speed}×
        </button>
        <FontAwesomeIcon icon={faVolumeHigh} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          aria-label="Volume"
          onChange={(e) => {
            const v = Number(e.target.value);
            audioRef.current.volume = v;
            setVolume(v);
          }}
        />
      </div>
    </footer>
  );
}
