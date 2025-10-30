// Storage Status Display Component

import React from 'react';
import { DOWNLOADED_IMAGES_INFO } from '../config/imagePaths';
import './StorageStatus.css';

interface StorageStatusProps {
    isUsingLocalStorage: boolean;
    storageInfo: {
        isAvailable: boolean;
        totalSize: number;
        lastUpdated: string | null;
        itemCount: number;
    };
    onSave: () => void;
    onClear: () => void;
    isLoading: boolean;
    totalProjects: number;
}

const StorageStatus: React.FC<StorageStatusProps> = ({
    isUsingLocalStorage,
    storageInfo,
    onSave,
    onClear,
    isLoading,
    totalProjects
}) => {
    return (
        <div className="storage-status-panel">
            <h4 className="storage-title">📦 Data & Images</h4>
            
            <div className="storage-info-section">
                <div className="storage-info-row">
                    <span>Status:</span>
                    <span className={`storage-status ${isUsingLocalStorage ? 'active' : 'inactive'}`}>
                        {isUsingLocalStorage ? '✅ Local Storage' : '📁 Mock Data'}
                    </span>
                </div>
                
                {storageInfo.isAvailable && (
                    <>
                        <div className="storage-info-row">
                            <span>Storage Size:</span>
                            <span>{Math.round(storageInfo.totalSize / 1024)}KB</span>
                        </div>
                        
                        <div className="storage-info-row">
                            <span>Data Items:</span>
                            <span>{storageInfo.itemCount}</span>
                        </div>
                    </>
                )}
                
                {storageInfo.lastUpdated && (
                    <div className="storage-info-row small">
                        <span>Updated:</span>
                        <span>{new Date(storageInfo.lastUpdated).toLocaleTimeString()}</span>
                    </div>
                )}
            </div>

            {/* Downloaded Images Info */}
            <div className="images-info-section">
                <h5>🖼️ Downloaded Images</h5>
                <div className="images-stats">
                    <div className="stat-item">
                        <span className="stat-label">Total Images:</span>
                        <span className="stat-value">{DOWNLOADED_IMAGES_INFO.totalCount}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Size:</span>
                        <span className="stat-value">{DOWNLOADED_IMAGES_INFO.totalSize}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Categories:</span>
                        <span className="stat-value">{Object.keys(DOWNLOADED_IMAGES_INFO.categories).length}</span>
                    </div>
                </div>
                
                <div className="category-breakdown">
                    {Object.entries(DOWNLOADED_IMAGES_INFO.categories).map(([category, count]) => (
                        <div key={category} className="category-stat">
                            <span className="category-name">{category}:</span>
                            <span className="category-count">{count}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="storage-controls">
                <button
                    onClick={onSave}
                    disabled={isLoading}
                    className="storage-btn save"
                    title="Save all data to local storage"
                >
                    💾 Save Data
                </button>
                
                <button
                    onClick={onClear}
                    className="storage-btn clear"
                    title="Clear local storage"
                >
                    🗑️ Clear
                </button>
            </div>
            
            <div className="projects-info">
                <strong>Projects Loaded:</strong> {totalProjects} items
                {isLoading && <div className="loading-indicator">⏳ Processing...</div>}
            </div>
        </div>
    );
};

export default StorageStatus;