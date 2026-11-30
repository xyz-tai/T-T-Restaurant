import React, { use, useState } from 'react';
function Contact() {
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    sunject: '',
    message: ''
    });
const [feedback, setFeedback] =useState('');

function handleChange(e) {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
}
function handleSubmit(e) { n
    e.preventDefault();
    if (!formData.name || !formData.email ||
        !formData.subject || !formData.message) {
            setFeedback('Please fill in all fields.');
            return;
        }
    setFeedback('Thank you! Your message has been received.');
    setFormData({
        name: '',
        email: '',
        sunject: '',
        message: ''
    });
}
return ( 
 <section className='contact-section'>
        <div className='contact-heading'>
            <p>GET IN TOUCH</p>
            <h1> Contact T&T Restaurant</h1>
            <span> We would love to hear from you</span>
        </div>
        <div className='contact-container'>
            <div className='contact-info'>
                <h2> Let's Talk</h2>
                <p>Have a question or want to place an order? contsct us today</p>
                <p><strong>Email:</strong>info@ttrestaurant.com</p>
                <p><strong>Phone:</strong>+234 907 817 4965</p>
                <p><strong>Address:</strong>Lagos, Nigeria</p>
            </div>
            <form className='contact-form' onSubmit={handleSubmit}>
                <input 
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                 />
                 <input
                  type="email"
                  name="email"
                  placeholder="EmailAddress"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  />
                  <input
                   type="text"
                   name="subject"
                   placeholder="Subject"
                   value={formData.subject}
                   onChange={handleChange}
                   required
                   />
                   <textarea 
                   name="message"
                   placeholder="Your Message"
                   value={formData.message}
                   onChange={handleChange}
                   required
                   />
                   <button type="submit">Send Message</button>
                   {feedback &&  <p className="feedback">{feedback}</p>}
            </form>
        </div>
    </section>
);
}
export default Contact;