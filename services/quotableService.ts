
import { Quote, Niche } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function fetchRandomQuote(niche: Niche): Promise<Quote> {
    try {
        const response = await fetch(`${API_BASE_URL}/api/quote/${niche}`);

        if (!response.ok) {
            throw new Error(`Failed to fetch quote: ${response.status} ${response.statusText}`);
        }

        const quote = await response.json();
        return quote as Quote;
    } catch (error) {
        console.error("Failed to fetch quote from backend:", error);
        throw new Error("Could not retrieve wisdom from the vault. Please try again.");
    }
}

export async function fetchCompletelyRandomQuote(): Promise<Quote> {
    try {
        const response = await fetch(`${API_BASE_URL}/api/quote/random`);

        if (!response.ok) {
            throw new Error(`Failed to fetch random quote: ${response.status} ${response.statusText}`);
        }

        const quote = await response.json();
        return quote as Quote;
    } catch (error) {
        console.error("Failed to fetch random quote from backend:", error);
        throw new Error("Could not retrieve wisdom from the vault. Please try again.");
    }
}
