import React, { useState, useEffect, useRef } from 'react';
import { statisticsData } from '../data/mockData';
import RealisticIcon from './RealisticIcon';
import './StatisticsSection.css';

const StatisticsSection: React.FC = () => {
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    const getIconType = (icon: string): 'trophy' | 'chart' | 'engineer' | 'measurement' | 'star' | 'default' => {
        const iconMap: { [key: string]: 'trophy' | 'chart' | 'engineer' | 'measurement' | 'star' } = {
            '🏆': 'trophy',
            '📊': 'chart', 
            '👷‍♂️': 'engineer',
            '📐': 'measurement',
            '⭐': 'star'
        };
        return iconMap[icon] || 'default';
    };

    useEffect(() => {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    animateCounters();
                    animateProgressBars();
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.scroll-reveal');
        revealElements.forEach(el => observer.observe(el));

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasAnimated]);

    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number');

        counters.forEach((counter) => {
            const targetValue = counter.getAttribute('data-target');
            if (!targetValue) return;

            const target = parseInt(targetValue, 10);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current).toLocaleString();
                }
            }, 16);
        });
    };

    const animateProgressBars = () => {
        const progressFills = document.querySelectorAll('.progress-fill');

        progressFills.forEach((fill, index) => {
            const width = fill.getAttribute('data-width');
            if (width) {
                setTimeout(() => {
                    (fill as HTMLElement).style.width = `${width}%`;
                }, index * 200);
            }
        });
    };



    return (
        <section className="statistics-section" ref={sectionRef}>
            <div className="container">
                <div className="section-header scroll-reveal">
                    <span className="section-badge animate-fade-in">OUR ACHIEVEMENTS</span>
                    <h2 className="gradient-text animate-fade-in-up animate-delay-200">
                        Numbers That Speak for Themselves
                    </h2>
                    <p className="section-description animate-fade-in-up animate-delay-400">
                        Over the years, we have achieved remarkable milestones and built lasting relationships
                    </p>
                </div>

                <div className="statistics-grid scroll-reveal animate-delay-600">
                    {statisticsData.map((stat, index) => (
                        <div
                            key={stat.id}
                            className={`stat-card animate-fade-in-up animate-delay-${(index + 1) * 200}`}
                        >
                            <div className="stat-icon">
                                <RealisticIcon 
                                    icon={stat.icon} 
                                    type={getIconType(stat.icon)}
                                    size="xl"
                                />
                            </div>
                            <div className="stat-content">
                                <div className="stat-number-container">
                                    <span className="stat-number" data-target={stat.value}>0</span>
                                    <span className="stat-suffix">{stat.suffix}</span>
                                </div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                            <div className="stat-decoration"></div>
                        </div>
                    ))}
                </div>

                {/* Progress Bars */}
                <div className="progress-section scroll-reveal animate-delay-1000">
                    <h3 className="progress-title">Our Expertise Areas</h3>
                    <div className="progress-bars">
                        <div className="progress-item">
                            <div className="progress-header">
                                <span>Pre-Engineered Buildings</span>
                                <span>95%</span>
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill" data-width="95"></div>
                            </div>
                        </div>

                        <div className="progress-item">
                            <div className="progress-header">
                                <span>Steel Structure Design</span>
                                <span>90%</span>
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill" data-width="90"></div>
                            </div>
                        </div>

                        <div className="progress-item">
                            <div className="progress-header">
                                <span>Project Management</span>
                                <span>92%</span>
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill" data-width="92"></div>
                            </div>
                        </div>

                        <div className="progress-item">
                            <div className="progress-header">
                                <span>Quality Assurance</span>
                                <span>98%</span>
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill" data-width="98"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatisticsSection;