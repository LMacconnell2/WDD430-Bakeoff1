<script lang="ts">
  import { onMount } from 'svelte';

  type MenuItem = {
    pizza_id: number;
    name: string;
    description: string;
    price_small: number | null;
    price_medium: number | null;
    price_large: number | null;
    category: string;
  };

  let search = $state('');
  let category = $state('');
  let page = $state(1);
  let menu = $state<MenuItem[]>([]);
  let loading = $state(false);

  const limit = 10;

  async function fetchMenu() {
    loading = true;

    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString()
      });

      if (search) params.append('search', search);
      if (category) params.append('category', category);

      const res = await fetch(
        `http://localhost:5000/api/menu?${params.toString()}`
      );

      if (!res.ok) {
        throw new Error();
      }

      const data = await res.json();
      menu = data;

    } catch (err) {
      console.error('Failed to fetch menu', err);

    } finally {
      loading = false;
    }
  }

  // Initial load
  onMount(fetchMenu);

  // Reactive refetching
  $effect(() => {
    fetchMenu();
  });

  // Unique categories
  const categories = $derived(() =>
    [...new Set(menu.map((item) => item.category))]
  );

  function previousPage() {
    if (page > 1) {
      page--;
    }
  }

  function nextPage() {
    if (menu.length >= limit) {
      page++;
    }
  }
</script>

<div class="page">
  <h1 class="title">Our Menu</h1>

  <!-- Filters -->
  <div class="menuFilters">
    <div class="filterGroup">
      <label for="search">Find your favorite:</label>

      <input
        id="search"
        class="menuSearch"
        type="text"
        placeholder="Search pizzas (e.g. Calabresa)..."
        bind:value={search}
        on:input={() => {
          page = 1;
        }}
      />
    </div>

    <div class="filterGroup">
      <label for="category">Category:</label>

      <select
        id="category"
        class="menuSelect"
        bind:value={category}
        on:change={() => {
          page = 1;
        }}
      >
        <option value="">All Pizzas</option>

        {#each categories as cat}
          <option value={cat}>
            {cat}
          </option>
        {/each}
      </select>
    </div>
  </div>

  <!-- Menu Content -->
  {#if loading}
    <p class="loading">Loading menu...</p>

  {:else}
    <div class="items">
      {#each menu as item}
        <div class="item">
          <div class="itemHeader">
            <h3>{item.name}</h3>

            <span>
              $
              {Number(
                item.price_medium ??
                item.price_small ??
                item.price_large ??
                0
              ).toFixed(2)}
            </span>
          </div>

          <p>{item.description}</p>
        </div>
      {/each}
    </div>
  {/if}

  <!-- Pagination -->
  <div class="pagination">
    <button
      disabled={page === 1}
      on:click={previousPage}
    >
      Previous
    </button>

    <span>Page {page}</span>

    <button
      disabled={menu.length < limit}
      on:click={nextPage}
    >
      Next
    </button>
  </div>
</div>

<style>
  .page {
    padding: 4rem 2rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .title {
    text-align: center;
    font-size: 3rem;
    color: #009245;
    margin-bottom: 0.5rem;
    font-weight: 800;
    text-transform: uppercase;
  }

  .title::after {
    content: "Sabor do Brasil";
    display: block;
    font-size: 1rem;
    color: #005596;
    letter-spacing: 3px;
    margin-top: 10px;
  }

  /* Filters */
  .menuFilters {
    display: flex;
    gap: 20px;
    background: #f9f9f9;
    padding: 20px;
    border-radius: 12px;
    border-left: 5px solid #FFDE00;
    margin-bottom: 3rem;
    align-items: flex-end;
  }

  .filterGroup {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }

  .filterGroup label {
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    color: #666;
  }

  .menuSearch,
  .menuSelect {
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    outline: none;
  }

  .menuSearch:focus,
  .menuSelect:focus {
    border-color: #009245;
    box-shadow: 0 0 0 2px rgba(0, 146, 69, 0.1);
  }

  /* Menu Items */
  .items {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .item {
    padding: 1.5rem;
    background: #fff;
    border-radius: 12px;
    transition: all 0.2s ease;
    border: 1px solid transparent;
  }

  .item:hover {
    background: #fffdf5;
    border-color: #FFDE00;
    transform: scale(1.01);
  }

  .itemHeader {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 15px;
  }

  .itemHeader h3 {
    font-size: 1.4rem;
    color: #005596;
    margin: 0;
    flex-shrink: 0;
  }

  .itemHeader span {
    font-weight: 700;
    font-size: 1.2rem;
    color: #009245;
    background: rgba(0, 146, 69, 0.05);
    padding: 4px 10px;
    border-radius: 6px;
  }

  .item p {
    margin-top: 0.75rem;
    color: #555;
    font-size: 1rem;
    line-height: 1.5;
    max-width: 80%;
  }

  /* Pagination */
  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid #eee;
  }

  .pagination button {
    background: #009245;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 50px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .pagination button:disabled {
    background: #ccc;
    cursor: not-allowed;
  }

  .pagination button:not(:disabled):hover {
    background: #005596;
  }

  .pagination span {
    font-weight: 700;
    color: #333;
  }

  .loading {
    text-align: center;
    font-size: 1.1rem;
    color: #666;
  }

  /* Mobile */
  @media (max-width: 600px) {
    .menuFilters {
      flex-direction: column;
    }

    .itemHeader {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>