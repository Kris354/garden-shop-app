import React, { useState } from 'react';
import styles from './DiscountFormSection.module.css';
import saplingImage from '../../assets/sapling.png';

export const DiscountFormSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });
  
  const [isButtonClicked, setIsButtonClicked] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Меняем состояние кнопки
    setIsButtonClicked(true);
    
    // Через 3 секунды возвращаем обратно
    setTimeout(() => {
      setIsButtonClicked(false);
      setFormData({ name: '', phone: '', email: '' });
    }, 3000);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>5% off on the first order</h2>
        
        <div className={styles.content}>
          {/* Левая часть - КАРТИНКА */}
          <div className={styles.imageSide}>
            <img 
              src={saplingImage}
              alt="5% discount" 
              className={styles.image} 
            />
          </div>

          {/* Правая часть - форма */}
          <div className={styles.formSide}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className={styles.input}
                required
              />
              
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className={styles.input}
                required
              />
              
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className={styles.input}
                required
              />
              
              <button 
                type="submit" 
                className={`${styles.button} ${isButtonClicked ? styles.added : ''}`}
                disabled={isButtonClicked}
              >
                {isButtonClicked ? 'Added ✓' : 'Get a discount'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};