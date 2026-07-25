import styles from "./page.module.css";

export default function TechnicalVerificationPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.mark}>Picewb</p>
        <nav className={styles.nav} aria-label="Navegación técnica">
          <a href="#verificacion">Verificación</a>
        </nav>
      </header>

      <section className={styles.intro} aria-labelledby="technical-title">
        <p className={styles.eyebrow}>DEMO · Fase 1</p>
        <h1 className={styles.title} id="technical-title">
          Base técnica reproducible
        </h1>
        <p className={styles.copy}>
          Esta página confirma que Next.js, TypeScript y CSS Modules funcionan.
          No representa la interfaz pública final y no contiene información real
          del investigador.
        </p>
      </section>

      <section
        className={styles.verification}
        id="verificacion"
        aria-labelledby="verification-title"
      >
        <h2 id="verification-title">Comprobaciones visibles</h2>
        <ul className={styles.list}>
          <li>Contenido demostrativo identificado.</li>
          <li>Navegación semántica disponible por teclado.</li>
          <li>Base funcional sin credenciales de Supabase.</li>
        </ul>
      </section>
    </main>
  );
}
