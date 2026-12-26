export default function Settings({ user, memberNumber, onSignOut, onClear }) {
  return (
    <>
      <h1>Settings</h1>
      <p>Signed in as {user}.</p>
      {memberNumber && (
        <p>
          Member #{memberNumber}
          {memberNumber <= 100 && " · First 100 🏅"}
        </p>
      )}
      <button onClick={onClear}>Clear library</button>
      <button onClick={onSignOut}>Sign out</button>
    </>
  );
}
