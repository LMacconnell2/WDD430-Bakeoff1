<script lang="ts">
  import { goto } from '$app/navigation';

  let form = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  let error = '';
  let loading = false;

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    error = '';

    if (form.password !== form.confirmPassword) {
      error = 'Passwords do not match.';
      return;
    }

    try {
      loading = true;

      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          user_type: 1
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Redirect to login
      goto('/login');

    } catch (err) {
      error = (err as Error).message;
    } finally {
      loading = false;
    }
  }
</script>

<div class="registerWrapper">
  <form class="registerCard" on:submit={handleSubmit}>
    <h2>Create Account</h2>

    {#if error}
      <p class="error">{error}</p>
    {/if}

    <div class="formGroup">
      <label for="name">Full Name</label>
      <input
        id="name"
        type="text"
        bind:value={form.name}
        required
      />
    </div>

    <div class="formGroup">
      <label for="email">Email</label>
      <input
        id="email"
        type="email"
        bind:value={form.email}
        required
      />
    </div>

    <div class="formGroup">
      <label for="password">Password</label>
      <input
        id="password"
        type="password"
        bind:value={form.password}
        minlength="6"
        required
      />
    </div>

    <div class="formGroup">
      <label for="confirmPassword">Confirm Password</label>
      <input
        id="confirmPassword"
        type="password"
        bind:value={form.confirmPassword}
        required
      />
    </div>

    <button type="submit" disabled={loading}>
      {loading ? 'Creating Account...' : 'Register'}
    </button>

    <p class="registerCardFooter">
      Already have an account?
      <a href="/login">Login</a>
    </p>
  </form>
</div>

<style>
  .registerWrapper {
    min-height: 70vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem;
  }

  .registerCard {
    background: white;
    padding: 2.5rem;
    width: 100%;
    max-width: 420px;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  }

  .registerCard h2 {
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

  button:disabled {
    background-color: #999;
    cursor: not-allowed;
  }

  .error {
    background-color: #ffe5e5;
    color: #a61e1e;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
    text-align: center;
  }

  .registerCardFooter {
    text-align: center;
    margin-top: 1rem;
  }

  .registerCardFooter a {
    color: #c62828;
    text-decoration: underline;
    font-size: 0.9rem;
  }
</style>