import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faPause,
  faRotateLeft,
  faRotateRight,
  faVolumeHigh,
  faCircleInfo,
  faListUl,
  faEllipsis,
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
  const titleViewportRef = useRef(null);
  const titleTextRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [marquee, setMarquee] = useState(false);

  // Detect long episode titles
  useEffect(() => {
    const viewport = titleViewportRef.current;
    const title = titleTextRef.current;

    if (!viewport || !title) return;

    const checkOverflow = () => {
      setMarquee(title.scrollWidth > viewport.clientWidth + 2);
    };

    checkOverflow();

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(viewport);

    return () => observer.disconnect();
  }, [episode.trackName]);

  const toggle = () => {
    const audio = audioRef.current;
    if (audio.paused) audio.play();
    else audio.pause();
  };

  const skip = (seconds) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = Math.max(
      0,
      Math.min(audio.currentTime + seconds, audio.duration || Infinity),
    );
  };

  function changeSpeed() {
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    audioRef.current.playbackRate = next;
    setSpeed(next);
  }

  const releaseDate = episode.releaseDate
    ? new Date(episode.releaseDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <footer className="player" dir="ltr">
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

      {/* LEFT: PLAYBACK CONTROLS */}
      <div className="player__controls">
        <button
          className="player__speed"
          onClick={changeSpeed}
          aria-label="Playback speed"
          title="Playback speed"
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

      {/* CENTER: EPISODE INFORMATION */}
      <div className="player__info">
        <img
          className="player__artwork"
          src={cover(episode.artworkUrl160, 120)}
          alt=""
        />

        <div className="player__metadata">
          <div
            className={`player__title-viewport ${marquee ? "is-scrolling" : ""}`}
            ref={titleViewportRef}
          >
            <div className="player__title-track">
              <b ref={titleTextRef}>{episode.trackName}</b>

              {marquee && <b aria-hidden="true">{episode.trackName}</b>}
            </div>
          </div>
        </div>

        <button
          className="player__more"
          aria-label="More episode options"
          title="More options"
          disabled
        >
          <FontAwesomeIcon icon={faEllipsis} />
        </button>
      </div>

      {/* RIGHT: EXTRA CONTROLS */}
      <div className="player__extra">
        <button
          aria-label="Episode information"
          title="Episode information"
          disabled
        >
          <FontAwesomeIcon icon={faCircleInfo} />
        </button>

        <button aria-label="Queue" title="Queue" disabled>
          <FontAwesomeIcon icon={faListUl} />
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
            onChange={(e) => {
              const v = Number(e.target.value);
              audioRef.current.volume = v;
              setVolume(v);
            }}
          />
        </div>
      </div>

      {/* BOTTOM PROGRESS */}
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
    </footer>
  );
}
