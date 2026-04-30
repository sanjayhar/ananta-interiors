# Ananta Interiors — Luxury Indian Interior Design Website

> *"Where Tradition Meets Timeless Elegance"*

A fully responsive, single-page interior design company website built with React (Vite) + Python backend, featuring an AI-powered chat assistant.

---

## 🏛️ Tech Stack

| Layer | Technology | Deployment |
|-------|-----------|------------|
| Frontend | React 18 + Vite + Vanilla CSS | Netlify |
| Backend | Python (Vercel Serverless) | Vercel |
| Database | Supabase (PostgreSQL) | Supabase Cloud |
| AI Chat | Anthropic Claude API | Via backend proxy |

## 🎨 Design System

- **Colors**: Deep Burgundy `#6B1A2A`, Antique Gold `#C9A84C`, Ivory `#FAF3E0`, Charcoal `#2D2D2D`, Forest Green `#1B4332`
- **Fonts**: Playfair Display (headings), Cormorant Garamond (body)
- **Animations**: Scroll-triggered fade-in, slide-up effects via Intersection Observer

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
# Copy .env.example to .env and add your API keys
cp .env.example .env
```

### Image Setup

Run the batch script to copy generated images:
```bash
copy_images.bat
```

---

## 🔧 Environment Variables

### Backend (`backend/.env`)
```
ANTHROPIC_API_KEY=your_key_here
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=http://localhost:8000  # or your Vercel backend URL
```

---

## 📦 Database Setup (Supabase)

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `backend/schema.sql`
3. Copy your Project URL and anon key to your backend `.env`

---

## 🌐 Deployment

### Frontend → Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Set base directory: `frontend`

### Backend → Vercel
1. Connect the `backend/` folder to Vercel
2. Set environment variables (ANTHROPIC_API_KEY, SUPABASE_URL, SUPABASE_KEY)
3. Deploy — Vercel auto-detects the Python serverless function

---

## 📱 Features

- ✅ Full-screen cinematic hero with parallax overlay
- ✅ About Us section with animated highlights
- ✅ Masonry portfolio grid with category filters
- ✅ 7 elegant service cards with staggered animations
- ✅ Auto-playing testimonial carousel
- ✅ Enquiry form with Supabase integration
- ✅ AI Chat Assistant (Claude API) with fallback responses
- ✅ WhatsApp floating button
- ✅ Mobile-first responsive design
- ✅ Scroll-triggered animations
- ✅ Custom scrollbar styling
- ✅ SEO meta tags

---

## 📄 License

© 2024 Ananta Interiors. All rights reserved.
