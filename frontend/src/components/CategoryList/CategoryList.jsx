import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../../utils/api';
import styles from './CategoryList.module.css';

export const CategoryList = () => {
  const { items: categories, loading } = useSelector((state) => state.categories);
  
  if (loading) {
    return <div className={styles.loading}>Загрузка категорий...</div>;
  }
  
  return (
    <div className={styles.categoryList}>
      {categories.map((category) => {
        const imageUrl = getImageUrl(category.image);
        
        return (
          <Link
            key={category.id}
            to={`/category/${category.id}`}
            className={styles.categoryCard}
          >
            <div className={styles.categoryImage}>
              {imageUrl ? (
                <img src={imageUrl} alt={category.title} />
              ) : (
                <div className={styles.categoryIcon}>🌱</div>
              )}
            </div>
            <h3 className={styles.categoryTitle}>{category.title}</h3>
          </Link>
        );
      })}
    </div>
  );
};