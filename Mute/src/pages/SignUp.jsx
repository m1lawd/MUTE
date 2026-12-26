import { useState } from "react";
import { supabase } from "../lib/supabase.js";

export default function SignUp() {
  const [isNew, setIsNew] = useState(true);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const { username, email, password } = Object.fromEntries(
      new FormData(e.target),
    );
    setBusy(true);
    setMessage("");
    const { data, error } = isNew
      ? await supabase.auth.signUp({
          email,
          password,
          options: { data: { username: username.trim() } },
        })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMessage(error.message);
    else if (!data.session)
      setMessage("Check your email to confirm your account.");
  }

  return (
    <form className="signup" onSubmit={submit}>
      <h1>Mute</h1>
      <p>Mute the world. Press play.</p>
      {isNew && (
        <input name="username" placeholder="Username" maxLength="30" required />
      )}
      <input
        name="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password (8+ characters)"
        minLength="8"
        autoComplete={isNew ? "new-password" : "current-password"}
        required
      />
      <button className="primary" disabled={busy}>
        {busy ? "Please wait..." : isNew ? "Create account" : "Sign in"}
      </button>
      <button
        type="button"
        onClick={() => {
          setIsNew(!isNew);
          setMessage("");
        }}
      >
        {isNew ? "I already have an account" : "Create a new account"}
      </button>
      <p role="alert">{message}</p>
    </form>
  );
}
