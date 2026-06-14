const fs = require('fs');

const categories = {
  Technology: ['AI', 'Cybersecurity', 'Smartphone', 'Quantum', 'Cloud', 'Robotics'],
  Business: ['Market', 'Startup', 'Stocks', 'Economy', 'Merger', 'Investment'],
  Sports: ['Football', 'Basketball', 'Tennis', 'Olympics', 'Athlete', 'Championship'],
  Entertainment: ['Movie', 'Music', 'Celebrity', 'Award', 'Concert', 'Theater'],
  Health: ['Diet', 'Fitness', 'Vaccine', 'Mental', 'Wellness', 'Medicine'],
  Science: ['Space', 'Physics', 'Biology', 'Fossil', 'Genetics', 'Astronomy'],
  Politics: ['Election', 'Policy', 'Debate', 'Diplomacy', 'Senate', 'Law'],
  World: ['Global', 'Climate', 'Treaty', 'Summit', 'International', 'UN'],
  Lifestyle: ['Home', 'Fashion', 'Travel', 'Decor', 'Minimalism', 'Trends'],
  Finance: ['Crypto', 'Banking', 'Tax', 'Wealth', 'Trading', 'Interest'],
  Automotive: ['EV', 'Autonomous', 'Ferrari', 'Tesla', 'Racing', 'Engine'],
  Education: ['School', 'University', 'Student', 'Learning', 'Degree', 'Teacher'],
  Travel: ['Flight', 'Hotel', 'Tourism', 'Beach', 'Vacation', 'Resort'],
  Gaming: ['Esports', 'Console', 'RPG', 'Multiplayer', 'Nintendo', 'Playstation'],
  Food: ['Recipe', 'Restaurant', 'Chef', 'Baking', 'Vegan', 'Culinary']
};

const titleTemplates = [
  "New Breakthrough in {topic} Announced",
  "The Future of {topic}: What You Need to Know",
  "How {topic} is Changing the World",
  "Top 10 Trends in {topic} This Year",
  "{topic} Experts Share Their Insights",
  "Why Everyone is Talking About {topic}",
  "The Impact of {topic} on Daily Life",
  "Understanding the {topic} Revolution",
  "A Closer Look at {topic} Innovations",
  "{topic} Developments You Shouldn't Miss",
  "The Essential Guide to {topic}",
  "What the Latest {topic} Data Means"
];

let mockNews = [];
let id = 1;

for (const [category, topics] of Object.entries(categories)) {
  const numArticles = 10 + Math.floor(Math.random() * 3); // 10 to 12
  for (let i = 0; i < numArticles; i++) {
    const topic = topics[i % topics.length];
    const template = titleTemplates[i % titleTemplates.length];
    const title = template.replace(/{topic}/g, topic);
    const keyword = topic.toLowerCase();
    
    mockNews.push({
      id: id,
      title: title,
      description: `This is an in-depth mock article providing the latest comprehensive updates and analysis about ${topic} in the world of ${category}. Stay tuned for more details as the situation develops.`,
      category: category,
      author: `Author ${id}`,
      date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString(),
      imageUrl: `https://loremflickr.com/800/500/${keyword}?lock=${id}`,
      isTrending: Math.random() > 0.8,
      isBreaking: Math.random() > 0.85
    });
    id++;
  }
}

const apiContent = `export const mockNews = ${JSON.stringify(mockNews, null, 2)};

// Helper to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchAllNews = async () => {
  await delay(800);
  return mockNews;
};

export const fetchNewsByCategory = async (category) => {
  await delay(800);
  return mockNews.filter(n => n.category.toLowerCase() === category.toLowerCase());
};

export const fetchNewsById = async (id) => {
  await delay(500);
  return mockNews.find(n => n.id === parseInt(id));
};

export const fetchTrendingNews = async () => {
  await delay(600);
  return mockNews.filter(n => n.isTrending);
};

export const fetchBreakingNews = async () => {
  await delay(600);
  return mockNews.filter(n => n.isBreaking);
};

export const searchNews = async (query) => {
  await delay(500);
  const lowerQuery = query.toLowerCase();
  return mockNews.filter(n => 
    n.title.toLowerCase().includes(lowerQuery) || 
    n.description.toLowerCase().includes(lowerQuery) ||
    n.category.toLowerCase().includes(lowerQuery)
  );
};
`;

fs.writeFileSync('./Frontend/src/services/api.js', apiContent, 'utf-8');
console.log('Successfully generated ' + mockNews.length + ' articles.');
