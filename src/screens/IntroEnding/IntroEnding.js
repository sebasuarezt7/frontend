import styles from "./IntroEnding.module.css";
import IntroEndingImage from "../../assets/images/IntroEndingImage.jpeg";

export default function IntroEnding({onNext}) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Hoy es 14</h1>

      <img
        className={styles.image}
        src={IntroEndingImage}
        alt="Cierre del viaje"
      />

      <h2 className={styles.subtitle}>Y quería preguntarte algo...</h2>
      <button className={styles.button} onClick={onNext}>Continuar</button>
    </div>
  );
}