<script lang="ts">
  import { onMount } from 'svelte';

  type Pizza = {
    pizza_id: number;
    name: string;
    description: string;
    image_url: string;
  };

  let featured: Pizza[] = $state([]);

  onMount(async () => {
    try {
      const res = await fetch('http://localhost:5000/api/menu/full');
      const data = await res.json();

      // Flatten categories into one array
      const allItems = Object.values(data).flat() as Pizza[];

      // Take first 6 items
      featured = allItems.slice(0, 6);

    } catch (err) {
      console.error('Failed to load featured menu:', err);
    }
  });
</script>

<main>
  <!-- Hero Section -->
  <section class="home-hero">
    <img
      src="/images/home/pizza-paulista-hero-med.webp"
      class="home-hero__banner-img"
      alt="Pizza Paulista Hero"
    />

    <div class="home-hero__text-container">
      <h1>The Greatest Taste of São Paulo!</h1>

      <h2>
        Try the greatest pizzas… paulista style!
      </h2>

      <p>
        All natural, made to order, incredibly delicious!
      </p>
    </div>
  </section>

  <!-- Featured Section -->
  <section class="home-featured">
    <h3>Our Best Sellers</h3>

    <p>
      Check out our menu for more options!
    </p>

    <div class="featured-grid">
      {#each featured as pizza}
        <div class="featured__grid-card">
          <img
            src="https://picsum.photos/300/300"
            class="grid-card__img"
            alt={pizza.name}
          />

          <div class="grid-card__details">
            <h4>{pizza.name}</h4>

            <p>{pizza.description}</p>

            <a href={`/order?pizza=${pizza.pizza_id}`}>
              Order Now!
            </a>
          </div>
        </div>
      {/each}
    </div>
  </section>
</main>

<style>
  /* Hero Section */
  .home-hero {
    position: relative;
    height: 70vh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.7);
  }

  .home-hero__banner-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -2;
  }

  /* Overlay */
  .home-hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(0, 146, 69, 0.7) 0%,
      rgba(0, 85, 150, 0.4) 100%
    );
    z-index: -1;
  }

  .home-hero__text-container {
    text-align: center;
    padding: 1rem;
  }

  .home-hero__text-container h1 {
    font-size: 4rem;
    margin-bottom: 0.5rem;
    color: #FFDE00;
    font-weight: 900;
    letter-spacing: -1px;
  }

  .home-hero__text-container h2 {
    font-size: 1.8rem;
    margin-top: 0;
    font-weight: 400;
    opacity: 0.95;
  }

  .home-hero__text-container p {
    font-size: 1.1rem;
  }

  /* Featured Section */
  .home-featured {
    padding: 80px 20px;
    max-width: 1200px;
    margin: 0 auto;
    text-align: center;
  }

  .home-featured h3 {
    font-size: 3rem;
    color: #009245;
    margin-bottom: 10px;
    position: relative;
    display: inline-block;
  }

  .home-featured h3::after {
    content: "";
    display: block;
    width: 60%;
    height: 4px;
    background: #FFDE00;
    margin: 10px auto 0;
    border-radius: 2px;
  }

  .home-featured p {
    font-size: 1.1rem;
    color: #555;
    margin-bottom: 50px;
  }

  .featured-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 40px;
  }

  .featured__grid-card {
    background: #fff;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    transition: all 0.3s ease;
    border: 1px solid #eee;
  }

  .featured__grid-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 45px rgba(0, 146, 69, 0.15);
    border-color: #009245;
  }

  .grid-card__img {
    width: 100%;
    height: 240px;
    object-fit: cover;
    border-bottom: 4px solid #FFDE00;
  }

  .grid-card__details {
    padding: 25px;
  }

  .grid-card__details h4 {
    margin: 0 0 12px 0;
    font-size: 1.6rem;
    color: #005596;
  }

  .grid-card__details p {
    font-size: 0.95rem;
    color: #666;
    margin-bottom: 25px;
    min-height: 45px;
  }

  /* CTA Button */
  .grid-card__details a {
    display: block;
    background-color: #009245;
    color: white;
    padding: 12px 0;
    text-decoration: none;
    border-radius: 50px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.3s ease;
    border: 2px solid #009245;
  }

  .grid-card__details a:hover {
    background-color: #FFDE00;
    color: #004d24;
    border-color: #FFDE00;
  }

  /* Mobile */
  @media (max-width: 768px) {
    .home-hero {
      height: 50vh;
    }

    .home-hero__text-container h1 {
      font-size: 2.5rem;
    }

    .home-hero__text-container h2 {
      font-size: 1.3rem;
    }
  }
</style>
