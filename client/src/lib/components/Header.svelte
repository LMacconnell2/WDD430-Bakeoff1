<script lang="ts">
  import { goto } from '$app/navigation';
  import { auth } from '../stores/auth';

  async function handleLogout() {
    try {
      const res = await fetch(
        'http://localhost:5000/api/auth/logout',
        {
          method: 'POST',
          credentials: 'include'
        }
      );

      if (res.ok) {
        auth.setUser(null);
        goto('/login');
      }

    } catch (err) {
      console.error('Logout failed', err);
    }
  }
</script>

<header>

  <!-- TOP BAR -->

  <div class="header-top">

    <a href="/">
      <img
        src="/images/pizza-paulista-logo-med.webp"
        class="header-top__logo"
        alt="Pizza Paulista Logo"
      />
    </a>

    <p>
      123 Address Street, Rexburg Idaho 83460
    </p>

    <div class="header-top__buttons">

      {#if !$auth.user}

        <a href="/login" class="btn-login">
          Login
        </a>

      {:else}

        <div class="user-section">

          <span>
            Hello,
            {$auth.user.user_email.split('@')[0]}
          </span>

          <button
            on:click={handleLogout}
            class="btn-logout"
          >
            Logout
          </button>

        </div>

      {/if}

    </div>

  </div>

  <!-- BOTTOM NAV -->

  <div class="header-bottom">

    <nav class="header-bottom__nav">

      <ul class="header-bottom__nav-list">

        <li><a href="/menu">Menu</a></li>
        <li><a href="/order">Order</a></li>
        <li><a href="/reserve">Reserve</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>

        {#if $auth.user?.user_type}
          <li>
            <a
              href="/dashboard"
              style="color: gold;"
            >
              Dashboard
            </a>
          </li>
        {/if}

      </ul>

    </nav>

  </div>

</header>

<style>
  header {
    width: 100%;
    background-color: #fff;
    border-bottom: 4px solid var(--paulista-yellow);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  /* ===== TOP BAR ===== */

  .header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 2rem;
    gap: 1rem;
    background-color: #fff;
  }

  .header-top__logo {
    height: 80px;
    width: auto;
    transition: transform 0.2s ease;
  }

  .header-top__logo:hover {
    transform: scale(1.05);
  }

  .header-top p {
    flex: 1;
    text-align: center;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--paulista-blue);
  }

  /* Buttons */

  .header-top__buttons {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .btn-login,
  .btn-logout {
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    padding: 0.5rem 1.2rem;
    border-radius: 50px;
    cursor: pointer;
    background-color: transparent;
    color: var(--paulista-green);
    border: 2px solid var(--paulista-green);
    transition: all 0.2s ease;
  }

  .btn-login:hover,
  .btn-logout:hover {
    background-color: var(--paulista-green);
    color: #fff;
  }

  .user-section {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 0.9rem;
    color: #333;
  }

  /* ===== BOTTOM NAV ===== */

  .header-bottom {
    background-color: var(--paulista-green);
  }

  .header-bottom__nav {
    max-width: 1200px;
    margin: 0 auto;
  }

  .header-bottom__nav-list {
    display: flex;
    justify-content: center;
    align-items: center;
    list-style: none;
    margin: 0;
    padding: 0.6rem 0;
    gap: 2.5rem;
  }

  .header-bottom__nav-list a {
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.85rem;
    letter-spacing: 1px;
    transition: color 0.2s ease;
  }

  .header-bottom__nav-list a:hover {
    color: var(--paulista-yellow);
  }

  /* Mobile */

  @media (max-width: 768px) {
    .header-top {
      flex-direction: column;
      text-align: center;
      padding: 1rem;
    }

    .header-top p {
      order: 3;
    }

    .header-bottom__nav-list {
      flex-wrap: wrap;
      gap: 1rem;
      padding: 1rem;
    }

    .user-section {
      flex-direction: column;
      gap: 0.5rem;
    }
  }
</style>