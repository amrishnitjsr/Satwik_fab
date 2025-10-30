import React from 'react';

interface RealisticIconProps {
    icon: string;
    type?: 'manufacturing' | 'commercial' | 'warehouse' | 'agriculture' | 'healthcare' | 
           'sports' | 'infrastructure' | 'automotive' | 'trophy' | 'chart' | 'engineer' | 
           'measurement' | 'star' | 'phone' | 'email' | 'location' | 'headset' | 'gear' | 
           'lightning' | 'default';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    withContainer?: boolean;
}

const RealisticIcon: React.FC<RealisticIconProps> = ({ 
    icon, 
    type = 'default', 
    size = 'md',
    className = '',
    withContainer = false 
}) => {
    const getIconClass = () => {
        const typeClassMap = {
            manufacturing: 'manufacturing-icon',
            commercial: 'commercial-icon',
            warehouse: 'warehouse-icon',
            agriculture: 'agriculture-icon',
            healthcare: 'healthcare-icon',
            sports: 'sports-icon',
            infrastructure: 'infrastructure-icon',
            automotive: 'automotive-icon',
            trophy: 'trophy-icon',
            chart: 'chart-icon',
            engineer: 'engineer-icon',
            measurement: 'measurement-icon',
            star: 'star-icon',
            phone: 'phone-icon',
            email: 'email-icon',
            location: 'location-icon',
            headset: 'headset-icon',
            gear: 'gear-icon',
            lightning: 'lightning-icon',
            default: ''
        };
        return typeClassMap[type];
    };

    const getSizeClass = () => {
        const sizeMap = {
            sm: 'text-lg', // 1.125rem
            md: 'text-2xl', // 1.5rem
            lg: 'text-3xl', // 1.875rem
            xl: 'text-4xl'  // 2.25rem
        };
        return sizeMap[size];
    };

    const iconElement = (
        <span 
            className={`realistic-icon ${getIconClass()} ${getSizeClass()} ${className}`}
            role="img" 
            aria-label={`${type} icon`}
        >
            {icon}
        </span>
    );

    if (withContainer) {
        return (
            <div className="icon-container">
                {iconElement}
            </div>
        );
    }

    return iconElement;
};

// Specific icon components for commonly used icons
export const ManufacturingIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🏭" type="manufacturing" {...props} />
);

export const CommercialIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🏬" type="commercial" {...props} />
);

export const WarehouseIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="📦" type="warehouse" {...props} />
);

export const AgricultureIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🌾" type="agriculture" {...props} />
);

export const HealthcareIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🏥" type="healthcare" {...props} />
);

export const SportsIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🏟️" type="sports" {...props} />
);

export const InfrastructureIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🛣️" type="infrastructure" {...props} />
);

export const AutomotiveIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🚗" type="automotive" {...props} />
);

export const TrophyIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🏆" type="trophy" {...props} />
);

export const ChartIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="📊" type="chart" {...props} />
);

export const EngineerIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="👷‍♂️" type="engineer" {...props} />
);

export const MeasurementIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="📐" type="measurement" {...props} />
);

export const StarIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="⭐" type="star" {...props} />
);

export const PhoneIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🎧" type="phone" {...props} />
);

export const EmailIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="✉️" type="email" {...props} />
);

export const LocationIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="📍" type="location" {...props} />
);

export const HeadsetIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="🎧" type="headset" {...props} />
);

export const GearIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="⚙️" type="gear" {...props} />
);

export const LightningIcon: React.FC<Omit<RealisticIconProps, 'icon' | 'type'>> = (props) => (
    <RealisticIcon icon="⚡" type="lightning" {...props} />
);

export default RealisticIcon;