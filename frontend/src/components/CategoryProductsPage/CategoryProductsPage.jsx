import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import { ContactsSection } from '../../components/ContactsSection';
import styles from './CategoryProductsPage.module.css';

export const CategoryProductsPage = () => {
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [showDiscounted, setShowDiscounted] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  const categoryProducts = [
    {
      id: 1,
      name: 'Professional Secateurs',
      price: 89,
      oldPrice: 120,
      discount: '-25%',
      imageUrl: 'http://localhost:3333/product_img/4.jpeg'
    },
    {
      id: 2,
      name: 'Garden Shovel Pro',
      price: 145,
      oldPrice: 200,
      discount: '-28%',
      imageUrl: 'http://localhost:3333/product_img/8.jpeg'
    },
    {
      id: 3,
      name: 'Heavy Duty Rake',
      price: 67,
      oldPrice: 95,
      discount: '-30%',
      imageUrl: 'http://localhost:3333/product_img/5.jpeg'
    },
    {
      id: 4,
      name: 'Professional Hedge Trimmer',
      price: 210,
      oldPrice: 300,
      discount: null,
      imageUrl: 'http://localhost:3333/product_img/6.jpeg'
    },
    {
      id: 5,
      name: 'Watering Can 10L',
      price: 45,
      oldPrice: 65,
      discount: '-31%',
      imageUrl: 'http://localhost:3333/product_img/7.jpeg'
    },
    {
      id: 6,
      name: 'Garden Hose 50m',
      price: 120,
      oldPrice: 180,
      discount: '-33%',
      imageUrl: 'http://localhost:3333/product_img/3.jpeg'
    },
    {
      id: 7,
      name: 'Wheelbarrow',
      price: 189,
      oldPrice: 250,
      discount: '-24%',
      imageUrl: 'http://localhost:3333/product_img/2.jpeg'
    },
    {
      id: 8,
      name: 'Gardening Gloves Set',
      price: 35,
      oldPrice: 50,
      discount: '-30%',
      imageUrl: 'http://localhost:3333/product_img/1.jpeg'
    },
    {
      id: 9,
      name: 'Pruning Saw',
      price: 78,
      oldPrice: 110,
      discount: '-29%',
      imageUrl: 'http://localhost:3333/product_img/9.jpeg'
    },
    {
      id: 10,
      name: 'Lawn Mower',
      price: 450,
      oldPrice: 600,
      discount: '-25%',
      imageUrl: 'http://localhost:3333/product_img/4.jpeg'
    },
    {
      id: 11,
      name: 'Garden Fork',
      price: 55,
      oldPrice: 80,
      discount: '-31%',
      imageUrl: 'http://localhost:3333/product_img/5.jpeg'
    },
    {
      id: 12,
      name: 'Sprayer 5L',
      price: 42,
      oldPrice: 60,
      discount: '-30%',
      imageUrl: 'http://localhost:3333/product_img/6.jpeg'
    }
  ];

  return (
    <>
      <div className={styles.categoryPage}>
        <h1 className={styles.title}>Tools and equipment</h1>
        
        {/* Фильтр панель */}
        <div className={styles.filtersPanel}>
          
          <div className={styles.filterGroup}>
            <div className={styles.filterLabel}>Price</div>
            <div className={styles.priceInputs}>
              <div className={styles.inputWrapper}>
                <input
                  type="number"
                  placeholder="from"
                  value={priceFrom}
                  onChange={(e) => setPriceFrom(e.target.value)}
                  className={styles.priceInput}
                />
              </div>
              <div className={styles.inputWrapper}>
                <input
                  type="number"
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
          {categoryProducts.map((product) => (
            <Link 
              key={product.id} 
              to={`/product/${product.id}`}
              className={styles.productCard}
            >
              {product.discount && (
                <div className={styles.discountBadge}>
                  {product.discount}
                </div>
              )}
              
              <div className={styles.imageWrapper}>
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/137913/ffffff?text=Tool';
                  }}
                />
              </div>
              
              <h3 className={styles.productName}>{product.name}</h3>
              
              <div className={styles.prices}>
                <span className={styles.currentPrice}>${product.price}</span>
                <span className={styles.oldPrice}>${product.oldPrice}</span>
              </div>
            </Link>
          ))}
        </div>
        
      </div>
      
      <ContactsSection />
    </>
  );
};