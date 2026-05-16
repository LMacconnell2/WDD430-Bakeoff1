<script lang="ts">
  import { goto } from '$app/navigation';

  function handleOrderClick() {
    goto('/order');
  }
</script>

<div class="page">
  <!-- Hero Section -->
  <section class="hero">
    <h1>About Us</h1>

    <p>
      Bringing Brazilian flavor and Italian tradition together in every slice.
    </p>
  </section>

  <!-- Story Section -->
  <section class="section">
    <div class="textBlock">
      <h2>Our Story</h2>

      <p>
        Founded with a passion for authentic ingredients and bold flavors,
        our pizzeria blends traditional Italian techniques with the vibrant
        spirit of Brazil. From hand-stretched dough to locally sourced toppings,
        everything is crafted with intention.
      </p>

      <p>
        We believe food should bring people together — around tables,
        around stories, around laughter.
      </p>
    </div>
  </section>

  <!-- Philosophy Section -->
  <section class="sectionAlt">
    <div class="textBlock">
      <h2>Our Philosophy</h2>

      <ul>
        <li>🍕 Fresh dough made daily</li>
        <li>🇧🇷 Inspired Brazilian flavors</li>
        <li>🌿 Quality ingredients</li>
        <li>🤝 Community-centered dining</li>
      </ul>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta">
    <h2>Ready to taste the difference?</h2>

    <button on:click={handleOrderClick}>
      Order Now
    </button>
  </section>
</div>

<style>
  .page {
    width: 100%;
  }

  /* Hero Section */
  .hero {
    padding: 6rem 2rem;
    text-align: center;
    background-color: #fff;
    border-bottom: 4px solid #FFDE00;
  }

  .hero h1 {
    font-size: 3.5rem;
    color: #009245;
    margin-bottom: 1rem;
    font-weight: 900;
    text-transform: uppercase;
  }

  .hero p {
    font-size: 1.3rem;
    color: #005596;
    max-width: 600px;
    margin: 0 auto;
    font-weight: 500;
  }

  /* Sections */
  .section,
  .sectionAlt {
    padding: 5rem 2rem;
    display: flex;
    justify-content: center;
  }

  .section h2,
  .sectionAlt h2 {
    font-size: 2.5rem;
    color: #005596;
    margin-bottom: 1.5rem;
    position: relative;
  }

  /* Text Block */
  .textBlock {
    max-width: 800px;
  }

  .textBlock p {
    margin-bottom: 1.2rem;
    line-height: 1.8;
    color: #444;
    font-size: 1.1rem;
  }

  /* Philosophy Section */
  .sectionAlt {
    background-color: #004d24;
    color: white;
  }

  .sectionAlt h2 {
    color: #FFDE00;
  }

  .textBlock ul {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
  }

  .textBlock li {
    background: rgba(255, 255, 255, 0.1);
    padding: 1.5rem;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 600;
    border-left: 4px solid #FFDE00;
    transition: transform 0.2s ease;
  }

  .textBlock li:hover {
    transform: scale(1.05);
    background: rgba(255, 255, 255, 0.2);
  }

  /* CTA Section */
  .cta {
    padding: 6rem 2rem;
    text-align: center;
    background: linear-gradient(135deg, #009245 0%, #005596 100%);
    color: white;
  }

  .cta h2 {
    margin-bottom: 2rem;
    font-size: 2.5rem;
    font-weight: 800;
  }

  .cta button {
    padding: 1rem 2.5rem;
    background: #FFDE00;
    color: #004d24;
    border: none;
    border-radius: 50px;
    font-size: 1.2rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 0px #b29b00;
  }

  .cta button:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    background: #fff;
  }

  .cta button:active {
    transform: translateY(0px);
    box-shadow: none;
  }

  /* Mobile */
  @media (max-width: 768px) {
    .hero h1 {
      font-size: 2.5rem;
    }

    .section,
    .sectionAlt {
      padding: 3rem 1.5rem;
    }
  }
</style>