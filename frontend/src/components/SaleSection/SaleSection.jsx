import React from 'react';
import { Link } from 'react-router-dom';
import styles from './SaleSection.module.css';

const saleProducts = [
  {
    id: 1,
    name: 'Decorative forged brid...',
    price: 500,
    oldPrice: 1000,
    imageUrl: 'http://localhost:3333/product_img/1.jpeg'
  },
  {
    id: 2,
    name: 'Flower basket',
    price: 100,
    oldPrice: 150,
    imageUrl: 'http://localhost:3333/product_img/2.jpeg'
  },
  {
    id: 3,
    name: 'Aquarium lock',
    price: 150,
    oldPrice: 200,
    imageUrl: 'http://localhost:3333/product_img/3.jpeg'
  },
  {
    id: 4,
    name: 'Secateurs',
    price: 199,
    oldPrice: 240,
    imageUrl: 'http://localhost:3333/product_img/4.jpeg'
  }
];

export const SaleSection = () => {
  return (
    <section className={styles.saleSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Sale</h2>
          <Link to="/catalog" className={styles.allButton}>
            All sales {/* ИЗМЕНЕНО */}
          </Link>
        </div>
        
        <div className={styles.productsGrid}>
          {saleProducts.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/137913/FFFFFF?text=Sale+Item';
                  }}
                />
              </div>
              
              <div className={styles.productInfo}>
                <h3 className={styles.productName}>{product.name}</h3>
                <div className={styles.prices}>
                  <span className={styles.currentPrice}>${product.price}</span>
                  <span className={styles.oldPrice}>${product.oldPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};