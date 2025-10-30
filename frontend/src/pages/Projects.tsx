import React, { useState, useEffect } from 'react';
import RealisticIcon from '../components/RealisticIcon';
import ProjectSlider from '../components/ProjectSlider';
import useLocalStorage from '../hooks/useLocalStorage';
import './Projects.css';

const Projects: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    
    // Use local storage hook for data management
    const { projects } = useLocalStorage();

    const getIconType = (icon: string): 'trophy' | 'chart' | 'measurement' | 'star' | 'default' => {
        const iconMap: { [key: string]: 'trophy' | 'chart' | 'measurement' | 'star' } = {
            '🏆': 'trophy',
            '📊': 'chart', 
            '📏': 'measurement',
            '⭐': 'star'
        };
        return iconMap[icon] || 'default';
    };

    useEffect(() => {
        // Improved scroll reveal animation
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        // Use a timeout to ensure DOM is ready
        const timer = setTimeout(() => {
            const revealElements = document.querySelectorAll('.scroll-reveal');
            revealElements.forEach(el => observer.observe(el));
        }, 100);

        return () => {
            clearTimeout(timer);
            observer.disconnect();
        };
    }, []);

    const categories = [
        { key: 'all', label: 'All Projects' },
        { key: 'industrial', label: 'Industrial' },
        { key: 'commercial', label: 'Commercial' },
        { key: 'agricultural', label: 'Agricultural' },
        { key: 'infrastructure', label: 'Infrastructure' },
        { key: 'recreational', label: 'Recreational' }
    ];

    const filteredProjects = selectedCategory === 'all'
        ? projects
        : projects.filter(project => project.category === selectedCategory);

    const handleCategoryChange = (category: string) => {
        if (category !== selectedCategory) {
            setSelectedCategory(category);
        }
    };





    return (
        <div className="projects-page">
            {/* Hero Section */}
            <section className="projects-hero">
                <div className="hero-particles"></div>
                <div className="container">
                    <div className="hero-content scroll-reveal">
                        <h1>Our Projects</h1>
                        <p>Showcasing excellence in Pre-Engineered Building solutions across diverse industries</p>
                        <div className="hero-stats">
                            <div className="stat-highlight">
                                <span className="stat-number">500+</span>
                                <span className="stat-text">Successful Projects</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Overview */}
            <section className="projects-overview">
                <div className="container">
                    <div className="overview-stats scroll-reveal">
                        <div className="stat-item modern-card hover-lift animate-delay-100">
                            <div className="stat-icon">
                                <RealisticIcon 
                                    icon="🏗️" 
                                    type="default"
                                    size="xl"
                                />
                            </div>
                            <div className="stat-number counter" data-target="500">0</div>
                            <div className="stat-label">Projects Completed</div>
                            <div className="stat-glow"></div>
                        </div>
                        <div className="stat-item modern-card hover-lift animate-delay-200">
                            <div className="stat-icon">
                                <RealisticIcon 
                                    icon="📍" 
                                    type="location"
                                    size="xl"
                                />
                            </div>
                            <div className="stat-number counter" data-target="15">0</div>
                            <div className="stat-label">States Covered</div>
                            <div className="stat-glow"></div>
                        </div>
                        <div className="stat-item modern-card hover-lift animate-delay-300">
                            <div className="stat-icon">
                                <RealisticIcon 
                                    icon="📏" 
                                    type={getIconType("📏")}
                                    size="xl"
                                />
                            </div>
                            <div className="stat-number counter" data-target="10">0</div>
                            <div className="stat-label">Million Sq Ft</div>
                            <div className="stat-glow"></div>
                        </div>
                        <div className="stat-item modern-card hover-lift animate-delay-400">
                            <div className="stat-icon">
                                <RealisticIcon 
                                    icon="⭐" 
                                    type={getIconType("⭐")}
                                    size="xl"
                                />
                            </div>
                            <div className="stat-number counter" data-target="100">0</div>
                            <div className="stat-label">Client Satisfaction</div>
                            <div className="stat-glow"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Categories */}
            <section className="project-categories">
                <div className="container">
                    <div className="section-header scroll-reveal">
                        <h2 className="gradient-text">Project Categories</h2>
                        <p>We deliver excellence across multiple sectors</p>
                    </div>

                    {/* Category Filter */}
                    <div className="category-filter scroll-reveal">
                        {categories.map((category, index) => (
                            <button
                                key={category.key}
                                className={`filter-btn ${selectedCategory === category.key ? 'active' : ''} animate-delay-${index + 1}`}
                                onClick={() => handleCategoryChange(category.key)}
                            >
                                {category.label}
                                <div className="btn-glow"></div>
                            </button>
                        ))}
                    </div>

                    {/* Featured Projects Slider */}
                    <div className="featured-projects-slider scroll-reveal">
                        <h3 className="slider-title">Featured Projects</h3>
                        <ProjectSlider projects={filteredProjects.slice(0, 8)} />
                    </div>


                </div>
            </section>

            {/* Industry Sectors */}
            <section className="industry-sectors">
                <div className="container">
                    <div className="section-header">
                        <h2>Industries We Serve</h2>
                        <p>Comprehensive PEB solutions across various sectors</p>
                    </div>
                    <div className="sectors-grid">
                        <div className="sector-card">
                            <div className="sector-icon">🏭</div>
                            <h4>Manufacturing</h4>
                            <p>Production facilities, assembly plants, and industrial complexes</p>
                        </div>
                        <div className="sector-card">
                            <div className="sector-icon">🏪</div>
                            <h4>Retail & Commercial</h4>
                            <p>Shopping centers, showrooms, and office buildings</p>
                        </div>
                        <div className="sector-card">
                            <div className="sector-icon">📦</div>
                            <h4>Warehousing</h4>
                            <p>Distribution centers, logistics hubs, and storage facilities</p>
                        </div>
                        <div className="sector-card">
                            <div className="sector-icon">🌾</div>
                            <h4>Agriculture</h4>
                            <p>Farm buildings, storage silos, and processing units</p>
                        </div>
                        <div className="sector-card">
                            <div className="sector-icon">🏥</div>
                            <h4>Healthcare</h4>
                            <p>Hospitals, clinics, and medical facilities</p>
                        </div>
                        <div className="sector-card">
                            <div className="sector-icon">🏫</div>
                            <h4>Education</h4>
                            <p>Schools, colleges, and training institutions</p>
                        </div>
                        <div className="sector-card">
                            <div className="sector-icon">⚡</div>
                            <h4>Infrastructure</h4>
                            <p>Metro stations, airports, and public facilities</p>
                        </div>
                        <div className="sector-card">
                            <div className="sector-icon">🏃</div>
                            <h4>Sports & Recreation</h4>
                            <p>Sports complexes, gyms, and recreational facilities</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Process */}
            <section className="project-process">
                <div className="container">
                    <div className="section-header">
                        <h2>Our Project Process</h2>
                        <p>From concept to completion, we ensure excellence at every step</p>
                    </div>
                    <div className="process-steps">
                        <div className="process-step">
                            <div className="step-number">1</div>
                            <div className="step-content">
                                <h4>Consultation & Design</h4>
                                <p>Understanding requirements and creating customized designs</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-number">2</div>
                            <div className="step-content">
                                <h4>Engineering & Planning</h4>
                                <p>Detailed engineering analysis and project planning</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-number">3</div>
                            <div className="step-content">
                                <h4>Manufacturing</h4>
                                <p>Precision fabrication in controlled factory environment</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-number">4</div>
                            <div className="step-content">
                                <h4>Installation & Erection</h4>
                                <p>Expert on-site assembly and quality installation</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-number">5</div>
                            <div className="step-content">
                                <h4>Handover & Support</h4>
                                <p>Project completion and ongoing maintenance support</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="projects-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Project?</h2>
                        <p>Let's discuss your requirements and create something amazing together.</p>
                        <div className="cta-buttons">
                            <a href="/contact" className="cta-button primary">Get Quote</a>
                            <a href="/services" className="cta-button secondary">Our Services</a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Projects;