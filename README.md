# 🚀 AutoPilot - AI Micropayment Harvester

![App Preview](https://imgix.cosmicjs.com/ea43a0d0-3e5c-11f1-b7e6-c3e04a3e1e43-autopilot-photo-1438761681033-6461ffad8d80-1776870421334.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A futuristic Next.js dashboard for an AI-powered micropayment harvesting system. One GO! button, one goal, endless possibilities.

## ✨ Features

- 🟢 Single GO! button to activate the AI harvester
- 💳 PayPal account & Solana wallet configuration
- 🎯 Goal tracking with live progress bar
- 📊 Transaction history with status badges
- 🗣️ Testimonials showcase with star ratings
- 📄 Dynamic information pages
- 🌌 Dark cyberpunk theme with neon accents
- 📱 Fully responsive design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e8e3c46323a358bfc51a0f&clone_repository=69e8e4b56323a358bfc51a4b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online business website with products or services, information pages, and customer testimonials.
> 
> User instructions: An AI that has one single command A GO! button and then a place to put a paypal account and a place to put a solano wallet where the AI Speeds at any and great lenths across the whole web searching out micro payments collecting and depositing them into appropriate accounts until it reaches the goal which has an input as well"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Business". The content is managed in Cosmic CMS with the following object types: settings, transactions, information-pages, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: An AI that has one single command A GO! button and then a place to put a paypal account and a place to put a solano wallet where the AI Speeds at any and great lenths across the whole web searching out micro payments collecting and depositing them into appropriate accounts until it reaches the goal which has an input as well

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠 Technologies

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS** with custom cyberpunk theme
- **Cosmic CMS SDK**
- **Bun** as package manager

## 🚀 Getting Started

### Prerequisites
- Bun installed (or Node.js 18+)
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch settings
const { object } = await cosmic.objects.findOne({
  type: 'settings',
  slug: 'main-settings'
}).depth(1)

// Fetch transactions
const { objects } = await cosmic.objects
  .find({ type: 'transactions' })
  .depth(1)
```

## 🔗 Cosmic CMS Integration

This app uses four object types from Cosmic:
- **settings** — PayPal/Solana config, goal amount, progress
- **transactions** — Harvested payment records
- **information-pages** — About, FAQ, and other static pages
- **testimonials** — Customer reviews with ratings

## 🚢 Deployment Options

Deploy to **Vercel** (recommended), **Netlify**, or any Node.js hosting platform.

Set these environment variables in your deployment dashboard:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->