import React, { useState } from 'react';
import { ContactsSection } from '../../components/ContactsSection';
import styles from './ProductsPage.module.css';

const allProducts = [
  { id: 1, name: 'Decorative forget brid...', price: 199, imageUrl: 'http://localhost:3333/category_img/1.jpeg' },
  { id: 2, name: 'Flower basket', price: 26, imageUrl: 'http://localhost:3333/category_img/2.jpeg' },
  { id: 3, name: 'Aquarium lock', price: 9, imageUrl: 'http://localhost:3333/category_img/3.jpeg' },
  { id: 4, name: 'Secateurs', price: 155, imageUrl: 'http://localhost:3333/category_img/5.jpeg' },
  { id: 5, name: 'Garden gloves', price: 45, imageUrl: 'http://localhost:3333/category_img/5.jpeg' },
  { id: 6, name: 'Watering can', price: 32, imageUrl: 'http://localhost:3333/category_img/1.jpeg' },
  { id: 7, name: 'Plant pots set', price: 78, imageUrl: 'http://localhost:3333/category_img/2.jpeg' },
  { id: 8, name: 'Garden shovel', price: 67, imageUrl: 'http://localhost:3333/category_img/3.jpeg' },
  { id: 9, name: 'Fertilizer', price: 34, imageUrl: 'http://localhost:3333/category_img/1.jpeg' },
  { id: 10, name: 'Planting material', price: 89, imageUrl: 'http://localhost:3333/category_img/3.jpeg' },
  { id: 11, name: 'Protective products', price: 120, imageUrl: 'http://localhost:3333/category_img/2.jpeg' },
  { id: 12, name: 'Garden tools', price: 210, imageUrl: 'http://localhost:3333/category_img/5.jpeg' }
];

export const ProductsPage = () => {
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [showDiscounted, setShowDiscounted] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  return (
    <>
      <div className={styles.productsPage}>
        <h1 className={styles.title}>All products</h1>
        
        <div className={styles.filtersPanel}>
          <div className={styles.filterGroup}>
            <div className={styles.filterLabel}>Price</div>
            <div className={styles.priceInputs}>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  placeholder="from"
                  value={priceFrom}
                  onChange={(e) => setPriceFrom(e.target.value)}
                  className={styles.priceInput}
                />
              </div>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  placeholder="to"
                  value={priceTo}
                  onChange={(e) => setPriceTo(e.target.value)}
                  className={styles.priceInput}
                />
              </div>
            </div>
          </div>
          
          <div className={styles.filterGroup}>
            <div className={styles.filterLabel}>Discounted items</div>
            <div className={styles.checkboxWrapper}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={showDiscounted}
                  onChange={(e) => setShowDiscounted(e.target.checked)}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxCustom}></span>
              </label>
            </div>
          </div>
          
          <div className={styles.filterGroup}>
            <div className={styles.filterLabel}>Sorted</div>
            <div className={styles.selectWrapper}>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="default">by default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Name: A to Z</option>
                <option value="name_desc">Name: Z to A</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className={styles.productsGrid}>
          {allProducts.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/137913/ffffff?text=Product';
                  }}
                />
              </div>
              
              <h3 className={styles.productName}>{product.name}</h3>
              
              <div className={styles.prices}>
                <span className={styles.currentPrice}>${product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <ContactsSection />
    </>
  );
};