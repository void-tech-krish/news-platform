const Category = require('../model/Category');

const getAllCategories = async () => {
    return await Category.find();
};

const createCategory = async (categoryData) => {
    const newCategory = new Category(categoryData);
    return await newCategory.save();
};

module.exports = {
    getAllCategories,
    createCategory
};
