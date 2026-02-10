import styles from "./Welcome.module.css";
import WelcomeImage from "../../assets/images/WelcomeImage.jpeg";

export default function Welcome({onNext}) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Hola</h1>

      <img
        className={styles.image}
        src={WelcomeImage}
        alt="Cierre del viaje"
      />

      <h2 className={styles.subtitle}>La verdad ando medio nervioso pero al menos por aquí no me puedes escuchar, te hice esta página como un mini regalo por hoy, se que te gusta mucho Japón entonces te voy a hacer un mini tour para que lo conozcas conmigo, de lejitos por ahora, hasta que podamos ir juntos jsjsjs. Espero lo disfrutes y porfa no te me rías</h2>
      <button className={styles.button} onClick={onNext}>Continuar</button>
    </div>
  );
}