import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAsyncData } from "../../hooks/useAsyncData";
import { fetchProductById } from "../../services/api";
import { mockProducts } from "../../data/mockProducts";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Spinner from "../../components/Spinner/Spinner";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import Button from "../../components/Button/Button";
import CartContext from "../../context/CartContext";
import styles from "./ProductDetailPage.module.css";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = React.useContext(CartContext);

  const { data, loading, error, retry } = useAsyncData(
    () => fetchProductById(id),
    [id]
  );

  const product = data || mockProducts.find((p) => p.id === parseInt(id));

  const breadcrumbs = [
    { label: "Главная", link: "/" },
    { label: "Каталог", link: "/catalog" },
    { label: product?.title || "Товар" },
  ];

  if (loading) {
    return (
      <div className={styles.page}>
        <Breadcrumbs items={breadcrumbs} />
        <Spinner size="large" />
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className={styles.page}>
        <Breadcrumbs items={breadcrumbs} />
        <ErrorMessage message={error} onRetry={retry} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.page}>
        <Breadcrumbs items={breadcrumbs} />
        <ErrorMessage message="Товар не найден" onRetry={() => navigate("/catalog")} />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className={styles.page}>
      <Breadcrumbs items={breadcrumbs} />

      <div className={styles.product}>
        <div className={styles.imageSection}>
          <div className={styles.imageWrapper}>
            <img src={product.image} alt={product.title} className={styles.image} />
          </div>
        </div>

        <div className={styles.infoSection}>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.rating}>
            <span className={styles.stars}>
              {"★".repeat(Math.round(product.rating?.rate || 0))}
              {"☆".repeat(5 - Math.round(product.rating?.rate || 0))}
            </span>
            <span className={styles.ratingText}>
              {product.rating?.rate || 0} ({product.rating?.count || 0} отзывов)
            </span>
          </div>

          <p className={styles.price}>{product.price} ₽</p>

          <div className={styles.description}>
            <h2>Описание</h2>
            <p>{product.description}</p>
          </div>

          <div className={styles.category}>
            <span>Категория: </span>
            <span className={styles.categoryName}>{product.category}</span>
          </div>

          <div className={styles.actions}>
            <Button onClick={handleAddToCart} variant="primary">
              Добавить в корзину
            </Button>
            <Button onClick={() => navigate("/catalog")} variant="outline">
              Вернуться в каталог
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
