# DevAPI - Modern SaaS Landing Page

A modern, responsive SaaS landing page built with React, Tailwind CSS, and Parcel bundler. Features smooth animations, interactive components, and a polished user experience.

# HomePage

<img width="1878" height="981" alt="image" src="https://github.com/user-attachments/assets/4de307b4-c1a4-436f-85b5-14866aaddd8f" />


## Features

- **React 18** - Modern React with functional components
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Lucide React** - Beautiful icon library
- **Parcel** - Zero-config bundler for fast development
- **Responsive Design** - Mobile-first approach for all screen sizes

## Project Structure

```
DevAPI/
├── src/
│   ├── components/        # React components
│   │   ├── AdvancedHero.jsx
│   │   ├── App.jsx
│   │   ├── CTA.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Features.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── SocialProof.jsx
│   ├── context/           # React context files
│   ├── index.html         # HTML entry point
│   ├── index.js           # JavaScript entry point
│   └── index.css          # Global styles
├── package.json           # Project dependencies and scripts
├── tailwind.config.js     # Tailwind CSS configuration
└── .postcssrc             # PostCSS configuration
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd DevAPI
```

2. Install dependencies:

```bash
npm install
```

## Development

Start the development server:

```bash
npm start
```

The app will be available at `http://localhost:1234` (Parcel's default port).

## Build

Create a production build:

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **lucide-react** - Icon library

## Development Dependencies

- **parcel** - Bundler
- **tailwindcss** - CSS framework
- **postcss** - CSS processor
- **autoprefixer** - PostCSS plugin for vendor prefixes

## License

ISC
