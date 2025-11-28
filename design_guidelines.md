# AxiometryAI Website Design Guidelines

## Design Approach
**Reference-Based Design**: Directly inspired by giga.ai's modern, clean aesthetic with large typography, scenic imagery, and pill-shaped interaction elements. This creates a professional enterprise AI/ML company presence.

## Core Design Elements

### Typography
- **Display/Headings**: Giga Sans Display Trial 400 (large, 48-96px for hero headlines)
- **Subheadings**: Inter Bold (24-32px)
- **Body Text**: Inter Regular (16-18px)
- **Monospace/Code**: Geist Mono (14-16px for technical details)
- **Hierarchy**: Hero headlines dominate with massive display font, then clear step-down to section headings

### Layout System
**Spacing**: Use Tailwind units of 4, 8, 12, 16, 20, 24, 32 for consistent rhythm
- Section padding: py-20 to py-32 desktop, py-12 mobile
- Container max-width: max-w-7xl with px-6
- Content sections: max-w-6xl
- Text content: max-w-4xl

### Color Palette
- **Primary Blue**: #0000EE (links, CTAs, accents)
- **Text**: #000000 (sharp, high contrast)
- **Background**: White (#FFFFFF) for main content
- **Subtle Gray**: #F8F8F8 for alternating sections
- **Border/Lines**: #E5E5E5 for subtle separators

### Component Library

**Buttons**:
- Primary: Dark (#0D0D0D) background, blue (#0000EE) text, rounded-full (pill shape)
- Secondary: White background, blue text, rounded-full with blue border
- Cal.com Integration: Use provided script on all "Book a Call" / "Talk to us" buttons
- Size: px-8 py-4 with 16-18px text

**Cards/Containers**:
- Clean white backgrounds with subtle shadows (shadow-sm)
- No border-radius (0px) except for buttons
- Generous internal padding (p-8 to p-12)

**Statistics/Metrics Display**:
- Large numbers in display font (60-80px)
- Small labels below in uppercase (11-12px tracking-wide)
- Grid layout: grid-cols-2 md:grid-cols-4

**Feature Showcases**:
- 2-3 column grids on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Icon or image at top
- Heading + description below
- Consistent vertical spacing

### Navigation
- Sticky header with white background, subtle shadow on scroll
- Logo left, navigation links center/right
- Primary CTA button on far right ("Talk to us" with Cal.com)
- Clean, minimal design

## Page-Specific Guidelines

### Home Page
**Hero Section** (100vh):
- Large scenic background image (modern office/tech environment with slight overlay)
- Massive headline in Giga Sans Display: "AI Solutions That Transform Businesses"
- Subheading in Inter (max-w-3xl)
- Two CTAs: Primary "Talk to us" (Cal.com) + Secondary "Explore Products"
- Buttons have blurred backgrounds when on images

**Statistics Section**:
- 4-column grid showing key metrics
- White background, py-24

**Featured Products** (3-column grid):
- Axio Text-to-SQL, Ai-SDR, Axio Parser, Axio Insight
- Card-based layout with product icons/screenshots
- Brief description + "Learn More" link

**Industry Solutions** (2-column grid):
- Alternating image-text layout
- Showcase 3-4 key industries

**CTA Footer Section**:
- Full-width, centered
- Large heading + Cal.com "Book a Demo" button

### Services Page
**Hero**: Large headline "Our Services", scenic image background
**Service Categories**: Accordion-style or tabbed interface
- AI & Machine Learning (with all sub-services expanded)
- Custom Application Development
- Low-Code/No-Code
- Product Support & Agile Delivery
Each category shows all sub-services in clean list format

### Industry Page
**Grid Layout**: 2-3 columns showcasing each industry
- FinTech, HealthTech, Ed-Tech, Manufacturing, Retail, Travel, Fashion/FMCG
- Industry icon + name + brief value proposition
- "Learn More" expandable sections

### Products Page
**Individual Product Sections**: Full-width alternating layouts
- Product name as large heading
- Screenshot/demo link
- Problem statement, solution, key features (3-column grid)
- "Try Demo" or "Learn More" CTAs with Cal.com for contact
- Links to product demos embedded

### About Us Page
**Company Story**: Centered text layout (max-w-4xl)
**Mission/Vision**: 2-column split
**Contact Section**: Cal.com integration for "Schedule a Call"

## Images
- **Hero Images**: Modern office spaces, technology environments, AI visualization - high quality, professionally shot
- **Product Screenshots**: Actual UI from Axio products (use provided links/screenshots)
- **Industry Images**: Representative imagery for each sector
- **Placement**: Hero sections, alternating content sections, product showcases

## Animations
Minimal and purposeful:
- Smooth scroll behavior
- Fade-in on scroll for content sections
- Hover state transitions on cards (subtle lift)
- NO distracting hero animations

## Critical Implementation Notes
- Use Cal.com script exactly as provided for all booking buttons
- Maintain giga.ai's clean, professional aesthetic throughout
- Ensure mobile responsiveness with single-column stacking
- Include all product details and links from provided documentation
- Professional, enterprise-focused presentation