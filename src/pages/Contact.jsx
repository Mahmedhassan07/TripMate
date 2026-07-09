import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all fields.");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    // No backend endpoint exists yet, so we just simulate a successful submit
    console.log("Contact form submitted:", form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p className="contact-subtitle">
        Have a question or feedback? We'd love to hear from you.
      </p>

      {submitted && (
        <p className="contact-success">
          Thanks for reaching out! We'll get back to you soon.
        </p>
      )}

      <form onSubmit={handleSubmit} className="contact-form">
        {error && <p className="contact-error">{error}</p>}

        <label>Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} />

        <label>Message</label>
        <textarea
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
        />

        <button type="submit" className="nav-btn register-btn">
          Send Message
        </button>
      </form>

      <div className="contact-info">
        <p>📧 support@tripmate.com</p>
        <p>📍 Based in Pakistan</p>
      </div>
    </div>
  );
}

export default Contact;