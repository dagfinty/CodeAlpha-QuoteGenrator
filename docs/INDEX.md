# 📚 Lumina Quotes - Complete Documentation Index

Welcome to the Lumina Quotes documentation! This index will help you find everything you need.

## 🚀 Quick Start

**New to Lumina Quotes?** Start here:
1. Read the main [README.md](../README.md)
2. View the [Visual Demos](README.md)
3. Follow the [User Guide](../USER_GUIDE.md)

## 📖 Documentation Files

### Main Documentation
| Document | Description | Location |
|----------|-------------|----------|
| **Main README** | Project overview, installation, quick start | [README.md](../README.md) |
| **User Guide** | Complete feature guide and usage instructions | [USER_GUIDE.md](../USER_GUIDE.md) |
| **Architecture** | System design, data flow, tech stack | [ARCHITECTURE.md](../ARCHITECTURE.md) |
| **Visual Demos** | Screenshot demonstrations of all features | [docs/README.md](README.md) |

### Backend Documentation
| Document | Description | Location |
|----------|-------------|----------|
| **Backend README** | API endpoints, installation, usage | [server/README.md](../server/README.md) |
| **API Test Script** | Test all backend endpoints | [server/test-api.js](../server/test-api.js) |

## 🖼️ Visual Resources

### Demo Images (in `docs/images/`)
1. **[01-app-overview.png](images/01-app-overview.png)**
   - Main interface layout
   - Default Inspirational category
   - Complete UI showcase

2. **[02-category-selection.png](images/02-category-selection.png)**
   - Stoic category selected
   - Category switching demo
   - Active state visualization

3. **[03-loading-state.png](images/03-loading-state.png)**
   - Loading animation
   - Spinner and compass
   - User feedback states

4. **[04-hover-tilt-effect.png](images/04-hover-tilt-effect.png)**
   - 3D tilt comparison
   - Interactive hover demo
   - Before/after split screen

5. **[05-feature-showcase.png](images/05-feature-showcase.png)**
   - Complete feature infographic
   - All 5 main features
   - Quick reference guide

## 🎯 Documentation by Task

### I want to...

