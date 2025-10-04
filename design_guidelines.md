# Design Guidelines: Space Debris Cleaning Company Website

## Design Approach: Reference-Based (Intelsat Model)

**Primary Reference**: Intelsat's corporate satellite website - professional aerospace aesthetic with clean layouts, trust-building imagery, and technical sophistication.

**Design Philosophy**: Blend corporate professionalism with environmental mission, emphasizing orbital sustainability and cutting-edge technology. Light theme throughout to convey transparency, cleanliness, and forward-thinking innovation.

---

## Color Palette

### Light Theme Colors
- **Primary Blue**: 220 85% 25% - Deep space blue for headers, primary CTAs
- **Accent Blue**: 210 90% 55% - Bright orbital blue for interactive elements, links
- **Light Background**: 210 20% 98% - Off-white with subtle blue tint
- **Card Background**: 0 0% 100% - Pure white for elevated content
- **Text Primary**: 220 15% 20% - Near-black with blue undertone
- **Text Secondary**: 220 10% 45% - Medium gray for supporting text
- **Border/Divider**: 210 15% 88% - Soft blue-gray for subtle separations
- **Success Green**: 150 60% 45% - For sustainability messaging
- **Alert Orange**: 25 85% 60% - Sparingly for urgent debris alerts

---

## Typography

**Primary Font**: Inter (via Google Fonts) - Modern, highly legible sans-serif for aerospace professionalism
**Secondary Font**: Space Grotesk (via Google Fonts) - Technical feel for headings and stats

### Hierarchy
- **Hero Headline**: Space Grotesk, 64px (desktop), 700 weight
- **Section Headers**: Space Grotesk, 48px (desktop), 600 weight
- **Subsection Headers**: Inter, 32px, 600 weight
- **Body Text**: Inter, 18px, 400 weight, 1.7 line-height
- **Card Titles**: Inter, 24px, 600 weight
- **Navigation**: Inter, 16px, 500 weight
- **Button Text**: Inter, 16px, 600 weight

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 20, 24, 32 (p-4, m-8, space-y-12, etc.)

**Container Strategy**:
- Max-width: 1280px (max-w-7xl) for most content
- Full-width: Hero sections and large imagery
- Text content: max-w-4xl for optimal readability

**Grid System**:
- Services: 3-column grid on desktop (lg:grid-cols-3), 2-column tablet (md:grid-cols-2), single on mobile
- News/Articles: 2-column grid (lg:grid-cols-2)
- Stats/Metrics: 4-column strip (lg:grid-cols-4)

**Section Padding**: py-20 (desktop), py-12 (mobile) for consistent vertical rhythm

---

## Component Library

### Navigation Header
- White background with subtle shadow
- Logo left, navigation center, "Contact" CTA button right
- Dropdowns: Services, Technology, About, Newsroom, Contact
- Sticky on scroll with smooth animation

### Hero Section
- Full-width with curved bottom edge (similar to Intelsat)
- Large satellite/space imagery background with overlay
- Centered headline + subheadline + dual CTAs
- Height: 85vh minimum
- Background: Gradient overlay (220 85% 25% to 210 70% 35%, 50% opacity) over hero image

### Service Cards
- White cards with shadow on hover (shadow-md → shadow-xl transition)
- Top: Full-width image (aspect-ratio 16:9)
- Service icon or category badge
- Title (24px, 600 weight)
- Description (16px, gray)
- Arrow link indicator
- Hover: Slight lift (transform translate-y-1) + shadow increase

### CEO Message / Video Section
- 2-column layout: Video left (60%), text right (40%)
- Video placeholder with play button overlay
- Quote format for CEO message
- Light blue background section (210 20% 96%)

### Technology Showcase
- Split layout: Large image left, content stack right
- Bullet points with checkmark icons
- Technical specifications in cards
- "Explore Technology" CTA

### News/Articles Cards
- Horizontal cards with image left, content right
- Category tag (pill-shaped, colored by type)
- Date in gray
- Title + excerpt
- "Read More" link with arrow
- Border-bottom separator between cards

### Stats Banner
- Full-width colored strip (210 90% 55% background)
- 4-column stat display
- Large numbers (48px, 700 weight) in white
- Labels below in white (16px, 400 weight)

### Footer
- 4-column layout on desktop
- Company info, Services, Resources, Connect columns
- Social media icons (Heroicons)
- Copyright and legal links
- Light gray background (210 15% 95%)

---

## Images

### Required Images with Descriptions

**Hero Image**: Panoramic view of Earth's orbit with visible satellite debris field and cleanup spacecraft in action. Dramatic, high-resolution space photography showing the scale of orbital debris. Blue-tinted for brand consistency.

**Service Section Images** (6 cards):
1. LEO Debris Removal - Close-up of robotic arm capturing debris
2. GEO Servicing - Satellite servicing vehicle in geostationary orbit
3. Collision Avoidance - Radar/tracking screen visualization
4. Debris Tracking - Network of ground stations and space sensors
5. Satellite Deorbiting - Controlled deorbit sequence visualization
6. Space Sustainability - Clean orbital environment illustration

**Technology Section Image**: Large, detailed technical diagram of multi-orbit debris removal system with spacecraft, nets, and propulsion modules.

**CEO Message Video Thumbnail**: Professional headshot of CEO in mission control environment with Earth/orbit displays in background.

**News/Articles Images** (4 posts):
1. Recent debris removal mission - spacecraft deploying capture mechanism
2. Partnership announcement - handshake with space agency logos
3. Technology breakthrough - lab/testing facility
4. Environmental impact - before/after orbital cleanup visualization

**Stats Section Background**: Subtle pattern of orbital paths on light blue background

---

## Animations & Interactions

**Minimize animations** - Use sparingly for professional aesthetic:
- Navigation: Smooth fade-in on scroll (0.3s)
- Cards: Hover lift and shadow (0.2s ease)
- Hero elements: Stagger fade-in on load (0.5s, 0.1s delays)
- CTA buttons: Scale 1.02 on hover
- NO scroll-triggered animations for content sections
- NO complex entrance animations

---

## Page Structure (7 Sections)

1. **Hero Section** - Mission statement, dual CTAs, compelling space imagery
2. **Services Grid** - 6 service offerings with images and descriptions
3. **CEO Message** - Video testimonial with company vision
4. **Technology Showcase** - Multi-orbit cleanup capabilities explanation
5. **Impact Stats** - Debris removed, satellites protected, missions completed, orbital sustainability metrics
6. **News & Articles** - 4 recent updates with images and categories
7. **Contact CTA** - "Not Sure Where to Start?" section with consultation offer

---

## Key Design Principles

- **Trust & Credibility**: Professional imagery, clear statistics, authoritative typography
- **Environmental Mission**: Green accents, before/after visualizations, sustainability messaging
- **Technical Expertise**: Detailed diagrams, precise language, sophisticated layouts
- **Accessibility**: WCAG AA compliance, proper contrast ratios, readable font sizes
- **Responsive Excellence**: Mobile-first approach, touch-friendly targets (min 44px)