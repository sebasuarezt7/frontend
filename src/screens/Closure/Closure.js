import styles from "./Closure.module.css";
import ClousureImage from "../../assets/images/ClousureImage.jpeg";

export default function Closure({ onNext }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Gracias por acompañarme en este viaje</h1>

      <img className={styles.image} src={ClousureImage} alt="Cierre" />

      <button className={styles.button} onClick={onNext}>
        Continuar
      </button>
    </div>
  );
}