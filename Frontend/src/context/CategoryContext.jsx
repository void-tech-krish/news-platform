import React, { createContext, useState, useContext, useEffect } from 'react';

const CategoryContext = createContext();

export const useCategory = () => useContext(CategoryContext);

const INITIAL_VISIBLE_CATEGORIES = ['Technology', 'Business', 'Sports', 'Entertainment', 'Health'];
const INITIAL_MORE_CATEGORIES = ['Science', 'Politics', 'World', 'Lifestyle', 'Finance', 'Automotive', 'Education', 'Travel', 'Gaming', 'Food'];

export const CategoryProvider = ({ children }) => {
  const [visibleCategories, setVisibleCategories] = useState(INITIAL_VISIBLE_CATEGORIES);
  const [moreCategories, setMoreCategories] = useState(INITIAL_MORE_CATEGORIES);

  // Function to dynamically add a new category if it doesn't exist
  const addCategory = (category) => {
    const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
    
    setMoreCategories((prev) => {
      if (!visibleCategories.includes(formattedCategory) && !prev.includes(formattedCategory)) {
        return [...prev, formattedCategory];
      }
      return prev;
    });
  };

  const addCategories = (categoriesList) => {
    setMoreCategories((prev) => {
      const uniqueIncoming = [...new Set(categoriesList.map(c => c.charAt(0).toUpperCase() + c.slice(1).toLowerCase()))];
      const newCategories = uniqueIncoming.filter(c => !visibleCategories.includes(c) && !prev.includes(c));
      
      if (newCategories.length > 0) {
        return [...prev, ...newCategories];
      }
      return prev;
    });
  };

  const value = {
    visibleCategories,
    moreCategories,
    allCategories: [...visibleCategories, ...moreCategories],
    addCategory,
    addCategories
  };

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
};