#### Run the App
→ See [README.md - Run Locally](../README.md#run-locally)

#### Understand the Features
→ See [USER_GUIDE.md](../USER_GUIDE.md)

#### Learn the Architecture
→ See [ARCHITECTURE.md](../ARCHITECTURE.md)

#### Use the Backend API
→ See [server/README.md](../server/README.md)

#### See Visual Examples
→ See [Visual Demos](README.md)

#### Test the API
→ Run `node server/test-api.js`

#### Deploy the App
→ See [README.md - Environment Variables](../README.md#environment-variables)

## 🎨 Feature Documentation

### Category Filters
- **Docs**: [USER_GUIDE.md - Category Filters](../USER_GUIDE.md#1-category-filters-left-sidebar)
- **Visual**: [02-category-selection.png](images/02-category-selection.png)
- **Backend**: [server/README.md - Category Mapping](../server/README.md#category-mapping)

### 3D Tilt Effect
- **Docs**: [USER_GUIDE.md - 3D Tilt Effect](../USER_GUIDE.md#3-3d-tilt-effect-interactive-hover)
- **Visual**: [04-hover-tilt-effect.png](images/04-hover-tilt-effect.png)
- **Code**: `components/QuoteCard.tsx` (lines 13-20, 36-46)

### Loading States
- **Docs**: [USER_GUIDE.md - Loading States](../USER_GUIDE.md#5-loading-states)
- **Visual**: [03-loading-state.png](images/03-loading-state.png)
- **Code**: `App.tsx` (line 10), `QuoteCard.tsx` (lines 22-30)

### Refresh Button
- **Docs**: [USER_GUIDE.md - Refresh Button](../USER_GUIDE.md#4-refresh-button-wax-seal)
- **Visual**: [05-feature-showcase.png](images/05-feature-showcase.png)
- **Code**: `App.tsx` (lines 74-89)

### Quote Card Design
- **Docs**: [USER_GUIDE.md - Interactive Quote Card](../USER_GUIDE.md#2-interactive-quote-card-center)
- **Visual**: [01-app-overview.png](images/01-app-overview.png)
- **Code**: `components/QuoteCard.tsx`, `index.html` (SVG filters)

## 🔧 Technical Documentation

### Frontend
- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS (CDN)
- **Main Files**: 
  - `App.tsx` - Main component
  - `components/QuoteCard.tsx` - Quote display
  - `components/FeelingSelector.tsx` - Category filters
  - `services/quotableService.ts` - API client

### Backend
- **Framework**: Express.js
- **API**: Quotable API (free)
- **Port**: 3001
- **Main File**: `server/index.js`
- **Endpoints**: 
  - `GET /api/quote/:niche`
  - `GET /api/quote/random`
  - `GET /api/niches`
  - `GET /api/health`

## 📊 File Structure

```
lumina-quotes/
├── docs/                      # Documentation
│   ├── README.md             # Visual demos guide
│   ├── INDEX.md              # This file
│   └── images/               # Demo screenshots
│       ├── 01-app-overview.png
│       ├── 02-category-selection.png
│       ├── 03-loading-state.png
│       ├── 04-hover-tilt-effect.png
│       └── 05-feature-showcase.png
│
├── server/                    # Backend
│   ├── index.js              # Express server
│   ├── package.json          # Backend deps
│   ├── test-api.js           # API tests
│   └── README.md             # Backend docs
│
├── components/                # React components
│   ├── QuoteCard.tsx
│   └── FeelingSelector.tsx
│
├── services/                  # API services
│   ├── quotableService.ts    # Quotable API
│   └── geminiService.ts      # Gemini API (legacy)
│
├── App.tsx                    # Main app
├── types.ts                   # TypeScript types
├── index.html                 # HTML entry
├── index.tsx                  # React entry
├── vite.config.ts            # Vite config
├── tsconfig.json             # TypeScript config
├── package.json              # Frontend deps
├── .env.local                # Environment vars
├── start.bat                 # Quick start script
├── README.md                 # Main readme
├── USER_GUIDE.md             # User guide
└── ARCHITECTURE.md           # Architecture docs
```

## 🎓 Learning Path

### For End Users
1. [Visual Demos](README.md) - See what the app looks like
2. [User Guide](../USER_GUIDE.md) - Learn how to use it
3. [Main README](../README.md) - Installation and setup

### For Developers
1. [Architecture](../ARCHITECTURE.md) - Understand the system
2. [Backend README](../server/README.md) - API documentation
3. [Main README](../README.md) - Development setup
4. Code files - Explore the implementation

### For Designers
1. [Visual Demos](README.md) - See the design aesthetic
2. [User Guide - Design Elements](../USER_GUIDE.md#-design-elements) - Design system
3. `index.html` - SVG filters and styling
4. `components/` - Component structure

## 🔗 Quick Links

- **Run Backend**: `cd server && npm run dev`
- **Run Frontend**: `npm run dev`
- **Test API**: `node server/test-api.js`
- **Quick Start**: `start.bat` (Windows)
- **Backend URL**: http://localhost:3001
- **Frontend URL**: http://localhost:3000

## 📝 Notes

- All images are in PNG format
- Documentation uses Markdown
- Code examples use TypeScript/JavaScript
- API uses REST architecture
- Design follows Dark Academia aesthetic

## 🆘 Need Help?

1. Check the [User Guide](../USER_GUIDE.md#-troubleshooting)
2. Review [Architecture](../ARCHITECTURE.md)
3. Test the [Backend API](../server/README.md)
4. Verify servers are running

---

**Last Updated**: January 31, 2026  
**Version**: 2.0  
**App**: Lumina Quotes - The Curated Wisdom Archive
