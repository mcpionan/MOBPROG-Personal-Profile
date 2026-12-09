import styles from './Card.module.css';

const Card = ({ children, size = 'md', title = '' }) => (
  <section className={`${styles.card} ${styles[size]}`}>
    <div className={styles.bar}>{title ? <span className={styles.title}>{title}</span> : null}</div>
    <div className={styles.body}>{children}</div>
  </section>
);

export default Card;