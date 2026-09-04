<script>
  let count = 0;
  const increment = () => (count += 1);
</script>

<button on:click={increment} aria-label="Increment counter">
  Clicked {count}
  {count === 1 ? 'time' : 'times'}
</button>

<style>
  button {
    font-family: var(--mono);
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--text);
    background: var(--bg-soft);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 0.65rem 1.3rem;
    cursor: pointer;
    transition: border-color 0.12s ease, transform 0.08s ease;
  }

  button:hover {
    border-color: var(--accent);
  }

  button:active {
    transform: scale(0.97);
  }
</style>
