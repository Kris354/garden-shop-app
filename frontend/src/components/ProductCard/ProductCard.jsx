import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { getImageUrl } from '../../utils/api';
import styles from './ProductCard.module.css';

export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  
  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
  };
  
  const hasDiscount = product.discont_price && product.discont_price < product.price;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0;
  
  const imageUrl = getImageUrl(product.image);
    
  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.cardImage}>
        {imageUrl ? (
          <img src={imageUrl} alt={product.title} />
        ) : (
          <div className={styles.imagePlaceholder}>🌿</div>
        )}
        {hasDiscount && (
          <span className={styles.discountBadge}>-{discountPercentage}%</span>
        )}
      </div>
      
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{product.title}</h3>
        
        <div className={styles.cardPrices}>
          {hasDiscount ? (
            <>
              <span className={styles.currentPrice}>
                {product.discont_price} ₽
              </span>
              <span className={styles.oldPrice}>
                {product.price} ₽
              </span>
            </>
          ) : (
            <span className={styles.currentPrice}>
              {product.price} ₽
            </span>
          )}
        </div>
        
        <button 
          className={styles.addButton}
          onClick={handleAddToCart}
        >
          В корзину
        </button>
      </div>
    </Link>
  );
};