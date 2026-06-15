const activityService = require('../service/activityService');

const getActivities = async (req, res) => {
    try {
        const activities = await activityService.getActivities();
        res.status(200).json(activities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createActivity = async (req, res) => {
    try {
        // Automatically inject userId if available from verifyAdmin middleware
        if (req.user && req.user.username) {
            req.body.userId = req.user.username;
        }
        const newActivity = await activityService.createActivity(req.body);
        res.status(201).json(newActivity);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getActivities,
    createActivity
};
