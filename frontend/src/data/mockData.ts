// Mock Data for Swastik Prefab Pvt. Ltd. Website

export interface Project {
    id: number;
    title: string;
    category: string;
    image: string;
    images?: string[]; // Multiple images for sliding gallery
    description: string;
    location: string;
    area: string;
    year: string;
    client?: string;
    duration?: string;
    features?: string[];
}

export interface Service {
    id: number;
    title: string;
    description: string;
    image: string;
    icon: string;
    features: string[];
    applications: string[];
}

export interface Testimonial {
    id: number;
    name: string;
    company: string;
    position: string;
    message: string;
    rating: number;
    image?: string;
}

export interface TeamMember {
    id: number;
    name: string;
    position: string;
    experience: string;
    image: string;
    expertise: string[];
    email?: string;
    phone?: string;
}

export interface Statistic {
    id: number;
    value: number;
    label: string;
    icon: string;
    suffix?: string;
}

// Projects Data
export const projectsData: Project[] = [
    {
        id: 1,
        title: 'Industrial Warehouse Complex - Mahindra Logistics',
        category: 'industrial',
        image: '/images/projects/industrial/warehouse-main.jpg',
        images: [
            '/images/projects/industrial/warehouse-main.jpg',
            '/images/projects/industrial/warehouse-gallery-1.jpg',
            '/images/projects/industrial/warehouse-gallery-2.jpg',
            '/images/projects/industrial/warehouse-gallery-3.jpg'
        ],
        description: 'State-of-the-art warehouse facility with advanced PEB technology, featuring automated storage systems and energy-efficient lighting.',
        location: 'Noida, Uttar Pradesh',
        area: '85,000 sq ft',
        year: '2024',
        client: 'Mahindra Logistics Ltd.',
        duration: '8 months',
        features: [
            'Advanced PEB Steel Structure',
            'Automated Storage & Retrieval System',
            'LED Energy-Efficient Lighting',
            'Climate Control Systems',
            'Fire Safety Systems',
            'Loading Dock Facilities'
        ]
    },
    {
        id: 2,
        title: 'Commercial Shopping Mall - Phoenix Center',
        category: 'commercial',
        image: '/images/projects/commercial/shopping-mall-main.jpg',
        images: [
            '/images/projects/commercial/shopping-mall-main.jpg',
            '/images/projects/commercial/shopping-mall-gallery-1.jpg',
            '/images/projects/commercial/shopping-mall-gallery-2.jpg',
            '/images/projects/commercial/shopping-mall-gallery-3.jpg'
        ],
        description: 'Multi-level shopping complex with modern steel framework, featuring retail spaces, food courts, and entertainment zones.',
        location: 'Gurgaon, Haryana',
        area: '120,000 sq ft',
        year: '2024',
        client: 'Phoenix Mills Ltd.',
        duration: '12 months',
        features: [
            'Multi-Level Steel Structure',
            'Large Span Open Spaces',
            'Modern Escalator Integration',
            'Central Air Conditioning',
            'Parking Infrastructure',
            'Entertainment Zone Structure'
        ]
    },
    {
        id: 3,
        title: 'Automobile Manufacturing Plant - Tata Motors',
        category: 'industrial',
        image: '/images/projects/industrial/manufacturing-service.jpg',
        description: 'High-precision manufacturing facility for automotive assembly line with crane-ready infrastructure and quality control areas.',
        location: 'Chennai, Tamil Nadu',
        area: '150,000 sq ft',
        year: '2023',
        client: 'Tata Motors Ltd.',
        duration: '10 months',
        features: [
            'Heavy-Duty Crane Infrastructure',
            'Assembly Line Integration',
            'Quality Control Zones',
            'Paint Booth Structures',
            'Material Handling Systems',
            'Administrative Block'
        ]
    },
    {
        id: 4,
        title: 'Cold Storage Facility - ITC Agri Business',
        category: 'agricultural',
        image: '/images/projects/agricultural/farm-storage-main.jpg',
        description: 'Temperature-controlled storage facility for agricultural products with advanced insulation and refrigeration systems.',
        location: 'Punjab',
        area: '60,000 sq ft',
        year: '2023',
        client: 'ITC Agri Business',
        duration: '6 months',
        features: [
            'Insulated Panel Systems',
            'Multi-Temperature Zones',
            'Automated Temperature Control',
            'Loading Bay Infrastructure',
            'Sorting & Packaging Areas',
            'Administrative Office'
        ]
    },
    {
        id: 5,
        title: 'IT Office Complex - Tech Mahindra',
        category: 'commercial',
        image: '/images/projects/commercial/office-complex-main.jpg',
        description: 'Modern office building with energy-efficient design, featuring open workspaces, meeting rooms, and recreational areas.',
        location: 'Bangalore, Karnataka',
        area: '95,000 sq ft',
        year: '2023',
        client: 'Tech Mahindra Ltd.',
        duration: '9 months',
        features: [
            'Open Office Layouts',
            'Conference Room Structures',
            'Cafeteria & Recreation Areas',
            'Server Room Infrastructure',
            'Parking Facilities',
            'Green Building Compliance'
        ]
    },
    {
        id: 6,
        title: 'Aircraft Maintenance Hangar - IndiGo Airlines',
        category: 'infrastructure',
        image: '/images/projects/recreational/sports-complex-main.jpg',
        description: 'Large span aircraft maintenance hangar with specialized equipment mounting points and service areas.',
        location: 'Delhi NCR',
        area: '200,000 sq ft',
        year: '2022',
        client: 'IndiGo Airlines',
        duration: '14 months',
        features: [
            'Large Clear Span Structure',
            'Aircraft Lifting Equipment',
            'Maintenance Pit Infrastructure',
            'Specialized Lighting Systems',
            'Tool & Equipment Storage',
            'Administrative Offices'
        ]
    },
    {
        id: 7,
        title: 'Sports Complex - Olympic Stadium',
        category: 'infrastructure',
        image: '/images/projects/infrastructure/metro-station-main.jpg',
        description: 'Multi-sport indoor facility with spectator seating, courts, and support facilities.',
        location: 'Mumbai, Maharashtra',
        area: '110,000 sq ft',
        year: '2023',
        client: 'Mumbai Sports Authority',
        duration: '11 months',
        features: [
            'Multi-Sport Court Areas',
            'Spectator Seating Structure',
            'Locker & Changing Rooms',
            'Equipment Storage Areas',
            'Cafeteria & Reception',
            'Parking Infrastructure'
        ]
    },
    {
        id: 8,
        title: 'Pharmaceutical Manufacturing - Cipla Ltd',
        category: 'industrial',
        image: '/images/projects/industrial/logistics-hub-main.jpg',
        description: 'Clean room manufacturing facility with controlled environment systems and quality assurance areas.',
        location: 'Hyderabad, Telangana',
        area: '75,000 sq ft',
        year: '2024',
        client: 'Cipla Ltd.',
        duration: '7 months',
        features: [
            'Clean Room Structures',
            'HVAC Integration Points',
            'Quality Control Labs',
            'Raw Material Storage',
            'Packaging Areas',
            'Administrative Block'
        ]
    }
];

// Services Data
export const servicesData: Service[] = [
    {
        id: 1,
        title: 'Pre-Engineered Steel Buildings (PEB)',
        description: 'Meticulously designed and fabricated PEB solutions in controlled factory environment, ensuring precision, quality, and durability for diverse industries and applications.',
        image: '/images/projects/industrial/manufacturing-service.jpg',
        icon: '🏭',
        features: [
            'Customizable Design & Layout Flexibility',
            'Optimized Material Usage & Cost Efficiency',
            'Pre-fabricated Components for Quick Assembly',
            'High-Tensile Steel Construction',
            'Corrosion-Resistant Coatings',
            'Environmentally Sustainable & Recyclable',
            'Superior Strength & Durability',
            'Low Maintenance Requirements'
        ],
        applications: [
            'Industrial Facilities & Manufacturing Units',
            'Commercial Spaces & Shopping Malls',
            'Storage & Warehousing Centers',
            'Agricultural Buildings & Greenhouses',
            'Institutional & Recreational Facilities',
            'Infrastructure Projects & Aircraft Hangars'
        ]
    },
    {
        id: 2,
        title: 'Light Weight Steel Framing System (LGSF)',
        description: 'Advanced construction technology using cold-formed galvanized steel sections for fast, reliable, and sustainable building solutions ideal for modern construction demands.',
        image: '/images/projects/industrial/warehouse-service.jpg',
        icon: '�',
        features: [
            'Galvanized Steel Resistance to Corrosion & Pests',
            'Lightweight yet Strong Framework',
            'Precision Engineering with CNC Machines',
            'Prefabricated Components for Quality Control',
            'Eco-Friendly & Recyclable Materials',
            'Adaptable to Challenging Terrains',
            'Compatible with Various Architectural Designs',
            'Reduced Foundation Requirements'
        ],
        applications: [
            'Residential Buildings - Villas & Apartments',
            'Commercial Spaces - Offices & Showrooms',
            'Industrial Units - Warehouses & Factories',
            'Institutional Buildings - Schools & Hospitals',
            'Modular Homes & Community Centers',
            'Retail Outlets & Storage Facilities'
        ]
    },
    {
        id: 3,
        title: 'Light Weight Steel Framing System',
        description: 'Advanced light gauge steel framing for residential and low-rise commercial buildings with superior strength-to-weight ratio.',
        image: '/images/projects/industrial/warehouse-gallery-2.jpg',
        icon: '🏠',
        features: [
            'Lightweight Construction',
            'Precision Manufacturing',
            'Quick Assembly Process',
            'Termite & Rot Resistant',
            'Recyclable Materials',
            'Dimensional Stability'
        ],
        applications: [
            'Residential Villas',
            'Apartment Buildings',
            'Hotels & Resorts',
            'Retail Outlets',
            'Community Centers',
            'Temporary Structures'
        ]
    },
    {
        id: 4,
        title: 'Industrial Warehouses',
        description: 'Specialized warehouse solutions with advanced material handling systems, storage optimization, and operational efficiency.',
        image: '/images/projects/industrial/warehouse-gallery-2.jpg',
        icon: '📦',
        features: [
            'Large Clear Span Areas',
            'Crane Infrastructure Ready',
            'Advanced Ventilation Systems',
            'Loading Dock Integration',
            'Security Systems Ready',
            'Expansion Capability'
        ],
        applications: [
            'Distribution Centers',
            'Cold Storage Facilities',
            'E-commerce Fulfillment',
            'Automotive Parts Storage',
            'Pharmaceutical Storage',
            'Food Processing Units'
        ]
    },
    {
        id: 5,
        title: 'Commercial Buildings',
        description: 'Modern commercial structures designed for retail, office, and mixed-use developments with aesthetic appeal and functionality.',
        image: '/images/projects/commercial/shopping-mall-main.jpg',
        icon: '🏬',
        features: [
            'Aesthetic Design Solutions',
            'Energy Efficient Systems',
            'HVAC Integration Ready',
            'Flexible Space Planning',
            'Modern Facade Options',
            'Parking Infrastructure'
        ],
        applications: [
            'Shopping Centers',
            'Office Buildings',
            'Showrooms',
            'Restaurants',
            'Banks & Financial Centers',
            'Healthcare Facilities'
        ]
    },
    {
        id: 6,
        title: 'Manufacturing Excellence & Quality Assurance',
        description: 'State-of-the-art manufacturing processes utilizing advanced CNC machines, robotic welding systems, and comprehensive quality control to deliver superior steel building solutions.',
        image: '/images/projects/industrial/manufacturing-service.jpg',
        icon: '⚙️',
        features: [
            'Robotic Welding for Precision & Consistency',
            'CNC Machines for Accurate Fabrication',
            'Computer-Aided Design & Manufacturing',
            'Advanced Material Testing Facilities',
            'ISO Certified Quality Management',
            'Real-Time Quality Monitoring Systems',
            'Skilled Technical Workforce',
            'Continuous Process Improvement'
        ],
        applications: [
            'Custom Steel Structure Manufacturing',
            'High-Precision Component Fabrication',
            'Complex Architectural Steelwork',
            'Industrial Equipment Frameworks',
            'Specialized Building Solutions',
            'Export Quality Steel Products'
        ]
    }
];

