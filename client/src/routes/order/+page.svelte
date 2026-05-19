<script lang="ts">
  import { onMount } from 'svelte';

  type MenuItem = {
    pizza_id: number;
    name: string;
    description: string;
    price_medium: number | string;
    image_url?: string;
  };

  type CartItem = {
    cart_item_id: number;
    pizza_id: number;
    name: string;
    price: number;
    quantity: number;
  };

  let menu = $state<MenuItem[]>([]);
  let cart = $state<CartItem[]>([]);
  let loading = $state(true);

  /* ---------------- MENU ---------------- */

  async function fetchMenu() {
    try {
      const res = await fetch(
        'http://localhost:5000/api/menu',
        {
          credentials: 'include'
        }
      );

      if (!res.ok) {
        throw new Error();
      }

      const data = await res.json();
      menu = data;

    } catch {
      console.error('Failed to load menu');
    }
  }

  /* ---------------- CART ---------------- */

  async function fetchCart() {
    try {
      const res = await fetch(
        'http://localhost:5000/api/cart',
        {
          method: 'GET',
          credentials: 'include'
        }
      );

      if (!res.ok) {
        throw new Error();
      }

      const data = await res.json();
      cart = data;

    } catch {
      console.error('Failed to load cart');
    }
  }

  async function addToCart(pizza_id: number) {
    await fetch(
      'http://localhost:5000/api/cart',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          pizza_id,
          quantity: 1
        })
      }
    );

    fetchCart();
  }

  async function removeFromCart(cartItemId: number) {
    try {
      await fetch(
        `http://localhost:5000/api/cart/${cartItemId}`,
        {
          method: 'DELETE',
          credentials: 'include'
        }
      );

      fetchCart();

    } catch {
      console.error('Failed to remove item');
    }
  }

  /* ---------------- ORDER ---------------- */

  async function checkout() {
    try {
      const res = await fetch(
        'http://localhost:5000/api/order',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({
            items: cart
          })
        }
      );

      if (!res.ok) {
        throw new Error();
      }

      alert('Order placed!');
      fetchCart();

    } catch {
      alert('Checkout failed');
    }
  }

  /* ---------------- LOAD ---------------- */

  onMount(async () => {
    await fetchMenu();
    await fetchCart();
    loading = false;
  });

  /* ---------------- TOTAL ---------------- */

const total = $derived(
  cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * (item.quantity || 1),
    0
  )
);
</script>

<div class="page">
  <h1 class="title">Order Online</h1>

  {#if loading}
    <p>Loading menu...</p>

  {:else}
    <div class="layout">

      <!-- MENU -->

      <div class="menuGrid">
        {#each menu as item}
          <div class="card">

            <img
              src="https://picsum.photos/300/300"
              alt={item.name}
              class="card__img"
            />

            <div class="card__body">
              <h3>{item.name}</h3>

              <p class="description">
                {item.description}
              </p>

              <div class="cardFooter">
                <span class="price-tag">
                  ${Number(item.price_medium).toFixed(2)}
                </span>

                <button
                  class="add-btn"
                  onclick={() => addToCart(item.pizza_id)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        {/each}
      </div>

      <!-- CART -->

      <div class="cart">
        <h2>Your Order</h2>

        {#if cart.length === 0}
          <p>No items yet.</p>

        {:else}
            <ul>
              {#each cart as item}
                <li>
                  <span>
                    {item.name} (x{item.quantity})
                  </span>

                  <button
                    onclick={() =>
                      removeFromCart(item.cart_item_id)
                    }
                  >
                    ×
                  </button>
                </li>
              {/each}
            </ul>

            <div class="total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button
              class="checkout"
              onclick={checkout}
            >
              Checkout
            </button>
        {/if}
      </div>

    </div>
  {/if}
</div>

<style>
  .page {
    padding: 2rem;
    max-width: 1400px;
    margin: 0 auto;
  }

  .title {
    margin-bottom: 3rem;
    font-size: 2.5rem;
    text-align: center;
    color: #009245;
    font-weight: 800;
    text-transform: uppercase;
  }

  .title::after {
    content: "";
    display: block;
    width: 100px;
    height: 4px;
    background: #FFDE00;
    margin: 10px auto;
  }

  .layout {
    display: grid;
    grid-template-columns: 2.5fr 1fr;
    gap: 3rem;
  }

  .menuGrid {
    display: grid;
    grid-template-columns: repeat(
      auto-fill,
      minmax(280px, 1fr)
    );
    gap: 2rem;
  }

  /* Cards */

  .card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    border: 1px solid #eee;
    transition: transform 0.3s ease;
  }

  .card:hover {
    transform: translateY(-5px);
    border-color: #009245;
  }

  .card__img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-bottom: 3px solid #FFDE00;
  }

  .card__body {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .card__body h3 {
    margin: 0;
    color: #005596;
    font-size: 1.3rem;
  }

  .description {
    font-size: 0.9rem;
    color: #666;
    margin: 1rem 0;
    flex-grow: 1;
  }

  .cardFooter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1rem;
  }

  .price-tag {
    font-weight: 700;
    font-size: 1.2rem;
    color: #333;
  }

  .add-btn {
    background: #009245;
    color: white;
    padding: 0.6rem 1.2rem;
    border-radius: 50px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
  }

  .add-btn:hover {
    background: #FFDE00;
    color: #004d24;
  }

  /* Cart */

  .cart {
    background: #fff;
    padding: 2rem;
    border-radius: 12px;
    border: 2px solid #009245;
    box-shadow: 0 10px 30px rgba(0, 146, 69, 0.1);
    height: fit-content;
    position: sticky;
    top: 120px;
  }

  .cart h2 {
    margin-top: 0;
    font-size: 1.5rem;
    color: #005596;
    border-bottom: 2px solid #eee;
    padding-bottom: 1rem;
  }

  .cart ul {
    list-style: none;
    padding: 0;
    margin: 1.5rem 0;
  }

  .cart li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    font-size: 0.95rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px dashed #eee;
  }

  .cart li button {
    background: #fdfdfd;
    color: #c62828;
    border: 1px solid #eee;
    border-radius: 4px;
    width: 25px;
    height: 25px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .cart li button:hover {
    background: #c62828;
    color: white;
  }

  .total {
    font-weight: 800;
    font-size: 1.4rem;
    margin-top: 1.5rem;
    display: flex;
    justify-content: space-between;
    color: #333;
  }

  .checkout {
    width: 100%;
    margin-top: 1.5rem;
    padding: 1rem;
    background: #009245;
    color: white;
    border-radius: 50px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    border: none;
    cursor: pointer;
    transition: background 0.3s;
  }

  .checkout:hover {
    background: #005596;
  }

  /* Mobile */

  @media (max-width: 900px) {
    .layout {
      grid-template-columns: 1fr;
    }

    .cart {
      position: static;
      order: -1;
    }
  }
</style>