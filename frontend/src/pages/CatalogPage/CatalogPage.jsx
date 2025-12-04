import React from 'react';
import { Link } from 'react-router-dom';
import { ContactsSection } from '../../components/ContactsSection';
import styles from './CatalogPage.module.css';

const categories = [
  {
    id: 1,
    name: 'Fertilizer',
    imageUrl: 'http://localhost:3333/category_img/1.jpeg'
  },
  {
    id: 2,
    name: 'Protective products and septic tanks',
    imageUrl: 'http://localhost:3333/category_img/2.jpeg'
  },
  {
    id: 3,
    name: 'Planting material',
    imageUrl: 'http://localhost:3333/category_img/3.jpeg'
  },
  {
    id: 4,
    name: 'Tools and equipment',
    imageUrl: 'http://localhost:3333/category_img/5.jpeg'
  },
  {
    id: 5,
    name: 'Pots and planters',
    imageUrl: 'http://localhost:3333/product_img/9.jpeg'
  }
];

export const CatalogPage = () => {
  return (
    <>
      <div className={styles.catalogPage}>
        <h1 className={styles.title}>Categories</h1>
        
        <div className={styles.categoriesGrid}>
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={`/category/${category.id}`}
              className={styles.categoryCard}
            >
              <div className={styles.imageWrapper}>
                <img 
                  src={category.imageUrl} 
                  alt={category.name}
                  className={styles.categoryImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/137913/ffffff?text=Category';
                  }}
                />
              </div>
              <h3 className={styles.categoryName}>{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>
      
      <ContactsSection />
    </>
  );
};