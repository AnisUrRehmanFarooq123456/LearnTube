"use client"
import { useState, ChangeEvent, FormEvent } from "react";
import "./contact.css";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }

    alert("Form submitted successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="contact-title">Contact Us</h1>

        <p className="contact-subtitle">
          Have questions? We’re here to help you anytime.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <div className="info-box">
            <h3>Email</h3>
            <p>anees2217117@gmail.com</p>
          </div>

          <div className="info-box">
            <h3>Phone</h3>
            <p>+92 302 2217117</p>
          </div>

          <div className="info-box">
            <h3>Location</h3>
            <p>Karachi, Pakistan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;