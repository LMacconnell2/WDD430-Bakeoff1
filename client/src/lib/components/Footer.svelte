<footer>
  <section class="footer__section">

    <div class="footer__column">
      <p class="footer__paragraph">
        Pizzaria Paulista is Not a Real Business.
        This website is a demonstration of capabilities
        found in Full-Stack Web Development tools.
      </p>
    </div>

    <div class="footer__column">
      <ul class="footer__nav">
        <li><a href="/menu">Menu</a></li>
        <li><a href="/order">Order</a></li>
        <li><a href="/reserve">Reserve</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/dashboard">Dashboard</a></li>
      </ul>
    </div>

  </section>

  <p>© 2026 Logan MacConnell | Not a Real Business</p>
</footer>

<style>
  /* Footer Container */

  footer {
    background-color: #004d24;
    color: #fff;
    padding: 50px 20px 20px 20px;
    margin-top: auto;
    border-top: 5px solid #FFDE00;
  }

  /* Main content section */

  .footer__section {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 40px;

    border-bottom: 1px solid rgba(255, 222, 0, 0.2);

    padding-bottom: 40px;
    margin-bottom: 20px;
  }

  /* Columns */

  .footer__column {
    flex: 1;
    min-width: 250px;
  }

  .footer__paragraph {
    font-size: 0.95rem;
    line-height: 1.6;
    opacity: 0.9;
    max-width: 400px;
    font-style: italic;
    color: #fff;
  }

  /* Navigation */

  .footer__nav {
    list-style: none;
    padding: 0;

    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }

  .footer__nav li a {
    color: #fff;
    text-decoration: none;
    font-size: 1rem;
    font-weight: 500;
    transition: all 0.2s ease;
    display: inline-block;
  }

  .footer__nav li a:hover {
    color: #FFDE00;
    transform: translateX(5px);
  }

  /* Copyright */

  footer > p {
    text-align: center;
    font-size: 0.85rem;
    font-weight: 400;
    letter-spacing: 0.5px;
    color: rgba(255, 255, 255, 0.6);
    margin: 0;
  }

  /* Mobile */

  @media (max-width: 600px) {
    .footer__section {
      flex-direction: column;
      text-align: center;
      gap: 30px;
    }

    .footer__nav {
      justify-items: center;
      grid-template-columns: 1fr;
    }

    .footer__nav li a:hover {
      transform: none;
    }

    .footer__paragraph {
      margin: 0 auto;
    }
  }
</style>