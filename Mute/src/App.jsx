import { useState } from "react";
import { useStored } from "./lib/useStored.js";
import Sidebar from "./components/Sidebar.jsx";
import Player from "./components/Player.jsx";
import SignUp from "./pages/SignUp.jsx";
import Library from "./pages/Library.jsx";
import Explore from "./pages/Explore.jsx";
import Show from "./pages/Show.jsx";
import Settings from "./pages/Settings.jsx";

export default function App() {
  const [user, setUser] = useStored("mute:user", "");
  const [libraries, setLibraries] = useStored("mute:libraries", {});
  const [collapsed, setCollapsed] = useStored("mute:collapsed", false);
  const [page, setPage] = useState("library");
  const [show, setShow] = useState(null);
  const [queue, setQueue] = useState(null); // { episodes, index }

  if (!user) return <SignUp onDone={setUser} />;

  const library = libraries[user] ?? [];
  const setLibrary = (list) => setLibraries({ ...libraries, [user]: list });
  const go = (name) => { setPage(name); setShow(null); };

  const screens = {
    library: <Library shows={library} onOpen={setShow} onExplore={() => go("explore")} />,
    explore: <Explore onOpen={setShow} />,
    settings: (
      <Settings user={user} onClear={() => setLibrary([])}
        onSignOut={() => { setUser(""); setQueue(null); go("library"); }} />
    ),
  };

  return (
    <div className={collapsed ? "app collapsed" : "app"}>
      <Sidebar page={page} onGo={go} user={user} onToggle={() => setCollapsed(!collapsed)} />
      <main>
        {/* Explore پنهان می‌شود تا نتایج جستجو پاک نشوند */}
        {show && (
          <Show key={show.id} show={show} library={library} setLibrary={setLibrary}
            onBack={() => setShow(null)} onPlay={(episodes, index) => setQueue({ episodes, index })} />
        )}
        <div hidden={!!show || page !== "explore"}>{screens.explore}</div>
        {!show && page !== "explore" && screens[page]}
      </main>
      {queue && <Player queue={queue} onChange={(index) => setQueue({ ...queue, index })} />}
    </div>
  );
}
