<script lang="ts">
  import { goto } from '$app/navigation';
  import { user } from './stores/auth'; // adjust to your auth store
  import { writable } from 'svelte/store';

  let email = '';
  let password = '';
  let error = '';

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    error = '';

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await res.json();

      // store user globally
      user.set(data.user);

      // SPA navigation
      goto('/dashboard');

    } catch (err) {
      error = (err as Error).message || 'Invalid email or password.';
    }
  }
</script>

<div class="loginWrapper">
  <form class="loginCard" on:submit={handleSubmit}>
    <h2>Login</h2>

    {#if error}
      <p class="error">{error}</p>
    {/if}

    <div class="formGroup">
      <label for="email">Email</label>
      <input
        id="email"
        type="email"
        bind:value={email}
        required
      />
    </div>

    <div class="formGroup">
      <label for="password">Password</label>
      <input
        id="password"
        type="password"
        bind:value={password}
        required
      />
    </div>

    <button type="submit">Login</button>

    <p class="loginCardFooter">
      Don't have an account?
      <a href="/register">Register</a>
    </p>
  </form>
</div>

<style>
  .loginWrapper {
    min-height: 70vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem;
  }

  .loginCard {
    background: white;
    padding: 2.5rem;
    width: 100%;
    max-width: 420px;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  }

  .loginCard h2 {
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .formGroup {
    display: flex;
    flex-direction: column;
    margin-bottom: 1.25rem;
  }

  .formGroup label {
    font-size: 0.9rem;
    margin-bottom: 0.4rem;
    color: #444;
  }

  .formGroup input {
    padding: 0.6rem 0.75rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 1rem;
    transition: border-color 0.2s ease;
  }

  .formGroup input:focus {
    outline: none;
    border-color: #c62828;
  }

  button {
    width: 100%;
    padding: 0.75rem;
    background-color: #c62828;
    color: white;
    border: none;
    border-radius: 4px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  button:hover {
    background-color: #a61e1e;
  }

  .error {
    background-color: #ffe5e5;
    color: #a61e1e;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
    text-align: center;
  }

  .loginCardFooter {
    text-align: center;
    margin-top: 1rem;
  }

  .loginCardFooter a {
    color: #c62828;
    text-decoration: underline;
    font-size: 0.9rem;
  }
</style>