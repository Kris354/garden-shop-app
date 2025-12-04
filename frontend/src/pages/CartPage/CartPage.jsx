import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { ContactsSection } from '../../components/ContactsSection';
import { removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from '../../store/cartSlice';
import styles from './CartPage.module.css';

export const CartPage = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  const isCartEmpty = cartItems.length === 0;
  
  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };
  
  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };
  
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };
  
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
      dispatch(clearCart());
      setFormData({ name: '', phone: '', email: '' });
    }, 3000);
  };
  
  if (isCartEmpty) {
    return (
      <>
        <div className={styles.emptyCart}>
          <div className={styles.emptyCartContent}>
            <h1 className={styles.title}>Shopping Cart</h1>
            <p className={styles.emptyText}>
              Looks like you have no items in your basket currently.
            </p>
            <div className={styles.buttonWrapper}>
              <Link to="/categories" className={styles.continueButton}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
        <ContactsSection />
      </>
    );
  }
  
  return (
    <>
      <div className={styles.cartPage}>
        <div className={styles.container}>
          <div className={styles.headerRow}>
            <h1 className={styles.title}>Shopping cart</h1>
            <Link to="/catalog" className={styles.backButton}>
              Back to the store
            </Link>
          </div>
          
          <div className={styles.cartLayout}>
            {/* Левая колонка - товары */}
            <div className={styles.itemsColumn}>
              {cartItems.map(item => (
                <div key={item.id} className={styles.cartItem}>
                  <button 
                    onClick={() => handleRemove(item.id)}
                    className={styles.removeBtn}
                  >
                    ×
                  </button>
                  
                  <div className={styles.itemImage}>
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/100x100/137913/ffffff?text=Product';
                      }}
                    />
                  </div>
                  
                  <div className={styles.itemDetails}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    
                    {/* ДОБАВИЛ ЦЕНУ */}
                    <div className={styles.itemPrice}>${item.price * item.quantity}</div>
                    
                    <div className={styles.quantityControls}>
                      <button 
                        onClick={() => handleDecrease(item.id)}
                        className={styles.quantityBtn}
                      >
                        -
                      </button>
                      <span className={styles.quantity}>{item.quantity}</span>
                      <button 
                        onClick={() => handleIncrease(item.id)}
                        className={styles.quantityBtn}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Правая колонка - оформление заказа */}
            <div className={styles.orderColumn}>
              <div className={styles.orderBox}>
                <h3 className={styles.orderTitle}>Order details</h3>
                
                <div className={styles.orderInfo}>
                  <div className={styles.orderRow}>
                    <span className={styles.orderLabel}>{totalItems} items</span>
                  </div>
                  
                  <div className={styles.orderRow}>
                    <span className={styles.orderLabel}>Total</span>
                    <span className={styles.orderTotal}>${totalPrice}</span>
                  </div>
                </div>
                
                <form onSubmit={handleSubmitOrder} className={styles.orderForm}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                  
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                  
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                  
                  <button type="submit" className={styles.orderButton}>
                    Order
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Модальное окно успеха */}
      {showSuccessModal && (
        <div className={styles.successModal}>
          <div className={styles.modalOverlay} onClick={() => setShowSuccessModal(false)} />
          <div className={styles.modalContent}>
            <h3 className={styles.modalTitle}>Congratulations!</h3>
            <p className={styles.modalText}>
              Your order has been successfully placed on the website.<br />
              A manager will contact you shortly to confirm your order.
            </p>
          </div>
        </div>
      )}
      
      <ContactsSection />
    </>
  );
};