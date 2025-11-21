# Design Guidelines: Shoh Universe Landing Page

## Design Approach
**Reference-Based**: Drawing inspiration from modern portfolio sites like Stripe (clean minimalism), Apple (typography hierarchy), and Vercel (professional tech aesthetic) while maintaining unique Uzbek cultural context.

## Core Design Elements

### Typography
- **Primary Font**: Inter or Onest (excellent Cyrillic support for Uzbek)
- **Headings**: 
  - H1 (Hero): text-5xl md:text-6xl lg:text-7xl, font-bold
  - H2 (Sections): text-3xl md:text-4xl lg:text-5xl, font-bold
  - H3 (Cards): text-xl md:text-2xl, font-semibold
- **Body**: text-base md:text-lg, font-normal, leading-relaxed
- **Accent Text**: text-sm, font-medium, uppercase tracking-wide

### Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 md:py-20 lg:py-24
- Card spacing: p-6 md:p-8
- Element gaps: gap-4, gap-6, gap-8
- Container: max-w-7xl mx-auto px-4 md:px-6

### Component Library

**Header (Fixed)**
- Sticky navigation with backdrop blur effect
- Logo (Shoh Universe) on left
- Navigation links center/right: Bosh sahifa, Men haqimda, Xizmatlar, Portfolio, Aloqa
- Dark/light mode toggle (moon/sun icon)
- Smooth background opacity on scroll
- Mobile: Hamburger menu with slide-in panel

**Hero Section**
- Height: min-h-screen with centered content
- Large gradient text heading with Shohjahon's tagline
- Subtitle describing expertise (2-3 lines)
- Primary CTA button: "Aloqa qiling" (large, prominent)
- Secondary CTA: "Portfolioni ko'rish" (outline style)
- Background: Subtle gradient mesh or abstract geometric pattern
- Animated entrance (fade-in + slide-up)

**About Section**
- Two-column layout: Image left, bio right (or vice versa)
- Professional photo placeholder (rounded-2xl, shadow-lg)
- Heading: "Men haqimda" or "Shohjahon haqida"
- Bio text: 3-4 paragraphs highlighting expertise, experience, approach
- Stats row: Years of experience, projects completed, happy clients (3-column grid)

**Services Section**
- Heading: "Xizmatlar" or "Men nima qilaman"
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- 4 service cards with:
  - Icon (large, 48x48 or 64x64)
  - Service title
  - Brief description (2-3 lines)
  - Hover effect: subtle lift (translate-y) and shadow increase
- Services: Web Dasturlash, UI/UX Dizayn, Mobil Ilovalar, Konsalting

**Portfolio Section**
- Heading: "Portfolio" or "Loyihalarim"
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- 6 project cards:
  - Project image (aspect-video, rounded-xl)
  - Project title
  - Brief description
  - Tech stack tags (small pills)
  - "Ko'rish" link/button
  - Hover: image zoom effect, overlay with details

**Contact Section**
- Heading: "Aloqa" or "Bog'lanish"
- Centered form with:
  - Input: Ismingiz (name)
  - Input: Email manzilingiz
  - Textarea: Xabaringiz (4-5 rows)
  - Submit button: "Xabar yuborish"
- Form styling: Clean borders, focus states with brand accent
- Optional: Contact info sidebar (email, phone, social links)

**Footer**
- Simple centered layout
- Copyright: "© 2024 Shoh Universe. Barcha huquqlar himoyalangan."
- Social media icons (optional)
- Quick links to sections

### Color System (Dark/Light Mode)
**Light Mode:**
- Background: white/gray-50
- Text: gray-900
- Accent: Blue-600 or Purple-600
- Cards: white with subtle shadow

**Dark Mode:**
- Background: gray-900/black
- Text: gray-100
- Accent: Blue-400 or Purple-400
- Cards: gray-800 with border

### Animations
- Smooth scroll behavior: scroll-smooth
- Intersection Observer for section fade-ins
- Hover effects: transition-all duration-300
- Button hover: scale-105
- Card hover: -translate-y-1 + shadow enhancement
- Form focus: ring-2 ring-accent

### Images
**Hero Section**: Abstract gradient background or minimal geometric pattern (NOT photo)
**About Section**: Professional portrait of Shohjahon (placeholder can be gray box with initials)
**Portfolio Cards**: Project screenshots (use placeholder images with aspect-video ratio)

### Accessibility
- Semantic HTML5 elements
- Aria labels for dark mode toggle
- Focus visible states on all interactive elements
- Sufficient color contrast in both modes
- Form labels properly associated

This design creates a polished, professional presence for Shohjahon's "Shoh Universe" brand with modern UX patterns and full Uzbek language support.