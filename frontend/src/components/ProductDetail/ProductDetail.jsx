import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductById } from '../../store/productsSlice';
import { addToCart } from '../../store/cartSlice';
import { getImageUrl } from '../../utils/api';
import styles from './ProductDetail.module.css';

export const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct: product, loading, error } = useSelector((state) => state.products);
  
  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [id, dispatch]);
  
  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };
  
  if (loading) {
    return <div className={styles.loading}>Загрузка товара...</div>;
  }
  
  if (error || !product) {
    return <div className={styles.error}>Товар не найден</div>;
  }
  
  const imageUrl = getImageUrl(product.image);
  const hasDiscount = product.discont_price && product.discont_price < product.price;
  
  return (
    <div className={styles.productDetail}>
      <div className={styles.productImages}>
        {imageUrl ? (
          <img src={imageUrl} alt={product.title} className={styles.mainImage} />
        ) : (
          <div className={styles.imagePlaceholder}>🌿</div>
        )}
      </div>
      
      <div className={styles.productInfo}>
        <h1 className={styles.productTitle}>{product.title}</h1>
        
        <div className={styles.productPrices}>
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
        
        <div className={styles.productDescription}>
          <h3>Описание</h3>
          <p>{product.description || 'Описание отсутствует'}</p>
        </div>
        
        <button 
          className={styles.addToCartButton}
          onClick={handleAddToCart}
        >
          Добавить в корзину
        </button>
      </div>
    </div>
  );
};