export default function Player({ queue, onChange }) {
  const { episodes, index } = queue;
  const episode = episodes[index];
  return (
    <footer>
      <b>{episode.trackName}</b>
      <div>
        <button disabled={index === 0} onClick={() => onChange(index - 1)} aria-label="Previous">⏮</button>
        <audio key={episode.trackId} src={episode.episodeUrl} controls autoPlay
          onEnded={() => index < episodes.length - 1 && onChange(index + 1)} />
        <button disabled={index === episodes.length - 1} onClick={() => onChange(index + 1)} aria-label="Next">⏭</button>
      </div>
    </footer>
  );
}
