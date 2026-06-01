# Decor7 Pune - Premium Interior Decorator & Home Furnishings Showroom

A premium, interactive, production-ready website for **Decor7 — Style Your Space** in Narayan Peth, Pune. Rebuilt with React, Vite, TypeScript, and Tailwind CSS.

## 🚀 Key Features

- **Component-Driven Architecture**: Fully modular, fast loading times, zero-clutter.
- **Visual Presentation**: Seamless automated Hero slideshow background transitions.
- **Interactive Lightbox Experience**: Full screen media zoom with touch/mouse supports.
- **Google Maps Integration**: Direct maps frame overlay displaying Decor7's exact geo-location and business markers in Narayan Peth, Pune.
- **Highly Scalable Contacts**: Instant mobile-ready calling actions, direct responsive e-mail hooks, and plain, highly recognizable, native **WhatsApp floating action widgets** linking to web/app chats.
- **Zero Configuration Build**: Integrated strictly with `@tailwindcss/vite` and typescript bundles.

## 📂 File Structure

```text
/
├── src/
│   ├── App.tsx          # Main layout and interactive screen
│   ├── main.tsx         # Mounts React to client DOM
│   ├── constants.ts     # Content copy database (No fetch needed)
│   ├── types.ts         # Strictly-typed interfaces
│   └── index.css        # Global CSS + Tailwind tokens
│
├── index.html           # Core HTML skeleton + SEO schemas
├── package.json         # Build dependencies and scripts
├── tsconfig.json        # Strict TypeScript compiler options
├── vite.config.ts       # React and Tailwind configuration
├── README.md            # App documentation
└── metadata.json        # Platform parameters
```

## ⚡ Local Development

First, ensure dependencies are installed:

```bash
npm install
```

Start the single port development environment:

```bash
npm run dev
```

To compile production-ready chunks:

```bash
npm run build
```
