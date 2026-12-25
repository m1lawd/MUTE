export default function SignUp({ onDone }) {
  function submit(e) {
    e.preventDefault();
    const name = new FormData(e.target).get("name").trim();
    if (name) onDone(name);
  }
  return (
    <form className="signup" onSubmit={submit}>
      <h1>Mute</h1>
      <p>Mute the world. Press play.</p>
      <input name="name" placeholder="Choose a username" maxLength="30" required autoFocus />
      <button className="primary">Start listening</button>
    </form>
  );
}
