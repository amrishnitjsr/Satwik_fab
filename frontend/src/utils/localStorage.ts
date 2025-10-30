// Local Storage Utility for Swastik Prefab Website Data

import { Project, Service, Testimonial, TeamMember, Statistic } from '../data/mockData';

// Storage Keys
export const STORAGE_KEYS = {
    PROJECTS: 'swastik_projects_data',
    SERVICES: 'swastik_services_data',
    TESTIMONIALS: 'swastik_testimonials_data',
    TEAM_MEMBERS: 'swastik_team_data',
    STATISTICS: 'swastik_statistics_data',
    IMAGES_CACHE: 'swastik_images_cache',
    LAST_UPDATED: 'swastik_last_updated'
} as const;

// Interface for cached images
interface ImageCache {
    [url: string]: {
        blob: string;
        timestamp: number;
        size: number;
        isLocal?: boolean;
    };
}

// Interface for stored data
export interface StoredData {
    projects: Project[];
    services: Service[];
    testimonials: Testimonial[];
    teamMembers: TeamMember[];
    statistics: Statistic[];
    imagesCache: ImageCache;
    lastUpdated: string;
}

// Local Storage Service Class
export class LocalStorageService {
    private static instance: LocalStorageService;

    public static getInstance(): LocalStorageService {
        if (!LocalStorageService.instance) {
            LocalStorageService.instance = new LocalStorageService();
        }
        return LocalStorageService.instance;
    }

    // Check if localStorage is available
    private isLocalStorageAvailable(): boolean {
        try {
            const test = '__localStorage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch {
            console.warn('localStorage is not available');
            return false;
        }
    }

    // Save data to localStorage
    private setItem<T>(key: string, data: T): boolean {
        if (!this.isLocalStorageAvailable()) return false;
        
        try {
            const serializedData = JSON.stringify(data);
            localStorage.setItem(key, serializedData);
            return true;
        } catch (error) {
            console.error(`Error saving ${key} to localStorage:`, error);
            return false;
        }
    }

    // Get data from localStorage
    private getItem<T>(key: string): T | null {
        if (!this.isLocalStorageAvailable()) return null;
        
        try {
            const serializedData = localStorage.getItem(key);
            if (!serializedData) return null;
            return JSON.parse(serializedData) as T;
        } catch (error) {
            console.error(`Error getting ${key} from localStorage:`, error);
            return null;
        }
    }

