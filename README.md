# Swastik Prefab Pvt. Ltd. Website

A modern full-stack web application for Swastik Prefab Pvt. Ltd., a leading pre-engineered buildings (PEB) manufacturing company.

## 🏢 About Swastik Prefab

Swastik Prefab Pvt. Ltd. is a pre-engineered buildings manufacturing company with significant experience and highly qualified professionals in the industry.

**Company Details:**

- **Address:** A-44, A, behind McDonald, Pocket C, Sector 19, Noida-201301, District-Gautam Buddh Nagar (U.P.)
- **Phone:** 0120-4750213
- **Mobile:** 9662548089, 8299366974
- **Email:** <support@swastikprefab.co.in>
- **Hours:** Mon - Sat 10:00 to 18:00

## 🚀 Project Structure

```
# Swastik Prefab Pvt. Ltd. - Website

A modern, responsive website for Swastik Prefab Pvt. Ltd., a leading pre-engineered buildings (PEB) manufacturing company.

## 🏗️ About Swastik Prefab

Swastik Prefab Pvt. Ltd. specializes in pre-engineered building solutions with:
- **Address**: A-44, A, behind McDonald, Pocket C, Sector 19, Noida-201301, District-Gautam Buddh Nagar (U.P.)
- **Phone**: 0120-4750213
- **Mobile**: 9662548089, 8299366974
- **Email**: support@swastikprefab.co.in
- **Operating Hours**: Mon - Sat 10:00 to 18:00

## ✨ Features

### 🎨 Modern Design
- **Responsive Design** - Works perfectly on all devices
- **Full-Window Image Slider** - Stunning project showcase with zoom effects
- **Interactive UI Components** - Modern cards, animations, and transitions
- **Glassmorphism Effects** - Premium visual aesthetics
- **Professional Branding** - Company colors and styling

### 🖼️ Image Management
- **Local Image Storage** - All images stored locally for fast loading
- **Optimized Images** - Performance-optimized image components
- **Auto-Sliding Gallery** - Smooth transitions with manual controls
- **Zoom on Hover** - Interactive image exploration
- **Category Filtering** - Dynamic content filtering

### 🏢 Business Sections
- **Home Page** - Company introduction and hero section
- **About Us** - Company history and expertise
- **Projects** - Full-window sliding showcase of completed projects
- **Services** - Pre-engineered building solutions
- **Contact** - Contact information and inquiry forms

### 🛠️ Technical Features
- **React TypeScript** - Type-safe development
- **Local Storage System** - Client-side data persistence
- **Component-Based Architecture** - Modular and maintainable code
- **CSS3 Animations** - Smooth transitions and effects
- **Mobile-First Design** - Responsive across all screen sizes

## 🚀 Project Structure

```
Satwik_fab/
├── frontend/                 # React TypeScript application
│   ├── public/
│   │   ├── images/          # Local image assets
│   │   │   └── projects/    # Project images by category
│   │   │       ├── industrial/
│   │   │       ├── commercial/
│   │   │       ├── agricultural/
│   │   │       ├── infrastructure/
│   │   │       └── recreational/
│   │   └── index.html
│   └── src/
│       ├── components/      # Reusable UI components
│       │   ├── ProjectSlider.tsx    # Full-window image slider
│       │   ├── OptimizedImage.tsx   # Performance-optimized images
│       │   ├── Header.tsx           # Navigation header
│       │   └── Footer.tsx           # Site footer
│       ├── pages/          # Main page components
│       │   ├── Home.tsx
│       │   ├── About.tsx
│       │   ├── Projects.tsx        # Project showcase page
│       │   ├── Services.tsx
│       │   └── Contact.tsx
│       ├── data/           # Data management
│       │   └── mockData.ts         # Project and service data
│       ├── hooks/          # Custom React hooks
│       │   └── useLocalStorage.ts  # Local storage management
│       ├── utils/          # Utility functions
│       │   └── localStorage.ts     # Storage utilities
│       └── styles/         # Global styles and animations
└── backend/                # Node.js server (optional)
    ├── package.json
    └── server.js

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Backend Setup (Optional)
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🌐 Development URLs

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000 (if running)

## 📱 Pages & Features

### 🏠 Home Page
- Hero section with company introduction
- Statistics overview
- Featured projects preview
- Services highlights

### 📋 About Us
- Company history and mission
- Team information
- Expertise areas
- Client testimonials

### 🏗️ Projects (Main Feature)
- **Full-window image slider** with zoom effects
- Project filtering by category
- Detailed project information overlays
- Statistics and achievements
- Industry sectors served

### 🔧 Services
- Pre-engineered building solutions
- Service categories and applications
- Technical specifications
- Industry-specific offerings

### 📞 Contact
- Contact information and location
- Business hours
- Inquiry forms
- Social media links

## 🎨 Technical Highlights

### Full-Window Project Slider
- **Auto-sliding carousel** with 4-second intervals
- **Zoom effects** on hover (1.1x scale)
- **Text overlays** with project details
- **Manual navigation** with arrows and indicators
- **Category filtering** integration
- **Responsive design** for all devices

### Local Storage System
- **Image caching** for fast loading
- **Data persistence** across sessions
- **Metadata tracking** for storage management
- **Performance optimization**

### Component Architecture
- **Modular design** with reusable components
- **TypeScript integration** for type safety
- **Custom hooks** for state management
- **Responsive CSS** with mobile-first approach

