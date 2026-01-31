# Lumina Quotes Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     USER'S BROWSER                          │
│                                                             │
│  ┌───────────────────────────────────────────────────┐    │
│  │         Lumina Quotes Frontend                    │    │
│  │         (React + Vite + TypeScript)               │    │
│  │                                                   │    │
│  │  Components:                                      │    │
│  │  • App.tsx (Main)                                 │    │
│  │  • QuoteCard.tsx (Display)                        │    │
│  │  • FeelingSelector.tsx (Filters)                  │    │
│  │                                                   │    │
│  │  Services:                                        │    │
│  │  • quotableService.ts                             │    │
│  └───────────────────────────────────────────────────┘    │
│                          │                                  │
│                          │ HTTP Requests                    │
│                          ▼                                  │
└─────────────────────────────────────────────────────────────┘
                           │
                           │ http://localhost:3001/api/quote/:niche
                           │
┌─────────────────────────────────────────────────────────────┐
│              Backend Server (Express.js)                    │
│              Port: 3001                                     │
│                                                             │
│  Endpoints:                                                 │
│  • GET /api/quote/:niche                                    │
│  • GET /api/quote/random                                    │
│  • GET /api/niches                                          │
│  • GET /api/health                                          │
│                                                             │
│  Niche Mapping:                                             │
│  Inspirational → inspirational, success, motivational       │
│  Stoic → wisdom, philosophy, stoicism                       │
│  Philosophical → philosophy, wisdom, life                   │
│  Funny → humorous, humor                                    │
│  Modern → technology, science, business                     │
└─────────────────────────────────────────────────────────────┘
                           │
                           │ HTTPS Requests
                           ▼
┌─────────────────────────────────────────────────────────────┐
│           Quotable API (External Service)                   │
│           https://api.quotable.io                           │
│                                                             │
│  • Free & Open Source                                       │
│  • No Authentication Required                               │
│  • 180 requests/min rate limit                              │
│  • Returns: content, author, tags, dateAdded                │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

1. **User Interaction**
   - User selects a niche (e.g., "Inspirational")
   - FeelingSelector component triggers `handleNicheChange()`

2. **Frontend Request**
   - `quotableService.ts` sends GET request to backend
   - URL: `http://localhost:3001/api/quote/Inspirational`

3. **Backend Processing**
   - Express server receives request
   - Maps niche to appropriate tags
   - Fetches quote from Quotable API
   - Transforms response to match frontend Quote interface

4. **Response**
   - Backend returns formatted quote:
     ```json
     {
       "text": "Quote text here",
       "author": "Author Name",
       "year": "2020",
       "context": "Brief context",
       "niche": "Inspirational"
     }
     ```

5. **Display**
   - QuoteCard component receives quote
   - Renders with beautiful animations and styling

## Technology Stack

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite 6
- **Language**: TypeScript 5.8
- **Styling**: Tailwind CSS (CDN)
- **Fonts**: Google Fonts (Playfair Display, Inter, Courier Prime)
- **Icons**: Font Awesome 6.4

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 4.18
- **Middleware**: CORS 2.8
- **Module System**: ES Modules

### External APIs
- **Quotable API**: Free quotes database
- **Rate Limit**: 180 requests/minute per IP
- **Authentication**: None required

## File Structure

```
lumina-quotes/
├── server/                    # Backend server
│   ├── index.js              # Express server
│   ├── package.json          # Backend dependencies
│   ├── test-api.js           # API test script
│   └── README.md             # Backend documentation
│
├── services/                  # Frontend services
│   ├── quotableService.ts    # New: Quotable API client
│   └── geminiService.ts      # Old: Gemini API client
│
├── components/                # React components
│   ├── QuoteCard.tsx         # Quote display card
│   └── FeelingSelector.tsx   # Niche filter selector
│
├── App.tsx                    # Main React component
├── types.ts                   # TypeScript interfaces
├── index.html                 # HTML entry point
├── index.tsx                  # React entry point
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Frontend dependencies
├── .env.local                # Environment variables
├── start.bat                 # Quick start script (Windows)
└── README.md                 # Main documentation
```

## Environment Variables

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:3001
```

### Backend
```env
PORT=3001  # Optional, defaults to 3001
```

## Development Workflow

1. **Start Backend**: `cd server && npm run dev`
2. **Start Frontend**: `npm run dev`
3. **Or use quick start**: `start.bat` (Windows)

## Production Considerations

- **CORS**: Configure allowed origins in production
- **Rate Limiting**: Implement request throttling
- **Caching**: Cache quotes to reduce API calls
- **Error Handling**: Add retry logic for API failures
- **Environment**: Use production API URL
- **Build**: Run `npm run build` for optimized frontend
