import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { ContactsSection } from '../../components/ContactsSection';
import styles from './Product.module.css';

export const Product = () => {
  const { productId } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const dispatch = useDispatch();
  
  const product = {
    id: productId || 1,
    name: 'Professional Secateurs',
    price: 89,
    oldPrice: 120,
    discount: '-25%',
    imageUrl: 'http://localhost:3333/category_img/1.jpeg',
    description: `This high quality everyday secateur features a fully hardened and tempered, high-carbon steel blade for lasting sharpness. For comfort, the robust but lightweight alloy handles are covered in a soft grip, in a bright terracotta colour for maximum visibility in the garden. It won't be easy to leave this pruner behind at the end of the day! Rubber cushion stops prevent jarring over repeated use, reducing hand strain for the user.
    
This secateur cuts up to 2.5 cm diameter. Carrying RHS endorsement, possibly the highest accolade in gardening, for peace of mind this pruner comes with a ten-year guarantee against manufacturing defects.

Supplied with replacement blade and spare spring. You may also be interested in our pack of two replacement springs.`
  };
  
  const handleIncrease = () => setQuantity(prev => prev + 1);
  const handleDecrease = () => quantity > 1 && setQuantity(prev => prev - 1);
  
  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: quantity
    }));
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };
  
  return (
    <>
      <div className={styles.productPage}>
        <div className={styles.container}>
          <Link to="/category/4" className={styles.backLink}>
            ← Back to Tools and equipment
          </Link>
          
          <div className={styles.productContent}>
            <div className={styles.imageSection}>
              <div className={styles.imageWrapper}>
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x600/137913/ffffff?text=Product';
                  }}
                />
              </div>
            </div>
            
            <div className={styles.infoSection}>
              <h1 className={styles.productName}>{product.name}</h1>
              
              <div className={styles.priceSection}>
                <div className={styles.prices}>
                  <span className={styles.currentPrice}>${product.price}</span>
                  <span className={styles.oldPrice}>${product.oldPrice}</span>
                  <span className={styles.discountBadge}>{product.discount}</span>
                </div>
              </div>
              
              <div className={styles.quantitySection}>
                <div className={styles.quantityControls}>
                  <button 
                    onClick={handleDecrease}
                    className={styles.quantityBtn}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className={styles.quantity}>{quantity}</span>
                  <button 
                    onClick={handleIncrease}
                    className={styles.quantityBtn}
                  >
                    +
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  className={`${styles.addToCartBtn} ${isAdded ? styles.added : ''}`}
                  disabled={isAdded}
                >
                  {isAdded ? 'Added ✓' : 'Add to cart'}
                </button>
              </div>
              
              <div className={styles.descriptionSection}>
                <h3 className={styles.descriptionTitle}>Description</h3>
                <p className={styles.descriptionText}>
                  {product.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <ContactsSection />
    </>
  );
};