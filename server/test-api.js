// Test script for the Lumina Quotes Backend API
// Run with: node test-api.js

const BASE_URL = 'http://localhost:3001';

async function testAPI() {
    console.log('🧪 Testing Lumina Quotes Backend API\n');

    // Test 1: Health Check
    console.log('1️⃣ Testing Health Check...');
    try {
        const response = await fetch(`${BASE_URL}/api/health`);
        const data = await response.json();
        console.log('✅ Health Check:', data);
    } catch (error) {
        console.error('❌ Health Check Failed:', error.message);
    }

    console.log('\n---\n');

    // Test 2: Get Niches
    console.log('2️⃣ Testing Get Niches...');
    try {
        const response = await fetch(`${BASE_URL}/api/niches`);
        const data = await response.json();
        console.log('✅ Available Niches:', data.niches);
    } catch (error) {
        console.error('❌ Get Niches Failed:', error.message);
    }

    console.log('\n---\n');

    // Test 3: Get Quote by Niche
    const niches = ['Inspirational', 'Stoic', 'Philosophical', 'Funny', 'Modern'];

    for (const niche of niches) {
        console.log(`3️⃣ Testing ${niche} Quote...`);
        try {
            const response = await fetch(`${BASE_URL}/api/quote/${niche}`);
            const quote = await response.json();
            console.log(`✅ ${niche}:`);
            console.log(`   "${quote.text}"`);
            console.log(`   - ${quote.author} (${quote.year})`);
            console.log(`   Context: ${quote.context}\n`);
        } catch (error) {
            console.error(`❌ ${niche} Quote Failed:`, error.message);
        }
    }

    console.log('---\n');

    // Test 4: Random Quote
    console.log('4️⃣ Testing Random Quote...');
    try {
        const response = await fetch(`${BASE_URL}/api/quote/random`);
        const quote = await response.json();
        console.log('✅ Random Quote:');
        console.log(`   "${quote.text}"`);
        console.log(`   - ${quote.author} (${quote.year})`);
    } catch (error) {
        console.error('❌ Random Quote Failed:', error.message);
    }

    console.log('\n🎉 API Testing Complete!');
}

testAPI();
