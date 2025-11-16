"use client";

import { useState } from "react";
import clsx from "clsx";
import { AgentResponse, AgentUser } from "@/types/agent";
import { ResponseCard } from "./ResponseCard";
import { LoginForm } from "./LoginForm";

export function AgentConsole() {
  const [user, setUser] = useState<AgentUser | null>(null);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState<AgentResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const handlePromptSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt,
          user
        })
      });

      if (!res.ok) {
        const issue = await res.json();
        throw new Error(issue?.message ?? "Failed to reach NovaGuide.");
      }

      const data = (await res.json()) as {
        ok: boolean;
        response?: AgentResponse;
      };

      if (!data.ok || !data.response) {
        throw new Error("NovaGuide could not craft a response just now.");
      }

      setResponse(data.response);
      setHistory((prev) => [prompt, ...prev.slice(0, 4)]);
      setPrompt("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <LoginForm onSubmit={setUser} />;
  }

  return (
    <div className="agent-shell">
      <section className="card">
        <header>
          <h2>Welcome back, {user.name.split(" ")[0]}!</h2>
          <p className="muted">
            Drop a topic and NovaGuide will brief you, highlight a YouTube deep
            dive, and recommend AI copilots with quick start steps.
          </p>
        </header>

        <form className="agent-input" onSubmit={handlePromptSubmit}>
          <label>
            <span>What should NovaGuide explore?</span>
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              rows={3}
              placeholder="e.g. Build a personal finance tracker with AI automations"
            />
          </label>
          {error ? <p className="error">{error}</p> : null}
          <button
            type="submit"
            className={clsx("btn", { disabled: loading || !prompt })}
            disabled={loading || !prompt}
          >
            {loading ? "Generating..." : "Generate Playbook"}
          </button>
        </form>

        {history.length > 0 ? (
          <div>
            <p className="subtle">Recent topics:</p>
            <div className="recent-keywords">
              {history.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <ResponseCard response={response} isLoading={loading} />
    </div>
  );
}
