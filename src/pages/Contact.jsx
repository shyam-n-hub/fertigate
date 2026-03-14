import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { MdEmail, MdPhone, MdSupportAgent, MdSend, MdLocationOn } from 'react-icons/md';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const { addToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      addToast('Please fill in all fields.', 'warning');
      return;
    }
    addToast('Message sent successfully! We will get back to you soon.', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with our farm support team</p>
      </div>

      <div className="contact-container">
        <div className="contact-form-card">
          <h3>Send us a Message</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                className="form-input"
                placeholder="How can we help you?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg">
              <MdSend /> Send Message
            </button>
          </form>
        </div>

        <div className="contact-info-card">
          <h3>Get in Touch</h3>
          <div className="contact-info-item">
            <div className="info-icon"><MdEmail /></div>
            <div>
              <h4>Email Support</h4>
              <p>support@fertigate.com</p>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="info-icon"><MdPhone /></div>
            <div>
              <h4>Phone Support</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="info-icon"><MdSupportAgent /></div>
            <div>
              <h4>Farm Support Team</h4>
              <p>Available Mon-Sat, 9AM - 6PM IST</p>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="info-icon"><MdLocationOn /></div>
            <div>
              <h4>Office Location</h4>
              <p>AgriTech Hub, Bangalore, India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
