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
      {episodes.map((e, i) => (
        <button
          key={e.trackId}
          className="episode"
          onClick={() => onPlay(episodes, i)}
        >
          ▶ {e.trackName}{" "}
          <small>{new Date(e.releaseDate).toLocaleDateString()}</small>
        </button>
      ))}
    </>
  );
}
