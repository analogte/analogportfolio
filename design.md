# Portfolio Website Design Style Guide

## Design Philosophy

### Visual Language
**Editorial Sophistication**: Drawing inspiration from high-end design publications like Kinfolk, Wired, and The Gentlewoman, the aesthetic emphasizes clean typography, generous white space, and deliberate visual hierarchy. Every element serves a purpose in telling the story of creative work.

### Color Palette
**Primary Colors**:
- **Charcoal Black**: #1a1a1a (Primary text, navigation)
- **Warm White**: #fafafa (Background, negative space)
- **Accent Sage**: #8b9a7a (Interactive elements, highlights)
- **Soft Gray**: #e8e8e8 (Borders, subtle divisions)

**Supporting Colors**:
- **Deep Forest**: #2d3e2b (Dark mode backgrounds)
- **Warm Beige**: #f5f2ed (Card backgrounds, sections)
- **Muted Gold**: #c4a676 (Premium elements, pricing)

### Typography
**Display Font**: Canela (Bold serif for headings, hero text)
- Large, impactful headlines with strong personality
- Used for major section titles and portfolio item names

**Body Font**: Suisse Int'l (Clean sans-serif for content)
- Excellent readability for descriptions and body text
- Used for navigation, descriptions, and interface elements

**Accent Font**: JetBrains Mono (Code and technical details)
- For displaying technical specifications and metadata

## Visual Effects & Styling

### Animation Library Usage
- **Anime.js**: Smooth transitions, staggered animations for portfolio grid
- **Typed.js**: Typewriter effect for hero section taglines
- **Splitting.js**: Character-by-character text animations
- **ECharts.js**: Data visualization for project statistics
- **p5.js**: Creative coding background effects and interactive elements

### Header Effects
**Hero Background**: Subtle particle system using p5.js with floating geometric shapes in sage and gold tones. Particles respond to mouse movement, creating an interactive but non-distracting backdrop.

**Text Animation**: 
- Typewriter effect for main headline using Typed.js
- Staggered fade-in for supporting text using Anime.js
- Character shuffle effect on hover for interactive elements

### Layout & Flow
**Grid System**: CSS Grid with asymmetric layouts inspired by editorial design
**Spacing**: Generous margins and padding following 8px baseline grid
**Responsive**: Mobile-first approach with fluid typography scaling

### Interactive Elements
**Hover States**:
- Portfolio items: Subtle scale (1.02x) with soft shadow expansion
- Buttons: Color transition with slight vertical lift
- Images: Ken Burns effect with overlay text reveal

**Loading States**:
- Skeleton screens with subtle shimmer animation
- Progress indicators with smooth fill animations
- Micro-interactions for form validation

### Visual Hierarchy
**Information Architecture**:
1. Hero section with primary message and CTA
2. Featured work carousel with auto-advance
3. Filterable portfolio grid
4. About section with timeline
5. Shopping integration
6. Contact and social links

**Content Prioritization**:
- Visual work takes precedence over text
- White space used to create breathing room
- Color used sparingly for emphasis and interaction feedback

### Image Treatment
**Photography Style**: High-contrast, editorial-quality images with consistent color grading
**Portfolio Items**: Clean presentation with subtle drop shadows
**Process Documentation**: Behind-the-scenes imagery with authentic, workshop aesthetic

### Background Design
**Consistent Background**: Warm white (#fafafa) throughout with subtle texture overlay
**Section Differentiation**: Accomplished through content positioning rather than color changes
**Visual Interest**: Created through asymmetrical layouts and strategic use of negative space

### Accessibility Considerations
**Contrast Ratios**: All text meets WCAG AA standards (4.5:1 minimum)
**Focus States**: Clear, high-contrast focus indicators for keyboard navigation
**Motion Preferences**: Respects user's reduced motion preferences
**Screen Reader Support**: Semantic HTML with proper ARIA labels

## Implementation Notes

### Performance Optimization
- Lazy loading for images and heavy animations
- CSS transforms for smooth animations (GPU acceleration)
- Efficient font loading with font-display: swap
- Compressed images with WebP format support

### Browser Compatibility
- Modern browser support (Chrome 90+, Firefox 88+, Safari 14+)
- Graceful degradation for older browsers
- Progressive enhancement for advanced features

### Maintenance
- CSS custom properties for consistent theming
- Modular component structure for easy updates
- Design token system for color and typography consistency