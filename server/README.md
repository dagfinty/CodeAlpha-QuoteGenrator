# Lumina Quotes Backend

A simple Express.js backend that fetches quotes from the free [Quotable API](https://github.com/lukePeavey/quotable) and serves them to the Lumina Quotes frontend.

## Features

- 🆓 **Free API**: Uses Quotable API (no authentication required)
- 🎯 **Category Mapping**: Maps frontend niches to appropriate quote tags
- 🔄 **Fallback System**: Provides fallback quotes when API fails
- 🚀 **Simple & Fast**: Lightweight Express server with CORS support

## Installation

```bash
cd server
npm install
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3001` by default.

## API Endpoints

### Get Quote by Niche
```
GET /api/quote/:niche
```

Fetch a random quote for a specific category.

**Parameters:**
- `niche` (path): One of: `Inspirational`, `Stoic`, `Philosophical`, `Funny`, `Modern`

**Example:**
```bash
curl http://localhost:3001/api/quote/Inspirational
```

**Response:**
```json
{
  "text": "The only way to do great work is to love what you do.",
  "author": "Steve Jobs",
  "year": "2005",
  "context": "Tagged as: inspirational, success",
  "niche": "Inspirational"
}
```

### Get Random Quote
```
GET /api/quote/random
```

Fetch a completely random quote from any category.

**Example:**
```bash
curl http://localhost:3001/api/quote/random
```

### Get Available Niches
```
GET /api/niches
```

Returns all available niches and their tag mappings.

### Health Check
```
GET /api/health
```

Check if the server is running.

## Category Mapping

The backend maps frontend niches to Quotable API tags:

| Frontend Niche | API Tags |
|---------------|----------|
| Inspirational | inspirational, success, motivational |
| Stoic | wisdom, philosophy, stoicism |
| Philosophical | philosophy, wisdom, life |
| Funny | humorous, humor |
| Modern | technology, science, business |

## Environment Variables

- `PORT`: Server port (default: 3001)

## Integration with Frontend

Update your frontend `.env.local`:
```
VITE_API_URL=http://localhost:3001
```

The frontend will automatically use the backend instead of the Gemini API.

## Credits

- Quotes provided by [Quotable API](https://github.com/lukePeavey/quotable)
- Built for the Lumina Quotes application
