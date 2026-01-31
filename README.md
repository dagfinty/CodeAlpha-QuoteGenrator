<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Lumina Quotes - The Curated Wisdom Archive

A beautiful quote application with a vintage "Dark Academia" aesthetic that fetches inspirational quotes from a free API.

## Features

- 🎨 **Beautiful Design**: Vintage paper texture with torn edges and 3D tilt effects
- 🎯 **Category Filters**: Inspirational, Stoic, Philosophical, Funny, and Modern quotes
- 🆓 **Free API**: Uses the Quotable API (no authentication required)
- ⚡ **Fast & Lightweight**: Built with React + Vite
- 🎭 **Smooth Animations**: Unfold animations and interactive hover effects

## 📸 Visual Demos

See the app in action! Check out our [visual demonstrations](docs/README.md):

<div align="center">
<img src="docs/images/01-app-overview.png" alt="App Overview" width="600"/>
<p><em>Main interface with vintage Dark Academia aesthetic</em></p>
</div>

**More Screenshots:**
- [Category Selection Demo](docs/images/02-category-selection.png) - Switching between quote categories
- [Loading State](docs/images/03-loading-state.png) - Beautiful loading animations
- [3D Tilt Effect](docs/images/04-hover-tilt-effect.png) - Interactive hover effects
- [Feature Showcase](docs/images/05-feature-showcase.png) - Complete feature guide

👉 **[View Full Visual Guide](docs/README.md)**

## Architecture

This app consists of two parts:

1. **Frontend** (React + Vite): The beautiful UI you see
2. **Backend** (Express.js): Fetches quotes from the Quotable API

## Run Locally

**Prerequisites:** Node.js (v18 or higher)

### Option 1: Run Both Frontend & Backend

**Step 1: Start the Backend Server**
```bash
cd server
npm install
npm run dev
```
The backend will run on `http://localhost:3001`

**Step 2: Start the Frontend (in a new terminal)**
```bash
# From the root directory
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`

### Option 2: Frontend Only (with Gemini API)

If you prefer to use the original Gemini API instead:

1. Rename `services/geminiService.ts` back in `App.tsx`
2. Set `GEMINI_API_KEY` in `.env.local`
3. Run: `npm run dev`

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Backend API URL (for Quotable integration)
VITE_API_URL=http://localhost:3001

# OR use Gemini API (if not using backend)
# GEMINI_API_KEY=your_api_key_here
```

## API Documentation

See [server/README.md](server/README.md) for detailed backend API documentation.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
- **API**: [Quotable API](https://github.com/lukePeavey/quotable)
- **Fonts**: Playfair Display, Inter, Courier Prime

## Credits

- Quotes provided by [Quotable API](https://github.com/lukePeavey/quotable)
- Original design concept from AI Studio

