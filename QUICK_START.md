# 🎯 Quick Reference - Candymouz Multi-Page Website

> **👉 NEW TO THIS PROJECT?** Start with [WINDOWS_SETUP_GUIDE.md](WINDOWS_SETUP_GUIDE.md) for complete beginner-friendly instructions!

## What You Now Have

A **production-ready multi-page React website** with:
- ✅ 6 fully functional pages with navigation
- ✅ 5 reusable components (Navbar, Footer, Button, Card, Hero)
- ✅ Consistent design system across all pages
- ✅ Responsive mobile-first layout
- ✅ Smooth animations and transitions
- ✅ Active route state detection
- ✅ Type-safe TypeScript setup
- ✅ Comprehensive documentation

---

## 🚀 Get Started in 30 Seconds

```bash
# Already installed? Just run:
npm run dev

# Then open browser to http://localhost:3001
```

---

## 📍 Where Everything Is

```
Your Project
│
├── src/
│   ├── components/              ← Reusable UI pieces
│   │   ├── Navbar.tsx          (Navigation with active states)
│   │   ├── Footer.tsx          (Footer)
│   │   ├── Button.tsx          (Buttons: primary/secondary/outline)
│   │   ├── Card.tsx            (Card containers)
│   │   └── Hero.tsx            (Hero sections)
│   │
│   ├── pages/                   ← Full page components
│   │   ├── Home.tsx            (/ - Landing page)
│   │   ├── Shop.tsx            (/shop - Product catalog)
│   │   ├── Blog.tsx            (/blog - Articles)
│   │   ├── OurStory.tsx        (/our-story - About)
│   │   ├── Community.tsx       (/community - Community hub)
│   │   └── Contact.tsx         (/contact - Contact form)
│   │
│   ├── layout/
│   │   └── RootLayout.tsx      (Navbar + Footer wrapper)
│   │
│   └── App.tsx                 (All routing happens here)
│
├── README.md                    (How to run)
├── PROJECT_STRUCTURE.md         (Detailed architecture)
├── DEVELOPMENT_GUIDE.md         (Developer guide with examples)
└── IMPLEMENTATION_SUMMARY.md    (What was built)
```

---

## 🔗 Navigation Map

```
         Home (/)
           ↓
  ┌─────────┬─────────┬──────────┐
  ↓         ↓         ↓          ↓
Shop    Blog      Community   Contact
/shop   /blog    /community   /contact
  ↓
OurStory
/our-story
```

**Active Link Highlighting:** Current page nav link is highlighted in terracotta color with underline

---

## 🎨 Design System at a Glance

### Colors (Use these everywhere)
```
🟫 brand-brown       #4A2C2B  (Text, headlines)
🟪 brand-terracotta #8B5E3C  (Buttons, links)
🟡 brand-ginger     #C47C5D  (Accents, logo)
🟨 brand-cream      #FDF6EC  (Background)
🟧 brand-bg-wave    #F2EADF  (Secondary bg)
```

### Spacing Rules
```
Horizontal:  px-8 md:px-16       (Always use this)
Vertical:    py-24 (sections)    (Consistent sections)
Gap:         gap-6 (grids)       (Card spacing)
Border:      rounded-2xl         (Card corners)
```

### Components at a Glance
```
<Button variant="primary" size="lg">Click</Button>
<Card delay={0.1}>Content</Card>
<Hero title="Title" layout="centered" />
```

---

## 📝 Common Tasks

### Add a New Page

**Step 1:** Create file `src/pages/YourPage.tsx`
```typescript
import Hero from "../components/Hero";
import Card from "../components/Card";

const YourPage = () => (
  <div>
    <Hero title="Your Title" layout="centered" />
    <div className="px-8 md:px-16 py-24">
      {/* Your content */}
    </div>
  </div>
);

export default YourPage;
```

**Step 2:** Add route in `src/App.tsx`
```typescript
import YourPage from "./pages/YourPage";
<Route path="/your-page" element={<YourPage />} />
```

**Step 3:** Add nav link in `src/components/Navbar.tsx`
```typescript
{ label: "Your Page", path: "/your-page" }
```

Done! Navigation works automatically ✨

---

### Add a New Product to Shop