## 🔧 Customization

### Adding New Projects
1. Add project data to `src/data/mockData.ts`
2. Add project images to appropriate category folder in `public/images/projects/`
3. Update image paths in the data file

### Modifying Styles
- Global styles: `src/index.css`
- Component styles: Individual `.css` files
- Animations: `src/styles/animations.css`

### Configuration
- Image paths: `src/config/imagePaths.ts`
- Local storage settings: `src/utils/localStorage.ts`

## 📦 Dependencies

### Frontend
- React 18+ with TypeScript
- CSS3 with custom animations
- Local Storage API
- Intersection Observer API

### Development Tools
- Create React App
- TypeScript compiler
- ESLint for code quality
- CSS modules support

## 🚀 Deployment

### Frontend Deployment
```bash
# Build production version
npm run build

# Deploy build folder to hosting service
# (Netlify, Vercel, AWS S3, etc.)
```

### Environment Setup
- Ensure all image paths are relative
- Configure routing for single-page application
- Set up HTTPS for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary to Swastik Prefab Pvt. Ltd.

## 📞 Support

For technical support or business inquiries:
- **Email**: support@swastikprefab.co.in
- **Phone**: 0120-4750213
- **Mobile**: 9662548089, 8299366974

---

**Built with ❤️ for Swastik Prefab Pvt. Ltd.**
├── frontend/                 # React TypeScript application
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   └── ...
│   └── package.json
├── backend/                 # Node.js Express API server
│   ├── server.js           # Main server file
│   ├── .env               # Environment variables
│   └── package.json
├── .github/
│   └── copilot-instructions.md
├── .vscode/
│   └── tasks.json         # VS Code task configurations
└── README.md
```

## 🛠 Technology Stack

### Frontend

- **React 18** with TypeScript
- **React Router** for navigation
- **CSS3** with modern styling
- **Axios** for API communication

### Backend

- **Node.js** with Express.js
- **CORS** for cross-origin requests
- **dotenv** for environment configuration
- **nodemon** for development

## ⚡ Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd Satwik_fab
   ```

2. **Install dependencies for both frontend and backend:**

   **Backend:**

   ```bash
   cd backend
   npm install
   ```

   **Frontend:**

   ```bash
   cd ../frontend
   npm install
   ```

3. **Environment Configuration:**

   The backend `.env` file is already configured with default values:

   ```
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   ```

### Running the Application

#### Option 1: Using VS Code Tasks (Recommended)

1. Open the project in VS Code
2. Press `Ctrl+Shift+P` to open the command palette
3. Type "Tasks: Run Task" and select it
4. Choose "Start Both Servers" to run frontend and backend simultaneously

#### Option 2: Manual Start

**Start Backend Server:**

```bash
cd backend
npm run dev
```

The API server will start on <http://localhost:5000>

**Start Frontend Server:**

```bash
cd frontend
npm start
```

The React app will start on <http://localhost:3000>

### 🌐 Available Scripts

#### Frontend Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

#### Backend Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## 📊 API Endpoints

### Base URL: `http://localhost:5000`

- **GET /** - API server status
- **POST /api/contact** - Submit contact form
- **GET /api/company** - Get company information
- **GET /api/services** - Get services list

### Contact Form API

**Endpoint:** `POST /api/contact`

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry about PEB",
  "phone": "+91-9876543210",
  "message": "I would like to know more about your services."
}
```

**Response:**

```json
{
  "success": true,
  "message": "Thank you for your message. We will get back to you soon!",
  "data": {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry about PEB",
    "phone": "+91-9876543210",
    "message": "I would like to know more about your services.",
    "submittedAt": "2024-01-20T10:30:00.000Z"
  }
}
```

## 🎨 Features

### ✅ Implemented

- **Responsive Design** - Mobile and desktop optimized
- **Modern UI Components** - Header with navigation and branding
- **Contact Page** - Interactive contact form with validation
- **Services Page** - Expandable sections showcasing company strengths
- **API Integration** - Full backend API with contact form handling
- **Form Validation** - Client and server-side validation
- **Error Handling** - Comprehensive error management
- **Environment Configuration** - Proper environment setup

### 🔄 Planned Enhancements

- Home page with hero section and company overview
- About Us page with company history and team
- Projects portfolio with image gallery
- Email notification system for contact forms
- Database integration for data persistence
- Admin dashboard for managing content
- SEO optimization
- Performance optimization

## 🏗 Architecture

### Frontend Architecture

- **Component-based** structure with reusable UI components
- **Responsive design** using CSS Grid and Flexbox
- **Type safety** with TypeScript
- **Modern React patterns** with functional components and hooks

### Backend Architecture

- **RESTful API** design with Express.js
- **Middleware** for CORS, JSON parsing, and error handling
- **Environment-based** configuration
- **Modular structure** ready for scaling

## 🚀 Deployment

### Frontend Deployment

1. Build the production version:

   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `build` folder to your hosting service (Netlify, Vercel, etc.)

### Backend Deployment

1. Set environment variables on your hosting platform
2. Deploy to services like Heroku, Railway, or DigitalOcean
3. Update `FRONTEND_URL` in environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

For support and inquiries:

- **Email:** <support@swastikprefab.co.in>
- **Phone:** 0120-4750213
- **Mobile:** 9662548089, 8299366974

---

**Swastik Prefab Pvt. Ltd.** - Building Tomorrow's Infrastructure Today 🏗️
