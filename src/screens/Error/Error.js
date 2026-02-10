import styles from "./Error.module.css";
import ErrorImage from "../../assets/images/ErrorImage.jpeg";

export default function Error({ onNext }) {
  return (
    <div className={styles.page}>


      <img className={styles.image} src={ErrorImage} alt="Error" />

      <p className={styles.subtitle}>
        Creo que te equivocaste, intenta de nuevo.
      </p>

      <button className={styles.button} onClick={onNext}>
        Volver
      </button>
    </div>
  );
}