import Grid from "../components/Grid.jsx";

export default function Library({ shows, onOpen, onExplore }) {
  return (
    <>
      <h1>Library</h1>
      {shows.length === 0 && (
        <div className="empty">
          <p>Your library is empty.</p>
          <button className="primary" onClick={onExplore}>
            Add a podcast
          </button>
        </div>
      )}
      <Grid shows={shows} onOpen={onOpen} />
    </>
  );
}