    // Remove data from localStorage
    private removeItem(key: string): boolean {
        if (!this.isLocalStorageAvailable()) return false;
        
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing ${key} from localStorage:`, error);
            return false;
        }
    }

    // Save all mock data to localStorage
    public async saveAllData(data: {
        projects: Project[];
        services: Service[];
        testimonials: Testimonial[];
        teamMembers: TeamMember[];
        statistics: Statistic[];
    }): Promise<boolean> {
        try {
            // Save individual data sets
            const saves = [
                this.setItem(STORAGE_KEYS.PROJECTS, data.projects),
                this.setItem(STORAGE_KEYS.SERVICES, data.services),
                this.setItem(STORAGE_KEYS.TESTIMONIALS, data.testimonials),
                this.setItem(STORAGE_KEYS.TEAM_MEMBERS, data.teamMembers),
                this.setItem(STORAGE_KEYS.STATISTICS, data.statistics),
                this.setItem(STORAGE_KEYS.LAST_UPDATED, new Date().toISOString())
            ];

            // Cache all images
            await this.cacheAllImages(data);

            const success = saves.every(result => result === true);
            
            if (success) {
                console.log('✅ All data successfully saved to localStorage');
            } else {
                console.warn('⚠️ Some data failed to save to localStorage');
            }

            return success;
        } catch (error) {
            console.error('❌ Error saving all data to localStorage:', error);
            return false;
        }
    }

    // Cache all images from the data
    private async cacheAllImages(data: {
        projects: Project[];
        services: Service[];
        testimonials: Testimonial[];
        teamMembers: TeamMember[];
    }): Promise<void> {
        try {
            const imageUrls = new Set<string>();
            
            // Collect all image URLs (now local paths)
            data.projects.forEach(project => {
                imageUrls.add(project.image);
                if (project.images) {
                    project.images.forEach(img => imageUrls.add(img));
                }
            });

            data.services.forEach(service => {
                imageUrls.add(service.image);
            });

            data.testimonials.forEach(testimonial => {
                if (testimonial.image) {
                    imageUrls.add(testimonial.image);
                }
            });

            data.teamMembers.forEach(member => {
                imageUrls.add(member.image);
            });

            // Cache images with local path metadata
            const imageCache: ImageCache = {};
            const localImageCount = Array.from(imageUrls).filter(url => url.startsWith('/images/')).length;
            const externalImageCount = Array.from(imageUrls).length - localImageCount;

            Array.from(imageUrls).forEach((url) => {
                try {
                    const isLocal = url.startsWith('/images/');
                    imageCache[url] = {
                        blob: isLocal ? `local:${url}` : url,
                        timestamp: Date.now(),
                        size: isLocal ? 150000 : 0, // Estimate 150KB for local images
                        isLocal: isLocal
                    } as any;
                } catch (error) {
                    console.warn(`Failed to cache image: ${url}`, error);
                }
            });

            this.setItem(STORAGE_KEYS.IMAGES_CACHE, imageCache);
            
            console.log(`📸 Cached ${Object.keys(imageCache).length} images (${localImageCount} local, ${externalImageCount} external)`);
            console.log(`💾 Local images total size: ~${Math.round(localImageCount * 150 / 1024)}MB`);
        } catch (error) {
            console.error('Error caching images:', error);
        }
    }

    // Get all stored data
    public getAllStoredData(): StoredData | null {
        try {
            const projects = this.getItem<Project[]>(STORAGE_KEYS.PROJECTS);
            const services = this.getItem<Service[]>(STORAGE_KEYS.SERVICES);
            const testimonials = this.getItem<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS);
            const teamMembers = this.getItem<TeamMember[]>(STORAGE_KEYS.TEAM_MEMBERS);
            const statistics = this.getItem<Statistic[]>(STORAGE_KEYS.STATISTICS);
            const imagesCache = this.getItem<ImageCache>(STORAGE_KEYS.IMAGES_CACHE);
            const lastUpdated = this.getItem<string>(STORAGE_KEYS.LAST_UPDATED);

            if (!projects || !services || !testimonials || !teamMembers || !statistics) {
                return null;
            }

            return {
                projects,
                services,
                testimonials,
                teamMembers,
                statistics,
                imagesCache: imagesCache || {},
                lastUpdated: lastUpdated || ''
            };
        } catch (error) {
            console.error('Error getting stored data:', error);
            return null;
        }
    }

    // Get specific data type
    public getProjects(): Project[] | null {
        return this.getItem<Project[]>(STORAGE_KEYS.PROJECTS);
    }

    public getServices(): Service[] | null {
        return this.getItem<Service[]>(STORAGE_KEYS.SERVICES);
    }

    public getTestimonials(): Testimonial[] | null {
        return this.getItem<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS);
    }

    public getTeamMembers(): TeamMember[] | null {
        return this.getItem<TeamMember[]>(STORAGE_KEYS.TEAM_MEMBERS);
    }

    public getStatistics(): Statistic[] | null {
        return this.getItem<Statistic[]>(STORAGE_KEYS.STATISTICS);
    }

    public getImagesCache(): ImageCache | null {
        return this.getItem<ImageCache>(STORAGE_KEYS.IMAGES_CACHE);
    }

    // Check if data exists in localStorage
    public hasStoredData(): boolean {
        const hasProjects = !!this.getItem<Project[]>(STORAGE_KEYS.PROJECTS);
        const hasServices = !!this.getItem<Service[]>(STORAGE_KEYS.SERVICES);
        return hasProjects && hasServices;
    }

    // Get storage usage info
    public getStorageInfo(): {
        isAvailable: boolean;
        totalSize: number;
        lastUpdated: string | null;
        itemCount: number;
    } {
        if (!this.isLocalStorageAvailable()) {
            return {
                isAvailable: false,
                totalSize: 0,
                lastUpdated: null,
                itemCount: 0
            };
        }

        let totalSize = 0;
        let itemCount = 0;

        Object.values(STORAGE_KEYS).forEach(key => {
            const item = localStorage.getItem(key);
            if (item) {
                totalSize += item.length;
                itemCount++;
            }
        });

        return {
            isAvailable: true,
            totalSize,
            lastUpdated: this.getItem<string>(STORAGE_KEYS.LAST_UPDATED),
            itemCount
        };
    }

    // Clear all stored data
    public clearAllData(): boolean {
        try {
            Object.values(STORAGE_KEYS).forEach(key => {
                this.removeItem(key);
            });
            console.log('🗑️ All stored data cleared');
            return true;
        } catch (error) {
            console.error('Error clearing stored data:', error);
            return false;
        }
    }

    // Update specific data type
    public updateProjects(projects: Project[]): boolean {
        const success = this.setItem(STORAGE_KEYS.PROJECTS, projects);
        if (success) {
            this.setItem(STORAGE_KEYS.LAST_UPDATED, new Date().toISOString());
        }
        return success;
    }

    public updateServices(services: Service[]): boolean {
        const success = this.setItem(STORAGE_KEYS.SERVICES, services);
        if (success) {
            this.setItem(STORAGE_KEYS.LAST_UPDATED, new Date().toISOString());
        }
        return success;
    }
}

// Export singleton instance
export const localStorageService = LocalStorageService.getInstance();

// Utility functions for easy access
export const saveToLocalStorage = async (data: {
    projects: Project[];
    services: Service[];
    testimonials: Testimonial[];
    teamMembers: TeamMember[];
    statistics: Statistic[];
}): Promise<boolean> => {
    return await localStorageService.saveAllData(data);
};

export const getFromLocalStorage = (): StoredData | null => {
    return localStorageService.getAllStoredData();
};

export const hasLocalStorageData = (): boolean => {
    return localStorageService.hasStoredData();
};

export const clearLocalStorage = (): boolean => {
    return localStorageService.clearAllData();
};