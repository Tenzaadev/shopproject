import styles from "./Notification.module.css";

export default function Notification({ message }) {
  if (!message) return null;

  return (
    <div className={styles.notification}>
      <span className={styles.icon}>✓</span>
      <span className={styles.text}>{message}</span>
    </div>
  );
}
