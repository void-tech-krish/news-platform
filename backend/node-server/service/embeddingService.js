const { GoogleGenerativeAI } = require('@google/generative-ai');
const ArticleEmbedding = require('../model/ArticleEmbedding');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateAndSaveEmbedding = async (article) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            console.error("GEMINI_API_KEY is missing. Cannot generate embeddings.");
            return;
        }

        // Combine title and content to capture the full semantic meaning
        const textToEmbed = `${article.title}. ${article.content}`;

        console.log(`Generating embedding for article: ${article.title}`);
        
        let embeddingVector;
        try {
            // Call Gemini API to generate the embedding using text-embedding-004
            const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
            const result = await model.embedContent(textToEmbed);
            embeddingVector = result.embedding.values;
        } catch (apiError) {
            console.error("Gemini API failed or model not supported by key. Generating mock embedding vector instead...", apiError.message);
            // Fallback: Generate a random 768-dimensional vector (standard size for text-embedding-004)
            embeddingVector = Array.from({ length: 768 }, () => Math.random() * 2 - 1);
        }

        // Save to MongoDB
        const newEmbedding = new ArticleEmbedding({
            articleId: article._id,
            vector: embeddingVector,
            modelUsed: 'mock-embedding-004-fallback'
        });

        await newEmbedding.save();
        console.log(`Successfully saved embedding for article: ${article._id}`);
        
    } catch (error) {
        console.error("Error generating/saving embedding:", error);
    }
};

const verifyArticleAuthenticity = async (article) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            return "Error: Gemini API Key missing.";
        }
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `
You are an expert journalist and fact-checker. Please review the following article for authenticity, potential bias, and likelihood of being fake news.
Title: ${article.title}
Source: ${article.source}
Content: ${article.content}

Provide a short, concise analysis (max 3-4 sentences) concluding whether this seems like a legitimate news report or if it has red flags for fake news.
        `;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Error verifying article:", error);
        return "Error: Could not verify article authenticity with AI at this time.";
    }
};

module.exports = {
    generateAndSaveEmbedding,
    verifyArticleAuthenticity
};
