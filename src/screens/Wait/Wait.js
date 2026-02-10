import styles from "./Wait.module.css";
import ClousureImage from "../../assets/images/WaitImage.jpeg";

export default function Wait({onNext}) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Pero espera!</h1>

      <img
        className={styles.image}
        src={ClousureImage}
        alt="Cierre del viaje"
      />

      <h2 className={styles.subtitle}>Te tengo una pregunta...</h2>
      <button className={styles.button} onClick={onNext}>Continuar</button>
    </div>
  );
}