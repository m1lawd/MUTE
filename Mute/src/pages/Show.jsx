import { useEffect, useState } from "react";
import { getEpisodes } from "../lib/apple.js";
import { cover } from "../lib/img.js";

export default function Show({ show, library, setLibrary, onBack, onPlay }) {
  const [episodes, setEpisodes] = useState([]);
  const [status, setStatus] = useState("Loading episodes...");
  const saved = library.some((s) => s.id === show.id);

  useEffect(() => {
    getEpisodes(show.id)
      .then((found) => {
        setEpisodes(found);
        setStatus(found.length ? "" : "No playable episodes.");
      })
      .catch(() => setStatus("Couldn't load episodes."));
  }, [show.id]);

  return (
    <>
      <button onClick={onBack}>← Back</button>
      <header>
        <img src={cover(show.art, 400)} alt="" />
        <div>
          <h1>{show.title}</h1>
          <p>{show.author}</p>
          <button
            className="primary"
            onClick={() =>
              setLibrary(
                saved
                  ? library.filter((s) => s.id !== show.id)
                  : [show, ...library],
              )
            }
          >
            {saved ? "Remove from library" : "Add to library"}
          </button>
        </div>
      </header>
      <p>{status}</p>

      <div className="episode-list">
        {episodes.map((e, i) => (
          <button
            key={e.trackId}
            className="episode"
            dir="ltr"
            onClick={() => onPlay(episodes, i)}
          >
            <div className="episode__artwork-wrap">
              <img
                className="episode__artwork"
                src={cover(e.artworkUrl600 || show.art, 200)}
                alt=""
                loading="lazy"
              />
            </div>

            <span className="episode__content">
              <strong className="episode__title">
                EP {e.trackNumber || i + 1} - {e.trackName}
              </strong>

              <small className="episode__description">
                {e.shortDescription || e.description || show.author}
              </small>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
