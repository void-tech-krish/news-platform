const ReadingActivity = require('../model/ReadingActivity');

const getActivities = async () => {
    return await ReadingActivity.find().populate('articleId', 'title');
};

const createActivity = async (activityData) => {
    const newActivity = new ReadingActivity(activityData);
    return await newActivity.save();
};

module.exports = {
    getActivities,
    createActivity
};
