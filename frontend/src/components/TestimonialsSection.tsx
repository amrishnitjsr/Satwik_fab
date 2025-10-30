import React, { useState, useEffect } from 'react';
import { testimonialsData } from '../data/mockData';
import './TestimonialsSection.css';

const TestimonialsSection: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    // Auto-slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            nextTestimonial();
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex]);

    // Scroll reveal animation
    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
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

    const nextTestimonial = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
            setIsAnimating(false);
        }, 300);
    };

    const prevTestimonial = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
            setIsAnimating(false);
        }, 300);
    };

    const goToTestimonial = (index: number) => {
        if (index !== currentIndex) {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentIndex(index);
                setIsAnimating(false);
            }, 300);
        }
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
                ⭐
            </span>
        ));
    };

    const currentTestimonial = testimonialsData[currentIndex];

    return (
        <section className="testimonials-section">
            <div className="container">
                <div className="section-header scroll-reveal">
                    <span className="section-badge animate-fade-in">TESTIMONIALS</span>
                    <h2 className="gradient-text animate-fade-in-up animate-delay-200">
                        What Our Clients Say
                    </h2>
                    <p className="section-description animate-fade-in-up animate-delay-400">
                        Hear from our satisfied clients about their experience working with us
                    </p>
                </div>

                <div className="testimonials-container scroll-reveal animate-delay-600">
                    <div className={`testimonial-card ${isAnimating ? 'animating' : ''}`}>
                        <div className="testimonial-content">
                            <div className="quote-icon">❝</div>

                            <div className="testimonial-text">
                                <p>{currentTestimonial.message}</p>
                            </div>

                            <div className="rating">
                                {renderStars(currentTestimonial.rating)}
                            </div>

                            <div className="testimonial-author">
                                <div className="author-info">
                                    <h4>{currentTestimonial.name}</h4>
                                    <p className="author-position">{currentTestimonial.position}</p>
                                    <p className="author-company">{currentTestimonial.company}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="testimonial-navigation">
                        <button className="nav-btn prev" onClick={prevTestimonial}>
                            ‹
                        </button>

                        <div className="testimonial-dots">
                            {testimonialsData.map((_, index) => (
                                <button
                                    key={index}
                                    className={`dot ${index === currentIndex ? 'active' : ''}`}
                                    onClick={() => goToTestimonial(index)}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button className="nav-btn next" onClick={nextTestimonial}>
                            ›
                        </button>
                    </div>
                </div>

                {/* Client Logos */}
                <div className="client-logos scroll-reveal animate-delay-800">
                    <h3 className="logos-title">Trusted by Leading Companies</h3>
                    <div className="logos-grid">
                        <div className="logo-item animate-float animate-delay-1">
                            <span>Mahindra</span>
                        </div>
                        <div className="logo-item animate-float animate-delay-2">
                            <span>Tata Motors</span>
                        </div>
                        <div className="logo-item animate-float animate-delay-3">
                            <span>Tech Mahindra</span>
                        </div>
                        <div className="logo-item animate-float animate-delay-4">
                            <span>ITC</span>
                        </div>
                        <div className="logo-item animate-float animate-delay-5">
                            <span>Cipla</span>
                        </div>
                        <div className="logo-item animate-float animate-delay-6">
                            <span>IndiGo</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;