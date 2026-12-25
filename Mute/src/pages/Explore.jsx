import { useState } from "react";
import Grid from "../components/Grid.jsx";
import { searchShows } from "../lib/apple.js";

export default function Explore({ onOpen }) {
  const [query, setQuery] = useState("");
  const [shows, setShows] = useState([]);
  const [status, setStatus] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setStatus("Searching...");
    try {
      const found = await searchShows(query);
      setShows(found);
      setStatus(found.length ? "" : "No shows found.");
    } catch {
      setStatus("Search failed. Check your connection.");
    }
  }

  return (
    <>
      <h1>Explore</h1>
      <form onSubmit={submit}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search podcasts, then press Enter" />
      </form>
      <p>{status}</p>
      <Grid shows={shows} onOpen={onOpen} />
    </>
  );
}
