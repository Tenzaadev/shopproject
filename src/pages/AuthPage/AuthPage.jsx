import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import styles from "./AuthPage.module.css";

export default function AuthPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Введите email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Неверный формат email";
    }
    if (!formData.password) {
      newErrors.password = "Введите пароль";
    } else if (formData.password.length < 6) {
      newErrors.password = "Пароль должен содержать минимум 6 символов";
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
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  if (success) {
    return (
      <div className={styles.auth}>
        <div className={styles.success}>
          <span className={styles.successIcon}>✓</span>
          <h2>Вход выполнен успешно!</h2>
          <p>Перенаправление на главную страницу...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.auth}>
      <div className={styles.formWrapper}>
        <h1 className={styles.title}>Вход в аккаунт</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            required
            error={errors.email}
          />
          <Input
            label="Пароль"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Введите пароль"
            required
            error={errors.password}
          />
          <Button type="submit" variant="primary" className={styles.submitBtn}>
            Войти
          </Button>
        </form>
        <p className={styles.hint}>
          Это демонстрационная форма. Введите любые данные для входа.
        </p>
      </div>
    </div>
  );
}
