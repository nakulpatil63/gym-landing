# 🏋️ EliteFit - Premium Gym Landing Page

A high-converting, premium gym landing page built with React, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🎨 Dark theme with neon green accents
- 🚀 Smooth scroll animations with Framer Motion
- 📱 Fully responsive (mobile-first design)
- ⚡ Fast loading and optimized
- 🎯 Conversion-focused design
- 🔍 SEO optimized

## 🛠️ Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- PostCSS & Autoprefixer

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

Or use Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Sticky navigation
│   ├── Hero.jsx         # Hero section with CTA
│   ├── Problem.jsx      # Pain points section
│   ├── Solution.jsx     # Features section
│   ├── Transformations.jsx  # Before/after testimonials
│   ├── Pricing.jsx      # Pricing plans
│   ├── Trainers.jsx     # Trainer profiles
│   ├── CTA.jsx          # Final call-to-action
│   └── Footer.jsx       # Footer with links
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#39FF14',    // Neon green
  secondary: '#E10600',  // Deep red
  dark: '#0a0a0a',
}
```

### Content
Update text in component files under `src/components/`

### Images
Replace Unsplash URLs with your own images

## 📊 Performance Optimization

- Code splitting with Vite
- Lazy loading images
- Optimized animations
- Minimal bundle size

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📄 License

MIT License - feel free to use for your projects!
