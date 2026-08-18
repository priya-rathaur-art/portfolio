# Home Page Overrides for Priya Rathaur Portfolio

## Page-Specific Rules

### Layout Adjustments
- **Hero Section**: Increased padding for impact
  - Top/Bottom padding: `--space-4xl` (80px) instead of `--space-3xl`
  - Uses full-width background with subtle gradient

### Component Variants

#### Primary Button (Enhanced)
```css
.btn-primary-enhanced {
  background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-primary) 100%);
  color: var(--color-on-accent);
  border: none;
  padding: var(--space-lg) var(--space-2xl);
  border-radius: var(--space-md);
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 300ms ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.btn-primary-enhanced:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.btn-primary-enhanced:active {
  transform: translateY(-1px);
}

.btn-primary-enhanced::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: all 0.6s ease;
}

.btn-primary-enhanced:hover::before {
  left: 100%;
}
```

#### Feature Card (Art Showcase)
```css
.feature-card-enhanced {
  background: var(--color-card);
  border-radius: var(--space-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all 0.4s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.feature-card-enhanced:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-xl);
}

.feature-card-enhanced-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.feature-card-enhanced:hover .feature-card-enhanced-image {
  transform: scale(1.05);
}

.feature-card-enhanced-content {
  flex: 1;
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
}

.feature-card-enhanced-title {
  font-family: 'Archivo', sans-serif;
  font-size: 1.25rem;
  margin-bottom: var(--space-sm);
  color: var(--color-foreground);
}

.feature-card-enhanced-description {
  flex-grow: 1;
  color: var(--color-muted-foreground);
  line-height: 1.6;
  margin-bottom: var(--space-md);
}
```

### Color Usage Adjustments
- **Accent Intensity**: Increased use of `--color-accent` (creative pink) for interactive elements
- **Background**: Maintained `--color-background` but added subtle pattern for depth
- **Text Hierarchy**: 
  - Headings: `--color-foreground` with 700 weight
  - Subtext: `--color-muted-foreground`
  - Accent text: `--color-accent`

### Typography Adjustments
- **Heading Scale**: 
  - Hero title: 4rem (increased from 3.5rem)
  - Section titles: 2.5rem (maintained)
  - Card titles: 1.25rem (new)
- **Body Text**: 1.1rem (increased from 1rem for better readability)

### Spacing Adjustments
- **Horizontal Rhythm**: Increased horizontal spacing in grids to `--space-xl` (32px)
- **Vertical Rhythm**: Section spacing increased to `--space-3xl` (64px) between major sections
- **Card Padding**: Increased to `--space-lg` (24px) for better content breathing room

### Animation Enhancements
- **Hover Transitions**: Extended to 300-400ms for more luxurious feel
- **Entrance Animations**: Added staggered fade-in-up with scale for gallery items
- **Micro-interactions**: Subtle pulse on CTA buttons every 3 seconds

### Accessibility Enhancements
- **Focus Rings**: Enhanced with `--color-accent` at 3px width
- **Contrast**: All text meets 4.5:1 minimum, key elements achieve 7:1
- **Touch Targets**: Minimum 48x48px for all interactive elements
- **Reduced Motion**: Respects `prefers-reduced-motion` by disabling non-essential animations

### Responsive Breakpoints
- **Mobile (< 480px)**: 
  - Grid columns: 1fr (single column)
  - Hero padding: `--space-2xl` top/bottom
  - Font sizes scaled down 10%
- **Tablet (480px - 1024px)**:
  - Grid columns: repeat(2, 1fr)
  - Hero padding: `--space-3xl` top/bottom
- **Desktop (> 1024px)**:
  - Grid columns: repeat(auto-fit, minmax(280px, 1fr))
  - Hero padding: `--space-4xl` top/bottom

### Pre-Delivery Checklist (Page Specific)
- [ ] Enhanced primary buttons use gradient and animated pseudo-element
- [ ] Art cards have hover lift with image scale effect
- [ ] All interactive elements have visible focus states with `--color-accent`
- [ ] Gallery images lazy-load with placeholder
- [ ] Color usage follows 60-30-10 rule (background-primary-accent)
- [ ] Typography scale maintained across all screen sizes
- [ ] Touch targets minimum 48x48px verified
- [ ] Reduced motion media query respected