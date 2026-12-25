export default function Settings({ user, onSignOut, onClear }) {
  return (
    <>
      <h1>Settings</h1>
      <p>Signed in as {user}. Your data stays on this computer.</p>
      <button onClick={onClear}>Clear library</button>
      <button onClick={onSignOut}>Sign out</button>
    </>
  );
}
