import styles from "./JapanTrip.module.css";
import { JapanCities } from "../../data/JapanInfo";
import { useState } from "react";

export default function JapanTrip() {
  const [index, setIndex] = useState(0);
  const city = JapanCities[index];

  const nextImage = () => {
    setIndex((index + 1) % JapanCities.length);
  };

  const lastImage = () => {
    setIndex((index - 1 + JapanCities.length) % JapanCities.length);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1>{city.title}</h1>
  
        <img className={styles.image} src={city.image} alt={city.title} />
  
        <p>{city.description}</p>
  
        <div className={styles.buttons}>
          <button className={styles.button} onClick={lastImage}>
            Anterior
          </button>
          <button className={styles.button} onClick={nextImage}>
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}