import React from 'react';
import styles from './ContactsSection.module.css';
// Импортируем твои иконки и карту
import facebookIcon from '../../assets/socials-1.png';
import instagramIcon from '../../assets/socials-2.png';
import mapImage from '../../assets/map.png';

export const ContactsSection = () => {
  return (
    <section className={styles.contactsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Contacts</h2>
        
        {/* Первый ряд серых блоков */}
        <div className={styles.row}>
          {/* Блок 1: Phone */}
          <div className={styles.contactCard}>
            <div className={styles.label}>Phone</div>
            <div className={styles.value}>+7 (499) 350-66-04</div>
          </div>
          
          {/* Блок 2: Socials */}
          <div className={styles.contactCard}>
            <div className={styles.label}>Socials</div>
            <div className={styles.socialIcons}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <img 
                  src={facebookIcon} 
                  alt="Facebook" 
                  className={styles.socialIcon}
                />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <img 
                  src={instagramIcon} 
                  alt="Instagram" 
                  className={styles.socialIcon}
                />
              </a>
            </div>
          </div>
        </div>
        
        {/* Второй ряд серых блоков */}
        <div className={styles.row}>
          {/* Блок 1: Address */}
          <div className={styles.contactCard}>
            <div className={styles.label}>Address</div>
            <div className={styles.value}>
              Dubininskaya Ulitsa, 96,<br />
              Moscow, Russia,<br />
              115093
            </div>
          </div>
          
          {/* Блок 2: Working Hours */}
          <div className={styles.contactCard}>
            <div className={styles.label}>Working Hours</div>
            <div className={styles.value}>24 hours a day</div>
          </div>
        </div>
        
        {/* Карта во весь экран */}
        <div className={styles.mapContainer}>
          <img 
            src={mapImage} 
            alt="Map location" 
            className={styles.mapImage}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/1400x400/888888/ffffff?text=Map+Image';
            }}
          />
        </div>
      </div>
    </section>
  );
};