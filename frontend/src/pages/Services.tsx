import React, { useState, useEffect } from 'react';
import { servicesData, industriesData } from '../data/mockData';
import TestimonialsSection from '../components/TestimonialsSection';
import OptimizedImage from '../components/OptimizedImage';
import RealisticIcon from '../components/RealisticIcon';
import './Services.css';

const Services: React.FC = () => {
  const [expandedSection, setExpandedSection] = useState<string>('expertise');
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const getIconType = (icon: string): 'manufacturing' | 'commercial' | 'warehouse' | 'agriculture' | 'healthcare' | 'sports' | 'infrastructure' | 'automotive' | 'gear' | 'lightning' | 'default' => {
    const iconMap: { [key: string]: 'manufacturing' | 'commercial' | 'warehouse' | 'agriculture' | 'healthcare' | 'sports' | 'infrastructure' | 'automotive' | 'gear' | 'lightning' } = {
      '🏭': 'manufacturing',
      '🏬': 'commercial', 
      '📦': 'warehouse',
      '🌾': 'agriculture',
      '🏥': 'healthcare',
      '🏟️': 'sports',
      '🛣️': 'infrastructure',
      '🚗': 'automotive',
      '⚙️': 'gear',
      '🔧': 'gear',
      '⚡': 'lightning',
      '🏗️': 'infrastructure'
    };
    return iconMap[icon] || 'default';
  };

  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? '' : section);
  };

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="hero-particles"></div>
        <div className="container">
          <div className="hero-content scroll-reveal">
            <h1>Our Services</h1>
            <p>Comprehensive Pre-Engineered Building solutions for all your construction needs</p>
            <div className="hero-stats">
              <div className="stat-highlight">
                <span className="stat-number">{servicesData.length}+</span>
                <span className="stat-text">Specialized Services</span>
              </div>
              <div className="stat-highlight">
                <span className="stat-number">500+</span>
                <span className="stat-text">Completed Projects</span>
              </div>
              <div className="stat-highlight">
                <span className="stat-number">15+</span>
                <span className="stat-text">Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories Overview */}
      <section className="service-categories">
        <div className="container">
          <div className="section-header scroll-reveal">
            <span className="section-tag">WHAT WE OFFER</span>
            <h2 className="gradient-text">Our Core Services</h2>
            <p>From design to delivery, we provide comprehensive PEB solutions</p>
          </div>

          <div className="categories-grid scroll-reveal">
            <div className="category-card">
              <div className="category-icon">
                <RealisticIcon 
                  icon="🏗️" 
                  type="infrastructure"
                  size="lg"
                />
              </div>
              <h3>Design & Engineering</h3>
              <p>Custom structural design and engineering solutions</p>
              <span className="category-count">3D Modeling • Structural Analysis</span>
            </div>
            <div className="category-card">
              <div className="category-icon">
                <RealisticIcon 
                  icon="⚙️" 
                  type="gear"
                  size="lg"
                />
              </div>
              <h3>Manufacturing</h3>
              <p>State-of-the-art fabrication facilities</p>
              <span className="category-count">Quality Control • Precision Manufacturing</span>
            </div>
            <div className="category-card">
              <div className="category-icon">
                <RealisticIcon 
                  icon="🔧" 
                  type="gear"
                  size="lg"
                />
              </div>
              <h3>Installation</h3>
              <p>Professional on-site erection and installation</p>
              <span className="category-count">Expert Teams • Safety Standards</span>
            </div>
            <div className="category-card">
              <div className="category-icon">
                <RealisticIcon 
                  icon="📋" 
                  type="default"
                  size="lg"
                />
              </div>
              <h3>Project Management</h3>
              <p>End-to-end project coordination and support</p>
              <span className="category-count">Timeline Management • Quality Assurance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="services-grid-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <h2 className="gradient-text">Specialized Solutions</h2>
            <p>Detailed breakdown of our specialized service offerings</p>
          </div>

          <div className="services-grid scroll-reveal">
            {servicesData.map((service, index) => (
              <div
                key={service.id}
                className={`service-card modern-card hover-lift ${selectedService === service.id ? 'active' : ''}`}
                onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
              >
                <div className="service-image">
                  <OptimizedImage
                    src={service.image}
                    alt={service.title}
                    className="aspect-4-3"
                    width={400}
                    height={300}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="service-overlay">
                    <div className="service-icon">
                      <RealisticIcon 
                        icon={service.icon} 
                        type={getIconType(service.icon)}
                        size="lg"
                        withContainer
                      />
                    </div>
                    <div className="service-number">0{index + 1}</div>
                  </div>
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p className="service-description">{service.description}</p>

                  <div className={`service-details ${selectedService === service.id ? 'expanded' : ''}`}>
                    <div className="service-features">
                      <h4>Key Features:</h4>
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="feature-item">
                          <span className="feature-icon">✓</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="service-applications">
                      <h4>Applications:</h4>
                      <div className="application-tags">
                        {service.applications.slice(0, 6).map((app, appIndex) => (
                          <span key={appIndex} className="app-tag">{app}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="service-actions">
                    <button
                      className="service-toggle btn-modern"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedService(selectedService === service.id ? null : service.id);
                      }}
                    >
                      {selectedService === service.id ? 'Show Less' : 'Learn More'}
                    </button>
                    <button className="quote-btn btn-outline">Get Quote</button>
                  </div>
                </div>
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="process-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <span className="section-tag">HOW WE WORK</span>
            <h2 className="gradient-text">Our Process</h2>
            <p>Streamlined workflow from concept to completion</p>
          </div>

          <div className="process-timeline scroll-reveal">
            <div className="process-step">
              <div className="step-number">01</div>
              <div className="step-content">
                <h3>Consultation & Planning</h3>
                <p>Understanding your requirements and site analysis</p>
                <ul>
                  <li>Site survey and assessment</li>
                  <li>Requirement gathering</li>
                  <li>Preliminary design concepts</li>
                </ul>
              </div>
            </div>

            <div className="process-step">
              <div className="step-number">02</div>
              <div className="step-content">
                <h3>Design & Engineering</h3>
                <p>Detailed structural design and engineering analysis</p>
                <ul>
                  <li>3D modeling and visualization</li>
                  <li>Structural calculations</li>
                  <li>Approval drawings</li>
                </ul>
              </div>
            </div>

            <div className="process-step">
              <div className="step-number">03</div>
              <div className="step-content">
                <h3>Manufacturing</h3>
                <p>Precision fabrication in our state-of-the-art facility</p>
                <ul>
                  <li>Material procurement</li>
                  <li>Quality fabrication</li>
                  <li>Quality control testing</li>
                </ul>
              </div>
            </div>

            <div className="process-step">
              <div className="step-number">04</div>
              <div className="step-content">
                <h3>Installation & Handover</h3>
                <p>Professional installation and project completion</p>
                <ul>
                  <li>On-site erection</li>
                  <li>Quality inspection</li>
                  <li>Project handover</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="industries-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <h2 className="gradient-text">Industries We Serve</h2>
            <p>Specialized solutions across diverse sectors</p>
          </div>

          <div className="industries-grid scroll-reveal animate-delay-200">
            {industriesData.map((industry, index) => (
              <div key={industry.id} className={`industry-card hover-lift animate-delay-${index + 1}`}>
                <div className="industry-icon">
                  <RealisticIcon 
                    icon={industry.icon} 
                    type={getIconType(industry.icon)}
                    size="xl"
                    withContainer
                  />
                </div>
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
                <div className="industry-stats">
                  <span className="projects-count">{industry.projects}+ Projects</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="services-content">
        <div className="container">
          <div className="services-grid">
            <div className="services-info scroll-reveal">
              <h2>WHY CHOOSE SWASTIK PREFAB PVT. LTD. FOR PEBS?</h2>

              <div className="accordion">
                <div className={`accordion-item ${expandedSection === 'expertise' ? 'active' : ''}`}>
                  <div
                    className="accordion-header"
                    onClick={() => toggleSection('expertise')}
                  >
                    <h3>Expertise and Experience:</h3>
                    <span className="accordion-icon">
                      {expandedSection === 'expertise' ? '−' : '+'}
                    </span>
                  </div>
                  {expandedSection === 'expertise' && (
                    <div className="accordion-content">
                      <p>
                        With years of industry experience, Swastik Prefab delivers top-notch
                        PEB solutions backed by expert engineering and craftsmanship.
                      </p>
                    </div>
                  )}
                </div>

                <div className={`accordion-item ${expandedSection === 'manufacturing' ? 'active' : ''}`}>
                  <div
                    className="accordion-header"
                    onClick={() => toggleSection('manufacturing')}
                  >
                    <h3>State-of-the-Art Manufacturing</h3>
                    <span className="accordion-icon">
                      {expandedSection === 'manufacturing' ? '−' : '+'}
                    </span>
                  </div>
                  {expandedSection === 'manufacturing' && (
                    <div className="accordion-content">
                      <p>
                        We utilize cutting-edge technology and modern manufacturing processes
                        to ensure precision, quality, and efficiency in every project.
                      </p>
                    </div>
                  )}
                </div>

                <div className={`accordion-item ${expandedSection === 'services' ? 'active' : ''}`}>
                  <div
                    className="accordion-header"
                    onClick={() => toggleSection('services')}
                  >
                    <h3>End-to-End Services</h3>
                    <span className="accordion-icon">
                      {expandedSection === 'services' ? '−' : '+'}
                    </span>
                  </div>
                  {expandedSection === 'services' && (
                    <div className="accordion-content">
                      <p>
                        From design and engineering to manufacturing, supply, and installation,
                        we provide comprehensive solutions for all your PEB requirements.
                      </p>
                    </div>
                  )}
                </div>

                <div className={`accordion-item ${expandedSection === 'approach' ? 'active' : ''}`}>
                  <div
                    className="accordion-header"
                    onClick={() => toggleSection('approach')}
                  >
                    <h3>Client-Centric Approach</h3>
                    <span className="accordion-icon">
                      {expandedSection === 'approach' ? '−' : '+'}
                    </span>
                  </div>
                  {expandedSection === 'approach' && (
                    <div className="accordion-content">
                      <p>
                        We prioritize our clients' needs and work closely with them to deliver
                        customized solutions that meet their specific requirements and budget.
                      </p>
                    </div>
                  )}
                </div>

                <div className={`accordion-item ${expandedSection === 'sustainability' ? 'active' : ''}`}>
                  <div
                    className="accordion-header"
                    onClick={() => toggleSection('sustainability')}
                  >
                    <h3>Sustainability Focus</h3>
                    <span className="accordion-icon">
                      {expandedSection === 'sustainability' ? '−' : '+'}
                    </span>
                  </div>
                  {expandedSection === 'sustainability' && (
                    <div className="accordion-content">
                      <p>
                        Our eco-friendly PEB solutions promote sustainability while
                        maintaining high performance and durability standards.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="services-image">
              <div className="building-showcase">
                <div className="building-placeholder">
                  <div className="building-icon">🏭</div>
                  <p>Modern Industrial Building</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="services-features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <RealisticIcon 
                  icon="⚡" 
                  type="lightning"
                  size="lg"
                />
              </div>
              <h3>Fast Construction</h3>
              <p>Rapid assembly and installation with pre-engineered components</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <RealisticIcon 
                  icon="💰" 
                  type="default"
                  size="lg"
                />
              </div>
              <h3>Cost Effective</h3>
              <p>Optimized material usage and reduced construction time</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <RealisticIcon 
                  icon="🔧" 
                  type="gear"
                  size="lg"
                />
              </div>
              <h3>Easy Maintenance</h3>
              <p>Low maintenance requirements with durable materials</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <RealisticIcon 
                  icon="🌱" 
                  type="default"
                  size="lg"
                />
              </div>
              <h3>Eco-Friendly</h3>
              <p>Sustainable construction with recyclable materials</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-content scroll-reveal">
            <div className="cta-text">
              <h2>Ready to Start Your PEB Project?</h2>
              <p>
                Get expert consultation and customized solutions for your construction needs.
                Our team of experienced engineers and project managers are ready to bring your vision to life.
              </p>
              <div className="cta-features">
                <div className="cta-feature">
                  <span className="feature-icon">📞</span>
                  <span>Free Consultation</span>
                </div>
                <div className="cta-feature">
                  <span className="feature-icon">📐</span>
                  <span>Custom Design</span>
                </div>
                <div className="cta-feature">
                  <span className="feature-icon">⚡</span>
                  <span>Fast Delivery</span>
                </div>
                <div className="cta-feature">
                  <span className="feature-icon">🏆</span>
                  <span>Quality Assurance</span>
                </div>
              </div>
            </div>
            <div className="cta-actions">
              <button className="btn-modern hover-glow">Get Free Quote</button>
              <button className="btn-outline">Schedule Consultation</button>
              <div className="contact-info">
                <p>📞 Call us: <strong>+91-9662548089</strong></p>
                <p>📧 Email: <strong>support@swastikprefab.co.in</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <TestimonialsSection />
    </div>
  );
};

export default Services;