import { AgentResponse } from "@/types/agent";

interface ResponseCardProps {
  response: AgentResponse | null;
  isLoading?: boolean;
}

export function ResponseCard({ response, isLoading = false }: ResponseCardProps) {
  if (isLoading) {
    return (
      <div className="response-card">
        <p className="muted">Synthesizing insights, tools, and tutorials…</p>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="response-card">
        <p className="muted">
          Ask about anything—health, money, creativity, product development—and
          NovaGuide will spotlight credible explainers, AI copilots, and how to
          get hands-on today.
        </p>
      </div>
    );
  }

  return (
    <div className="response-grid">
      <section className="response-card">
        <h3>Rapid Brief</h3>
        <p>{response.summary}</p>
      </section>

      <section className="response-card">
        <h3>Watch & Learn</h3>
        <a href={response.youtube.url} target="_blank" rel="noreferrer">
          {response.youtube.title}
        </a>
        <p className="subtle">Channel: {response.youtube.channel}</p>
      </section>

      <section className="response-card tool-grid">
        <div>
          <h3>AI Tools to Try</h3>
          <p className="subtle">
            Add them to your stack, then experiment with the guided steps.
          </p>
        </div>

        {response.tools.map((tool) => (
          <article key={tool.name} className="tool-card">
            <a href={tool.link} target="_blank" rel="noreferrer">
              {tool.name}
            </a>
            <p>{tool.description}</p>
            <ul>
              {tool.usageSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="response-card">
        <h3>Further Research</h3>
        <div className="recent-keywords">
          {response.searchKeywords.map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
