import React from 'react';
import { HeroSection } from '../../components/HeroSection';
import { CategorySection } from '../../components/CategorySection';
import { DiscountFormSection } from '../../components/DiscountFormSection';
import { SaleSection } from '../../components/SaleSection';
import { ContactsSection } from '../../components/ContactsSection'; // Добавляем
import styles from './HomePage.module.css';

export const HomePage = () => {
  return (
    <div className={styles.homePage}>
      <HeroSection />
      <CategorySection />
      <DiscountFormSection />
      <SaleSection />
      <ContactsSection /> {/* Добавляем блок */}
    </div>
  );
};