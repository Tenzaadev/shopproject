import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, onAddToCart }) {
  const truncatedTitle =
    product.title.length > 50 ? product.title.slice(0, 50) + "..." : product.title;

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <img src={product.image} alt={product.title} className={styles.image} loading="lazy" />
        </div>
      </Link>
      <div className={styles.content}>
        <Link to={`/product/${product.id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{truncatedTitle}</h3>
        </Link>
        <div className={styles.rating}>
          <span className={styles.stars}>
            {"★".repeat(Math.round(product.rating?.rate || 0))}
            {"☆".repeat(5 - Math.round(product.rating?.rate || 0))}
          </span>
          <span className={styles.ratingText}>
            {product.rating?.rate || 0} ({product.rating?.count || 0})
          </span>
        </div>
        <div className={styles.footer}>
          <span className={styles.price}>{product.price} ₽</span>
          {onAddToCart && (
            <button
              className={styles.addButton}
              onClick={() => onAddToCart(product)}
              aria-label={`Добавить ${product.title} в корзину`}
            >
              В корзину
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
