import { Link } from 'react-router-dom';
import styles from './HeroSection.module.css';

export const HeroSection = () => {
  const heroImageUrl = 'http://localhost:3333/category_img/4.jpeg';
  
  return (
    <section 
      className={styles.hero}
      style={{ 
        backgroundImage: `url(${heroImageUrl})`,
        backgroundColor: '#999999'
      }}
    >
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Amazing Discounts<br />on Garden Products!
          </h1>
          <Link to="/products" className={styles.button}>
            Check out
          </Link>
        </div>
      </div>
    </section>
  );
};