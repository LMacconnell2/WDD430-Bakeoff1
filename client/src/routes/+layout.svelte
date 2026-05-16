<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
    import { onMount } from 'svelte';
  import { auth } from '$lib/stores/auth';

  onMount(() => {
    auth.checkAuth();
  });
</script>

<Header />

<main>
  <slot />
</main>

<Footer />

<style>
  :root {
  --paulista-green: #009245;
  --paulista-yellow: #FFDE00;
  --paulista-blue: #005596;
  --paulista-red: #c62828;
}

/* Home.module.css or Home.css */

/* Hero Section */
.home-hero {
  position: relative;
  height: 70vh; /* Slightly taller for more impact */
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

/* Brazilian-themed overlay gradient */
.home-hero::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /* Fades from brand green to a dark transparent */
  background: linear-gradient(
    135deg,
    rgba(0, 146, 69, 0.7) 0%, 
    rgba(0, 85, 150, 0.4) 100%
  );
  z-index: -1;
}

.home-hero__text-container h1 {
  font-size: 4rem;
  margin-bottom: 0.5rem;
  color: #FFDE00; /* Brand Yellow */
  font-weight: 900;
  letter-spacing: -1px;
}

.home-hero__text-container h2 {
  font-size: 1.8rem;
  margin-top: 0;
  font-weight: 400;
  opacity: 0.95;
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
  color: #009245; /* Brand Green */
  margin-bottom: 10px;
  position: relative;
  display: inline-block;
}

/* Small yellow underline under the heading */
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
  border-bottom: 4px solid #FFDE00; /* Yellow accent stripe */
}

.grid-card__details {
  padding: 25px;
}

.grid-card__details h4 {
  margin: 0 0 12px 0;
  font-size: 1.6rem;
  color: #005596; /* Brand Blue */
}

.grid-card__details p {
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 25px;
  min-height: 45px; /* Keeps buttons aligned */
}

/* CTA Button Styling */
.grid-card__details a {
  display: block;
  background-color: #009245; /* Brand Green */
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
  background-color: #FFDE00; /* Flip to Yellow on hover */
  color: #004d24; /* Dark green text */
  border-color: #FFDE00;
}

/* Mobile Tweak */
@media (max-width: 768px) {
  .home-hero__text-container h1 {
    font-size: 2.5rem;
  }
  .home-hero {
    height: 50vh;
  }
}
</style>
