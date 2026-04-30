import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CartContext from "../../context/CartContext";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import styles from "./CheckoutPage.module.css";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, totalPrice, clearCart } = React.useContext(CartContext);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "card",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  if (cartItems.length === 0 && !success) {
    return (
      <div className={styles.checkout}>
        <h1 className={styles.title}>Оформление заказа</h1>
        <div className={styles.empty}>
          <p>Корзина пуста. Добавьте товары перед оформлением заказа.</p>
          <Button onClick={() => navigate("/catalog")} variant="primary">
            Перейти в каталог
          </Button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Введите имя";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Введите телефон";
    } else if (!/^\+?[\d\s()-]{7,}$/.test(formData.phone)) {
      newErrors.phone = "Неверный формат телефона";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Введите адрес доставки";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSuccess(true);
    clearCart();
  };

  if (success) {
    return (
      <div className={styles.checkout}>
        <div className={styles.success}>
          <span className={styles.successIcon}>✓</span>
          <h2>Заказ оформлен!</h2>
          <p>Спасибо за покупку. Ваш заказ успешно оформлен.</p>
          <Button onClick={() => navigate("/catalog")} variant="primary">
            Продолжить покупки
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.checkout}>
      <h1 className={styles.title}>Оформление заказа</h1>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Данные доставки</h2>
          <Input
            label="Имя"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Иван Иванов"
            required
            error={errors.name}
          />
          <Input
            label="Телефон"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+7 (999) 123-45-67"
            required
            error={errors.phone}
          />
          <Input
            label="Адрес доставки"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Город, улица, дом, квартира"
            required
            error={errors.address}
          />

          <div className={styles.paymentGroup}>
            <label className={styles.paymentLabel}>Способ оплаты</label>
            <div className={styles.paymentOptions}>
              <label className={styles.paymentOption}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={formData.payment === "card"}
                  onChange={handleChange}
                />
                Банковская карта
              </label>
              <label className={styles.paymentOption}>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={formData.payment === "cash"}
                  onChange={handleChange}
                />
                Наличные
              </label>
              <label className={styles.paymentOption}>
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={formData.payment === "online"}
                  onChange={handleChange}
                />
                Онлайн-оплата
              </label>
            </div>
          </div>

          <Button type="submit" variant="primary" className={styles.submitBtn}>
            Оформить заказ
          </Button>
        </form>

        <div className={styles.orderSummary}>
          <h2>Ваш заказ</h2>
          <div className={styles.orderItems}>
            {cartItems.map((item) => (
              <div key={item.id} className={styles.orderItem}>
                <img src={item.image} alt={item.title} className={styles.orderItemImage} />
                <div className={styles.orderItemInfo}>
                  <p className={styles.orderItemTitle}>{item.title}</p>
                  <p className={styles.orderItemQty}>{item.quantity} шт.</p>
                </div>
                <p className={styles.orderItemPrice}>
                  {(item.price * item.quantity).toFixed(2)} ₽
                </p>
              </div>
            ))}
          </div>
          <div className={styles.orderTotal}>
            <span>Итого:</span>
            <span className={styles.totalPrice}>{totalPrice.toFixed(2)} ₽</span>
          </div>
        </div>
      </div>
    </div>
  );
}
