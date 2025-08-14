import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>AlôBus</h1>
        <h1>Auto Viação Alpha</h1>
      </header>

      <main className={styles.main}>
        <h2 className={styles.title}>Avalie sua Viagem</h2>
        <form className={styles.form}>
          <div className={styles.formRowContainer}>
            <label htmlFor="vehicle">Número do veículo</label>
            <input type="text" id="vehicle" placeholder="Exemplo: 48054" />
          </div>
          <div className={styles.formRowContainer}>
            <label htmlFor="date">Data</label>
            <input type="date" id="date" />
          </div>
          <div className={styles.formRowContainer}>
            <label htmlFor="vehicle">Hora (aproximada)</label>
            <input type="time" id="vehicle" placeholder="Exemplo: 48054" />
          </div>
          <div className={styles.formRowContainer}>
            <label htmlFor="comment">Comentário (opcional):</label>
            <textarea
              id="comment"
              rows={3}
              placeholder="Conte-nos como foi sua experiência"
            />
          </div>

          <button className={styles.button} type="submit">
            Enviar Avaliação
          </button>
        </form>
      </main>

      <footer className={styles.footer}>
        &copy; 2025 AlôBus – Viação Alpha
      </footer>
    </div>
  );
}
