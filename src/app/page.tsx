const supportedTools = [
  "Cursor",
  "GitHub Copilot",
  "Claude",
  "ChatGPT",
  "Anthropic API",
  "OpenAI API",
  "Gemini",
  "Windsurf",
];

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Free AI spend audit</p>
        <h1>Find the AI tools quietly draining your runway.</h1>
        <p className="lede">
          Enter your team size, plans, seats, and monthly spend. Get a clear audit with
          savings, downgrade options, and Credex credit opportunities after the math is
          done.
        </p>
        <a className="primaryButton" href="#audit-form">
          Start audit
        </a>
      </section>

      <section className="panel" id="audit-form" aria-labelledby="form-title">
        <div>
          <p className="eyebrow">MVP scaffold</p>
          <h2 id="form-title">Audit form comes next</h2>
          <p>
            The first implementation pass will replace this scaffold with the required
            persisted spend input form, audit engine, result page, lead capture, and
            shareable URL flow.
          </p>
        </div>
        <ul className="toolGrid" aria-label="Supported tools">
          {supportedTools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

