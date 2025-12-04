import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../../store/productsSlice';
import { ProductCard } from '../ProductCard';
import styles from './ProductList.module.css';

export const ProductList = ({ limit = 0 }) => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector((state) => state.products);
  
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  
  if (loading) {
    return <div className={styles.loading}>Загрузка товаров...</div>;
  }
  
  if (error) {
    return <div className={styles.error}>Ошибка: {error}</div>;
  }
  
  const displayProducts = limit > 0 ? products.slice(0, limit) : products;
  
  return (
    <div className={styles.productList}>
      {displayProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};