
import React, { useState } from 'react';
import PageLayout from './PageLayout';

function Contact() {
    const [message, setMessage] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setMessage('Thank you! Your message has been received in this demo.');
    }

    return (
        <PageLayout
            title="Contact Us"
            description="We would love to hear from you."
        >
            <form className="form-container" onSubmit={handleSubmit}>
                <label>Name</label>
                <input type="text" placeholder="Enter your name" required />

                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />

                <label>Subject</label>
                <input type="text" placeholder="Enter subject" required />

                <label>Message</label>
                <textarea placeholder="Write your message" required />

                <button type="submit">Send Message</button>
                <p>{message}</p>
            </form>
        </PageLayout>
    );
}

export default Contact;
