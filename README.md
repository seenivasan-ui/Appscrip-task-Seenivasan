# Appscrip Task – Seenivasan A

A responsive Product Listing Page (PLP) built as a frontend assignment for **AppScrip**.

## 🚀 Live Demo

> Deployed on Netlify: [https://appscrip-task-seenivasan.netlify.app](https://appscrip-task-seenivasan.netlify.app)

## 🛠 Tech Stack

- **Framework**: Next.js 14
- **Rendering**: SSR via `getServerSideProps`
- **Styling**: Plain CSS Modules (no Bootstrap, no Tailwind)
- **API**: [FakeStoreAPI](https://fakestoreapi.com/products)
- **Hosting**: Netlify

## ✅ Features

- Server Side Rendering (SSR) for fast initial load & SEO
- Responsive layout: Desktop, Tablet, Mobile
- Product listing fetched from FakeStoreAPI
- Filter sidebar (toggle show/hide)
- Sort by: Recommended, Newest, Popular, Price Low→High, Price High→Low
- Wishlist toggle per product
- SEO: Page title, meta description, H1/H2 tags, alt text on images, schema.org JSON-LD
- Clean component structure & naming conventions

## 📁 Project Structure

```
appscrip-task-seenivasan/
├── components/
│   ├── Header.js
│   ├── FilterSidebar.js
│   ├── ProductCard.js
│   └── Footer.js
├── pages/
│   ├── _document.js
│   ├── _app.js
│   └── index.js
├── styles/
│   ├── globals.css
│   ├── header.module.css
│   ├── filter-sidebar.module.css
│   ├── product-card.module.css
│   ├── home.module.css
│   └── footer.module.css
├── next.config.js
└── package.json
```

## 🏃 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Build

```bash
npm run build
npm start
```

## 🌐 Deploy to Netlify

1. Push to GitHub
2. Connect repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Install the Netlify Next.js plugin or use `@netlify/plugin-nextjs`

---

**Candidate**: Seenivasan A  
**Assignment**: AppScrip Frontend – React JS Developer Role
