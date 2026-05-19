<script lang="ts">
  let form = $state({
    subject: '',
    message: ''
  });
  let status = $state<'idle' | 'success' | 'unauthorized' | 'error'>('idle');
  let loading = $state(false);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    status = 'idle';
    loading = true;

    try {
      // Check authentication
      const authRes = await fetch(
        'http://localhost:5000/api/auth/me',
        {
          credentials: 'include'
        }
      );

      if (!authRes.ok) {
        status = 'unauthorized';
        loading = false;
        return;
      }

      // Send message
      const messageRes = await fetch(
        'http://localhost:5000/api/messages/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({
            message_content: form.message,
            customer_name: 'Optional Name Here',
            subject: form.subject
          })
        }
      );

      if (!messageRes.ok) {
        throw new Error();
      }

      status = 'success';

      form = {
        subject: '',
        message: ''
      };

    } catch (err) {
      status = 'error';
      console.error('Error sending message:', err);

    } finally {
      loading = false;
    }
  }
</script>

<div class="page">
  <h1>Contact Us</h1>

  <!-- Contact Info -->
  <div class="infoSection">
    <div>
      <h3>Phone</h3>
      <p>(555) 123-4567</p>
    </div>

    <div>
      <h3>Hours</h3>
      <p>Mon–Thu: 11am – 9pm</p>
      <p>Fri–Sat: 11am – 11pm</p>
      <p>Sunday: Closed</p>
    </div>
  </div>

  <!-- Status Messages -->
  {#if status === 'success'}
    <div class="message success">
      Message sent successfully!
    </div>

  {:else if status === 'unauthorized'}
    <div class="message error">
      You must be logged in to send a message.
    </div>

  {:else if status === 'error'}
    <div class="message error">
      Failed to send message. Please try again.
    </div>
  {/if}

  <!-- Contact Form -->
  <form class="form" onsubmit={handleSubmit}>
    <div class="formGroup">
      <label for="subject">Subject</label>

      <input
        id="subject"
        type="text"
        bind:value={form.subject}
        required
      />
    </div>

    <div class="formGroup">
      <label for="message">Message</label>

      <textarea
        id="message"
        rows="5"
        bind:value={form.message}
        required
      />
    </div>

    <button type="submit" disabled={loading}>
      {loading ? 'Sending...' : 'Send Message'}
    </button>
  </form>
</div>

<style>
  .page {
    max-width: 900px;
    margin: 4rem auto;
    padding: 0 1.5rem;
  }

  .page h1 {
    text-align: center;
    font-size: 3rem;
    color: #009245;
    font-weight: 800;
    text-transform: uppercase;
    margin-bottom: 3rem;
  }

  /* Info Section */
  .infoSection {
    display: flex;
    justify-content: space-around;
    margin-bottom: 3rem;
    padding: 2.5rem;
    background: #fff;
    border-radius: 15px;
    border: 1px solid #eee;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    border-bottom: 4px solid #FFDE00;
  }

  .infoSection h3 {
    color: #005596;
    font-size: 1.2rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 0.75rem;
  }

  .infoSection p {
    color: #555;
    margin: 0.25rem 0;
    font-weight: 500;
  }

  /* Form */
  .form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    background: #fff;
    padding: 2rem;
    border-radius: 15px;
  }

  .formGroup {
    display: flex;
    flex-direction: column;
  }

  .formGroup label {
    margin-bottom: 0.6rem;
    font-weight: 700;
    color: #333;
    font-size: 0.95rem;
  }

  .formGroup input,
  .formGroup textarea {
    padding: 0.8rem 1rem;
    border: 2px solid #eee;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.2s ease;
    font-family: inherit;
  }

  .formGroup input:focus,
  .formGroup textarea:focus {
    outline: none;
    border-color: #009245;
    box-shadow: 0 0 0 4px rgba(0, 146, 69, 0.1);
  }

  /* Button */
  button[type='submit'] {
    padding: 1rem;
    background: #009245;
    color: white;
    border: none;
    border-radius: 50px;
    font-size: 1.1rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 1rem;
  }

  button[type='submit']:hover {
    background: #FFDE00;
    color: #004d24;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 146, 69, 0.2);
  }

  button[type='submit']:disabled {
    background: #ccc;
    color: #666;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  /* Status Messages */
  .message {
    margin-bottom: 2rem;
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
    font-weight: 600;
  }

  .success {
    background: #e6f4ea;
    color: #009245;
    border: 1px solid #009245;
  }

  .error {
    background: #fff0f0;
    color: #c62828;
    border: 1px solid #c62828;
  }

  /* Mobile */
  @media (max-width: 600px) {
    .infoSection {
      flex-direction: column;
      text-align: center;
      gap: 2rem;
      padding: 1.5rem;
    }
  }
</style>