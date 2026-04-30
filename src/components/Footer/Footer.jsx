import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>&copy; {new Date().getFullYear()} Интернет-магазин. Все права защищены.</p>
        <p className={styles.subtext}>Учебный проект на React</p>
      </div>
    </footer>
  );
}
