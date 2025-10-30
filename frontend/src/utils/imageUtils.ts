// Image management utilities for Swastik Prefab website

export interface ImageConfig {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    priority?: boolean;
    sizes?: string;
    fallback?: string;
}

// Default image sizes for different use cases
export const IMAGE_SIZES = {
    // Hero images
    hero: { width: 1920, height: 1080 },

    // Project gallery images
    project_card: { width: 800, height: 450 },
    project_detail: { width: 1200, height: 675 },

    // Service images
    service_card: { width: 400, height: 300 },
    service_hero: { width: 800, height: 600 },

    // About page images
    company_overview: { width: 800, height: 450 },
    team_member: { width: 300, height: 300 },

    // Thumbnails
    thumbnail: { width: 150, height: 150 },

    // Blog/content images
    blog_card: { width: 600, height: 400 },
    blog_header: { width: 1200, height: 400 }
};

// Responsive sizes configuration
export const RESPONSIVE_SIZES = {
    full_width: "(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px",
    half_width: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
    third_width: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
    quarter_width: "(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 300px"
};

// Fallback images for different categories
export const FALLBACK_IMAGES = {
    industrial: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop&crop=center',
    commercial: 'https://images.unsplash.com/photo-1555529902-5261145633bf?w=800&h=600&fit=crop&crop=center',
    manufacturing: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&h=600&fit=crop&crop=center',
    warehouse: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center',
    office: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&crop=center',
    agricultural: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop&crop=center',
    infrastructure: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center',
    recreational: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop&crop=center',
    default: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop&crop=center'
};

// Image optimization utility
export const optimizeImageUrl = (url: string, width: number, height: number, quality: number = 80): string => {
    // Handle Unsplash URLs
    if (url.includes('unsplash.com')) {
        const urlObj = new URL(url);
        urlObj.searchParams.set('w', width.toString());
        urlObj.searchParams.set('h', height.toString());
        urlObj.searchParams.set('q', quality.toString());
        urlObj.searchParams.set('fit', 'crop');
        urlObj.searchParams.set('crop', 'center');
        return urlObj.toString();
    }

    // For local images, return as-is (could add CDN optimization here)
    return url;
};

// Get appropriate fallback image based on content
export const getFallbackImage = (alt: string, category?: string): string => {
    const lowerAlt = alt.toLowerCase();

    if (category && FALLBACK_IMAGES[category as keyof typeof FALLBACK_IMAGES]) {
        return FALLBACK_IMAGES[category as keyof typeof FALLBACK_IMAGES];
    }

    if (lowerAlt.includes('warehouse') || lowerAlt.includes('storage')) {
        return FALLBACK_IMAGES.warehouse;
    } else if (lowerAlt.includes('industrial') || lowerAlt.includes('factory')) {
        return FALLBACK_IMAGES.industrial;
    } else if (lowerAlt.includes('commercial') || lowerAlt.includes('mall') || lowerAlt.includes('retail')) {
        return FALLBACK_IMAGES.commercial;
    } else if (lowerAlt.includes('manufacturing') || lowerAlt.includes('plant')) {
        return FALLBACK_IMAGES.manufacturing;
    } else if (lowerAlt.includes('office') || lowerAlt.includes('building')) {
        return FALLBACK_IMAGES.office;
    } else if (lowerAlt.includes('agriculture') || lowerAlt.includes('farm')) {
        return FALLBACK_IMAGES.agricultural;
    } else if (lowerAlt.includes('infrastructure') || lowerAlt.includes('bridge')) {
        return FALLBACK_IMAGES.infrastructure;
    } else if (lowerAlt.includes('recreational') || lowerAlt.includes('sports')) {
        return FALLBACK_IMAGES.recreational;
    }

    return FALLBACK_IMAGES.default;
};

// Create image config helper
export const createImageConfig = (
    src: string,
    alt: string,
    type: keyof typeof IMAGE_SIZES,
    options: Partial<ImageConfig> = {}
): ImageConfig => {
    const size = IMAGE_SIZES[type];
    return {
        src,
        alt,
        width: size.width,
        height: size.height,
        sizes: RESPONSIVE_SIZES.third_width, // Default to third width
        fallback: getFallbackImage(alt),
        ...options
    };
};

// Preload critical images
export const preloadImage = (src: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = src;
    });
};

// Lazy load images with intersection observer
export const setupLazyLoading = () => {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target as HTMLImageElement;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
};