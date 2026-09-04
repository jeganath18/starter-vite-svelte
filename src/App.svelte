<script>
  import Counter from './lib/Counter.svelte';

  const steps = [
    {
      k: '01',
      title: 'Edit the page',
      body: 'Open <code>src/App.svelte</code> and change this text. Vite hot-reloads instantly.',
    },
    {
      k: '02',
      title: 'Add components',
      body: 'Drop new <code>.svelte</code> files in <code>src/lib/</code> and import them.',
    },
    {
      k: '03',
      title: 'Ship it',
      body: 'Push to your repo — ngris rebuilds <code>dist/</code> and redeploys automatically.',
    },
  ];
</script>

<main>
  <header class="hero">
    <span class="badge">
      <span class="dot"></span>
      Deployed on ngris
    </span>

    <h1>
      Your <span class="grad">Svelte + Vite</span> starter
      is live.
    </h1>

    <p class="lede">
      This is a real, editable starter — not a placeholder. It builds to
      <code>dist/</code> and deploys to ngris in one click. Make it yours.
    </p>

    <div class="cta">
      <a class="btn primary" href="https://svelte.dev" target="_blank" rel="noreferrer">
        Svelte docs
      </a>
      <a class="btn ghost" href="https://ngris.com" target="_blank" rel="noreferrer">
        ngris platform
      </a>
    </div>

    <div class="demo">
      <Counter />
      <span class="demo-hint">
        A tiny interactive component — proof the build works end to end.
      </span>
    </div>
  </header>

  <section class="steps">
    {#each steps as s}
      <article class="card">
        <span class="k">{s.k}</span>
        <h3>{s.title}</h3>
        <p>{@html s.body}</p>
      </article>
    {/each}
  </section>

  <section class="edit">
    <h2>Where to edit</h2>
    <ul class="files">
      <li><code>src/App.svelte</code> — this page</li>
      <li><code>src/lib/</code> — your components</li>
      <li><code>src/app.css</code> — global styles &amp; theme tokens</li>
      <li><code>index.html</code> — page shell &amp; metadata</li>
    </ul>

    <div class="run">
      <span class="run-label">Run locally</span>
      <pre><code>npm install
npm run dev</code></pre>
    </div>
  </section>

  <footer class="foot">
    Built with Svelte + Vite · Deployed on
    <a href="https://ngris.com" target="_blank" rel="noreferrer">ngris</a>
  </footer>
</main>

<style>
  main {
    width: 100%;
    max-width: 880px;
    margin: 0 auto;
    padding: clamp(2rem, 5vw, 4.5rem) 1.25rem 3rem;
    flex: 1;
  }

  .hero {
    text-align: center;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: var(--muted);
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 999px;
    padding: 0.4rem 0.85rem;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-soft);
  }

  h1 {
    font-size: clamp(2rem, 6vw, 3.25rem);
    line-height: 1.05;
    letter-spacing: -0.02em;
    margin: 1.4rem 0 0;
    font-weight: 800;
  }

  .grad {
    background: linear-gradient(100deg, #6ea0ff, var(--accent));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .lede {
    max-width: 34rem;
    margin: 1.1rem auto 0;
    color: var(--muted);
    font-size: 1.08rem;
    line-height: 1.6;
  }

  .lede code,
  .card :global(code),
  .files code {
    background: var(--bg-soft);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.06em 0.4em;
    font-size: 0.88em;
    color: #cdd6e8;
  }

  .cta {
    display: flex;
    gap: 0.75rem;
    justify-content: center;
    flex-wrap: wrap;
    margin-top: 1.8rem;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.7rem 1.35rem;
    border-radius: 10px;
    font-weight: 600;
    font-size: 0.95rem;
    border: 1px solid transparent;
    transition: transform 0.12s ease, background 0.12s ease, border-color 0.12s ease;
  }

  .btn:hover {
    text-decoration: none;
    transform: translateY(-1px);
  }

  .btn.primary {
    background: var(--accent);
    color: #fff;
  }

  .btn.primary:hover {
    background: #1a57e6;
  }

  .btn.ghost {
    background: transparent;
    border-color: var(--border);
    color: var(--text);
  }

  .btn.ghost:hover {
    border-color: var(--accent);
  }

  .demo {
    margin: 2.6rem auto 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.7rem;
  }

  .demo-hint {
    color: var(--muted);
    font-size: 0.85rem;
  }

  .steps {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1rem;
    margin-top: 3.5rem;
  }

  .card {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.4rem 1.3rem;
    text-align: left;
  }

  .card .k {
    font-family: var(--mono);
    font-size: 0.8rem;
    color: var(--accent);
    font-weight: 700;
  }

  .card h3 {
    margin: 0.5rem 0 0.4rem;
    font-size: 1.05rem;
  }

  .card p {
    margin: 0;
    color: var(--muted);
    font-size: 0.94rem;
    line-height: 1.55;
  }

  .edit {
    margin-top: 3.5rem;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.6rem 1.5rem;
  }

  .edit h2 {
    margin: 0 0 1rem;
    font-size: 1.2rem;
  }

  .files {
    list-style: none;
    margin: 0 0 1.5rem;
    padding: 0;
    display: grid;
    gap: 0.55rem;
  }

  .files li {
    color: var(--muted);
    font-size: 0.95rem;
  }

  .run-label {
    display: block;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin-bottom: 0.5rem;
  }

  .run pre {
    margin: 0;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1rem 1.1rem;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.6;
    color: #cdd6e8;
  }

  .foot {
    margin-top: 3rem;
    text-align: center;
    color: var(--muted);
    font-size: 0.9rem;
  }
</style>
