import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAsyncData } from "../../hooks/useAsyncData";
import { fetchProducts, fetchCategories } from "../../services/api";
import { mockProducts } from "../../data/mockProducts";
import ProductCard from "../../components/ProductCard/ProductCard";
import Spinner from "../../components/Spinner/Spinner";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import CartContext from "../../context/CartContext";
import styles from "./CatalogPage.module.css";

const categoryNames = {
  "men's clothing": "Мужская одежда",
  "women's clothing": "Женская одежда",
  electronics: "Электроника",
  jewelery: "Украшения",
};

export default function CatalogPage() {
  const { addToCart } = React.useContext(CartContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortBy, setSortBy] = useState("default");

  const {
    data: products,
    loading,
    error,
    retry,
  } = useAsyncData(fetchProducts, []);

  const { data: categories } = useAsyncData(fetchCategories, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (selectedCategory) params.set("category", selectedCategory);
    setSearchParams(params);
  }, [searchQuery, selectedCategory, setSearchParams]);

  const filteredProducts = useMemo(() => {
    const baseProducts = products || mockProducts;
    let result = [...baseProducts];

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    const minPrice = parseFloat(priceRange.min);
    const maxPrice = parseFloat(priceRange.max);
    if (!isNaN(minPrice)) {
      result = result.filter((p) => p.price >= minPrice);
    }
    if (!isNaN(maxPrice)) {
      result = result.filter((p) => p.price <= maxPrice);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-desc":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "rating":
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        break;
    }

    return result;
  }, [products, selectedCategory, searchQuery, priceRange, sortBy]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    setPriceRange((prev) => ({ ...prev, [name]: value }));
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setPriceRange({ min: "", max: "" });
    setSortBy("default");
  };

  return (
    <div className={styles.catalog}>
      <h1 className={styles.title}>Каталог товаров</h1>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={searchQuery}
            onChange={handleSearchChange}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="category" className={styles.filterLabel}>
            Категория:
          </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={handleCategoryChange}
            className={styles.select}
          >
            <option value="">Все категории</option>
            {categories?.map((cat) => (
              <option key={cat} value={cat}>
                {categoryNames[cat] || cat}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Цена:</label>
          <div className={styles.priceInputs}>
            <input
              type="number"
              name="min"
              placeholder="От"
              value={priceRange.min}
              onChange={handlePriceChange}
              className={styles.priceInput}
              min="0"
            />
            <span className={styles.priceSeparator}>—</span>
            <input
              type="number"
              name="max"
              placeholder="До"
              value={priceRange.max}
              onChange={handlePriceChange}
              className={styles.priceInput}
              min="0"
            />
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="sort" className={styles.filterLabel}>
            Сортировка:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={handleSortChange}
            className={styles.select}
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешёвые</option>
            <option value="price-desc">Сначала дорогие</option>
            <option value="name-asc">По названию (А-Я)</option>
            <option value="name-desc">По названию (Я-А)</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>

        <button className={styles.clearBtn} onClick={clearFilters}>
          Сбросить фильтры
        </button>
      </div>

      <p className={styles.resultsCount}>
        Найдено товаров: {filteredProducts.length}
      </p>

      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && filteredProducts.length === 0 && (
        <div className={styles.empty}>
          <p>Товары не найдены</p>
          <button className={styles.clearBtn} onClick={clearFilters}>
            Сбросить фильтры
          </button>
        </div>
      )}
      {!loading && filteredProducts.length > 0 && (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
