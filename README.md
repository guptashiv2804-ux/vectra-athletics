# VECTRA Athletics — Custom Team Jerseys & Sportswear

A modern, responsive React web application for **VECTRA Athletics**, a sportswear brand specializing in custom team jerseys and everyday athletic apparel.

## Features

- **Direct Size & Color Selection**: Choose sizes (`XS`–`XXL` or `One Size`) and colorways directly on every product card, in the Quick View modal, and inside the Custom Jersey Builder.
- **Clear INR Pricing & Flat Shipping**: Transparent INR (`₹`) pricing with flat ₹149 shipping in the Bag and Contact order summary.
- **Custom Jersey Builder (`/custom-teamwear`)**: Live front/back jersey preview with style cuts (`Classic Raglan`, `Diagonal Sash`, `Center Stripe`, `Two-Tone`), team color presets, custom name and number inputs, size picker, and one-click Add to Bag.
- **Shop & Filters (`/products`)**: Category tabs (`Jerseys`, `Track Pants`, `Jackets`, `Shorts`, `Caps`), live keyword search, price sorting, and Quick View modal.
- **Order Bag Drawer**: Slide-over bag tracking selected sizes, colors, quantities, and totals, automatically attached to the Contact inquiry form.
- **Responsive Design (RWD)**: Clean layouts across mobile, tablet, and desktop viewports.

## Tech Stack

- **React 19** + **Vite**
- **React Router** (`react-router-dom`)
- **Lucide React** icons
- Custom responsive CSS (`src/index.css`, `src/styles/components.css`, `src/styles/pages.css`)

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
