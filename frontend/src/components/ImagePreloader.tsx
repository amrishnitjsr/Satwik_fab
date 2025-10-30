import { useEffect } from 'react';
import { preloadImage } from '../utils/imageUtils';

interface ImagePreloaderProps {
    images: string[];
    priority?: boolean;
}

const ImagePreloader: React.FC<ImagePreloaderProps> = ({ images, priority = false }) => {
    useEffect(() => {
        if (priority) {
            // Preload priority images immediately
            images.forEach(async (src) => {
                try {
                    await preloadImage(src);
                } catch (error) {
                    console.warn(`Failed to preload image: ${src}`, error);
                }
            });
        } else {
            // Preload other images with a delay
            const timer = setTimeout(() => {
                images.forEach(async (src) => {
                    try {
                        await preloadImage(src);
                    } catch (error) {
                        console.warn(`Failed to preload image: ${src}`, error);
                    }
                });
            }, 1000);

            return () => clearTimeout(timer);
        }
    }, [images, priority]);

    // This component doesn't render anything
    return null;
};

export default ImagePreloader;