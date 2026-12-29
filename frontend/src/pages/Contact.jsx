
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo form submission
    console.log('Contact Form Data:', formData);

    setStatus('Thank you! Your message has been submitted successfully.');

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">

        {/* Hero Section */}
        <section className="contact-hero">
          <div className="contact-hero-content">
            <span>GET IN TOUCH</span>
            <h1>Contact Us</h1>
            <p>
              We would love to hear from you.
              Get in touch with us for your travel plans and enquiries.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section">

          <div className="contact-heading">
            <span>WE ARE HERE TO HELP</span>
            <h2>Let's Talk About Your Next Trip</h2>
            <p>
              Have questions or need help planning your journey?
              Send us a message.
            </p>
          </div>

          <div className="contact-container">

            {/* Contact Information */}
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p className="contact-info-text">
                Feel free to contact us. We are happy to help you
                with your travel enquiries.
              </p>

              <div className="contact-info-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h3>Our Location</h3>
                  <p>India</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h3>Email Address</h3>
                  <p>info@travelworld.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h3>Phone Number</h3>
                  <p>+91 9876543210</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">🕒</div>
                <div>
                  <h3>Working Hours</h3>
                  <p>Monday - Saturday</p>
                  <p>9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-box">
              <h2>Send Us a Message</h2>
              <p>Fill in the form below and we will get back to you.</p>

              {status && (
                <div className="contact-success">
                  {status}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="contact-form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Enter message subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message →
                </button>

              </form>
            </div>

          </div>
        </section>

        {/* Map Section */}
        <section className="contact-map-section">
          <h2>Find Us on the Map</h2>
          <p>Explore our location in India.</p>

          <iframe
            title="India Location Map"
            src="https://www.google.com/maps?q=India&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          />
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Contact;
