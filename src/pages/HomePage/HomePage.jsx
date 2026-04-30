import React from "react";
import { Link } from "react-router-dom";
import { useAsyncData } from "../../hooks/useAsyncData";
import { fetchProducts, fetchCategories } from "../../services/api";
import { mockProducts } from "../../data/mockProducts";
import ProductCard from "../../components/ProductCard/ProductCard";
import Spinner from "../../components/Spinner/Spinner";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import CartContext from "../../context/CartContext";
import styles from "./HomePage.module.css";

const categoryNames = {
  "men's clothing": "Мужская одежда",
  "women's clothing": "Женская одежда",
  electronics: "Электроника",
  jewelery: "Украшения",
};

export default function HomePage() {
  const { addToCart } = React.useContext(CartContext);

  const {
    data: products,
    loading: productsLoading,
    error: productsError,
    retry: retryProducts,
  } = useAsyncData(fetchProducts, []);

  const {
    data: categories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useAsyncData(fetchCategories, []);

  const displayProducts = products || mockProducts;
  const popularProducts = displayProducts.slice(0, 8);

  const categoryIcons = {
    "men's clothing": "👔",
    "women's clothing": "👗",
    electronics: "📱",
    jewelery: "💎",
  };

  return (
    <div className={styles.home}>
      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <h1 className={styles.bannerTitle}>Добро пожаловать в наш магазин!</h1>
          <p className={styles.bannerText}>
            Лучшие товары по выгодным ценам с быстрой доставкой
          </p>
          <Link to="/catalog" className={styles.bannerBtn}>
            Перейти в каталог
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Категории товаров</h2>
        {categoriesLoading && <Spinner />}
        {categoriesError && (
          <p className={styles.errorText}>Не удалось загрузить категории</p>
        )}
        {!categoriesLoading && categories && (
          <div className={styles.categoriesGrid}>
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/catalog?category=${cat}`}
                className={styles.categoryCard}
              >
                <span className={styles.categoryIcon}>
                  {categoryIcons[cat] || "📦"}
                </span>
                <span className={styles.categoryName}>
                  {categoryNames[cat] || cat}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Популярные товары</h2>
          <Link to="/catalog" className={styles.seeAll}>
            Смотреть все →
          </Link>
        </div>

        {productsLoading && <Spinner />}
        {productsError && (
          <ErrorMessage message={productsError} onRetry={retryProducts} />
        )}
        {!productsLoading && (
          <div className={styles.productsGrid}>
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
