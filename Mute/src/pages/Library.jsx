import Grid from "../components/Grid.jsx";

export default function Library({ shows, onOpen, onExplore }) {
  return (
    <>
      <h1>Library</h1>
      {shows.length === 0 && (
        <>
          <p>Your library is empty.</p>
          <button className="primary" onClick={onExplore}>Add a podcast</button>
        </>
      )}
      <Grid shows={shows} onOpen={onOpen} />
    </>
  );
}
