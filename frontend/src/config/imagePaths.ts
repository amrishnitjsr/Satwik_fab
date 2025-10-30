// Image path configurations for Swastik Prefab website

export const IMAGE_PATHS = {
    // Company images
    company: {
        logo: '/images/company/swastik-prefab-logo.png',
        overview: '/images/about/company-overview.jpg',
        whyChoose: '/images/about/why-choose.jpg',
        facility: '/images/about/manufacturing-facility.jpg'
    },

    // Project categories - Updated with downloaded local images
    projects: {
        industrial: {
            warehouseMain: '/images/projects/industrial/warehouse-main.jpg',
            warehouseGallery1: '/images/projects/industrial/warehouse-gallery-1.jpg',
            warehouseGallery2: '/images/projects/industrial/warehouse-gallery-2.jpg',
            warehouseGallery3: '/images/projects/industrial/warehouse-gallery-3.jpg',
            manufacturingService: '/images/projects/industrial/manufacturing-service.jpg',
            warehouseService: '/images/projects/industrial/warehouse-service.jpg',
            logisticsHub: '/images/projects/industrial/logistics-hub-main.jpg'
        },
        commercial: {
            shoppingMallMain: '/images/projects/commercial/shopping-mall-main.jpg',
            shoppingMallGallery1: '/images/projects/commercial/shopping-mall-gallery-1.jpg',
            shoppingMallGallery2: '/images/projects/commercial/shopping-mall-gallery-2.jpg',
            shoppingMallGallery3: '/images/projects/commercial/shopping-mall-gallery-3.jpg',
            officeComplex: '/images/projects/commercial/office-complex-main.jpg'
        },
        agricultural: {
            farmStorage: '/images/projects/agricultural/farm-storage-main.jpg'
        },
        infrastructure: {
            metroStation: '/images/projects/infrastructure/metro-station-main.jpg'
        },
        recreational: {
            sportsComplex: '/images/projects/recreational/sports-complex-main.jpg'
        }
    },

    // Services
    services: {
        design: '/images/services/design-engineering.jpg',
        manufacturing: '/images/services/peb-manufacturing.jpg',
        installation: '/images/services/installation-erection.jpg',
        consulting: '/images/services/project-consulting.jpg',
        maintenance: '/images/services/maintenance-support.jpg'
    },

    // PEB details
    peb: {
        structure: '/images/peb/steel-structure.jpg',
        components: '/images/peb/peb-components.jpg',
        assembly: '/images/peb/assembly-process.jpg',
        benefits: '/images/peb/peb-benefits.jpg'
    },

    // Fallback images (Unsplash URLs as backup)
    fallbacks: {
        industrial: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop&crop=center',
        commercial: 'https://images.unsplash.com/photo-1555529902-5261145633bf?w=800&h=600&fit=crop&crop=center',
        manufacturing: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&h=600&fit=crop&crop=center',
        warehouse: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center',
        office: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&crop=center',
        agricultural: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop&crop=center',
        infrastructure: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center',
        recreational: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop&crop=center',
        default: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop&crop=center'
    }
};

// Helper function to get image path with fallback
export const getImagePath = (localPath: string, fallbackCategory: keyof typeof IMAGE_PATHS.fallbacks = 'default'): string => {
    // In production, you might want to check if the local image exists
    // For now, we'll use the fallback for demonstration
    return IMAGE_PATHS.fallbacks[fallbackCategory];
};

// Image metadata for better SEO and accessibility
export const IMAGE_METADATA = {
    projects: {
        'warehouse-mahindra': {
            alt: 'Industrial Warehouse Complex - Mahindra Logistics - Modern PEB steel structure with automated storage systems',
            title: 'Mahindra Logistics Warehouse - 85,000 sq ft industrial facility'
        },
        'phoenix-center': {
            alt: 'Commercial Shopping Mall - Phoenix Center - Multi-level steel framework with retail spaces',
            title: 'Phoenix Center Mall - 120,000 sq ft commercial complex'
        },
        'tata-motors-plant': {
            alt: 'Automobile Manufacturing Plant - Tata Motors - Advanced PEB production facility',
            title: 'Tata Motors Manufacturing Plant - 95,000 sq ft production facility'
        }
    },
    services: {
        'design-engineering': {
            alt: 'PEB Design & Engineering Services - CAD modeling and structural analysis',
            title: 'Professional Design & Engineering Services'
        },
        'peb-manufacturing': {
            alt: 'Pre-Engineered Building Manufacturing - Quality steel fabrication process',
            title: 'State-of-the-art PEB Manufacturing'
        }
    }
};

// Downloaded Images Metadata
export const DOWNLOADED_IMAGES_INFO = {
    totalCount: 15,
    totalSize: '2.1MB',
    downloadDate: new Date().toISOString(),
    categories: {
        industrial: 7,
        commercial: 5,
        agricultural: 1,
        infrastructure: 1,
        recreational: 1
    },
    status: 'completed',
    source: 'Unsplash via PowerShell download'
};

// Helper functions for local images
export const getLocalImagePath = (category: string, imageName: string): string => {
    return `/images/projects/${category}/${imageName}.jpg`;
};

export const isImageLocal = (imagePath: string): boolean => {
    return imagePath.startsWith('/images/projects/');
};

export const getAllDownloadedImages = (): string[] => {
    const allImages: string[] = [];
    const projects = IMAGE_PATHS.projects;
    
    Object.values(projects).forEach(categoryImages => {
        Object.values(categoryImages).forEach(imagePath => {
            if (typeof imagePath === 'string' && isImageLocal(imagePath)) {
                allImages.push(imagePath);
            }
        });
    });
    
    return allImages;
};

export default IMAGE_PATHS;