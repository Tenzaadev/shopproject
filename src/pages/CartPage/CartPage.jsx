import React from "react";
import { Link, useNavigate } from "react-router-dom";
import CartContext from "../../context/CartContext";
import Button from "../../components/Button/Button";
import styles from "./CartPage.module.css";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } =
    React.useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className={styles.cart}>
        <h1 className={styles.title}>Корзина</h1>
        <div className={styles.empty}>
          <p className={styles.emptyText}>Корзина пуста</p>
          <Link to="/catalog" className={styles.emptyLink}>
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <h1 className={styles.title}>Корзина</h1>

      <div className={styles.items}>
        {cartItems.map((item) => (
          <div key={item.id} className={styles.item}>
            <Link to={`/product/${item.id}`} className={styles.itemImageLink}>
              <img src={item.image} alt={item.title} className={styles.itemImage} />
            </Link>

            <div className={styles.itemInfo}>
              <Link to={`/product/${item.id}`} className={styles.itemTitle}>
                {item.title}
              </Link>
              <p className={styles.itemPrice}>{item.price} ₽</p>
            </div>

            <div className={styles.quantity}>
              <button
                className={styles.qtyBtn}
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                aria-label="Уменьшить количество"
              >
                −
              </button>
              <span className={styles.qtyValue}>{item.quantity}</span>
              <button
                className={styles.qtyBtn}
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                aria-label="Увеличить количество"
              >
                +
              </button>
            </div>

            <p className={styles.itemTotal}>
              {(item.price * item.quantity).toFixed(2)} ₽
            </p>

            <button
              className={styles.removeBtn}
              onClick={() => removeFromCart(item.id)}
              aria-label={`Удалить ${item.title} из корзины`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>Товаров:</span>
          <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
        </div>
        <div className={`${styles.summaryRow} ${styles.total}`}>
          <span>Итого:</span>
          <span>{totalPrice.toFixed(2)} ₽</span>
        </div>
        <div className={styles.summaryActions}>
          <Button onClick={() => navigate("/checkout")} variant="primary">
            Оформить заказ
          </Button>
          <Button onClick={clearCart} variant="danger">
            Очистить корзину
          </Button>
        </div>
      </div>
    </div>
  );
}
