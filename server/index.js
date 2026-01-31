import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Map our niches to Quotable API tags
const NICHE_TO_TAGS = {
  'Inspirational': ['inspirational', 'success', 'motivational'],
  'Stoic': ['wisdom', 'philosophy', 'stoicism'],
  'Philosophical': ['philosophy', 'wisdom', 'life'],
  'Funny': ['humorous', 'humor'],
  'Modern': ['technology', 'science', 'business']
};

// Fallback quotes for categories that might not have results
const FALLBACK_QUOTES = {
  'Funny': {
    text: "I'm writing a book. I've got the page numbers done.",
    author: "Steven Wright",
    year: "c. 1980s",
    context: "A classic example of Wright's deadpan, absurdist humor.",
    niche: "Funny"
  },
  'Modern': {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
    year: "1971",
    context: "Said during his work on personal computing at Xerox PARC.",
    niche: "Modern"
  }
};

/**
 * Fetch a random quote from Quotable API
 * API Documentation: https://github.com/lukePeavey/quotable
 */
async function fetchQuoteFromAPI(tags) {
  try {
    const tagParam = tags.join('|'); // OR operation for tags
    const url = `https://api.quotable.io/random?tags=${tagParam}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Transform Quotable API response to our Quote format
    return {
      text: data.content,
      author: data.author,
      year: data.dateAdded ? new Date(data.dateAdded).getFullYear().toString() : "Unknown",
      context: data.tags ? `Tagged as: ${data.tags.join(', ')}` : "A timeless piece of wisdom.",
      niche: data.tags?.[0] || "General"
    };
  } catch (error) {
    console.error('Error fetching from Quotable API:', error);
    throw error;
  }
}

/**
 * GET /api/quote/:niche
 * Fetch a random quote for a specific niche/category
 */
app.get('/api/quote/:niche', async (req, res) => {
  try {
    const { niche } = req.params;
    
    // Validate niche
    const validNiches = ['Inspirational', 'Stoic', 'Philosophical', 'Funny', 'Modern'];
    if (!validNiches.includes(niche)) {
      return res.status(400).json({ 
        error: 'Invalid niche',
        validNiches 
      });
    }

    // Get tags for this niche
    const tags = NICHE_TO_TAGS[niche];
    
    let quote;
    try {
      quote = await fetchQuoteFromAPI(tags);
      quote.niche = niche; // Override with our niche name
    } catch (apiError) {
      // If API fails or no quotes found, use fallback
      console.log(`Using fallback quote for ${niche}`);
      quote = FALLBACK_QUOTES[niche] || {
        text: "The only true wisdom is in knowing you know nothing.",
        author: "Socrates",
        year: "c. 400 BC",
        context: "A fundamental principle of Socratic philosophy.",
        niche: niche
      };
    }

    res.json(quote);
  } catch (error) {
    console.error('Error in /api/quote/:niche:', error);
    res.status(500).json({ 
      error: 'Failed to fetch quote',
      message: error.message 
    });
  }
});

/**
 * GET /api/quote/random
 * Fetch a completely random quote (any category)
 */
app.get('/api/quote/random', async (req, res) => {
  try {
    const response = await fetch('https://api.quotable.io/random');
    
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    const quote = {
      text: data.content,
      author: data.author,
      year: data.dateAdded ? new Date(data.dateAdded).getFullYear().toString() : "Unknown",
      context: data.tags ? `Tagged as: ${data.tags.join(', ')}` : "A timeless piece of wisdom.",
      niche: "Random"
    };

    res.json(quote);
  } catch (error) {
    console.error('Error in /api/quote/random:', error);
    res.status(500).json({ 
      error: 'Failed to fetch random quote',
      message: error.message 
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Lumina Quotes Backend'
  });
});

/**
 * GET /api/niches
 * Get all available niches/categories
 */
app.get('/api/niches', (req, res) => {
  res.json({
    niches: Object.keys(NICHE_TO_TAGS),
    mapping: NICHE_TO_TAGS
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌟 Lumina Quotes Backend running on http://localhost:${PORT}`);
  console.log(`📚 Available endpoints:`);
  console.log(`   - GET /api/quote/:niche (Inspirational, Stoic, Philosophical, Funny, Modern)`);
  console.log(`   - GET /api/quote/random`);
  console.log(`   - GET /api/niches`);
  console.log(`   - GET /api/health`);
});
