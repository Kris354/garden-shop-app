import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCategories } from '../../store/categoriesSlice';
import { CategoryCard } from '../CategoryCard';
import styles from './CategorySection.module.css';

export const CategorySection = () => {
  const dispatch = useDispatch();
  const { items: categories, loading, error } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Фильтруем категории - берем только нужные 4
  const filteredCategories = categories.filter(cat => 
    [1, 2, 3, 5].includes(cat.id)
  );

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Categories</h2>
          <Link to="/categories" className={styles.allButton}>
            All categories
          </Link>
        </div>
        
        {loading ? (
          <div className={styles.loading}>Loading categories...</div>
        ) : error ? (
          <div className={styles.error}>Error: {error}</div>
        ) : (
          <div className={styles.categoriesGrid}>
            {filteredCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};