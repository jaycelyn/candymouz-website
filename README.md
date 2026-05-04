<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Candymouz - Multi-Page Wellness Platform

A production-ready multi-page React/TypeScript website for the Candymouz cycle wellness brand. Features a consistent design system, smooth routing, and reusable components.

> **🪟 Windows User?** → Start with [WINDOWS_SETUP_GUIDE.md](WINDOWS_SETUP_GUIDE.md) for step-by-step instructions!

## ✨ Features

- **🚀 Multi-Page Routing:** Seamless navigation between 6 main pages
- **🎨 Consistent Design System:** Unified color palette, typography, and component library
- **📱 Fully Responsive:** Mobile-first design that works on all devices
- **⚡ Smooth Animations:** Using Motion library for elegant transitions
- **♿ Accessible:** Semantic HTML and proper ARIA labels
- **🔧 Component Reusability:** 5 core components covering 90% of use cases
- **📦 Production-Ready:** Optimized build with Vite

## 🎯 Pages Included

| Page | Path | Purpose |
|------|------|---------|
| Home | `/` | Landing page with product showcase |
| Shop | `/shop` | Product catalog with cards |
| Blog | `/blog` | Article listing with metadata |
| Our Story | `/our-story` | Brand story and values |
| Community | `/community` | Community hub with stats |
| Contact | `/contact` | Contact form and info |

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Clone and Install:**
   ```bash
   npm install
   ```

2. **Set Environment Variables:**
   Create `.env.local` and add:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Build for Production:**
   ```bash
   npm run build
   ```

## 📁 Project Structure

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for detailed architecture documentation.

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation with active state
│   ├── Footer.tsx      # Footer
│   ├── Button.tsx      # Button variants
│   ├── Card.tsx        # Card component
│   └── Hero.tsx        # Hero sections
├── pages/              # Page components
│   ├── Home.tsx
│   ├── Shop.tsx
│   ├── Blog.tsx
│   ├── OurStory.tsx
│   ├── Community.tsx
│   └── Contact.tsx
├── layout/             # Layout components
│   └── RootLayout.tsx  # Main layout wrapper
└── App.tsx             # Routing config
```

## 🎨 Design System

### Color Palette
- **Primary:** `#8B5E3C` (Terracotta)
- **Text:** `#4A2C2B` (Brown)
- **Background:** `#FDF6EC` (Cream)
- **Accent:** `#C47C5D` (Ginger)

### Typography
- **Headlines:** Playfair Display (serif)
- **Body:** Outfit (sans-serif)

### Components

#### Button
```typescript
<Button variant="primary" size="lg">
  Click me
</Button>
```

#### Card
```typescript
<Card delay={0.1} hover={true}>
  Card content
</Card>
```

#### Hero
```typescript
<Hero 
  title="Page Title"
  subtitle="Subtitle"
  layout="centered"
  actions={<Button>Action</Button>}
/>
```

## 🔧 Extending the Project

### Add a New Page

1. Create page component in `src/pages/YourPage.tsx`
2. Add route in `src/App.tsx`
3. Add nav link in `src/components/Navbar.tsx`

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md#adding-new-pages) for detailed steps.

### Customize Colors

Edit color variables in `src/index.css`:
```css
@theme {
  --color-brand-primary: #YOUR_COLOR;
}
```

## 📦 Dependencies

- **React 19** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS
- **Motion** - Animation library
- **Lucide React** - Icons
- **Vite** - Build tool

## 📝 Available Scripts

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run TypeScript type check
npm run clean    # Clean build output
```

## ✅ Best Practices

1. **Reuse Components:** Use `Button`, `Card`, `Hero` components
2. **Consistent Colors:** Always use `brand-*` Tailwind classes
3. **Animations:** Use `motion` library for transitions
4. **Responsive:** Mobile-first with `md:` breakpoints
5. **Performance:** Images use CDN with optimization params

## 🐛 Troubleshooting

**Navigation not working?**
- Check that routes are defined in `App.tsx`
- Verify nav links match route paths exactly

**Styles not applying?**
- Clear Tailwind cache and rebuild
- Check that color class names are spelled correctly

**Active state not highlighting?**
- Ensure `Navbar.tsx` is using `useLocation()` from react-router-dom

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md#troubleshooting) for more help.

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy to Vercel (Recommended)
```bash
npx vercel
```

### Deploy to Netlify
```bash
npm run build
# Then drag & drop `dist` folder to Netlify
```

## 📚 Documentation

For comprehensive documentation, see:
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Architecture & components
- Component examples in `src/components/`
- Page examples in `src/pages/`

## 🤝 Contributing

1. Follow the existing component patterns
2. Maintain design system consistency
3. Test responsive design on mobile/tablet/desktop
4. Use Tailwind classes and brand colors

## 📄 License

SPDX-License-Identifier: Apache-2.0

## 🎉 Getting Help

- Check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture details
- Review component implementations in `src/components/`
- Examine page examples in `src/pages/`

---

Built with ❤️ for Candymouz wellness community
