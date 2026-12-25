const items = [["library", "▦", "Library"], ["explore", "◎", "Explore"], ["settings", "⚙", "Settings"]];

export default function Sidebar({ page, onGo, onToggle, user }) {
  return (
    <aside>
      <button onClick={onToggle} aria-label="Toggle sidebar"><span>☰</span><em>Mute</em></button>
      {items.map(([id, icon, label]) => (
        <button key={id} title={label} className={page === id ? "active" : ""} onClick={() => onGo(id)}>
          <span>{icon}</span><em>{label}</em>
        </button>
      ))}
      <button className="bottom" onClick={() => onGo("settings")}>
        <span>{user[0].toUpperCase()}</span><em>{user}</em>
      </button>
    </aside>
  );
}
