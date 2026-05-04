# Candymouz Multi-Page Website - Project Structure & Architecture

## Overview
This is a production-ready multi-page React/TypeScript website built with Vite, React Router, and Tailwind CSS. The design system maintains consistency across all pages using a reusable component architecture.

## Project Structure

```
src/
├── components/                 # Reusable UI components
│   ├── Navbar.tsx             # Navigation with active state detection
│   ├── Footer.tsx             # Footer (consistent across pages)
│   ├── Button.tsx             # Reusable button with variants
│   ├── Card.tsx               # Reusable card component
│   └── Hero.tsx               # Flexible hero section component
│
├── pages/                      # Page components (one per route)
│   ├── Home.tsx               # Landing page
│   ├── Shop.tsx               # Product shop page
│   ├── Blog.tsx               # Blog listing page
│   ├── OurStory.tsx           # About/story page
│   ├── Community.tsx          # Community page
│   └── Contact.tsx            # Contact form page
│
├── layout/
│   └── RootLayout.tsx         # Main layout wrapper (Navbar + Footer)
│
├── App.tsx                    # Routing configuration
├── main.tsx                   # React entry point
└── index.css                  # Global styles & Tailwind config
```

## Color System

```css
/* Primary Colors - Warm & Inviting */
--color-brand-cream: #FDF6EC;           /* Background */
--color-brand-brown: #4A2C2B;           /* Text/Headlines */
--color-brand-terracotta: #8B5E3C;      /* Primary Action */
--color-brand-ginger: #C47C5D;          /* Accent/Logo */
--color-brand-bg-wave: #F2EADF;         /* Secondary Background */
```

## Routing Structure

```
/                    → Home (Landing Page)
/shop                → Shop (Product Catalog)
/blog                → Blog (Articles)
/our-story           → Our Story (About Us)
/community           → Community (Social Hub)
/contact             → Contact (Contact Form)
```

## Component Architecture

### Navbar Component
- **Location:** `src/components/Navbar.tsx`
- **Features:**
  - Active route detection using `useLocation()` hook
  - Responsive mobile menu
  - Logo links to home page
  - Visual indicator for active nav item
- **Props:** None (uses React Router hooks)

### Button Component
- **Location:** `src/components/Button.tsx`
- **Props:**
  ```typescript
  interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
    onClick?: () => void;
    disabled?: boolean;
  }
  ```

### Card Component
- **Location:** `src/components/Card.tsx`
- **Props:**
  ```typescript
  interface CardProps {
    children: ReactNode;
    hover?: boolean;
    delay?: number;  // Animation delay in seconds
  }
  ```

### Hero Component
- **Location:** `src/components/Hero.tsx`
- **Props:**
  ```typescript
  interface HeroProps {
    title: ReactNode;
    subtitle?: ReactNode;
    actions?: ReactNode;
    image?: ReactNode;
    layout?: "default" | "centered" | "image-left";
  }
  ```

### RootLayout Component
- **Location:** `src/layout/RootLayout.tsx`
- **Purpose:** Wraps all pages with Navbar and Footer
- **Features:**
  - Ambient background decorations
  - Consistent layout structure
  - Ensures header/footer on all pages

## Design System Features

### Typography
- **Headline Font:** Playfair Display (serif)
- **Body Font:** Outfit (sans-serif)
- **Monospace:** Inter

### Spacing & Rounding
- Consistent padding: `px-8 md:px-16`
- Border radius: `rounded-2xl`, `rounded-3xl`, `rounded-[32px]`
- Organic blob shapes using custom CSS

### Animations
- Page transitions using `motion` (Framer Motion alternative)
- Hover effects on cards and buttons
- Staggered animations for lists

## Key Files

### App.tsx (Routing Configuration)
```typescript
<Router>
  <RootLayout>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      {/* ... more routes */}
    </Routes>
  </RootLayout>
</Router>
```

### Index.css (Design Tokens)
```css
@theme {
  --font-sans: "Outfit", "Inter", ui-sans-serif;
  --font-display: "Playfair Display", serif;
  --color-brand-cream: #FDF6EC;
  --color-brand-brown: #4A2C2B;
  /* ... */
}
```

## Adding New Pages

### Step 1: Create Page Component
```typescript
// src/pages/YourPage.tsx
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";

const YourPage = () => {
  return (
    <div>
      <Hero title="Your Page Title" layout="centered" />
      {/* Page content */}
    </div>
  );
};

export default YourPage;
```

### Step 2: Add Route in App.tsx
```typescript
import YourPage from "./pages/YourPage";

<Route path="/your-page" element={<YourPage />} />
```

### Step 3: Add Navigation Link (Optional)
Update the `navItems` array in `src/components/Navbar.tsx`:
```typescript
const navItems = [
  { label: "Your Page", path: "/your-page" },
  // ... existing items
];
```

## Styling Guidelines

### Tailwind Classes Used
- Color: `bg-brand-*`, `text-brand-*`, `border-brand-*`
- Shadows: `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`
- Spacing: Consistent padding/margins
- Responsive: `hidden md:flex`, `grid grid-cols-1 md:grid-cols-2`
- Animations: `hover:opacity-90`, `transition-colors duration-300`

### Custom CSS Classes
```css
.organic-blob {
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
}
```

## Development Workflow

### Running Development Server
```bash
npm run dev
```
Opens at `http://localhost:3000`

### Building for Production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## Dependencies

- **React 19:** UI library
- **React Router DOM:** Client-side routing
- **Tailwind CSS 4:** Utility-first CSS framework
- **Motion:** Animation library (Framer Motion alternative)
- **Lucide React:** Icon library
- **Vite:** Build tool & dev server

## Best Practices

1. **Component Reusability:** Use existing components (Button, Card, Hero) whenever possible
2. **Color Consistency:** Always use `brand-*` color classes
3. **Animations:** Use `motion` library for entrance animations
4. **Responsive Design:** Mobile-first approach with `md:` breakpoints
5. **Active States:** Navbar automatically highlights active page
6. **Accessibility:** Use semantic HTML and proper alt text for images

## Common Patterns

### Button with Icon
```typescript
<Button variant="primary" size="lg" className="flex items-center gap-2">
  <Icon size={18} />
  Button Text
</Button>
```

### Card Grid
```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {items.map((item, i) => (
    <Card key={item.id} delay={i * 0.1}>
      {/* Card content */}
    </Card>
  ))}
</div>
```

### Animated Section
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  {/* Content */}
</motion.div>
```

## Performance Considerations

1. **Code Splitting:** Routes automatically code-split with React Router
2. **Image Optimization:** Using Unsplash CDN with optimized parameters
3. **CSS:** Tailwind CSS purges unused styles in production
4. **Bundle Size:** Motion library is lightweight compared to Framer Motion

## Future Enhancements

- [ ] Add breadcrumbs for better navigation
- [ ] Implement search functionality
- [ ] Add 404 error page
- [ ] Implement lazy loading for images
- [ ] Add dark mode support
- [ ] Set up analytics tracking
- [ ] Implement progressive enhancement

## Troubleshooting

### Navigation Not Working
- Ensure `<Router>` wraps the entire app
- Check route paths in `App.tsx` match links in `Navbar.tsx`

### Styles Not Applying
- Clear Tailwind cache: `rm -rf .tailwind-cache`
- Ensure class names are properly spelled
- Check `index.css` theme variables

### Active State Not Highlighting
- Verify `useLocation()` is imported from `react-router-dom`
- Check that route paths match exactly

## Support & Maintenance

This is a production-ready codebase. Update components to match brand changes in `index.css` and all pages will automatically reflect those changes.
