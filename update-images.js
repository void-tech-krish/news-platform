const fs = require('fs');

const apiPath = './Frontend/src/services/api.js';
let content = fs.readFileSync(apiPath, 'utf-8');

// We will use a regex to replace the imageUrl lines.
// Each mock object has an id, title, and imageUrl. We need to parse them out.
// But wait, since it's just a JS file exporting an array, we can import it, modify it, and rewrite it.

const { mockNews } = require('./Frontend/src/services/api.js');

const updatedNews = mockNews.map(article => {
  const titlePart = article.title.split(':')[0]; // e.g. "Quantum Computing Update"
  const keywords = titlePart.split(' ').map(w => w.toLowerCase().replace(/[^a-z0-9]/g, '')).filter(w => w.length > 2).slice(0, 2);
  
  const keywordStr = keywords.join(',');
  const newImageUrl = `https://loremflickr.com/800/500/${keywordStr || article.category.toLowerCase()}?lock=${article.id}`;
  
  return {
    ...article,
    imageUrl: newImageUrl
  };
});

// Now we need to write it back.
const fileContent = `export const mockNews = ${JSON.stringify(updatedNews, null, 2)};\n`;

fs.writeFileSync(apiPath, fileContent, 'utf-8');
console.log('Updated api.js with new image URLs');
