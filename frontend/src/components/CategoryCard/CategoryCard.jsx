import styles from './CategoryCard.module.css';

export const CategoryCard = ({ category }) => {
  // Путь к картинке с бэкенда
  const imageUrl = category.image 
    ? `http://localhost:3333${category.image.startsWith('/') ? category.image : '/' + category.image}`
    : null;

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={category.title} 
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>🌿</div>
        )}
      </div>
      <h3 className={styles.title}>{category.title}</h3>
    </div>
  );
};