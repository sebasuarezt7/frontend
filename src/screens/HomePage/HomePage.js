import styles from "./HomePage.module.css";
import { useState } from "react";
import HomeCatImage from "../../assets/images/HomeCatImage.jpeg";

export default function HomePage() {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.trim().toLowerCase() !== "draco123") {
      setErrorMessage("Contraseña Incorrecta");
      return;
    }

    setErrorMessage("");
    console.log("Correct password");
  };

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <p className={styles.kicker}>Japan Trip</p>
        <p className={styles.subtitle}>Regalito De: Sebasuarez</p>
        <p className={styles.subtitle}>Para: Isa</p>
      </div>

      <div className={styles.card}>
        <div className={styles.imageWrap}>
          <img className={styles.image} src={HomeCatImage} alt="Cat" />
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h1 className={styles.title}>Hola, contraseña por favor</h1>

          <input
            className={styles.input}
            type="password"
            value={password}
            placeholder="Escribe aquí…"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className={styles.button} type="submit">
            Entrar
          </button>

          {errorMessage && <p className={styles.error}>{errorMessage}</p>}
        </form>

        <p className={styles.footer}>Tip: no importa mayúsculas 😉</p>
      </div>
    </div>
  );
}