// Testimonials Data
export const testimonialsData: Testimonial[] = [
    {
        id: 1,
        name: 'Rajesh Kumar',
        company: 'Mahindra Logistics',
        position: 'Project Director',
        message: 'Swastik Prefab delivered our warehouse project ahead of schedule with exceptional quality. Their attention to detail and professional approach made the entire process smooth.',
        rating: 5,
        image: '/images/projects/industrial/warehouse-main.jpg'
    },
    {
        id: 2,
        name: 'Priya Sharma',
        company: 'Tech Mahindra',
        position: 'Facility Manager',
        message: 'The office complex built by Swastik Prefab exceeded our expectations. The modern design and energy-efficient features have significantly reduced our operational costs.',
        rating: 5,
        image: '/images/projects/commercial/office-complex-main.jpg'
    },
    {
        id: 3,
        name: 'Dr. Amit Patel',
        company: 'Cipla Ltd.',
        position: 'Plant Head',
        message: 'Building a pharmaceutical manufacturing facility requires precision and compliance. Swastik Prefab understood our requirements and delivered a world-class facility.',
        rating: 5,
        image: '/images/projects/industrial/logistics-hub-main.jpg'
    },
    {
        id: 4,
        name: 'Suresh Reddy',
        company: 'ITC Agri Business',
        position: 'Operations Manager',
        message: 'Our cold storage facility has been operating flawlessly for over a year. The quality of construction and attention to thermal efficiency is commendable.',
        rating: 4,
        image: '/images/projects/agricultural/farm-storage-main.jpg'
    },
    {
        id: 5,
        name: 'Captain Vikram Singh',
        company: 'IndiGo Airlines',
        position: 'Maintenance Head',
        message: 'The aircraft hangar constructed by Swastik Prefab meets all our technical requirements. The large clear span and structural integrity are impressive.',
        rating: 5,
        image: '/images/projects/recreational/sports-complex-main.jpg'
    }
];

