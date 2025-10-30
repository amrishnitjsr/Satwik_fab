import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TestimonialsSection from '../components/TestimonialsSection';
import StatisticsSection from '../components/StatisticsSection';
import OptimizedImage from '../components/OptimizedImage';
import RealisticIcon from '../components/RealisticIcon';
import './Home.css';

const Home: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [animatedCounters, setAnimatedCounters] = useState(false);

    const heroSlides = [
        {
            title: "Engineering Excellence, Building the Future",
            subtitle: "We bring unmatched quality and innovative solutions to every project.",
            cta: "Get Started",
            backgroundImage: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&h=1080&fit=crop&crop=center",
            alt: "Modern industrial warehouse facility"
        },
        {
            title: "Fast, Flexible, and Sustainable Building Solutions",
            subtitle: "Our innovative construction methods reduce timelines, minimize waste, and ensure long-lasting, eco-friendly structures tailored to your needs.",
            cta: "Learn More",
            backgroundImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&crop=center",
            alt: "Modern commercial building complex"
        },
        {
            title: "Advanced Manufacturing & Steel Structures",
            subtitle: "State-of-the-art pre-engineered buildings designed for maximum efficiency and durability.",
            cta: "View Projects",
            backgroundImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&h=1080&fit=crop&crop=center",
            alt: "Steel manufacturing facility"
        },
        {
            title: "Innovative Infrastructure Solutions",
            subtitle: "From concept to completion, we deliver world-class infrastructure projects across diverse industries.",
            cta: "Get Quote",
            backgroundImage: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920&h=1080&fit=crop&crop=center",
            alt: "Modern office building construction"
        }
    ];

    // Auto-slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 7000); // Slower transition for better viewing
        return () => clearInterval(interval);
    }, [heroSlides.length]);

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');

                    // Trigger counter animation for experience section
                    if (entry.target.classList.contains('experience-number') && !animatedCounters) {
                        setAnimatedCounters(true);
                        animateCounter();
                    }
                }
            });
        }, observerOptions);

        const scrollElements = document.querySelectorAll('.scroll-reveal');
        scrollElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [animatedCounters]);

    const animateCounter = () => {
        const counterElement = document.querySelector('.counter-number');
        if (counterElement) {
            let current = 0;
            const target = 10;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                counterElement.textContent = Math.ceil(current).toString();
                if (current >= target) {
                    clearInterval(timer);
                    counterElement.textContent = target.toString();
                }
            }, 20);
        }
    };

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-slider">
                    {heroSlides.map((slide, index) => (
                        <div
                            key={index}
                            className={`hero-slide hero-slide-${index} ${index === currentSlide ? 'active' : ''}`}
                        >
                            <div className="slide-overlay"></div>
                            <div className="container">
                                <div className="hero-content">
                                    <h1 className="animate-fade-in-up">{slide.title}</h1>
                                    <p className="animate-fade-in-up animate-delay-200">{slide.subtitle}</p>
                                    <div className="hero-buttons animate-fade-in-up animate-delay-400">
                                        <Link to="/contact" className="btn-modern hover-glow">
                                            {slide.cta}
                                        </Link>
                                        <Link to="/projects" className="btn-outline">
                                            View Portfolio
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="hero-particles">
                                {Array.from({ length: 30 }).map((_, i) => (
                                    <div key={i} className={`particle particle-${i % 3}`}></div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Hero Navigation */}
                <div className="hero-navigation">
                    <button 
                        className="hero-arrow hero-prev"
                        onClick={() => setCurrentSlide((prev) => prev === 0 ? heroSlides.length - 1 : prev - 1)}
                        aria-label="Previous slide"
                    >
                        &#8249;
                    </button>
                    <button 
                        className="hero-arrow hero-next"
                        onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                        aria-label="Next slide"
                    >
                        &#8250;
                    </button>
                </div>

                {/* Slide Counter */}
                <div className="slide-counter">
                    <span className="current-slide">{(currentSlide + 1).toString().padStart(2, '0')}</span>
                    <span className="slide-separator">/</span>
                    <span className="total-slides">{heroSlides.length.toString().padStart(2, '0')}</span>
                </div>

                {/* Hero Navigation Dots */}
                <div className="hero-dots">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* Experience Section */}
            <section className="experience-section">
                <div className="container">
                    <div className="experience-content scroll-reveal">
                        <div className="experience-number animate-float">
                            <h2 className="counter-number gradient-text">10</h2>
                            <h3 className="animate-fade-in-up animate-delay-200">Years of Experience</h3>
                        </div>
                        <div className="experience-stats">
                            <div className="stat-item scroll-reveal animate-delay-300">
                                <div className="stat-icon">
                                    <RealisticIcon 
                                        icon="🏆" 
                                        type="trophy"
                                        size="lg"
                                    />
                                </div>
                                <div className="stat-number">500+</div>
                                <div className="stat-label">Projects Completed</div>
                            </div>
                            <div className="stat-item scroll-reveal animate-delay-400">
                                <div className="stat-icon">👥</div>
                                <div className="stat-number">50+</div>
                                <div className="stat-label">Expert Team</div>
                            </div>
                            <div className="stat-item scroll-reveal animate-delay-500">
                                <div className="stat-icon">🌟</div>
                                <div className="stat-number">100%</div>
                                <div className="stat-label">Client Satisfaction</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section">
                <div className="container">
                    <div className="section-header scroll-reveal">
                        <span className="section-tag animate-bounce">WELCOME</span>
                        <h2 className="animate-fade-in-up animate-delay-200">We Building Everything That You Needed</h2>
                    </div>
                    <div className="about-content">
                        <div className="about-text scroll-reveal">
                            <p className="animate-fade-in-up animate-delay-300">
                                Swastik Prefab Pvt. Ltd. is a leading name in the world of Pre-Engineered Building (PEB) Solutions and manufacturing, committed to redefining construction standards with innovation, precision, and sustainability. Established with a vision to deliver top-notch building solutions, we specialize in designing, fabricating, and erecting versatile structures tailored to meet the diverse needs of industries, commercial ventures, and individual clients.
                            </p>
                            <div className="features-grid">
                                <div className="feature-item modern-card hover-lift scroll-reveal animate-delay-400">
                                    <div className="feature-icon">🏗️</div>
                                    <h4>Comprehensive PEB Solutions</h4>
                                </div>
                                <div className="feature-item modern-card hover-lift scroll-reveal animate-delay-500">
                                    <div className="feature-icon">💡</div>
                                    <h4>Innovative Engineering and Design</h4>
                                </div>
                                <div className="feature-item modern-card hover-lift scroll-reveal animate-delay-600">
                                    <div className="feature-icon">⚡</div>
                                    <h4>Timely Delivery and Cost-Effectiveness</h4>
                                </div>
                                <div className="feature-item modern-card hover-lift scroll-reveal animate-delay-700">
                                    <div className="feature-icon">🎯</div>
                                    <h4>Wide Industry Expertise</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="why-choose-section">
                <div className="container">
                    <h2 className="scroll-reveal gradient-text">WHY CHOOSE US?</h2>
                    <div className="features-grid">
                        <div className="feature-card modern-card hover-lift scroll-reveal animate-delay-100">
                            <div className="feature-icon animate-float">🎨</div>
                            <h4>Innovative Designs</h4>
                            <p>Customizable and versatile structures tailored to your needs</p>
                            <div className="card-glow"></div>
                        </div>
                        <div className="feature-card modern-card hover-lift scroll-reveal animate-delay-200">
                            <div className="feature-icon animate-float">⭐</div>
                            <h4>Uncompromised Quality</h4>
                            <p>High-quality materials and precision engineering for lasting structures</p>
                            <div className="card-glow"></div>
                        </div>
                        <div className="feature-card modern-card hover-lift scroll-reveal animate-delay-300">
                            <div className="feature-icon animate-float">🌱</div>
                            <h4>Eco-Friendly Solutions</h4>
                            <p>Sustainable building practices for a greener future</p>
                            <div className="card-glow"></div>
                        </div>
                        <div className="feature-card modern-card hover-lift scroll-reveal animate-delay-400">
                            <div className="feature-icon animate-float">⏱️</div>
                            <h4>Timely Delivery</h4>
                            <p>Fast construction timelines without compromising on quality</p>
                            <div className="card-glow"></div>
                        </div>
                        <div className="feature-card modern-card hover-lift scroll-reveal animate-delay-500">
                            <div className="feature-icon animate-float">👥</div>
                            <h4>Experienced Team</h4>
                            <p>Expert professionals with years of industry experience</p>
                            <div className="card-glow"></div>
                        </div>
                    </div>
                    <div className="choose-us-image scroll-reveal">
                        <div className="image-wrapper hover-scale">
                            <OptimizedImage
                                src="/images/resources/faq-image.jpg"
                                alt="Why Choose Swastik Prefab - Modern PEB construction facility"
                                className="hover-slide-right aspect-4-3"
                                fallbackSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&crop=center"
                                width={600}
                                height={450}
                            />
                            <div className="image-overlay"></div>
                        </div>
                    </div>
                    <p className="choose-us-footer scroll-reveal animate-fade-in-up">
                        Choose Swastik Prefab Pvt. Ltd. to bring your architectural vision to life with precision, speed, and quality. Together, let's build structures that inspire and endure.
                    </p>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <div className="container">
                    <div className="section-header scroll-reveal">
                        <span className="section-tag animate-bounce">WHAT WE DO</span>
                        <h2 className="gradient-text animate-fade-in-up animate-delay-200">OUR SERVICES</h2>
                    </div>
                    <div className="services-grid">
                        <div className="service-card modern-card hover-lift scroll-reveal animate-delay-300">
                            <div className="service-image hover-scale">
                                <OptimizedImage
                                    src="/images/services/service-2.jpg"
                                    alt="Pre-Engineered Steel Buildings - Industrial warehouse construction"
                                    className="hover-slide-right aspect-16-9"
                                    fallbackSrc="https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=800&h=600&fit=crop&crop=center"
                                    width={400}
                                    height={225}
                                />
                                <div className="service-overlay">
                                    <div className="service-number">01</div>
                                </div>
                            </div>
                            <div className="service-content">
                                <h3>Pre-Engineered Steel Buildings</h3>
                                <p>
                                    Swastik Prefab pre-engineered metal buildings are tailor-made solutions to a customer's needs and are custom-designed to meet exact requirements.
                                </p>
                                <Link to="/peb-details" className="btn-modern">Learn More →</Link>
                            </div>
                        </div>
                        <div className="service-card modern-card hover-lift scroll-reveal animate-delay-400">
                            <div className="service-image hover-scale">
                                <OptimizedImage
                                    src="/images/services/service-1.jpg"
                                    alt="Hybrid Steel Buildings - Modern office complex construction"
                                    className="hover-slide-right aspect-16-9"
                                    fallbackSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&crop=center"
                                    width={400}
                                    height={225}
                                />
                                <div className="service-overlay">
                                    <div className="service-number">02</div>
                                </div>
                            </div>
                            <div className="service-content">
                                <h3>Hybrid Steel Buildings</h3>
                                <p>
                                    Innovative & Revolutionary construction method in the field of steel construction by adopting dual procedure of designing & manufacturing building in combination of Pre-engineered steel building.
                                </p>
                                <Link to="/services" className="btn-modern">Learn More →</Link>
                            </div>
                        </div>
                        <div className="service-card modern-card hover-lift scroll-reveal animate-delay-500">
                            <div className="service-image hover-scale">
                                <OptimizedImage
                                    src="/images/services/service-3.jpg"
                                    alt="Light Weight Steel Framing System - Residential construction"
                                    className="hover-slide-right aspect-16-9"
                                    fallbackSrc="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center"
                                    width={400}
                                    height={225}
                                />
                                <div className="service-overlay">
                                    <div className="service-number">03</div>
                                </div>
                            </div>
                            <div className="service-content">
                                <h3>Light Weight Steel Framing System</h3>
                                <p>
                                    Swastik also specialized in providing Cold rolled galvanized steel sections with additional/optional coating that are corrosion resistant.
                                </p>
                                <Link to="/services" className="btn-modern">Learn More →</Link>
                            </div>
                        </div>
                    </div>
                    <div className="all-services-link scroll-reveal">
                        <Link to="/services" className="btn-modern hover-glow animate-pulse">OUR ALL SERVICES</Link>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <StatisticsSection />

            {/* Testimonials Section */}
            <TestimonialsSection />

            {/* Project Gallery Preview */}
            <section className="gallery-preview">
                <div className="container">
                    <div className="gallery-grid">
                        {[
                            { src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop', alt: 'Industrial Warehouse Complex' },
                            { src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop', alt: 'Commercial Shopping Mall' },
                            { src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop', alt: 'Manufacturing Plant' },
                            { src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&h=300&fit=crop', alt: 'Cold Storage Facility' },
                            { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop', alt: 'Office Complex' },
                            { src: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=300&fit=crop', alt: 'Aircraft Hangar' },
                            { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop', alt: 'Sports Complex' },
                            { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop', alt: 'Pharmaceutical Plant' },
                            { src: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=400&h=300&fit=crop', alt: 'Steel Building Structure' },
                            { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop', alt: 'Modern Building Design' },
                            { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', alt: 'Steel Frame Construction' },
                            { src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop', alt: 'Warehouse Storage' },
                        ].map((item, index) => (
                            <div key={index} className="gallery-item">
                                <OptimizedImage
                                    src={item.src}
                                    alt={item.alt}
                                    className="aspect-4-3"
                                    width={400}
                                    height={300}
                                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;