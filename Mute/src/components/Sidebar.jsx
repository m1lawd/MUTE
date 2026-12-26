import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTableCellsLarge,
  faCompass,
  faGear,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

const items = [
  ["library", faTableCellsLarge, "Library"],
  ["explore", faCompass, "Explore"],
];

export default function Sidebar({ page, onGo, onToggle, user }) {
  return (
    <aside>
      <button className="brand" onClick={onToggle} aria-label="Toggle sidebar">
        <span>
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
        </span>
        <em>Mute</em>
      </button>

      {items.map(([id, icon, label]) => (
        <button
          key={id}
          title={label}
          className={page === id ? "active" : ""}
          onClick={() => onGo(id)}
        >
          <span>
            <FontAwesomeIcon icon={icon} />
          </span>
          <em>{label}</em>
        </button>
      ))}

      <button
        title="Settings"
        className={page === "settings" ? "settings active" : "settings"}
        onClick={() => onGo("settings")}
      >
        <span>
          <FontAwesomeIcon icon={faGear} />
        </span>
        <em>Settings</em>
      </button>

      <hr />

      <button onClick={() => onGo("settings")}>
        <span>{user[0].toUpperCase()}</span>
        <em>{user}</em>
      </button>
    </aside>
  );
}
