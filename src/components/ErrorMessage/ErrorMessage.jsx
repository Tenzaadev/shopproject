import styles from "./ErrorMessage.module.css";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.error}>
      <p className={styles.text}>{message || "Произошла ошибка при загрузке данных"}</p>
      {onRetry && (
        <button className={styles.retryBtn} onClick={onRetry}>
          Попробовать снова
        </button>
      )}
    </div>
  );
}
