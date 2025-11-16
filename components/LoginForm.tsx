import { useState } from "react";
import clsx from "clsx";
import { AgentUser } from "@/types/agent";

interface LoginFormProps {
  onSubmit: (user: AgentUser) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("Tell us your name so we can personalize suggestions.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Add a valid email so we can sync your session later.");
      return;
    }

    setError(null);
    onSubmit({ name: name.trim(), email: email.trim() });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Sign in to unlock the agent</h2>
      <p className="muted">
        NovaGuide introduces you to AI tools, reliable tutorials, and practical
        adoption plans tailored to your interests.
      </p>
      <label>
        <span>Name</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ada Lovelace"
          autoComplete="name"
        />
      </label>
      <label>
        <span>Email</span>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@future.com"
          autoComplete="email"
        />
      </label>
      {error ? <p className="error">{error}</p> : null}
      <button
        type="submit"
        className={clsx("btn", { disabled: !name || !email })}
        disabled={!name || !email}
      >
        Enter
      </button>
    </form>
  );
}
