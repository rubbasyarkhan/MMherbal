# MM Herbal Products - Project Documentation

## Project Overview
MM Herbal Products is a modern web application designed to showcase and promote natural herbal products. Built with React and Vite, it focuses on a clean, nature-inspired aesthetic using 3D elements and smooth animations to provide an engaging user experience.

## Tech Stack
- **Core Framework**: [React](https://react.dev/) (v19)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4)
- **Routing**: [React Router](https://reactrouter.com/) (v7)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Graphics**: [Three.js](https://threejs.org/) with [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) and [@react-three/drei](https://github.com/pmndrs/drei)
- **Icons**: [Lucide React](https://lucide.dev/)

## Project Structure

The project follows a standard React application structure:

```
mmherbal/
├── public/              # Static assets serving
├── src/
│   ├── assets/          # Project images and assets
│   ├── components/      # Reusable UI components
│   ├── data/            # Static data files (e.g., product lists)
│   ├── pages/           # Main page views
│   ├── App.jsx          # Main application component with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles and Tailwind imports
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## Core Components

### `src/components/`
- **Navbar**: Main navigation header.
- **Footer**: Application footer with links and info.
- **Layout**: wrapper component that maintains consistent layout (Navbar + Content + Footer) across pages.
- **ThreeScene**: A 3D scene component used for visual effects (likely in the hero section).
- **ProductCard**: Reusable component to display individual product summaries.

### `src/pages/`
- **Home**: Landing page of the application.
- **Products**: Catalog page listing all available products.
- **ProductDetail**: Detailed view for a specific product (`/products/:id`).
- **About**: Information about MM Herbal.
- **Contact**: Contact form and information page.

## Setup and Scripts

### Prerequisites
- Node.js (version 16 or higher recommended)
- npm or yarn

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173` (by default).

### Building for Production
Build the application for production deployment:
```bash
npm run build
```
This generates a `dist` folder with optimized assets.

### Preview Production Build
Preview the built application locally:
```bash
npm run preview
```

## Linting
Run the linter to check for code quality issues:
```bash
npm run lint
```
