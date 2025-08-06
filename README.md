# AdmyBrand AI Evolution

A cutting-edge AI-powered platform showcasing the evolution of artificial intelligence through immersive 3D experiences, futuristic UI components, and advanced visualizations.

## 🚀 Features

- **3D Immersive Experiences**: Advanced 3D scenes with WebGL rendering
- **AI Evolution Visualizations**: Interactive displays showing AI progression
- **Futuristic UI Components**: Modern, glass-morphic design elements
- **Responsive Design**: Optimized for all device sizes
- **Particle Systems**: Dynamic particle effects and animations
- **Holographic Effects**: Volumetric fog and holographic displays

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom futuristic themes
- **3D Graphics**: Three.js for WebGL rendering
- **UI Components**: shadcn/ui component library
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React icons

## 📁 Project Structure

```
src/
├── components/
│   ├── 3D/              # 3D components and scenes
│   ├── ui/              # Reusable UI components
│   ├── Hero.tsx         # Main hero section
│   ├── Features.tsx     # Feature showcase
│   ├── Pricing.tsx      # Pricing tiers
│   ├── Testimonials.tsx # User testimonials
│   └── Footer.tsx       # Footer component
├── pages/
│   └── Index.tsx        # Main application page
├── styles/
│   ├── futuristic-hero.css  # Custom hero styles
│   └── fixes.css          # CSS fixes and overrides
├── shaders/             # GLSL shader files
├── data/
│   └── content.ts       # Static content data
└── lib/
    └── utils.ts         # Utility functions
```

## 🎯 Key Components

### 3D Components
- **ConsciousnessSphere**: Interactive 3D sphere with consciousness visualization
- **HolographicGlobe**: 3D globe with holographic effects
- **ImmersiveScene**: Full 3D environment with particle systems
- **VolumetricFog**: Atmospheric fog effects for depth

### UI Components
- **Glass Panels**: Semi-transparent glass-morphic design elements
- **Particle Fields**: Dynamic background animations
- **NeuroVision Hero**: Advanced hero section with neural network visualization
- **Floating Elements**: 3D floating UI components

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd admybrand-ai-evolution
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎨 Customization

### Colors and Themes
The project uses a futuristic color palette with:
- Primary: Electric blue (#3b82f6)
- Secondary: Purple gradients
- Accent: Cyan highlights
- Background: Dark theme with glass effects

### 3D Scene Configuration
3D scenes can be customized through:
- `src/components/3D/Scene.tsx` - Main scene configuration
- Shader files in `src/shaders/` - GLSL shader programs
- Particle system parameters in component props

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly 3D interactions on mobile devices

## 🔧 Development Tools

- **TypeScript**: Type safety and better developer experience
- **ESLint**: Code linting and style enforcement
- **PostCSS**: Advanced CSS processing
- **Vite**: Fast HMR and optimized builds

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers with WebGL support

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

For support, email support@admybrand.com or join our Discord community.
