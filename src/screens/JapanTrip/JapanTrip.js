import styles from "./JapanTrip.module.css";
import { JapanCities } from "../../data/JapanInfo";
import { useState } from "react";

export default function JapanTrip({ onNext }) {
  const [index, setIndex] = useState(0);
  const [unlockedBack, setUnlockedBack] = useState(false);

  const city = JapanCities[index];
  const lastIndex = JapanCities.length - 1;
  const isLastCity = index === lastIndex;

  const nextImage = () => {
    if (index === lastIndex - 1) setUnlockedBack(true);
    setIndex((prev) => Math.min(lastIndex, prev + 1));
  };

  const prevImage = () => {
    setIndex((prev) => Math.max(0, prev - 1));
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>{city.title}</h1>

        <img className={styles.image} src={city.image} alt={city.title} />

        <p className={styles.desc}>{city.description}</p>

        {!unlockedBack && !isLastCity && (
          <button className={styles.button} onClick={nextImage}>
            Siguiente
          </button>
        )}

        {isLastCity && (
          <div className={styles.buttons}>
            <button className={styles.button} onClick={prevImage}>
              Anterior
            </button>
            <button className={styles.button} onClick={onNext}>
              Continuar
            </button>
          </div>
        )}

        {unlockedBack && !isLastCity && (
          <div className={styles.buttons}>
            <button className={styles.button} onClick={prevImage}>
              Anterior
            </button>
            <button className={styles.button} onClick={nextImage}>
              Siguiente
            </button>
          </div>
        )}
      </div>
    </div>
  );
}