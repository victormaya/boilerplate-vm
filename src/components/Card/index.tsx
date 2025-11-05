import styles from "./styles.module.css";

export const Card = ({ title }: { title: string }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p>Este card usa CSS Modules e vai reagir à mudança de tema.</p>
    </div>
  );
};
