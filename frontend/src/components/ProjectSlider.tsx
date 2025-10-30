import React, { useState, useEffect } from 'react';
import { type Project } from '../data/mockData';
import OptimizedImage from './OptimizedImage';
import './ProjectSlider.css';

interface ProjectSliderProps {
    projects: Project[];
}

interface SlideData {
    image: string;
    project: Project;
    imageIndex: number;
}

const ProjectSlider: React.FC<ProjectSliderProps> = ({ projects }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [hoveredSlide, setHoveredSlide] = useState<number | null>(null);

    // Flatten all project images into slides
    const slides: SlideData[] = [];
    projects.forEach(project => {
        if (project.images && project.images.length > 0) {
            project.images.forEach((image, index) => {
                slides.push({ image, project, imageIndex: index });
            });
        } else {
            slides.push({ image: project.image, project, imageIndex: 0 });
        }
    });

    // Auto-slide functionality
    useEffect(() => {
        if (slides.length > 1 && !isHovered) {
            const interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }, 4000); // Change slide every 4 seconds

            return () => clearInterval(interval);
        }
    }, [slides.length, isHovered]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    if (slides.length === 0) {
        return <div className="project-slider-empty">No projects available</div>;
    }

    return (
        <div 
            className="project-slider"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setHoveredSlide(null);
            }}
        >
            <div className="slider-container">
                {/* Main slides */}
                <div className="slides-wrapper">
                    {slides.map((slide, index) => (
                        <div
                            key={`${slide.project.id}-${slide.imageIndex}`}
                            className={`slide ${index === currentSlide ? 'active' : ''} ${
                                hoveredSlide === index ? 'zoomed' : ''
                            }`}
                            onMouseEnter={() => setHoveredSlide(index)}
                            onMouseLeave={() => setHoveredSlide(null)}
                        >
                            <div className="slide-image-container">
                                <OptimizedImage
                                    src={slide.image}
                                    alt={slide.project.title}
                                    className="slide-image"
                                />
                                <div className="slide-overlay"></div>
                            </div>
                            
                            {/* Text content overlay */}
                            <div className="slide-content">
                                <div className="slide-category">{slide.project.category}</div>
                                <h3 className="slide-title">{slide.project.title}</h3>
                                <p className="slide-description">{slide.project.description}</p>
                                
                                {/* Project details */}
                                <div className="slide-details">
                                    <div className="detail-item">
                                        <span className="detail-icon">📍</span>
                                        <span>{slide.project.location}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-icon">🏗️</span>
                                        <span>{slide.project.category}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-icon">📐</span>
                                        <span>{slide.project.area}</span>
                                    </div>
                                </div>

                                {/* Key features */}
                                {slide.project.features && slide.project.features.length > 0 && (
                                    <div className="slide-features">
                                        <h4>Key Features:</h4>
                                        <ul>
                                            {slide.project.features.slice(0, 3).map((feature: string, idx: number) => (
                                                <li key={idx}>{feature}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation arrows */}
                <button 
                    className="slider-nav prev" 
                    onClick={prevSlide}
                    aria-label="Previous slide"
                >
                    <span>❮</span>
                </button>
                <button 
                    className="slider-nav next" 
                    onClick={nextSlide}
                    aria-label="Next slide"
                >
                    <span>❯</span>
                </button>

                {/* Slide indicators */}
                <div className="slider-indicators">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={`indicator ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Slide counter */}
                <div className="slide-counter">
                    {currentSlide + 1} / {slides.length}
                </div>
            </div>
        </div>
    );
};

export default ProjectSlider;