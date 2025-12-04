import React from 'react';
import { ContactsSection } from '../../components/ContactsSection';
import styles from './AllSalesPage.module.css';

const saleProducts = [
  { id: 1, name: 'Decorative forget brid...', price: 199, oldPrice: 240, discount: '-17%', imageUrl: 'http://localhost:3333/product_img/1.jpeg' },
  { id: 2, name: 'Flower basket', price: 26, oldPrice: 35, discount: '-26%', imageUrl: 'http://localhost:3333/product_img/2.jpeg' },
  { id: 3, name: 'Aquarium lock', price: 9, oldPrice: 14, discount: '-36%', imageUrl: 'http://localhost:3333/product_img/3.jpeg' },
  { id: 4, name: 'Secateurs', price: 155, oldPrice: 190, discount: '-18%', imageUrl: 'http://localhost:3333/product_img/4.jpeg' },
  { id: 5, name: 'Garden gloves', price: 45, oldPrice: 60, discount: '-25%', imageUrl: 'http://localhost:3333/product_img/5.jpeg' },
  { id: 6, name: 'Watering can', price: 32, oldPrice: 45, discount: '-29%', imageUrl: 'http://localhost:3333/product_img/6.jpeg' },
  { id: 7, name: 'Plant pots set', price: 78, oldPrice: 12, discount: '-35%', imageUrl: 'http://localhost:3333/product_img/7.jpeg' },
  { id: 8, name: 'Garden shovel', price: 67, oldPrice: 90, discount: '-26%', imageUrl: 'http://localhost:3333/product_img/8.jpeg' }
];

export const AllSalesPage = () => {
  return (
    <>
      <div className={styles.allSalesPage}>
        <h1 className={styles.title}>Discounted items</h1>
        
        <div className={styles.filtersPanel}>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Price</span>
            <div className={styles.priceInputs}>
              <input 
                type="text" 
                placeholder="from" 
                className={styles.priceInput}
              />
              <span className={styles.priceSeparator}>-</span>
              <input 
                type="text" 
                placeholder="to" 
                className={styles.priceInput}
              />
            </div>
          </div>
          
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Sorted by</span>
            <select className={styles.filterSelect}>
              <option>Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        <div className={styles.productsGrid}>
          {saleProducts.slice(0, 4).map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.productImageWrapper}>
                <div className={styles.discountBadge}>{product.discount}</div>
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/137913/ffffff?text=Sale';
                  }}
                />
              </div>
              <h3 className={styles.productName}>{product.name}</h3>
              <div className={styles.prices}>
                <span className={styles.newPrice}>${product.price}</span>
                <span className={styles.oldPrice}>${product.oldPrice}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.productsGrid}>
          {saleProducts.slice(4, 8).map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.productImageWrapper}>
                <div className={styles.discountBadge}>{product.discount}</div>
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/137913/ffffff?text=Sale';
                  }}
                />
              </div>
              <h3 className={styles.productName}>{product.name}</h3>
              <div className={styles.prices}>
                <span className={styles.newPrice}>${product.price}</span>
                <span className={styles.oldPrice}>${product.oldPrice}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <ContactsSection />
    </>
  );
};