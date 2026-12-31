# Next-Learn Product Browser

A responsive Product Browser web application built with **Next.js (App Router)**, **TypeScript**, and **plain beginner-friendly CSS**, using the free [DummyJSON Products API](https://dummyjson.com/products).

## Features

- Product list with image, title, price, rating, and category
- Debounced search by product title
- Category filter and price sorting (Low to High, High to Low)
- Pagination with Previous, Next, and page numbers
- Product details page (`/products/[id]`) with image gallery
- Shopping cart (`/cart`) with add, remove, quantity update, total price, and `localStorage` persistence
- User registration and login (`/register`) persisted in `localStorage`
- Viewing and search history (`/history`) persisted in `localStorage`
- Loading, error (with retry), and empty states
- Responsive layout for mobile and desktop
- Unit tests using Vitest

## Setup Steps

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Run Tests

```bash
npm test
```

## Build for Production

```bash
npm run build
npm start
```
