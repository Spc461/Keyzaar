# Keyzaar Design System

This document outlines the design system and visual identity for Keyzaar, a modern gaming platform.

## Design Philosophy

Keyzaar's design focuses on creating an immersive, futuristic gaming experience with:
- **Modern Gaming Aesthetic**: Sleek, dark themes with vibrant accent colors
- **Accessibility First**: High contrast ratios and clear visual hierarchy
- **Performance Optimized**: Lightweight animations and efficient rendering
- **Mobile-First Responsive**: Seamless experience across all devices

## Color Palette

### Primary Colors

```css
/* Electric Blue - Primary brand color */
--primary: #007BFF;
--primary-50: #E6F0FF;
--primary-100: #CCE1FF;
--primary-200: #99C3FF;
--primary-300: #66A5FF;
--primary-400: #3387FF;
--primary-500: #007BFF;
--primary-600: #0066E6;
--primary-700: #0052B3;
--primary-800: #003D80;
--primary-900: #002952;

/* Neon Cyan - Accent color */
--accent: #00E0C6;
--accent-50: #E6FDF9;
--accent-100: #CCFBF3;
--accent-200: #99F7E7;
--accent-300: #66F3DB;
--accent-400: #33EFCF;
--accent-500: #00E0C6;
--accent-600: #00B39E;
--accent-700: #008776;
--accent-800: #005A4E;
--accent-900: #002E27;

/* Charcoal Black - Backgrounds */
--secondary: #111111;
--secondary-50: #F2F2F2;
--secondary-100: #E5E5E5;
--secondary-200: #CCCCCC;
--secondary-300: #B2B2B2;
--secondary-400: #999999;
--secondary-500: #7F7F7F;
--secondary-600: #666666;
--secondary-700: #4C4C4C;
--secondary-800: #333333;
--secondary-900: #111111;

/* Soft White - Text and highlights */
--highlight: #F5F5F5;
--highlight-50: #FFFFFF;
--highlight-100: #FEFEFE;
--highlight-200: #FCFCFC;
--highlight-300: #FAFAFA;
--highlight-400: #F8F8F8;
--highlight-500: #F5F5F5;
--highlight-600: #C4C4C4;
--highlight-700: #939393;
--highlight-800: #626262;
--highlight-900: #313131;
```

### Usage Guidelines