// Team Members Data
export const teamData: TeamMember[] = [
    {
        id: 1,
        name: 'Er. Ramesh Gupta',
        position: 'Managing Director & CEO',
        experience: '25+ Years',
        image: '/images/projects/commercial/shopping-mall-main.jpg',
        expertise: ['Strategic Planning', 'Business Development', 'Client Relations', 'Industry Leadership'],
        email: 'ramesh@swastikprefab.co.in',
        phone: '+91 9662548089'
    },
    {
        id: 2,
        name: 'Er. Sunita Agarwal',
        position: 'Chief Technical Officer',
        experience: '20+ Years',
        image: '/images/projects/infrastructure/metro-station-main.jpg',
        expertise: ['Structural Engineering', 'PEB Design', 'Technical Innovation', 'Quality Assurance'],
        email: 'sunita@swastikprefab.co.in',
        phone: '+91 8299366974'
    },
    {
        id: 3,
        name: 'Er. Vikash Sharma',
        position: 'Project Manager - North',
        experience: '15+ Years',
        image: '/images/projects/industrial/warehouse-gallery-1.jpg',
        expertise: ['Project Management', 'Site Supervision', 'Team Leadership', 'Client Coordination'],
        email: 'vikash@swastikprefab.co.in'
    },
    {
        id: 4,
        name: 'Er. Deepak Malhotra',
        position: 'Senior Design Engineer',
        experience: '12+ Years',
        image: '/images/projects/commercial/shopping-mall-gallery-1.jpg',
        expertise: ['AutoCAD Design', '3D Modeling', 'Structural Analysis', 'BIM Technology'],
        email: 'deepak@swastikprefab.co.in'
    },
    {
        id: 5,
        name: 'Ankita Joshi',
        position: 'Quality Control Manager',
        experience: '10+ Years',
        image: '/images/projects/commercial/shopping-mall-gallery-2.jpg',
        expertise: ['Quality Assurance', 'Material Testing', 'Safety Compliance', 'Documentation'],
        email: 'ankita@swastikprefab.co.in'
    },
    {
        id: 6,
        name: 'Rohit Kumar',
        position: 'Business Development Manager',
        experience: '8+ Years',
        image: '/images/projects/industrial/warehouse-gallery-3.jpg',
        expertise: ['Market Analysis', 'Client Acquisition', 'Proposal Development', 'Relationship Management'],
        email: 'rohit@swastikprefab.co.in'
    }
];

// Statistics Data
export const statisticsData: Statistic[] = [
    {
        id: 1,
        value: 500,
        label: 'Projects Completed',
        icon: '🏗️',
        suffix: '+'
    },
    {
        id: 2,
        value: 25,
        label: 'Years Experience',
        icon: '📅',
        suffix: '+'
    },
    {
        id: 3,
        value: 150,
        label: 'Happy Clients',
        icon: '😊',
        suffix: '+'
    },
    {
        id: 4,
        value: 50,
        label: 'Expert Engineers',
        icon: '👷‍♂️',
        suffix: '+'
    },
    {
        id: 5,
        value: 2000000,
        label: 'Sq Ft Built',
        icon: '📐',
        suffix: '+'
    },
    {
        id: 6,
        value: 98,
        label: 'Client Satisfaction',
        icon: '⭐',
        suffix: '%'
    }
];

