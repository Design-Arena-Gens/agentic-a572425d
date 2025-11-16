import { AgentConsole } from "@/components/AgentConsole";

export default function HomePage() {
  return (
    <main className="app-shell">
      <section className="hero">
        <span className="subtle">NovaGuide Agent</span>
        <h1>Discover AI tools and jump-start your next breakthrough</h1>
        <p>
          A modern guide for the new generation curious about health,
          prosperity, creativity, and technology. Sign in, ask anything, and get
          actionable resources in seconds.
        </p>
      </section>
      <AgentConsole />
    </main>
  );
}
