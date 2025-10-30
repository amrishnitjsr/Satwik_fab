// React Hook for Local Storage Data Management

import { useState, useEffect, useCallback } from 'react';
import { 
    localStorageService, 
    saveToLocalStorage, 
    getFromLocalStorage, 
    hasLocalStorageData,
    type StoredData 
} from '../utils/localStorage';
import { 
    projectsData, 
    servicesData, 
    testimonialsData, 
    teamData, 
    statisticsData,
    type Project,
    type Service,
    type Testimonial,
    type TeamMember,
    type Statistic
} from '../data/mockData';

export interface UseLocalStorageReturn {
    // Data
    projects: Project[];
    services: Service[];
    testimonials: Testimonial[];
    teamMembers: TeamMember[];
    statistics: Statistic[];
    
    // State
    isLoading: boolean;
    isUsingLocalStorage: boolean;
    lastUpdated: string | null;
    storageInfo: {
        isAvailable: boolean;
        totalSize: number;
        lastUpdated: string | null;
        itemCount: number;
    };
    
    // Actions
    saveAllToStorage: () => Promise<boolean>;
    loadFromStorage: () => boolean;
    clearStorage: () => boolean;
    refreshData: () => void;
    
    // Individual updates
    updateProjects: (projects: Project[]) => boolean;
    updateServices: (services: Service[]) => boolean;
}

export const useLocalStorage = (): UseLocalStorageReturn => {
    // State for data
    const [projects, setProjects] = useState<Project[]>(projectsData);
    const [services, setServices] = useState<Service[]>(servicesData);
    const [testimonials, setTestimonials] = useState<Testimonial[]>(testimonialsData);
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>(teamData);
    const [statistics, setStatistics] = useState<Statistic[]>(statisticsData);
    
    // State for loading and storage status
    const [isLoading, setIsLoading] = useState(false);
    const [isUsingLocalStorage, setIsUsingLocalStorage] = useState(false);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);
    const [storageInfo, setStorageInfo] = useState({
        isAvailable: false,
        totalSize: 0,
        lastUpdated: null as string | null,
        itemCount: 0
    });

    // Update storage info
    const updateStorageInfo = useCallback(() => {
        const info = localStorageService.getStorageInfo();
        setStorageInfo(info);
    }, []);

    // Load data from localStorage if available
    const loadFromStorage = useCallback((): boolean => {
        try {
            const storedData = getFromLocalStorage();
            
            if (storedData) {
                setProjects(storedData.projects);
                setServices(storedData.services);
                setTestimonials(storedData.testimonials);
                setTeamMembers(storedData.teamMembers);
                setStatistics(storedData.statistics);
                setLastUpdated(storedData.lastUpdated);
                setIsUsingLocalStorage(true);
                
                console.log('✅ Data loaded from localStorage', {
                    projects: storedData.projects.length,
                    services: storedData.services.length,
                    testimonials: storedData.testimonials.length,
                    teamMembers: storedData.teamMembers.length,
                    statistics: storedData.statistics.length,
                    lastUpdated: storedData.lastUpdated
                });
                
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return false;
        }
    }, []);

    // Save all data to localStorage
    const saveAllToStorage = useCallback(async (): Promise<boolean> => {
        setIsLoading(true);
        
        try {
            const success = await saveToLocalStorage({
                projects,
                services,
                testimonials,
                teamMembers,
                statistics
            });
            
            if (success) {
                setIsUsingLocalStorage(true);
                const now = new Date().toISOString();
                setLastUpdated(now);
                updateStorageInfo();
                
                console.log('✅ All data saved to localStorage successfully');
            } else {
                console.warn('⚠️ Failed to save some data to localStorage');
            }
            
            return success;
        } catch (error) {
            console.error('❌ Error saving to localStorage:', error);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, [projects, services, testimonials, teamMembers, statistics, updateStorageInfo]);

    // Clear localStorage
    const clearStorage = useCallback((): boolean => {
        try {
            const success = localStorageService.clearAllData();
            if (success) {
                setIsUsingLocalStorage(false);
                setLastUpdated(null);
                updateStorageInfo();
                
                // Reset to original mock data
                setProjects(projectsData);
                setServices(servicesData);
                setTestimonials(testimonialsData);
                setTeamMembers(teamData);
                setStatistics(statisticsData);
                
                console.log('🗑️ Storage cleared, reverted to original data');
            }
            return success;
        } catch (error) {
            console.error('Error clearing storage:', error);
            return false;
        }
    }, [updateStorageInfo]);

    // Refresh data (reload from storage or revert to mock data)
    const refreshData = useCallback(() => {
        const hasStored = hasLocalStorageData();
        if (hasStored) {
            loadFromStorage();
        } else {
            // Use original mock data
            setProjects(projectsData);
            setServices(servicesData);
            setTestimonials(testimonialsData);
            setTeamMembers(teamData);
            setStatistics(statisticsData);
            setIsUsingLocalStorage(false);
        }
        updateStorageInfo();
    }, [loadFromStorage, updateStorageInfo]);

    // Update individual data types
    const updateProjects = useCallback((newProjects: Project[]): boolean => {
        const success = localStorageService.updateProjects(newProjects);
        if (success) {
            setProjects(newProjects);
            setLastUpdated(new Date().toISOString());
            updateStorageInfo();
        }
        return success;
    }, [updateStorageInfo]);

    const updateServices = useCallback((newServices: Service[]): boolean => {
        const success = localStorageService.updateServices(newServices);
        if (success) {
            setServices(newServices);
            setLastUpdated(new Date().toISOString());
            updateStorageInfo();
        }
        return success;
    }, [updateStorageInfo]);

    // Initialize on mount
    useEffect(() => {
        const initialize = () => {
            updateStorageInfo();
            
            // Check if we have stored data and load it
            if (hasLocalStorageData()) {
                loadFromStorage();
            } else {
                console.log('📦 No stored data found, using original mock data');
            }
        };

        initialize();
    }, [loadFromStorage, updateStorageInfo]);

    // Auto-save when data changes (debounced)
    useEffect(() => {
        if (isUsingLocalStorage && !isLoading) {
            const timeoutId = setTimeout(() => {
                console.log('💾 Auto-saving data changes...');
                saveAllToStorage();
            }, 2000); // Auto-save after 2 seconds of inactivity

            return () => clearTimeout(timeoutId);
        }
    }, [projects, services, testimonials, teamMembers, statistics, isUsingLocalStorage, isLoading, saveAllToStorage]);

    return {
        // Data
        projects,
        services,
        testimonials,
        teamMembers,
        statistics,
        
        // State
        isLoading,
        isUsingLocalStorage,
        lastUpdated,
        storageInfo,
        
        // Actions
        saveAllToStorage,
        loadFromStorage,
        clearStorage,
        refreshData,
        updateProjects,
        updateServices
    };
};

export default useLocalStorage;