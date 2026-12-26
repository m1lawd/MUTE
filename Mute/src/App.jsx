import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";
import { useStored } from "./lib/useStored.js";
import Sidebar from "./components/Sidebar.jsx";
import Player from "./components/Player.jsx";
import SignUp from "./pages/SignUp.jsx";
import Library from "./pages/Library.jsx";
import Explore from "./pages/Explore.jsx";
import Show from "./pages/Show.jsx";
import Settings from "./pages/Settings.jsx";

export default function App() {
  const [session, setSession] = useState(undefined); // undefined = هنوز در حال بررسی
  const [profile, setProfile] = useState(null);
  const [libraries, setLibraries] = useStored("mute:libraries", {});
  const [collapsed, setCollapsed] = useStored("mute:collapsed", false);
  const [page, setPage] = useState("library");
  const [show, setShow] = useState(null);
  const [queue, setQueue] = useState(null); // { episodes, index }

  const userId = session?.user.id;

  // هر وقت کاربر وارد یا خارج شود، session عوض می‌شود
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, current) =>
      setSession(current),
    );
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setProfile(null);
    if (!userId) return;
    supabase
      .from("profiles")
      .select("username, member_number")
      .maybeSingle()
      .then(({ data }) => setProfile(data));
  }, [userId]);

  if (session === undefined) return null;
  if (!session) return <SignUp />;

  const user =
    profile?.username ?? session.user.user_metadata.username ?? "user";

  const library = libraries[userId] ?? [];
  const setLibrary = (list) => setLibraries({ ...libraries, [userId]: list });
  const go = (name) => {
    setPage(name);
    setShow(null);
  };

  const screens = {
    library: (
      <Library
        shows={library}
        onOpen={setShow}
        onExplore={() => go("explore")}
      />
    ),
    explore: <Explore onOpen={setShow} />,
    settings: (
      <Settings
        user={user}
        memberNumber={profile?.member_number}
        onClear={() => setLibrary([])}
        onSignOut={() => {
          supabase.auth.signOut({ scope: "local" });
          setQueue(null);
          go("library");
        }}
      />
    ),
  };

  return (
    <div className={collapsed ? "app collapsed" : "app"}>
      <Sidebar
        page={page}
        onGo={go}
        user={user}
        onToggle={() => setCollapsed(!collapsed)}
      />
      <main>
        {/* Explore پنهان می‌شود تا نتایج جستجو پاک نشوند */}
        {show && (
          <Show
            key={show.id}
            show={show}
            library={library}
            setLibrary={setLibrary}
            onBack={() => setShow(null)}
            onPlay={(episodes, index) => setQueue({ episodes, index })}
          />
        )}
        <div hidden={!!show || page !== "explore"}>{screens.explore}</div>
        {!show && page !== "explore" && screens[page]}
      </main>
      {queue && (
        <Player
          queue={queue}
          onChange={(index) => setQueue({ ...queue, index })}
        />
      )}
    </div>
  );
}
