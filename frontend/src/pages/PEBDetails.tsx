import React, { useEffect } from 'react';
import OptimizedImage from '../components/OptimizedImage';
import './PEBDetails.css';

const PEBDetails: React.FC = () => {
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

        const revealElements = document.querySelectorAll('.scroll-reveal');
        revealElements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="peb-details">
            {/* Hero Section */}
            <section className="peb-hero">
                <div className="hero-particles"></div>
                <div className="container">
                    <div className="hero-content scroll-reveal">
                        <nav className="breadcrumb animate-fade-in-up">
                            <a href="/" className="breadcrumb-link">Home</a>
                            <span className="breadcrumb-separator">/</span>
                            <span className="breadcrumb-current">Pre-Engineered Steel Buildings</span>
                        </nav>
                        <h1 className="animate-fade-in-up animate-delay-200">Pre-Engineered Steel Buildings (PEBs)</h1>
                        <p className="animate-fade-in-up animate-delay-400">Revolutionary construction solutions that combine speed, strength, and sustainability</p>
                        <div className="hero-highlights animate-fade-in-up animate-delay-600">
                            <div className="highlight-item">
                                <span className="highlight-icon">⚡</span>
                                <span className="highlight-text">Fast Construction</span>
                            </div>
                            <div className="highlight-item">
                                <span className="highlight-icon">💪</span>
                                <span className="highlight-text">Superior Strength</span>
                            </div>
                            <div className="highlight-item">
                                <span className="highlight-icon">🌱</span>
                                <span className="highlight-text">Eco-Friendly</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Image */}
            <section className="peb-main-image scroll-reveal">
                <div className="container">
                    <div className="image-wrapper modern-card hover-lift">
                        <OptimizedImage
                            src="/images/peb/peb-main.jpg"
                            alt="Pre-Engineered Steel Buildings - Modern industrial construction"
                            className="main-image hover-scale aspect-16-9"
                            fallbackSrc="https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=1200&h=675&fit=crop&crop=center"
                            width={1200}
                            height={675}
                            priority={true}
                        />
                        <div className="image-overlay">
                            <div className="overlay-content">
                                <h3>Modern PEB Construction</h3>
                                <p>State-of-the-art engineering meets practical design</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="peb-introduction">
                <div className="container">
                    <div className="intro-content scroll-reveal">
                        <h2 className="gradient-text">Introduction</h2>
                        <div className="intro-text modern-card">
                            <p>
                                Pre-Engineered Steel Buildings (PEBs) have revolutionized the construction industry with their innovative design, cost-efficiency, and exceptional versatility. These structures are meticulously designed and fabricated in a controlled factory environment, ensuring precision, quality, and durability.
                            </p>
                            <p>
                                At Swastik Prefab Pvt. Ltd., we pride ourselves on delivering world-class PEB solutions that cater to a wide range of industries and applications.
                            </p>
                            <div className="intro-highlight">
                                <span className="highlight-number">25+</span>
                                <span className="highlight-label">Years of Excellence</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What are PEBs */}
            <section className="what-are-pebs">
                <div className="container">
                    <div className="content-grid">
                        <div className="text-content">
                            <h2>What Are Pre-Engineered Steel Buildings?</h2>
                            <p>
                                PEBs are custom-built steel structures designed to meet specific project requirements. Using advanced engineering techniques, all primary components such as columns, rafters, beams, and secondary components like purlins and girts are pre-fabricated and shipped to the site for rapid assembly. These buildings are ideal for projects requiring fast construction timelines and superior structural performance.
                            </p>
                        </div>
                        <div className="image-content">
                            <img src="/images/peb/peb-structure.jpg" alt="PEB Structure" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Components */}
            <section className="key-components">
                <div className="container">
                    <h2>The Key Components of PEB Structure</h2>
                    <div className="components-grid">
                        <div className="component-item">
                            <h4>Columns</h4>
                            <p>Load-bearing members that support the floors and roof</p>
                        </div>
                        <div className="component-item">
                            <h4>Beams</h4>
                            <p>Transfer loads from the columns to other structural members</p>
                        </div>
                        <div className="component-item">
                            <h4>Purlins, Girts, and Bracings</h4>
                            <p>Secondary members that provide additional support</p>
                        </div>
                        <div className="component-item">
                            <h4>Sheeting and Insulation</h4>
                            <p>The outer skin of the building that protects it from the environment</p>
                        </div>
                        <div className="component-item">
                            <h4>Mezzanine System</h4>
                            <p>A steel deck supported by joists that are framed onto main mezzanine beams</p>
                        </div>
                        <div className="component-item">
                            <h4>Crane System</h4>
                            <p>A system that improves material handling productivity</p>
                        </div>
                        <div className="component-item">
                            <h4>Eave Struts</h4>
                            <p>Secondary components that are shaped like a C</p>
                        </div>
                        <div className="component-item">
                            <h4>Sandwich Panels</h4>
                            <p>Panels that can help control the building's climate</p>
                        </div>
                        <div className="component-item">
                            <h4>Bracing</h4>
                            <p>A system that helps transfer wind loads to foundations and stabilize the building</p>
                        </div>
                        <div className="component-item">
                            <h4>Wall Cladding</h4>
                            <p>The exterior walls of the building that are cladded with PPGI/PPGL Sheets or insulation Panels</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features and Advantages */}
            <section className="features-advantages">
                <div className="container">
                    <h2>Features and Advantages</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🎨</div>
                            <h3>Customizable Design</h3>
                            <p>PEBs offer unparalleled design flexibility, allowing customization in size, layout, and functionality to suit diverse needs, from warehouses to office complexes. Compatible with advanced architectural designs, including mezzanines, canopies, and skylights.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💰</div>
                            <h3>Cost-Efficient Construction</h3>
                            <p>Optimized material usage reduces construction waste and lowers costs compared to traditional building methods. Minimal on-site labor due to pre-fabricated components ensures significant savings in labor expenses.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">⚡</div>
                            <h3>Speed of Construction</h3>
                            <p>PEB components are pre-designed, pre-fabricated, and ready for quick on-site assembly, drastically reducing project completion timelines. Perfect for projects requiring expedited delivery.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🏗️</div>
                            <h3>Superior Strength and Durability</h3>
                            <p>Constructed using high-tensile steel, PEBs provide unmatched structural integrity and resistance to harsh environmental conditions. Engineered to withstand heavy loads, seismic forces, and extreme weather.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🔧</div>
                            <h3>Low Maintenance and Longevity</h3>
                            <p>Corrosion-resistant coatings and high-quality materials ensure minimal upkeep and long-term durability. Designed for decades of reliable performance with minimal wear and tear.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🌱</div>
                            <h3>Environmentally Sustainable</h3>
                            <p>Fabricated with recyclable steel, PEBs are an eco-friendly choice for sustainable construction. Energy-efficient design reduces operational energy consumption when paired with insulation and ventilation systems.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Applications */}
            <section className="peb-applications">
                <div className="container">
                    <h2>Applications of PEBs</h2>
                    <div className="applications-grid">
                        <div className="application-card">
                            <div className="app-image">
                                <img src="/images/applications/industrial.jpg" alt="Industrial Facilities" />
                            </div>
                            <h3>Industrial Facilities</h3>
                            <p>Factories, workshops, and manufacturing units. Designed for optimal space utilization and seamless workflow.</p>
                        </div>
                        <div className="application-card">
                            <div className="app-image">
                                <img src="/images/applications/commercial.jpg" alt="Commercial Spaces" />
                            </div>
                            <h3>Commercial Spaces</h3>
                            <p>Shopping malls, office buildings, and showrooms. Custom designs tailored to aesthetic and functional requirements.</p>
                        </div>
                        <div className="application-card">
                            <div className="app-image">
                                <img src="/images/applications/warehousing.jpg" alt="Storage and Warehousing" />
                            </div>
                            <h3>Storage and Warehousing</h3>
                            <p>Logistics hubs, cold storage, and distribution centers. Optimized layouts for maximum storage capacity and efficient operations.</p>
                        </div>
                        <div className="application-card">
                            <div className="app-image">
                                <img src="/images/applications/agricultural.jpg" alt="Agricultural Buildings" />
                            </div>
                            <h3>Agricultural Buildings</h3>
                            <p>Grain storage, dairy farms, and greenhouses. Weather-resistant structures for year-round use.</p>
                        </div>
                        <div className="application-card">
                            <div className="app-image">
                                <img src="/images/applications/institutional.jpg" alt="Institutional Facilities" />
                            </div>
                            <h3>Institutional and Recreational Facilities</h3>
                            <p>Schools, auditoriums, and sports arenas. Scalable and adaptable for multi-purpose use.</p>
                        </div>
                        <div className="application-card">
                            <div className="app-image">
                                <img src="/images/applications/infrastructure.jpg" alt="Infrastructure Projects" />
                            </div>
                            <h3>Infrastructure Projects</h3>
                            <p>Aircraft hangars, metro stations, and bridges. Precision-engineered for unique infrastructural needs.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Swastik */}
            <section className="why-choose-swastik">
                <div className="container">
                    <h2>WHY CHOOSE SWASTIK PREFAB PVT. LTD. FOR PEBS?</h2>
                    <div className="choose-grid">
                        <div className="choose-item">
                            <div className="choose-content">
                                <h4>Expertise and Experience</h4>
                                <p>With years of industry experience, Swastik Prefab delivers top-notch PEB solutions backed by expert engineering and craftsmanship.</p>
                            </div>
                        </div>
                        <div className="choose-item">
                            <div className="choose-content">
                                <h4>State-of-the-Art Manufacturing</h4>
                                <p>Advanced manufacturing facilities with cutting-edge technology for precision fabrication and quality assurance.</p>
                            </div>
                        </div>
                        <div className="choose-item">
                            <div className="choose-content">
                                <h4>End-to-End Services</h4>
                                <p>Complete project lifecycle management from design and engineering to manufacturing and installation.</p>
                            </div>
                        </div>
                        <div className="choose-item">
                            <div className="choose-content">
                                <h4>Client-Centric Approach</h4>
                                <p>Dedicated to understanding and exceeding client expectations with personalized service and support.</p>
                            </div>
                        </div>
                        <div className="choose-item">
                            <div className="choose-content">
                                <h4>Sustainability Focus</h4>
                                <p>Committed to environmentally responsible construction practices and sustainable building solutions.</p>
                            </div>
                        </div>
                        <div className="choose-image">
                            <img src="/images/peb/peb-showcase.jpg" alt="Swastik PEB Solutions" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Partner Section */}
            <section className="partner-section">
                <div className="container">
                    <h2>Partner with Swastik Prefab Pvt. Ltd.</h2>
                    <p>
                        When you choose Swastik Prefab Pvt. Ltd. for your Pre-Engineered Steel Building requirements, you gain a reliable partner committed to quality, efficiency, and innovation. Let us bring your vision to life with cost-effective and sustainable PEB solutions designed to exceed expectations.
                    </p>
                    <p>
                        Reach out to us today and transform your construction project into a benchmark of excellence!
                    </p>
                    <div className="cta-buttons">
                        <a href="/contact" className="cta-button">Contact Us Today</a>
                        <a href="/services" className="cta-button secondary">Explore Services</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PEBDetails;