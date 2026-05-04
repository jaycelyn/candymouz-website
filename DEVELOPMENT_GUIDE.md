# Development Guide - Candymouz Multi-Page Website

Quick reference for developers to understand and extend the Candymouz website.

## Table of Contents
1. [Component Usage](#component-usage)
2. [Creating Pages](#creating-pages)
3. [Styling Guidelines](#styling-guidelines)
4. [Common Patterns](#common-patterns)
5. [Navigation & Routing](#navigation--routing)

## Component Usage

### 1. Button Component

**File:** `src/components/Button.tsx`

**Variants:** `primary` | `secondary` | `outline`  
**Sizes:** `sm` | `md` | `lg`

#### Examples

```typescript
// Primary button
<Button size="lg">Try Candymouz Now</Button>

// Secondary button  
<Button variant="secondary" size="md">Learn More</Button>

// Outline button
<Button variant="outline">Cancel</Button>

// With icon
<Button variant="primary" className="flex items-center gap-2">
  <ShoppingCart size={18} />
  Add to Cart
</Button>

// Full width
<Button variant="primary" className="w-full">Submit</Button>

// Disabled state
<Button disabled>Disabled</Button>
```

### 2. Card Component

**File:** `src/components/Card.tsx`

**Props:**
- `children` - Card content
- `hover` - Enable hover shadow effect (default: true)
- `delay` - Animation delay in seconds (default: 0)

#### Examples

```typescript
// Basic card
<Card>
  <h3 className="text-lg font-bold">Title</h3>
  <p>Card content goes here</p>
</Card>

// Card with animation delay (for lists)
<Card delay={0.1} hover={true}>
  Delayed card
</Card>

// Card grid (common pattern)
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {items.map((item, i) => (
    <Card key={item.id} delay={i * 0.1}>
      {/* Content */}
    </Card>
  ))}
</div>

// No hover effect
<Card hover={false}>
  Static card
</Card>
```

### 3. Hero Component

**File:** `src/components/Hero.tsx`

**Props:**
- `title` - Hero title (ReactNode)
- `subtitle` - Optional subtitle
- `actions` - Optional action buttons
- `image` - Optional image element
- `layout` - Layout type: `"default"` | `"centered"` | `"image-left"`

#### Examples

```typescript
// Centered layout (for About/Contact pages)
<Hero
  title="Our Story"
  subtitle="How Candymouz is redefining cycle wellness"
  layout="centered"
/>

// Default layout (text left, image right)
<Hero
  title={
    <>
      Welcome to<br/>
      Candymouz
    </>
  }
  subtitle="Discover natural wellness"
  actions={<Button size="lg">Get Started</Button>}
  image={<img src="..." alt="..." />}
  layout="default"
/>

// Image left layout
<Hero
  title="Featured Product"
  layout="image-left"
  image={<div className="...">Product Image</div>}
/>

// Title with line break
<Hero
  title={
    <>
      Welcome, Lily!<br/>
      Discover Natural Relief.
    </>
  }
/>
```

### 4. Navbar Component

**File:** `src/components/Navbar.tsx`

**Features:**
- Automatic active state detection
- Mobile menu toggle
- Responsive design
- Logo links to home

**Navigation items:** Edit `navItems` array to add/remove links

```typescript
const navItems = [
  { label: "Shop", path: "/shop" },
  { label: "Our Story", path: "/our-story" },
  { label: "Blog", path: "/blog" },
  { label: "Community", path: "/community" },
  { label: "Contact", path: "/contact" },
];
```

### 5. Footer Component

**File:** `src/components/Footer.tsx`

**Features:**
- Social media links
- Quick footer links
- Consistent styling
- Appears on all pages automatically

## Creating Pages

### Basic Page Template

```typescript
// src/pages/NewPage.tsx
import { motion } from "motion/react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";

const NewPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Page Title"
        subtitle="Optional subtitle"
        layout="centered"
      />

      {/* Main Content */}
      <div className="px-8 md:px-16 py-24">
        <div className="max-w-5xl mx-auto">
          {/* Your content here */}
        </div>
      </div>
    </div>
  );
};

export default NewPage;
```

### Page with Grid Layout

```typescript
const PortfolioPage = () => {
  const items = [
    { id: 1, title: "Item 1", description: "..." },
    { id: 2, title: "Item 2", description: "..." },
    { id: 3, title: "Item 3", description: "..." },
  ];

  return (
    <div>
      <Hero title="Our Portfolio" layout="centered" />
      
      <div className="px-8 md:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <Card key={item.id} delay={i * 0.1}>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="opacity-70">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
```

### Register New Page in App.tsx

```typescript
// src/App.tsx
import NewPage from "./pages/NewPage";

export default function App() {
  return (
    <Router>
      <RootLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add new route */}
          <Route path="/new-page" element={<NewPage />} />
          {/* ... other routes */}
        </Routes>
      </RootLayout>
    </Router>
  );
}
```

### Add Navigation Link

```typescript
// src/components/Navbar.tsx
const navItems = [
  { label: "Shop", path: "/shop" },
  { label: "New Page", path: "/new-page" }, // Add this
  // ... other items
];
```

## Styling Guidelines

### Spacing (Padding/Margin)

```typescript
// Consistent horizontal padding
<div className="px-8 md:px-16">
  Content with responsive padding
</div>

// Vertical spacing
<div className="py-24 md:py-32">
  Section with vertical space
</div>

// Combination
<div className="px-8 md:px-16 py-24">
  Full padding section
</div>
```

### Colors

```typescript
// Always use brand color classes
<div className="bg-brand-cream">              {/* Background */}
  <h1 className="text-brand-brown">           {/* Headlines */}
    <button className="bg-brand-terracotta"> {/* Primary action */}
      <span className="text-brand-ginger">   {/* Accent */}
```

### Responsive Grid

```typescript
// Mobile-first: 1 column → 2 columns on tablet → 3 columns on desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Items */}
</div>
```

### Shadows & Borders

```typescript
// Shadow levels
className="shadow-sm"   // Light
className="shadow-md"   // Medium
className="shadow-lg"   // Large
className="shadow-xl"   // Extra large

// Borders
className="border border-black/5"        // Subtle
className="border border-brand-brown/20" // Branded

// Rounded corners
className="rounded-2xl"      // Standard radius
className="rounded-3xl"      // Large radius
className="rounded-[32px]"   // Custom radius
```

### Transitions

```typescript
// Color transition
className="hover:text-brand-terracotta transition-colors duration-300"

// Shadow transition
className="hover:shadow-md transition-shadow"

// Scale on hover
className="hover:scale-110 transition-transform"

// Opacity
className="hover:opacity-80 transition-opacity"
```

## Common Patterns

### Feature List with Icons

```typescript
import { Heart, Leaf, Droplets } from "lucide-react";

const features = [
  { icon: <Heart size={24} />, text: "Feature 1" },
  { icon: <Leaf size={24} />, text: "Feature 2" },
  { icon: <Droplets size={24} />, text: "Feature 3" },
];

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {features.map((feature, i) => (
    <Card key={i} delay={i * 0.1} className="text-center">
      <div className="p-3 bg-brand-cream rounded-xl mb-4 inline-block">
        {feature.icon}
      </div>
      <p className="font-semibold">{feature.text}</p>
    </Card>
  ))}
</div>
```

### Animated Section (Scroll Into View)

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content appears when scrolled into view
</motion.div>
```

### Form Input

```typescript
<input
  type="text"
  placeholder="Enter text..."
  className="w-full px-4 py-3 rounded-xl border border-black/10 
             focus:outline-none focus:ring-2 focus:ring-brand-terracotta
             bg-white transition-all"
/>
```

### Image Card

```typescript
<Card className="overflow-hidden">
  <div className="aspect-square overflow-hidden rounded-2xl mb-4">
    <img
      src="image.jpg"
      alt="Description"
      className="w-full h-full object-cover 
                 group-hover:scale-110 transition-transform duration-300"
    />
  </div>
  <h3 className="font-bold text-lg mb-2">Title</h3>
  <p className="text-sm opacity-70">Description</p>
</Card>
```

## Navigation & Routing

### How Navigation Works

```typescript
// In Navbar.tsx - automatic active state
const location = useLocation();
const isActive = (path: string) => location.pathname === path;

// Then use it for styling
className={isActive(item.path) ? "text-brand-terracotta" : "opacity-80"}
```

### Link to Pages

```typescript
// Use React Router Link (not <a> tag)
import { Link } from "react-router-dom";

<Link to="/shop">
  Go to Shop
</Link>

// In buttons
<Link to="/contact">
  <Button>Contact Us</Button>
</Link>
```

### Programmatic Navigation

```typescript
import { useNavigate } from "react-router-dom";

const MyComponent = () => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate("/shop");
  };
  
  return <Button onClick={handleClick}>Go to Shop</Button>;
};
```

## Tips & Best Practices

✅ **Do:**
- Reuse components (Button, Card, Hero)
- Use consistent spacing (`px-8 md:px-16`)
- Follow the mobile-first responsive pattern
- Use `brand-*` color classes
- Add animation delays for lists (`delay={i * 0.1}`)
- Import icons from `lucide-react`

❌ **Don't:**
- Use custom colors (stick to brand palette)
- Mix inline styles with Tailwind
- Use `<a>` tags for internal links (use React Router `<Link>`)
- Hardcode spacing values
- Forget alt text on images
- Animate every element (be selective)

## Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router Docs](https://reactrouter.com/)
- [Motion Docs](https://motion.dev/)
- [Lucide Icons](https://lucide.dev/)
- [COLOR_SYSTEM.md](./src/index.css) - Design tokens

---

Happy coding! 🎨✨
