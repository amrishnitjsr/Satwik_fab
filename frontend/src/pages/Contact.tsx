import React, { useEffect, useState } from 'react';
import { teamData } from '../data/mockData';
import RealisticIcon from '../components/RealisticIcon';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Add form submission logic here
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-particles"></div>
        <div className="container">
          <div className="hero-content scroll-reveal">
            <h1 className="animate-fade-in-up">Contact Us</h1>
            <p className="animate-fade-in-up animate-delay-200">Get in touch with our experts for your next project</p>
            <div className="breadcrumb animate-fade-in-up animate-delay-400">
              <span>Home</span> → <span className="current">Contact</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid scroll-reveal">
            <div className="info-card modern-card hover-lift animate-delay-100">
              <div className="info-icon">📍</div>
              <h3>Visit Our Office</h3>
              <p>A-44, A, behind McDonald, Pocket C<br />Sector 19, Noida-201301<br />District-Gautam Buddh Nagar (U.P.)</p>
              <div className="card-glow"></div>
            </div>
            <div className="info-card modern-card hover-lift animate-delay-200">
              <div className="info-icon">📞</div>
              <h3>Call Us</h3>
              <p>Office: 0120-4750213<br />Mobile: +91 9662548089<br />Mobile: +91 8299366974</p>
              <div className="card-glow"></div>
            </div>
            <div className="info-card modern-card hover-lift animate-delay-300">
              <div className="info-icon">✉️</div>
              <h3>Email Us</h3>
              <p>support@swastikprefab.co.in<br />info@swastikprefab.co.in</p>
              <div className="card-glow"></div>
            </div>
            <div className="info-card modern-card hover-lift animate-delay-400">
              <div className="info-icon">⏰</div>
              <h3>Working Hours</h3>
              <p>Mon - Sat: 10:00 to 18:00<br />Sunday: Closed</p>
              <div className="card-glow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-contact-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <h2 className="gradient-text">Meet Our Team</h2>
            <p>Connect directly with our experts</p>
          </div>

          <div className="team-grid scroll-reveal animate-delay-200">
            {teamData.slice(0, 4).map((member, index) => (
              <div key={member.id} className={`team-card modern-card hover-lift animate-delay-${index + 1}`}>
                <div className="team-avatar">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-position">{member.position}</p>
                  <p className="team-experience">{member.experience}</p>
                  {member.email && (
                    <a href={`mailto:${member.email}`} className="contact-link">
                      ✉️ {member.email}
                    </a>
                  )}
                  {member.phone && (
                    <a href={`tel:${member.phone}`} className="contact-link">
                      📞 {member.phone}
                    </a>
                  )}
                </div>
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-section">
              <h2>LEAVE REPLY</h2>
              <form onSubmit={handleSubmit} className="contact-form modern-card">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name:</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address:</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="subject">Subject:</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Enter subject"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone:</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">Message:</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    placeholder="Enter your message"
                    required
                  />
                </div>

                <button type="submit" className="submit-btn gradient-btn">SUBMIT MESSAGE</button>
                <div className="card-glow"></div>
              </form>
            </div>

            <div className="contact-info-section">
              <h2>REACH US</h2>
              <div className="contact-card">
                <h3>Swastik Prefab Pvt. Ltd.</h3>
                <p>A-44, A, behind McDonald, C Block,</p>
                <p>Pocket C, Sector 19, Noida, Uttar</p>
                <p>Pradesh 201301</p>
                <div className="rating">
                  <span className="stars">⭐⭐⭐⭐⭐</span>
                  <span>5.0</span>
                  <button type="button" className="reviews-link" aria-label="View reviews">5 reviews</button>
                </div>
                <button type="button" className="view-map" aria-label="View larger map">View larger map</button>
              </div>

              <div className="map-container">
                <div className="map-placeholder">
                  <p>📍 Interactive Map</p>
                  <p>Use ctrl + scroll to zoom the map</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-icons">
        <div className="container">
          <div className="icon-grid">
            <div className="contact-icon">
              <div className="icon">
                <RealisticIcon 
                  icon="🎧" 
                  type="headset"
                  size="xl"
                />
              </div>
            </div>
            <div className="contact-icon">
              <div className="icon">
                <RealisticIcon 
                  icon="✉️" 
                  type="email"
                  size="xl"
                />
              </div>
            </div>
            <div className="contact-icon">
              <div className="icon">
                <RealisticIcon 
                  icon="📍" 
                  type="location"
                  size="xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;