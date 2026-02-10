import styles from "./Ending.module.css";
import EndingImage from "../../assets/images/EndingImage.jpeg";

export default function Ending({ onYes, onNo }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>¿Quisieras ser mi valentín?</h1>

      <img className={styles.image} src={EndingImage} alt="Ending" />

      <div className={styles.buttons}>
        <button className={styles.button} onClick={onYes}>Sí</button>
        <button className={styles.button} onClick={onNo}>No</button>
      </div>
    </div>
  );
}