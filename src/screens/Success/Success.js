import styles from "./Success.module.css";
import SuccessImage from "../../assets/images/SuccessImage.jpeg";

export default function Success({ onRestart }) {
  return (
    <div className={styles.page}>
      <img
        className={styles.image}
        src={SuccessImage}
        alt="Success"
      />

      <p className={styles.subtitle}>
        Sabía que dirías que sí JAJAJJAJA, no menitra,  que tengas lindo día, espero que te haya gustado el regalito &lt;3.
      </p>

      <button className={styles.button} onClick={onRestart}>
        Volver al inicio
      </button>
    </div>
  );
}