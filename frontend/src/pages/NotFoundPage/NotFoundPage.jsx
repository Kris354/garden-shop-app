import React from 'react';
import { Link } from 'react-router-dom';
import { ContactsSection } from '../../components/ContactsSection';
import styles from './NotFoundPage.module.css';

export const NotFoundPage = () => {
  return (
    <>
      <div className={styles.notFoundPage}>
        <div className={styles.content}>
          <h1 className={styles.errorCode}>404</h1>
          <h2 className={styles.errorTitle}>Page Not Found</h2>
          <p className={styles.errorMessage}>
            We're sorry, the page you requested could not be found.<br />
            Please go back to the homepage.
          </p>
          <Link to="/" className={styles.homeButton}>
            Go Home
          </Link>
        </div>
      </div>
      
      <ContactsSection />
    </>
  );
};