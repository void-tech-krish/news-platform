const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://admin:admin@cluster0.uthl4jy.mongodb.net/newsdb?appName=Cluster0').then(async () => {
    const Article = require('./model/Article');
    const counts = await Article.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    console.log('Status counts:', counts);
    mongoose.disconnect();
});
