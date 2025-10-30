import React, { useEffect, useState } from 'react';
import OptimizedImage from '../components/OptimizedImage';
import RealisticIcon from '../components/RealisticIcon';
import './About.css';

const About: React.FC = () => {
    const [counters, setCounters] = useState({
        experience: 0,
        projects: 0,
        team: 0,
        satisfaction: 0
    });

    const getIconType = (icon: string): 'trophy' | 'chart' | 'engineer' | 'star' | 'lightning' | 'default' => {
        const iconMap: { [key: string]: 'trophy' | 'chart' | 'engineer' | 'star' | 'lightning' } = {
            '🏆': 'trophy',
            '📊': 'chart', 
            '👷‍♂️': 'engineer',
            '⭐': 'star',
            '⚡': 'lightning'
        };
        return iconMap[icon] || 'default';
    };

    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const animateCounters = () => {
            if (hasAnimated) return;
            setHasAnimated(true);

            const targets = {
                experience: 10,
                projects: 500,
                team: 50,
                satisfaction: 100
            };

            Object.keys(targets).forEach((key) => {
                let current = 0;
                const target = targets[key as keyof typeof targets];
                const increment = target / 50;

                const timer = setInterval(() => {
                    current += increment;
                    setCounters(prev => ({
                        ...prev,
                        [key]: Math.min(Math.ceil(current), target)
                    }));

                    if (current >= target) {
                        clearInterval(timer);
                    }
                }, 30);
            });
        };

        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');

                    if (entry.target.classList.contains('company-stats')) {
                        animateCounters();
                    }
                }
            });
        }, observerOptions);

        const scrollElements = document.querySelectorAll('.scroll-reveal');
        scrollElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="animate-fade-in-up">About Swastik Prefab Pvt. Ltd.</h1>
                        <p className="animate-fade-in-up animate-delay-200">Leading the revolution in Pre-Engineered Building solutions with innovation, quality, and sustainability.</p>
                    </div>
                </div>
                <div className="hero-particles">
                    {Array.from({ length: 30 }).map((_, i) => (
                        <div key={i} className={`particle particle-${i % 3}`}></div>
                    ))}
                </div>
            </section>

            {/* Company Overview */}
            <section className="company-overview">
                <div className="container">
                    <div className="content-grid">
                        <div className="text-content scroll-reveal">
                            <div className="section-tag animate-bounce">WHO WE ARE</div>
                            <h2 className="gradient-text">Building Excellence Since Day One</h2>
                            <p className="animate-fade-in-up animate-delay-200">
                                Swastik Prefab Pvt. Ltd. is a leading name in the world of Pre-Engineered Building (PEB) Solutions and manufacturing, committed to redefining construction standards with innovation, precision, and sustainability. Established with a vision to deliver top-notch building solutions, we specialize in designing, fabricating, and erecting versatile structures tailored to meet the diverse needs of industries, commercial ventures, and individual clients.
                            </p>
                            <p className="animate-fade-in-up animate-delay-400">
                                Our journey began with a simple yet powerful mission: to transform the construction landscape by providing faster, more efficient, and environmentally conscious building solutions. Today, we stand as a testament to engineering excellence, having successfully completed numerous projects across various sectors.
                            </p>
                        </div>
                        <div className="image-content scroll-reveal">
                            <div className="image-wrapper hover-scale">
                                <OptimizedImage
                                    src="/images/about/company-overview.jpg"
                                    alt="Swastik Prefab Company"
                                    className="hover-slide-right aspect-16-9"
                                    fallbackSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&crop=center"
                                    width={800}
                                    height={450}
                                    priority={true}
                                />
                                <div className="image-overlay"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Mission & Vision */}
            <section className="mission-vision">
                <div className="container">
                    <div className="mv-grid">
                        <div className="mission-card modern-card hover-lift scroll-reveal animate-delay-100">
                            <div className="card-icon animate-float">🎯</div>
                            <h3 className="gradient-text">Our Mission</h3>
                            <p>
                                To revolutionize the construction industry by delivering innovative, sustainable, and cost-effective Pre-Engineered Building solutions that exceed client expectations and contribute to a better tomorrow.
                            </p>
                            <div className="card-glow"></div>
                        </div>
                        <div className="vision-card modern-card hover-lift scroll-reveal animate-delay-200">
                            <div className="card-icon animate-float">👁️</div>
                            <h3 className="gradient-text">Our Vision</h3>
                            <p>
                                To be the global leader in Pre-Engineered Building solutions, recognized for our unwavering commitment to quality, innovation, and customer satisfaction while building a sustainable future.
                            </p>
                            <div className="card-glow"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="core-values">
                <div className="container">
                    <div className="section-header">
                        <h2>Our Core Values</h2>
                        <p>The principles that guide everything we do</p>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">⭐</div>
                            <h4>Quality Excellence</h4>
                            <p>We never compromise on quality and ensure every project meets the highest standards of excellence.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">🚀</div>
                            <h4>Innovation</h4>
                            <p>We constantly innovate and adopt cutting-edge technologies to deliver superior building solutions.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">🌱</div>
                            <h4>Sustainability</h4>
                            <p>We are committed to environmentally responsible practices and sustainable construction methods.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">🤝</div>
                            <h4>Integrity</h4>
                            <p>We conduct business with honesty, transparency, and ethical practices in all our interactions.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">👥</div>
                            <h4>Customer Focus</h4>
                            <p>Our clients are at the center of everything we do, and their satisfaction is our top priority.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">
                                <RealisticIcon 
                                    icon="⚡" 
                                    type={getIconType("⚡")}
                                    size="lg"
                                />
                            </div>
                            <h4>Efficiency</h4>
                            <p>We deliver projects on time and within budget without compromising on quality or safety.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Company Stats */}
            <section className="company-stats scroll-reveal">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card modern-card hover-lift animate-delay-100">
                            <div className="stat-icon">
                                <RealisticIcon 
                                    icon="🏆" 
                                    type={getIconType("🏆")}
                                    size="xl"
                                />
                            </div>
                            <div className="stat-number gradient-text">{counters.experience}+</div>
                            <div className="stat-label">Years of Experience</div>
                            <div className="stat-glow"></div>
                        </div>
                        <div className="stat-card modern-card hover-lift animate-delay-200">
                            <div className="stat-icon">
                                <RealisticIcon 
                                    icon="📊" 
                                    type={getIconType("📊")}
                                    size="xl"
                                />
                            </div>
                            <div className="stat-number gradient-text">{counters.projects}+</div>
                            <div className="stat-label">Projects Completed</div>
                            <div className="stat-glow"></div>
                        </div>
                        <div className="stat-card modern-card hover-lift animate-delay-300">
                            <div className="stat-icon">👥</div>
                            <div className="stat-number gradient-text">{counters.team}+</div>
                            <div className="stat-label">Expert Team Members</div>
                            <div className="stat-glow"></div>
                        </div>
                        <div className="stat-card modern-card hover-lift animate-delay-400">
                            <div className="stat-icon">⭐</div>
                            <div className="stat-number gradient-text">{counters.satisfaction}%</div>
                            <div className="stat-label">Client Satisfaction</div>
                            <div className="stat-glow"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Expertise */}
            <section className="our-expertise">
                <div className="container">
                    <div className="section-header">
                        <h2>Our Expertise</h2>
                        <p>Comprehensive solutions across multiple domains</p>
                    </div>
                    <div className="expertise-grid">
                        <div className="expertise-card">
                            <h4>Design & Engineering</h4>
                            <p>Advanced CAD modeling and structural engineering using latest software and technologies.</p>
                        </div>
                        <div className="expertise-card">
                            <h4>Manufacturing</h4>
                            <p>State-of-the-art manufacturing facilities with precision machinery and quality control systems.</p>
                        </div>
                        <div className="expertise-card">
                            <h4>Project Management</h4>
                            <p>End-to-end project management ensuring timely delivery and budget adherence.</p>
                        </div>
                        <div className="expertise-card">
                            <h4>Installation & Erection</h4>
                            <p>Expert installation teams with extensive experience in complex structural assemblies.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="why-choose-about">
                <div className="container">
                    <div className="content-grid">
                        <div className="image-content">
                            <OptimizedImage
                                src="/images/about/why-choose.jpg"
                                alt="Why Choose Swastik Prefab"
                                className="aspect-4-3"
                                fallbackSrc="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center"
                                width={600}
                                height={450}
                            />
                        </div>
                        <div className="text-content">
                            <h2>Why Choose Swastik Prefab?</h2>
                            <div className="benefits-list">
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <div>
                                        <h4>Proven Track Record</h4>
                                        <p>Over 10 years of successful project deliveries across various industries.</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <div>
                                        <h4>Advanced Technology</h4>
                                        <p>Cutting-edge design software and manufacturing equipment for precision results.</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <div>
                                        <h4>Skilled Team</h4>
                                        <p>Experienced engineers, designers, and construction professionals.</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <div>
                                        <h4>Quality Assurance</h4>
                                        <p>Rigorous quality control processes at every stage of the project.</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <div>
                                        <h4>Cost-Effective Solutions</h4>
                                        <p>Optimized designs and efficient processes for maximum value.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Company Address */}
            <section className="company-address">
                <div className="container">
                    <div className="address-card">
                        <h3>Visit Our Office</h3>
                        <div className="address-details">
                            <p><strong>Address:</strong> A-44, A, behind McDonald, Pocket C, Sector 19, Noida-201301, District-Gautam Buddh Nagar (U.P.)</p>
                            <p><strong>Phone:</strong> 0120-4750213</p>
                            <p><strong>Mobile:</strong> 9662548089, 8299366974</p>
                            <p><strong>Email:</strong> support@swastikprefab.co.in</p>
                            <p><strong>Operating Hours:</strong> Mon - Sat 10:00 to 18:00</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;