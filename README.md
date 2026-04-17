# My Store

![App Preview](https://imgix.cosmicjs.com/1936c240-3a80-11f1-9726-45c31ed82ed5-autopilot-photo-1514228742587-6b1558fcca3d-1776445727828.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive e-commerce storefront built with Next.js 16 and Cosmic CMS.

## Features

- 🛍️ Product catalog with categories and variants
- ⭐ Customer reviews and ratings
- 🖼️ Image galleries with imgix optimization
- 📦 Inventory status tracking
- 🎨 Modern, responsive design
- ⚡ Server-side rendering for performance
- 🏷️ Category filtering

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69e268c7cd8ff0e7f4065ecc&clone_repository=69e269cfc701ff0338d3ed8c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Store". The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: An e-commerce store with products, categories, variants, and customer reviews

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic CMS SDK

## Getting Started

### Prerequisites

- Bun or Node.js 18+
- A Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all products with categories
const { objects } = await cosmic.objects
  .find({ type: 'products' })
  .depth(1)

// Fetch products by category
const { objects } = await cosmic.objects
  .find({ type: 'products', 'metadata.category': categoryId })
  .depth(1)
```

## Cosmic CMS Integration

This app uses three content types:
- **Categories**: Product categorization
- **Products**: With variants, gallery, pricing, inventory
- **Reviews**: Customer reviews linked to products

## Deployment

Deploy on Vercel or Netlify with environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->