Open `src/pages/Shop.tsx` and add to the `products` array:
```typescript
{
  id: 5,
  name: "New Product",
  price: "$29.99",
  image: "https://images.unsplash.com/...",
  rating: 4.9,
  reviews: 150,
}
```

---

### Change Brand Colors

Edit `src/index.css`:
```css
@theme {
  --color-brand-terracotta: #YOUR_HEX_CODE;
}
```

All pages update automatically ✨

---

## 🧩 Component Usage

### Button
```typescript
// Primary (default)
<Button size="lg">Save Changes</Button>

// Secondary
<Button variant="secondary">Cancel</Button>

// Outline
<Button variant="outline">Learn More</Button>

// With icon
<Button>
  <ShoppingCart size={18} />
  Add to Cart
</Button>
```

### Card
```typescript
// Basic
<Card>Content</Card>

// In a grid with animation delay
{items.map((item, i) => (
  <Card key={item.id} delay={i * 0.1}>
    {item.content}
  </Card>
))}
```

### Hero
```typescript
// Centered (About/Contact pages)
<Hero title="Page Title" layout="centered" />

// With subtitle and action
<Hero 
  title="Main Title"
  subtitle="Subtitle here"
  actions={<Button>Get Started</Button>}
/>

// With image
<Hero 
  title="Title"
  image={<img src="..." />}
  layout="image-left"
/>
```

---

## 📱 Responsive Breakpoints

```
Mobile:   < 768px   (default)
Tablet:   ≥ 768px   (md: prefix)
Desktop:  ≥ 1024px  (lg: prefix)
```

Example:
```typescript
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
// 1 column on mobile, 2 on tablet, 4 on desktop
```

---

## ⚡ Performance Tips

✅ Do:
- Reuse components (Button, Card, Hero)
- Use brand color classes
- Import icons from `lucide-react`
- Add animation delays to lists

❌ Don't:
- Use custom inline colors
- Mix inline styles with Tailwind
- Use `<a>` for internal links (use `<Link>`)
- Animate every element

---

## 🐛 Troubleshooting

**Problem:** Navigation not working  
**Fix:** Check that routes in `App.tsx` match nav links paths

**Problem:** Styles look wrong  
**Fix:** Clear cache and rebuild: `npm run build`

**Problem:** Page not loading  
**Fix:** Check browser console for import errors

**Problem:** Active state not highlighting  
**Fix:** Ensure `useLocation()` is used in Navbar

---

## 📚 Learn More

- [README.md](./README.md) - Project overview
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Detailed architecture
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - Code examples
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - What was built

---

## ✅ Verification

Your setup is correct if:
- ✓ `npm run dev` starts without errors
- ✓ Browser opens to http://localhost:3001
- ✓ All 6 pages are accessible via navbar
- ✓ Clicking navbar items highlights them
- ✓ Page content is visible and styled
- ✓ Mobile menu works on small screens

---

## 🎯 Key Files to Know

| File | Purpose | Edit When |
|------|---------|-----------|
| `src/App.tsx` | Routes | Adding pages |
| `src/components/Navbar.tsx` | Navigation | Adding nav items |
| `src/index.css` | Design tokens | Changing colors |
| `src/pages/*.tsx` | Page content | Updating pages |
| `src/components/*.tsx` | Components | Styling changes |

---

## 🚀 Deploy to Production

```bash
# Build
npm run build

# Test the build locally
npm run preview

# Deploy `dist` folder to:
# - Vercel
# - Netlify
# - Any static hosting
```

---

## 💡 Pro Tips

1. **Use Component Props:** All components are designed to accept props for flexibility
2. **Maintain Spacing:** Always use `px-8 md:px-16` for horizontal padding
3. **Reuse Colors:** Stick to `brand-*` classes - they're all you need
4. **Add Delays:** Use `delay={i * 0.1}` when mapping over items
5. **Test Mobile:** Always test on actual mobile device or DevTools

---

## 📞 Need Help?

1. Check [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) for code examples
2. Look at existing pages to see patterns
3. Review component files for usage
4. Check TypeScript errors: `npm run lint`

---

**Your multi-page website is ready to go! 🎉**

Start with: `npm run dev`

---

*Built with React 19 • TypeScript • Tailwind CSS 4 • React Router v6*
