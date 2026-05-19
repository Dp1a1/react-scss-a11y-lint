import "../styles/form.scss";

export default function ContactForm({ onSubmit }) {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    onSubmit?.({ name: data.get("name"), email: data.get("email"), message: data.get("message") });
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <div className="contact-form__field">
        <label htmlFor="name" className="contact-form__label">Full Name</label>
        <input id="name" name="name" type="text" className="contact-form__input" required aria-required="true" placeholder="Jane Doe" />
      </div>
      <div className="contact-form__field">
        <label htmlFor="email" className="contact-form__label">Email Address</label>
        <input id="email" name="email" type="email" className="contact-form__input" required aria-required="true" placeholder="jane@example.com" />
      </div>
      <div className="contact-form__field">
        <label htmlFor="message" className="contact-form__label">Message</label>
        <textarea id="message" name="message" className="contact-form__textarea" rows={4} required aria-required="true" placeholder="Your message..." />
      </div>
      <button type="submit" className="contact-form__submit">Send Message</button>
    </form>
  );
}