- **Primary (Electric Blue #007BFF)**: Main CTAs, navigation elements, links, active states
- **Accent (Neon Cyan #00E0C6)**: Interactive elements, hover states, highlights, success states
- **Secondary (Charcoal Black #111111)**: Backgrounds, cards, containers
- **Highlight (Soft White #F5F5F5)**: Text, borders, dividers

## Typography

### Font Families

```css
/* Primary font - Inter for body text */
--font-sans: 'Inter', 'Poppins', system-ui, sans-serif;

/* Secondary font - Poppins for headings */
--font-heading: 'Poppins', 'Inter', system-ui, sans-serif;
```

### Typography Scale

```css
/* Headings */
--text-6xl: 3.75rem; /* 60px - Hero titles */
--text-5xl: 3rem;    /* 48px - Section titles */
--text-4xl: 2.25rem; /* 36px - Page titles */
--text-3xl: 1.875rem; /* 30px - Large headings */
--text-2xl: 1.5rem;  /* 24px - Medium headings */
--text-xl: 1.25rem;  /* 20px - Small headings */
--text-lg: 1.125rem; /* 18px - Large body */
--text-base: 1rem;   /* 16px - Body text */
--text-sm: 0.875rem; /* 14px - Small text */
--text-xs: 0.75rem;  /* 12px - Caption text */
```

### Font Weights

- **Light (300)**: Large text, hero sections
- **Regular (400)**: Body text, descriptions
- **Medium (500)**: Emphasis, labels
- **Semibold (600)**: Button text, navigation
- **Bold (700)**: Headings, important text

## Spacing System

```css
/* Spacing scale (based on 4px base) */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-10: 2.5rem;  /* 40px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
--space-24: 6rem;    /* 96px */
```

## Border Radius

```css
/* Border radius scale */
--radius-sm: 0.25rem;  /* 4px - Small elements */
--radius-md: 0.5rem;   /* 8px - Cards, buttons */
--radius-lg: 0.75rem;  /* 12px - Large cards */
--radius-xl: 1rem;     /* 16px - Large containers */
--radius-full: 9999px; /* Circular elements */
```

## Shadows

```css
/* Shadow system */
--shadow-soft: 0 2px 15px rgba(0, 0, 0, 0.08); /* Subtle depth */
--shadow-glass: 0 8px 32px 0 rgba(31, 38, 135, 0.37); /* Glassmorphism */
--shadow-glow: 0 0 20px rgba(0, 224, 198, 0.3); /* Accent glow */
--shadow-glow-blue: 0 0 20px rgba(0, 123, 255, 0.3); /* Primary glow */
```

## Gradients

### Keyzaar Gradient

```css
/* Primary brand gradient */
background: linear-gradient(135deg, #007BFF 0%, #00E0C6 100%);
```

### Hero Gradient

```css
/* Hero section background */
background: linear-gradient(135deg, rgba(0, 123, 255, 0.9) 0%, rgba(0, 224, 198, 0.9) 100%);
```

## Components

### Buttons

#### Primary Button
```css
.btn-primary {
  background: #007BFF;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #0066E6;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}
```

#### Accent Button
```css
.btn-accent {
  background: #00E0C6;
  color: #111111;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-accent:hover {
  background: #00B39E;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 224, 198, 0.3);
}
```

#### Glow Button
```css
.glow-button {
  background: linear-gradient(135deg, #007BFF 0%, #00E0C6 100%);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  box-shadow: 0 0 20px rgba(0, 224, 198, 0.3);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.glow-button:hover {
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(0, 224, 198, 0.6);
}
```

### Cards

#### Glass Card
```css
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.75rem;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}
```

#### Product Card
```css
.product-card {
  background: rgba(17, 17, 17, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
  transition: all 0.3s ease;
}

.product-card:hover {
  border-color: rgba(0, 224, 198, 0.5);
  transform: translateY(-8px);
  box-shadow: 0 0 20px rgba(0, 224, 198, 0.3);
}
```

### Forms

#### Input Fields
```css
.search-input {
  background: rgba(17, 17, 17, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  color: #F5F5F5;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #00E0C6;
  box-shadow: 0 0 0 2px rgba(0, 224, 198, 0.2);
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}
```

## Animations

### Framer Motion Variants

#### Fade In
```javascript
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.5, ease: "easeInOut" }
  }
};
```

#### Slide Up
```javascript
const slideUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};
```

#### Scale In
```javascript
const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};
```

#### Glow Pulse
```javascript
const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(0, 224, 198, 0.3)",
      "0 0 30px rgba(0, 224, 198, 0.6)",
      "0 0 20px rgba(0, 224, 198, 0.3)"
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};
```

## Responsive Breakpoints

```css
/* Breakpoint system */
--breakpoint-sm: 640px;   /* Mobile landscape */
--breakpoint-md: 768px;   /* Tablet */
--breakpoint-lg: 1024px;  /* Desktop */
--breakpoint-xl: 1280px;  /* Large desktop */
--breakpoint-2xl: 1536px; /* Extra large */
```

## Accessibility

### Color Contrast

All text colors maintain WCAG AA compliance:
- Normal text: 4.5:1 contrast ratio minimum
- Large text (18pt+): 3:1 contrast ratio minimum
- Interactive elements: 3:1 contrast ratio minimum

### Focus States

All interactive elements have visible focus indicators:

```css
.focus-visible {
  outline: 2px solid #00E0C6;
  outline-offset: 2px;
}
```

### Screen Reader Support

- All images have descriptive alt text
- Semantic HTML structure
- ARIA labels where needed
- Skip navigation links

## Performance Guidelines

### CSS Optimization

- Use CSS Grid for complex layouts
- Use Flexbox for simple layouts
- Avoid deep nesting (max 4 levels)
- Use efficient selectors (avoid universal selectors)
- Minimize animations on mobile devices

### Image Optimization

- Use WebP format when possible
- Implement lazy loading for below-the-fold images
- Provide multiple sizes for responsive images
- Optimize images for different device densities

### Animation Performance

- Use `transform` and `opacity` for animations
- Avoid animating layout properties (width, height, top, left)
- Use `will-change` sparingly
- Test animations on low-end devices

## Implementation

### TailwindCSS Configuration

The design system is implemented using TailwindCSS with custom configuration in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { /* Electric Blue shades */ },
        accent: { /* Neon Cyan shades */ },
        secondary: { /* Charcoal Black shades */ },
        highlight: { /* Soft White shades */ }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'keyzaar-gradient': 'linear-gradient(135deg, #007BFF 0%, #00E0C6 100%)',
        'hero-gradient': 'linear-gradient(135deg, rgba(0, 123, 255, 0.9) 0%, rgba(0, 224, 198, 0.9) 100%)'
      }
      // ... other configurations
    }
  }
}
```

### Component Classes

Common utility classes available throughout the application:

- `.glass-card` - Glassmorphism card effect
- `.glow-button` - Button with glowing effect
- `.card-hover` - Card hover animations
- `.text-gradient` - Gradient text effect
- `.search-input` - Styled input field

## Usage Guidelines

### When to use each component:

- **Primary Button**: Main actions, primary CTAs
- **Accent Button**: Secondary actions, alternative CTAs
- **Glow Button**: Special promotions, featured actions
- **Glass Card**: Content containers, modals, overlays
- **Product Card**: Game listings, product displays

### Best Practices:

1. **Consistency**: Always use defined colors, typography, and spacing
2. **Contrast**: Ensure sufficient contrast for readability
3. **Hierarchy**: Use size, weight, and color to establish visual hierarchy
4. **Whitespace**: Use generous spacing to avoid cluttered interfaces
5. **Animation**: Use animations purposefully, not excessively

## Brand Assets

### Logo

The Keyzaar logo features a stylized key with a glowing "Z" overlay, representing:
- **Key**: Digital game keys and access
- **Glow**: Premium, modern gaming aesthetic
- **Z**: Brand identity and memorability

Available formats:
- SVG (scalable, preferred)
- PNG (with transparency)
- ICO (favicon)

### Iconography

Icons follow a consistent style:
- Rounded corners (2px radius)
- 2px stroke weight
- Current color or gradient fills
- 24px default size (scalable)

## Evolution and Maintenance

This design system should evolve with the product. When making changes:

1. Update this documentation
2. Test across all breakpoints
3. Ensure accessibility compliance
4. Update component library if applicable
5. Document any breaking changes

For questions or suggestions about the design system, contact the design team or create an issue in the project repository.