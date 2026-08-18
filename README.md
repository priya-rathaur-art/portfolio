# Priya Rathaur - Art Teacher Portfolio Website

A 3D animated portfolio website showcasing the work of Priya Rathaur, an experienced art teacher and creative educator.

## Features

- **3D Animated Background**: Interactive particle system using Three.js with design system colors
- **Responsive Design**: Fully responsive layout working on mobile, tablet, and desktop
- **Art Gallery**: Showcase of various art forms including painting, sculpture, collage, and paper cutting
- **Certificates Section**: Display of professional certificates and achievements
- **Paper Cut Art Gallery**: Special section dedicated to intricate paper cut artwork
- **Contact Form**: Functional contact form for inquiries
- **Smooth Animations**: Scroll animations, hover effects, and micro-interactions
- **Accessibility**: WCAG compliant with proper contrast, focus states, and reduced motion support

## Design System

This website implements a custom design system generated using the **ui-ux-pro-max:design-system** skill:

- **Color Palette**: Canvas neutral with creative pink accents
- **Typography**: Archivo (headings) + Space Grotesk (body) from Google Fonts
- **Spacing**: 8-point scale (4px, 8px, 16px, 24px, 32px, 48px, 64px)
- **Shadows**: 4-depth shadow system for depth and elevation
- **Component Specs**: Buttons, cards, inputs, and modals with hover/focus states
- **Guidelines**: Based on Minimalism & Swiss Style principles

## Technology Stack

- HTML5, CSS3, JavaScript (ES6+)
- Three.js for 3D background animation
- GSAP for advanced animations
- Google Fonts (Archivo + Space Grotesk)
- Responsive design with CSS Flexbox and Grid

## Folder Structure

```
Website/
├── index.html              # Main HTML file
├── styles.css              # Stylesheet with design system tokens
├── script.js               # JavaScript with 3D effects and interactions
├── design-system/          # Generated design system
│   └── priya-rathaur-portfolio/
│       ├── MASTER.md       # Global design system
│       └── pages/
│           └── home.md     # Page-specific overrides
└── assets/                 # (Virtual) linked to Art/, Certificates/, Paper Cut/
```

## Asset Sources

- **Art Gallery**: Images from the `Art/` folder
- **Certificates**: Images from the `Certificates/` folder  
- **Paper Cut Art**: Images from the `Paper Cut/` folder
- **Profile Image**: `resume.JPG` and `Photo.JPG` from root directory

## Implementation Details

### 3D Background
- Particle system using Three.js with design system colors
- Background color: `--color-primary` (#18181B)
- Particle colors: `--color-accent` (#EC4899) and `--color-secondary` (#3F3F46)
- Interactive camera movement on mouse/touch

### Animations
- Scroll reveal animations with staggered delays
- Hover effects on cards, buttons, and images
- Micro-interactions on form elements and navigation
- Respects `prefers-reduced-motion` media query

### Responsiveness
- Mobile-first approach with breakpoints at 480px, 768px, and 1024px
- Fluid typography and spacing scales
- Touch-friendly minimum target sizes (48px)

### Accessibility
- Color contrast ratios meeting WCAG 2.1 AA standards
- Visible focus states for keyboard navigation
- ARIA labels and semantic HTML structure
- Alternative text for all images
- Reduced motion support

## Design System Compliance

All colors, typography, spacing, and component styles reference the design system tokens:
- CSS variables for colors (`var(--color-primary)`, etc.)
- CSS variables for spacing (`var(--space-md)`, etc.)
- CSS variables for shadows (`var(--shadow-md)`, etc.)
- Font families from design system typography section
- Component specifications followed for buttons, cards, inputs, etc.

## Local Development

To view the website locally:
1. Open `index.html` in a web browser
2. No build process or dependencies required
3. All assets are referenced relatively

## Credits

- Design System: Generated with **ui-ux-pro-max:design-system** skill
- 3D Background: Three.js library
- Animations: GSAP library
- Fonts: Google Fonts (Archivo + Space Grotesk)