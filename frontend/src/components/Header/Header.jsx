import React from 'react';
import { Link } from 'react-router-dom';
import plantLogo from '../../assets/plant.png';
import styles from './Header.module.css';


export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        {/* Лого с картинкой */}
        <Link to="/" className={styles.logo}>
          <img src={plantLogo} 
            alt="GardenShop Logo" 
            className={styles.logoImage}
          />
        </Link>
        
        {/* Навигация */}
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>Main Page</Link>
          <Link to="/categories" className={styles.navLink}>Categories</Link>
          <Link to="/products" className={styles.navLink}>All products</Link>
          <Link to="/sales" className={styles.navLink}>All Sales</Link>
        </nav>
        
        {/* Корзина справа */}
        <Link to="/cart" className={styles.cart}>
          <span className={styles.cartIcon}>🛒</span>
        </Link>
      </div>
    </header>
  );
};