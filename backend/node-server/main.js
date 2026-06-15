const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/connectDB');
const articleController = require('./controller/articleController');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const router = express.Router();

const { verifyAdmin } = require('./middleware/authMiddleware');

router.get('/', articleController.getArticles);
router.get('/pending', verifyAdmin, articleController.getPendingArticles);
router.post('/fetch-external', verifyAdmin, articleController.triggerFetchExternalNews);
router.post('/:id/verify', verifyAdmin, articleController.verifyArticleAuthenticityController);
router.put('/:id/approve', verifyAdmin, articleController.approveArticle);
router.put('/:id/reject', verifyAdmin, articleController.rejectArticle);
router.post('/', verifyAdmin, articleController.createArticle);
router.get('/:id', articleController.getArticleById);
router.put('/:id', verifyAdmin, articleController.updateArticle);
router.delete('/:id', verifyAdmin, articleController.deleteArticle);

// Controllers
const categoryController = require('./controller/categoryController');
const newsController = require('./controller/newsController');
const embeddingController = require('./controller/embeddingController');
const activityController = require('./controller/activityController');

// Mount routers
app.use('/articles', router);

// Categories
const categoryRouter = express.Router();
categoryRouter.get('/', categoryController.getCategories);
categoryRouter.post('/', verifyAdmin, categoryController.createCategory);
app.use('/categories', categoryRouter);

// News
const newsRouter = express.Router();
newsRouter.get('/', newsController.getNews);
newsRouter.post('/', verifyAdmin, newsController.createNews);
app.use('/news', newsRouter);

// Embeddings
const embeddingRouter = express.Router();
embeddingRouter.get('/', embeddingController.getEmbeddings);
embeddingRouter.post('/', verifyAdmin, embeddingController.createEmbedding);
app.use('/embeddings', embeddingRouter);

// Activities
const activityRouter = express.Router();
activityRouter.get('/', activityController.getActivities);
activityRouter.post('/', verifyAdmin, activityController.createActivity);
app.use('/activities', activityRouter);

app.get('/', (req, res) => {
    res.json({ message: 'Node.js Article Service Running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
