import React, { useState, useCallback, useMemo } from 'react';
import { optimizeImageUrl, getFallbackImage } from '../utils/imageUtils';
import './OptimizedImage.css';

interface OptimizedImageProps {
    src: string;
    alt: string;
    className?: string;
    fallbackSrc?: string;
    width?: number;
    height?: number;
    sizes?: string;
    priority?: boolean;
    quality?: number;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
    src,
    alt,
    className = '',
    fallbackSrc,
    width = 800,
    height = 600,
    sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
    priority = false,
    quality = 80
}) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [currentSrc, setCurrentSrc] = useState(src);

    // Default fallback images for PEB projects
    const defaultFallback = useMemo(() => {
        return fallbackSrc || getFallbackImage(alt);
    }, [alt, fallbackSrc]);

    // Generate optimized source URLs
    const optimizedSrc = useMemo(() => {
        return optimizeImageUrl(src, width, height, quality);
    }, [src, width, height, quality]);

    const handleLoad = useCallback(() => {
        setIsLoaded(true);
    }, []);

    const handleError = useCallback(() => {
        if (!hasError) {
            setHasError(true);
            setCurrentSrc(defaultFallback);
        }
    }, [hasError, defaultFallback]);

    // Set current src to optimized version initially
    React.useEffect(() => {
        setCurrentSrc(optimizedSrc);
    }, [optimizedSrc]);

    return (
        <div className={`optimized-image-container ${className} ${hasError ? 'error' : ''}`}>
            {!isLoaded && (
                <div className="image-placeholder">
                    <div className="placeholder-icon">🏗️</div>
                    <div className="loading-shimmer"></div>
                    <div className="placeholder-text">Loading...</div>
                </div>
            )}
            <img
                src={currentSrc}
                alt={alt}
                className={`optimized-image ${isLoaded ? 'loaded' : 'loading'}`}
                onLoad={handleLoad}
                onError={handleError}
                loading={priority ? 'eager' : 'lazy'}
                width={width}
                height={height}
                sizes={sizes}
                decoding="async"
            />
        </div>
    );
};

export default OptimizedImage;