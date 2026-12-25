export default function Grid({ shows, onOpen }) {
  return (
    <div className="grid">
      {shows.map((s) => (
        <button key={s.id} className="card" onClick={() => onOpen(s)}>
          <img src={s.art} alt="" loading="lazy" />
          <b>{s.title}</b>
          <small>{s.author}</small>
        </button>
      ))}
    </div>
  );
}