// Industries We Serve
export const industriesData = [
    {
        id: 1,
        name: 'Manufacturing & Industrial',
        icon: '🏭',
        description: 'Heavy-duty manufacturing plants, assembly facilities, and industrial complexes.',
        projects: 120
    },
    {
        id: 2,
        name: 'Retail & Commercial',
        icon: '🏬',
        description: 'Shopping malls, retail outlets, office buildings, and commercial spaces.',
        projects: 85
    },
    {
        id: 3,
        name: 'Warehousing & Logistics',
        icon: '📦',
        description: 'Distribution centers, cold storage, fulfillment centers, and logistics hubs.',
        projects: 95
    },
    {
        id: 4,
        name: 'Agriculture & Food Processing',
        icon: '🌾',
        description: 'Food processing units, grain storage, dairy facilities, and agricultural structures.',
        projects: 65
    },
    {
        id: 5,
        name: 'Healthcare & Education',
        icon: '🏥',
        description: 'Hospitals, clinics, schools, colleges, and educational institutions.',
        projects: 45
    },
    {
        id: 6,
        name: 'Sports & Recreation',
        icon: '🏟️',
        description: 'Sports complexes, gymnasiums, recreational centers, and entertainment venues.',
        projects: 35
    },
    {
        id: 7,
        name: 'Infrastructure Projects',
        icon: '🛣️',
        description: 'Airport terminals, railway stations, bus terminals, and infrastructure facilities.',
        projects: 25
    },
    {
        id: 8,
        name: 'Automotive Industry',
        icon: '🚗',
        description: 'Automobile manufacturing plants, service centers, and automotive facilities.',
        projects: 40
    }
];

// Recent News & Updates
export const newsData = [
    {
        id: 1,
        title: 'Swastik Prefab Wins Major Contract for Automobile Manufacturing Plant',
        date: '2024-10-25',
        excerpt: 'Secured a ₹50 crore contract for constructing a state-of-the-art automobile manufacturing facility in Chennai.',
        image: '/images/news/news-1.jpg',
        category: 'Business'
    },
    {
        id: 2,
        title: 'Green Building Certification Achieved for Latest Office Complex',
        date: '2024-10-20',
        excerpt: 'Our recent office complex project in Bangalore receives LEED Gold certification for sustainable construction practices.',
        image: '/images/news/news-2.jpg',
        category: 'Sustainability'
    },
    {
        id: 3,
        title: 'New Manufacturing Facility Inaugurated in Noida',
        date: '2024-10-15',
        excerpt: 'Expanded our manufacturing capabilities with a new 100,000 sq ft facility equipped with latest PEB manufacturing technology.',
        image: '/images/news/news-3.jpg',
        category: 'Company News'
    },
    {
        id: 4,
        title: 'Innovation in Cold Storage Technology',
        date: '2024-10-10',
        excerpt: 'Introduced advanced insulation systems for cold storage facilities, reducing energy consumption by 30%.',
        image: '/images/news/news-4.jpg',
        category: 'Innovation'
    }
];

// FAQ Data
export const faqData = [
    {
        id: 1,
        question: 'What is the typical timeline for a PEB project?',
        answer: 'The timeline varies based on project size and complexity. Generally, a standard warehouse takes 3-6 months from design to completion, while complex manufacturing facilities may take 8-12 months.'
    },
    {
        id: 2,
        question: 'Do you provide design and engineering services?',
        answer: 'Yes, we offer complete design-build services including architectural design, structural engineering, MEP design, and project management from concept to completion.'
    },
    {
        id: 3,
        question: 'What quality certifications do you have?',
        answer: 'We are ISO 9001:2015 certified for quality management, ISO 14001:2015 for environmental management, and follow AISC and Indian Standards for structural design.'
    },
    {
        id: 4,
        question: 'Can you handle projects outside of North India?',
        answer: 'Yes, we execute projects across India. We have successfully completed projects in South, East, and West India with our network of certified partners and suppliers.'
    },
    {
        id: 5,
        question: 'What is the warranty on your structures?',
        answer: 'We provide comprehensive warranty - 10 years on structural components, 5 years on roofing and cladding, and 2 years on accessories and installation workmanship.'
    },
    {
        id: 6,
        question: 'Do you offer maintenance services?',
        answer: 'Yes, we provide Annual Maintenance Contracts (AMC) including structural inspections, preventive maintenance, repairs, and upgrades to ensure optimal performance of your facility.'
    }
];