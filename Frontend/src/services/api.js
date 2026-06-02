export const mockNews = [
  {
    id: 1,
    title: "The Future of AI: How Machine Learning is Changing Everyday Life",
    description: "Artificial intelligence continues to evolve at a breakneck pace, seamlessly integrating into our daily routines. From smart homes to personalized healthcare, the implications are vast and profound.",
    category: "Technology",
    author: "Jane Doe",
    date: "2023-10-25T10:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800&h=500",
    isTrending: true,
    isBreaking: true
  },
  {
    id: 2,
    title: "Global Markets Rally as Tech Stocks Surge",
    description: "Major indices hit record highs today, driven by a spectacular earnings season from tech giants. Investors remain optimistic despite inflation concerns.",
    category: "Business",
    author: "John Smith",
    date: "2023-10-24T14:30:00Z",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800&h=500",
    isTrending: true,
    isBreaking: false
  },
  {
    id: 3,
    title: "New Breakthrough in Quantum Computing Announced",
    description: "Researchers have achieved a new milestone in quantum supremacy, performing a calculation in seconds that would take traditional supercomputers thousands of years.",
    category: "Science",
    author: "Alice Johnson",
    date: "2023-10-23T09:15:00Z",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800&h=500",
    isTrending: false,
    isBreaking: false
  },
  {
    id: 4,
    title: "Championship Finals: A Historic Victory",
    description: "In an unprecedented turn of events, the underdog team clinched the championship title in the final seconds of the game.",
    category: "Sports",
    author: "Michael Brown",
    date: "2023-10-25T20:45:00Z",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800&h=500",
    isTrending: true,
    isBreaking: true
  },
  {
    id: 5,
    title: "Top 10 Superfoods to Boost Your Immune System",
    description: "Nutrition experts share their top recommendations for maintaining a healthy immune system during the cold and flu season.",
    category: "Health",
    author: "Emily Davis",
    date: "2023-10-22T08:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800&h=500",
    isTrending: false,
    isBreaking: false
  },
  {
    id: 6,
    title: "Award-Winning Director Releases Highly Anticipated Thriller",
    description: "The latest cinematic masterpiece has hit the theaters, receiving rave reviews from critics and audiences alike.",
    category: "Entertainment",
    author: "Chris Wilson",
    date: "2023-10-24T18:20:00Z",
    imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800&h=500",
    isTrending: false,
    isBreaking: false
  }
];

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
