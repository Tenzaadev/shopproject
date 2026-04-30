import React, { useState } from "react";
import { Link } from "react-router-dom";
import CartContext from "../../context/CartContext";
import ThemeContext from "../../context/ThemeContext";
import styles from "./Header.module.css";

export default function Header() {
  const { totalItems } = React.useContext(CartContext);
  const { theme, toggleTheme } = React.useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          Магазин
        </Link>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Открыть меню"
        >
          <span className={menuOpen ? styles.close : styles.bars} />
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ""}`}>
          <Link to="/" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Главная
          </Link>
          <Link to="/catalog" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Каталог
          </Link>
          <Link to="/cart" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Корзина
            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </Link>
          <Link to="/auth" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Войти
          </Link>
          <button className={styles.themeToggle} onClick={toggleTheme}>
            {theme === "light" ? "Тёмная тема" : "Светлая тема"}
          </button>
        </nav>
      </div>
    </header>
  );
}
