require('dotenv').config();
const mongoose = require('mongoose');
const { fetchExternalNews } = require('./service/fetchExternalNews');

async function testFetch() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB.");
        console.log("Fetching external news...");
        const count = await fetchExternalNews();
        console.log(`Successfully fetched and added ${count} new articles.`);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

testFetch();
