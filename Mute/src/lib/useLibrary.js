import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";

const toRow = (s) => ({
  show_id: s.id,
  title: s.title,
  author: s.author,
  art: s.art,
});

// Moves shows saved by the old localStorage version into the database, once
async function uploadOldLibrary(userId) {
  const all = JSON.parse(localStorage.getItem("mute:libraries")) ?? {};
  if (!all[userId]?.length) return;
  const { error } = await supabase
    .from("library")
    .upsert(all[userId].map(toRow), { ignoreDuplicates: true });
  if (error) return;
  delete all[userId];
  localStorage.setItem("mute:libraries", JSON.stringify(all));
}

export function useLibrary(userId) {
  const [shows, setShows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setShows([]);
    setError("");
    if (!userId) return;
    let cancelled = false;

    async function load() {
      await uploadOldLibrary(userId);
      const { data, error } = await supabase
        .from("library")
        .select("id:show_id, title, author, art")
        .order("added_at", { ascending: false });
      if (cancelled) return;
      if (error) setError("Couldn't load your library.");
      else setShows(data);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Update the screen first, then the database
  async function save(next) {
    const previous = shows;
    setShows(next);
    setError("");

    const added = next.filter((s) => !previous.some((p) => p.id === s.id));
    const removed = previous
      .filter((p) => !next.some((s) => s.id === p.id))
      .map((p) => p.id);

    const results = await Promise.all([
      added.length ? supabase.from("library").insert(added.map(toRow)) : {},
      removed.length
        ? supabase.from("library").delete().in("show_id", removed)
        : {},
    ]);
    if (results.some((r) => r.error)) {
      setShows(previous);
      setError("Couldn't save. Check your connection.");
    }
  }

  return [shows, save, error];
}
